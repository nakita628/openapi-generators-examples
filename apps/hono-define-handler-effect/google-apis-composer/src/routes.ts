import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AllowedIpRangeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. User-provided description. It must contain at most 300 characters.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IP address or range, defined using CIDR notation, of requests that this rule applies to. Examples: `192.168.1.1` or `192.168.0.0/16` or `2001:db8::/32` or `2001:0db8:0000:0042:0000:8a2e:0370:7334`. IP range prefixes should be properly truncated. For example, `1.2.3.4/24` should be truncated to `1.2.3.0/24`. Similarly, for IPv6, `2001:db8::1/32` should be truncated to `2001:db8::/32`.',
    }),
  ),
}).annotate({ description: 'Allowed IP range with user-provided description.' })

export type AllowedIpRange = Schema.Schema.Type<typeof AllowedIpRangeSchema>

export const CheckUpgradeRequestSchema = Schema.Struct({
  imageVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the software running in the environment. This encapsulates both the version of Cloud Composer functionality and the version of Apache Airflow. It must match the regular expression `composer-([0-9]+(\\.[0-9]+\\.[0-9]+(-preview\\.[0-9]+)?)?|latest)-airflow-([0-9]+(\\.[0-9]+(\\.[0-9]+)?)?)`. When used as input, the server also checks if the provided version is supported and denies the request for an unsupported version. The Cloud Composer portion of the image version is a full [semantic version](https://semver.org), or an alias in the form of major version number or `latest`. When an alias is provided, the server replaces it with the current Cloud Composer version that satisfies the alias. The Apache Airflow portion of the image version is a full semantic version that points to one of the supported Apache Airflow versions, or an alias in the form of only major or major.minor versions specified. When an alias is provided, the server replaces it with the latest Apache Airflow version that satisfies the alias and is supported in the given Cloud Composer version. In all cases, the resolved image version is stored in the same field. See also [version list](/composer/docs/concepts/versioning/composer-versions) and [versioning overview](/composer/docs/concepts/versioning/composer-versioning-overview).',
    }),
  ),
}).annotate({ description: 'Request to check whether image upgrade will succeed.' })

export type CheckUpgradeRequest = Schema.Schema.Type<typeof CheckUpgradeRequestSchema>

export const CheckUpgradeResponseSchema = Schema.Struct({
  buildLogUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Url for a docker build log of an upgraded image.',
      readOnly: true,
    }),
  ),
  containsPypiModulesConflict: Schema.optionalKey(
    Schema.Literals(['CONFLICT_RESULT_UNSPECIFIED', 'CONFLICT', 'NO_CONFLICT']).annotate({
      description: 'Output only. Whether build has succeeded or failed on modules conflicts.',
      readOnly: true,
    }),
  ),
  imageVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Composer image for which the build was happening.' }),
  ),
  pypiConflictBuildLogExtract: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Extract from a docker image build log containing information about pypi modules conflicts.',
      readOnly: true,
    }),
  ),
  pypiDependencies: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Pypi dependencies specified in the environment configuration, at the time when the build was triggered.',
    }),
  ),
}).annotate({
  description: 'Message containing information about the result of an upgrade check operation.',
})

export type CheckUpgradeResponse = Schema.Schema.Type<typeof CheckUpgradeResponseSchema>

export const CidrBlockSchema = Schema.Struct({
  cidrBlock: Schema.optionalKey(
    Schema.String.annotate({ description: 'CIDR block that must be specified in CIDR notation.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'User-defined name that identifies the CIDR block.' }),
  ),
}).annotate({ description: 'CIDR block with an optional name.' })

export type CidrBlock = Schema.Schema.Type<typeof CidrBlockSchema>

export const CloudDataLineageIntegrationSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether or not Cloud Data Lineage integration is enabled.',
    }),
  ),
}).annotate({ description: 'Configuration for Cloud Data Lineage integration.' })

export type CloudDataLineageIntegration = Schema.Schema.Type<
  typeof CloudDataLineageIntegrationSchema
>

export const DatabaseConfigSchema = Schema.Struct({
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Cloud SQL machine type used by Airflow database. It has to be one of: db-n1-standard-2, db-n1-standard-4, db-n1-standard-8 or db-n1-standard-16. If not specified, db-n1-standard-2 will be used. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }),
  ),
}).annotate({
  description:
    'The configuration of Cloud SQL instance that is used by the Apache Airflow software.',
})

export type DatabaseConfig = Schema.Schema.Type<typeof DatabaseConfigSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const EncryptionConfigSchema = Schema.Struct({
  kmsKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Customer-managed Encryption Key available through Google's Key Management Service. Cannot be updated. If not specified, Google-managed key will be used.",
    }),
  ),
}).annotate({
  description:
    'The encryption options for the Cloud Composer environment and its dependencies. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
})

export type EncryptionConfig = Schema.Schema.Type<typeof EncryptionConfigSchema>

export const MaintenanceWindowSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Maintenance window end time. It is used only to calculate the duration of the maintenance window. The value for end_time must be in the future, relative to `start_time`.',
    }),
  ),
  recurrence: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Maintenance window recurrence. Format is a subset of [RFC-5545](https://tools.ietf.org/html/rfc5545) `RRULE`. The only allowed values for `FREQ` field are `FREQ=DAILY` and `FREQ=WEEKLY;BYDAY=...` Example values: `FREQ=WEEKLY;BYDAY=TU,WE`, `FREQ=DAILY`.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Start time of the first recurrence of the maintenance window.',
    }),
  ),
}).annotate({
  description:
    'The configuration settings for Cloud Composer maintenance window. The following example: ``` { "startTime":"2019-08-01T01:00:00Z" "endTime":"2019-08-01T07:00:00Z" "recurrence":"FREQ=WEEKLY;BYDAY=TU,WE" } ``` would define a maintenance window between 01 and 07 hours UTC during each Tuesday and Wednesday.',
})

export type MaintenanceWindow = Schema.Schema.Type<typeof MaintenanceWindowSchema>

export const MasterAuthorizedNetworksConfigSchema = Schema.Struct({
  cidrBlocks: Schema.optionalKey(
    Schema.Array(CidrBlockSchema).annotate({
      description: 'Up to 50 external networks that could access Kubernetes master through HTTPS.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not master authorized networks feature is enabled.',
    }),
  ),
}).annotate({
  description:
    'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
})

export type MasterAuthorizedNetworksConfig = Schema.Schema.Type<
  typeof MasterAuthorizedNetworksConfigSchema
>

export const IPAllocationPolicySchema = Schema.Struct({
  clusterIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The IP address range used to allocate IP addresses to pods in the cluster. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true. Set to blank to have GKE choose a range with the default size. Set to /netmask (e.g. `/14`) to have GKE choose a range with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. Specify `cluster_secondary_range_name` or `cluster_ipv4_cidr_block` but not both.',
    }),
  ),
  clusterSecondaryRangeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The name of the cluster's secondary range used to allocate IP addresses to pods. Specify either `cluster_secondary_range_name` or `cluster_ipv4_cidr_block` but not both. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true.",
    }),
  ),
  servicesIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The IP address range of the services IP addresses in this cluster. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true. Set to blank to have GKE choose a range with the default size. Set to /netmask (e.g. `/14`) to have GKE choose a range with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. Specify `services_secondary_range_name` or `services_ipv4_cidr_block` but not both.',
    }),
  ),
  servicesSecondaryRangeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The name of the services' secondary range used to allocate IP addresses to the cluster. Specify either `services_secondary_range_name` or `services_ipv4_cidr_block` but not both. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true.",
    }),
  ),
  useIpAliases: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Whether or not to enable Alias IPs in the GKE cluster. If `true`, a VPC-native cluster is created. This field is only supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*. Environments in newer versions always use VPC-native GKE clusters.',
    }),
  ),
}).annotate({
  description: 'Configuration for controlling how IPs are allocated in the GKE cluster.',
})

export type IPAllocationPolicy = Schema.Schema.Type<typeof IPAllocationPolicySchema>

export const NodeConfigSchema = Schema.Struct({
  diskSizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The disk size in GB used for node VMs. Minimum size is 30GB. If unspecified, defaults to 100GB. Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }),
  ),
  enableIpMasqAgent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Deploys 'ip-masq-agent' daemon set in the GKE cluster and defines nonMasqueradeCIDRs equals to pod IP range so IP masquerading is used for all destination addresses, except between pods traffic. See: https://cloud.google.com/kubernetes-engine/docs/how-to/ip-masquerade-agent",
    }),
  ),
  ipAllocationPolicy: Schema.optionalKey(
    IPAllocationPolicySchema.annotate({
      description: 'Optional. The IPAllocationPolicy fields for the GKE cluster.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Compute Engine [zone](/compute/docs/regions-zones) in which to deploy the VMs used to run the Apache Airflow software, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/zones/{zoneId}". This `location` must belong to the enclosing environment\'s project and location. If both this field and `nodeConfig.machineType` are specified, `nodeConfig.machineType` must belong to this `location`; if both are unspecified, the service will pick a zone in the Compute Engine region corresponding to the Cloud Composer location, and propagate that choice to both fields. If only one field (`location` or `nodeConfig.machineType`) is specified, the location information from the specified field will be propagated to the unspecified field. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }),
  ),
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Compute Engine [machine type](/compute/docs/machine-types) used for cluster instances, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/zones/{zoneId}/machineTypes/{machineTypeId}". The `machineType` must belong to the enclosing environment\'s project and location. If both this field and `nodeConfig.location` are specified, this `machineType` must belong to the `nodeConfig.location`; if both are unspecified, the service will pick a zone in the Compute Engine region corresponding to the Cloud Composer location, and propagate that choice to both fields. If exactly one of this field and `nodeConfig.location` is specified, the location information from the specified field will be propagated to the unspecified field. The `machineTypeId` must not be a [shared-core machine type](/compute/docs/machine-types#sharedcore). If this field is unspecified, the `machineTypeId` defaults to "n1-standard-1". This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }),
  ),
  maxPodsPerNode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The maximum number of pods per node in the Cloud Composer GKE cluster. The value must be between 8 and 110 and it can be set only if the environment is VPC-native. The default value is 32. Values of this field will be propagated both to the `default-pool` node pool of the newly created GKE cluster, and to the default "Maximum Pods per Node" value which is used for newly created node pools if their value is not explicitly set during node pool creation. For more information, see [Optimizing IP address allocation] (https://cloud.google.com/kubernetes-engine/docs/how-to/flexible-pod-cidr). Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Compute Engine network to be used for machine communications, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/global/networks/{networkId}". If unspecified, the default network in the environment\'s project is used. If a [Custom Subnet Network](/vpc/docs/vpc#vpc_networks_and_subnets) is provided, `nodeConfig.subnetwork` must also be provided. For [Shared VPC](/vpc/docs/shared-vpc) subnetwork requirements, see `nodeConfig.subnetwork`.',
    }),
  ),
  oauthScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The set of Google API scopes to be made available on all node VMs. If `oauth_scopes` is empty, defaults to ["https://www.googleapis.com/auth/cloud-platform"]. Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Google Cloud Platform Service Account to be used by the workloads. If a service account is not specified, the "default" Compute Engine service account is used. Cannot be updated.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Compute Engine subnetwork to be used for machine communications, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/regions/{regionId}/subnetworks/{subnetworkId}" If a subnetwork is provided, `nodeConfig.network` must also be provided, and the subnetwork must belong to the enclosing environment\'s project and location.',
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The list of instance tags applied to all node VMs. Tags are used to identify valid sources or targets for network firewalls. Each tag within the list must comply with [RFC1035](https://www.ietf.org/rfc/rfc1035.txt). Cannot be updated.',
    }),
  ),
}).annotate({
  description:
    'The configuration information for the Kubernetes Engine nodes running the Apache Airflow software.',
})

export type NodeConfig = Schema.Schema.Type<typeof NodeConfigSchema>

export const NetworkingConfigSchema = Schema.Struct({
  connectionType: Schema.optionalKey(
    Schema.Literals([
      'CONNECTION_TYPE_UNSPECIFIED',
      'VPC_PEERING',
      'PRIVATE_SERVICE_CONNECT',
    ]).annotate({
      description:
        'Optional. Indicates the user requested specifc connection type between Tenant and Customer projects. You cannot set networking connection type in public IP environment.',
    }),
  ),
}).annotate({
  description: 'Configuration options for networking connections in the Composer 2 environment.',
})

export type NetworkingConfig = Schema.Schema.Type<typeof NetworkingConfigSchema>

export const PrivateClusterConfigSchema = Schema.Struct({
  enablePrivateEndpoint: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If `true`, access to the public endpoint of the GKE cluster is denied.',
    }),
  ),
  masterIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The CIDR block from which IPv4 range for GKE master will be reserved. If left blank, the default value of '172.16.0.0/23' is used.",
    }),
  ),
  masterIpv4ReservedRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The IP range in CIDR notation to use for the hosted master network. This range is used for assigning internal IP addresses to the cluster master or set of masters and to the internal load balancer virtual IP. This range must not overlap with any other ranges in use within the cluster's network.",
      readOnly: true,
    }),
  ),
}).annotate({
  description: 'Configuration options for the private GKE cluster in a Cloud Composer environment.',
})

export type PrivateClusterConfig = Schema.Schema.Type<typeof PrivateClusterConfigSchema>

export const PrivateEnvironmentConfigSchema = Schema.Struct({
  cloudComposerConnectionSubnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. When specified, the environment will use Private Service Connect instead of VPC peerings to connect to Cloud SQL in the Tenant Project, and the PSC endpoint in the Customer Project will use an IP address from this subnetwork.',
    }),
  ),
  cloudComposerNetworkIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The CIDR block from which IP range for Cloud Composer Network in tenant project will be reserved. Needs to be disjoint from private_cluster_config.master_ipv4_cidr_block and cloud_sql_ipv4_cidr_block. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
    }),
  ),
  cloudComposerNetworkIpv4ReservedRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The IP range reserved for the tenant project's Cloud Composer network. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.",
      readOnly: true,
    }),
  ),
  cloudSqlIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The CIDR block from which IP range in tenant project will be reserved for Cloud SQL. Needs to be disjoint from web_server_ipv4_cidr_block',
    }),
  ),
  enablePrivateEnvironment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. If `true`, a Private IP Cloud Composer environment is created. If this field is set to true, `IPAllocationPolicy.use_ip_aliases` must be set to true for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }),
  ),
  enablePrivatelyUsedPublicIps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. When enabled, IPs from public (non-RFC1918) ranges can be used for `IPAllocationPolicy.cluster_ipv4_cidr_block` and `IPAllocationPolicy.service_ipv4_cidr_block`.',
    }),
  ),
  networkingConfig: Schema.optionalKey(
    NetworkingConfigSchema.annotate({
      description:
        'Optional. Configuration for the network connections configuration in the environment.',
    }),
  ),
  privateClusterConfig: Schema.optionalKey(
    PrivateClusterConfigSchema.annotate({
      description:
        'Optional. Configuration for the private GKE cluster for a Private IP Cloud Composer environment.',
    }),
  ),
  webServerIpv4CidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The CIDR block from which IP range for web server will be reserved. Needs to be disjoint from private_cluster_config.master_ipv4_cidr_block and cloud_sql_ipv4_cidr_block. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }),
  ),
  webServerIpv4ReservedRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The IP range reserved for the tenant project's App Engine VMs. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'The configuration information for configuring a Private IP Cloud Composer environment.',
})

export type PrivateEnvironmentConfig = Schema.Schema.Type<typeof PrivateEnvironmentConfigSchema>

export const ScheduledSnapshotsConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Optional. Whether scheduled snapshots creation is enabled.',
    }),
  ),
  snapshotCreationSchedule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The cron expression representing the time when snapshots creation mechanism runs. This field is subject to additional validation around frequency of execution.',
    }),
  ),
  snapshotLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The Cloud Storage location for storing automatically created snapshots.',
    }),
  ),
  timeZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Time zone that sets the context to interpret snapshot_creation_schedule.',
    }),
  ),
}).annotate({ description: 'The configuration for scheduled snapshot creation mechanism.' })

export type ScheduledSnapshotsConfig = Schema.Schema.Type<typeof ScheduledSnapshotsConfigSchema>

export const RecoveryConfigSchema = Schema.Struct({
  scheduledSnapshotsConfig: Schema.optionalKey(
    ScheduledSnapshotsConfigSchema.annotate({
      description: 'Optional. The configuration for scheduled snapshot creation mechanism.',
    }),
  ),
}).annotate({ description: 'The Recovery settings of an environment.' })

export type RecoveryConfig = Schema.Schema.Type<typeof RecoveryConfigSchema>

export const SoftwareConfigSchema = Schema.Struct({
  airflowConfigOverrides: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Apache Airflow configuration properties to override. Property keys contain the section and property names, separated by a hyphen, for example "core-dags_are_paused_at_creation". Section names must not contain hyphens ("-"), opening square brackets ("["), or closing square brackets ("]"). The property name must not be empty and must not contain an equals sign ("=") or semicolon (";"). Section and property names must not contain a period ("."). Apache Airflow configuration property names must be written in [snake_case](https://en.wikipedia.org/wiki/Snake_case). Property values can contain any character, and can be written in any lower/upper case format. Certain Apache Airflow configuration property values are [blocked](/composer/docs/concepts/airflow-configurations), and cannot be overridden.',
    }),
  ),
  cloudDataLineageIntegration: Schema.optionalKey(
    CloudDataLineageIntegrationSchema.annotate({
      description: 'Optional. The configuration for Cloud Data Lineage integration.',
    }),
  ),
  envVariables: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Additional environment variables to provide to the Apache Airflow scheduler, worker, and webserver processes. Environment variable names must match the regular expression `a-zA-Z_*`. They cannot specify Apache Airflow software configuration overrides (they cannot match the regular expression `AIRFLOW__[A-Z0-9_]+__[A-Z0-9_]+`), and they cannot match any of the following reserved names: * `AIRFLOW_HOME` * `C_FORCE_ROOT` * `CONTAINER_NAME` * `DAGS_FOLDER` * `GCP_PROJECT` * `GCS_BUCKET` * `GKE_CLUSTER_NAME` * `SQL_DATABASE` * `SQL_INSTANCE` * `SQL_PASSWORD` * `SQL_PROJECT` * `SQL_REGION` * `SQL_USER`',
    }),
  ),
  imageVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of the software running in the environment. This encapsulates both the version of Cloud Composer functionality and the version of Apache Airflow. It must match the regular expression `composer-([0-9]+(\\.[0-9]+\\.[0-9]+(-preview\\.[0-9]+)?)?|latest)-airflow-([0-9]+(\\.[0-9]+(\\.[0-9]+)?)?)`. When used as input, the server also checks if the provided version is supported and denies the request for an unsupported version. The Cloud Composer portion of the image version is a full [semantic version](https://semver.org), or an alias in the form of major version number or `latest`. When an alias is provided, the server replaces it with the current Cloud Composer version that satisfies the alias. The Apache Airflow portion of the image version is a full semantic version that points to one of the supported Apache Airflow versions, or an alias in the form of only major or major.minor versions specified. When an alias is provided, the server replaces it with the latest Apache Airflow version that satisfies the alias and is supported in the given Cloud Composer version. In all cases, the resolved image version is stored in the same field. See also [version list](/composer/docs/concepts/versioning/composer-versions) and [versioning overview](/composer/docs/concepts/versioning/composer-versioning-overview).',
    }),
  ),
  pypiPackages: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Custom Python Package Index (PyPI) packages to be installed in the environment. Keys refer to the lowercase package name such as "numpy" and values are the lowercase extras and version specifier such as "==1.12.0", "[devel,gcp_api]", or "[devel]>=1.8.2, <1.9.2". To specify a package without pinning it to a version specifier, use the empty string as the value.',
    }),
  ),
  pythonVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. The major version of Python used to run the Apache Airflow scheduler, worker, and webserver processes. Can be set to '2' or '3'. If not specified, the default is '3'. Cannot be updated. This field is only supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*. Environments in newer versions always use Python major version 3.",
    }),
  ),
  schedulerCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of schedulers for Airflow. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-2.*.*.',
    }),
  ),
}).annotate({
  description: 'Specifies the selection and configuration of software inside the environment.',
})

export type SoftwareConfig = Schema.Schema.Type<typeof SoftwareConfigSchema>

export const WebServerConfigSchema = Schema.Struct({
  machineType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Machine type on which Airflow web server is running. It has to be one of: composer-n1-webserver-2, composer-n1-webserver-4 or composer-n1-webserver-8. If not specified, composer-n1-webserver-2 will be used. Value custom is returned only in response, if Airflow web server parameters were manually changed to a non-standard values.',
    }),
  ),
}).annotate({
  description:
    'The configuration settings for the Airflow web server App Engine instance. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
})

export type WebServerConfig = Schema.Schema.Type<typeof WebServerConfigSchema>

export const WebServerNetworkAccessControlSchema = Schema.Struct({
  allowedIpRanges: Schema.optionalKey(
    Schema.Array(AllowedIpRangeSchema).annotate({
      description: 'A collection of allowed IP ranges with descriptions.',
    }),
  ),
}).annotate({ description: 'Network-level access control policy for the Airflow web server.' })

export type WebServerNetworkAccessControl = Schema.Schema.Type<
  typeof WebServerNetworkAccessControlSchema
>

export const SchedulerResourceSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. The number of schedulers.',
    }),
  ),
  cpu: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Optional. CPU request and limit for a single Airflow scheduler replica.',
    }),
  ),
  memoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Optional. Memory (GB) request and limit for a single Airflow scheduler replica.',
    }),
  ),
  storageGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Optional. Storage (GB) request and limit for a single Airflow scheduler replica.',
    }),
  ),
}).annotate({ description: 'Configuration for resources used by Airflow schedulers.' })

export type SchedulerResource = Schema.Schema.Type<typeof SchedulerResourceSchema>

export const TriggererResourceSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. The number of triggerers.',
    }),
  ),
  cpu: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Optional. CPU request and limit for a single Airflow triggerer replica.',
    }),
  ),
  memoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description:
        'Optional. Memory (GB) request and limit for a single Airflow triggerer replica.',
    }),
  ),
}).annotate({ description: 'Configuration for resources used by Airflow triggerers.' })

export type TriggererResource = Schema.Schema.Type<typeof TriggererResourceSchema>

export const WebServerResourceSchema = Schema.Struct({
  cpu: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. CPU request and limit for Airflow web server.' }),
  ),
  memoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. Memory (GB) request and limit for Airflow web server.' }),
  ),
  storageGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Optional. Storage (GB) request and limit for Airflow web server.' }),
  ),
}).annotate({ description: 'Configuration for resources used by Airflow web server.' })

export type WebServerResource = Schema.Schema.Type<typeof WebServerResourceSchema>

export const WorkerResourceSchema = Schema.Struct({
  cpu: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Optional. CPU request and limit for a single Airflow worker replica.',
    }),
  ),
  maxCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Maximum number of workers for autoscaling.',
    }),
  ),
  memoryGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Optional. Memory (GB) request and limit for a single Airflow worker replica.',
    }),
  ),
  minCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Minimum number of workers for autoscaling.',
    }),
  ),
  storageGb: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({
      description: 'Optional. Storage (GB) request and limit for a single Airflow worker replica.',
    }),
  ),
}).annotate({ description: 'Configuration for resources used by Airflow workers.' })

export type WorkerResource = Schema.Schema.Type<typeof WorkerResourceSchema>

export const WorkloadsConfigSchema = Schema.Struct({
  scheduler: Schema.optionalKey(
    SchedulerResourceSchema.annotate({
      description: 'Optional. Resources used by Airflow schedulers.',
    }),
  ),
  triggerer: Schema.optionalKey(
    TriggererResourceSchema.annotate({
      description: 'Optional. Resources used by Airflow triggerers.',
    }),
  ),
  webServer: Schema.optionalKey(
    WebServerResourceSchema.annotate({
      description: 'Optional. Resources used by Airflow web server.',
    }),
  ),
  worker: Schema.optionalKey(
    WorkerResourceSchema.annotate({ description: 'Optional. Resources used by Airflow workers.' }),
  ),
}).annotate({
  description:
    'The Kubernetes workloads configuration for GKE cluster associated with the Cloud Composer environment. Supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
})

export type WorkloadsConfig = Schema.Schema.Type<typeof WorkloadsConfigSchema>

export const EnvironmentConfigSchema = Schema.Struct({
  airflowByoidUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The 'bring your own identity' variant of the URI of the Apache Airflow Web UI hosted within this environment, to be accessed with external identities using workforce identity federation (see [Access environments with workforce identity federation](/composer/docs/composer-2/access-environments-with-workforce-identity-federation)).",
      readOnly: true,
    }),
  ),
  airflowUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The URI of the Apache Airflow Web UI hosted within this environment (see [Airflow web interface](/composer/docs/how-to/accessing/airflow-web-interface)).',
      readOnly: true,
    }),
  ),
  dagGcsPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The Cloud Storage prefix of the DAGs for this environment. Although Cloud Storage objects reside in a flat namespace, a hierarchical file tree can be simulated using "/"-delimited object name prefixes. DAG objects for this environment reside in a simulated directory with the given prefix.',
      readOnly: true,
    }),
  ),
  databaseConfig: Schema.optionalKey(
    DatabaseConfigSchema.annotate({
      description:
        'Optional. The configuration settings for Cloud SQL instance used internally by Apache Airflow software.',
    }),
  ),
  encryptionConfig: Schema.optionalKey(
    EncryptionConfigSchema.annotate({
      description:
        'Optional. The encryption options for the Cloud Composer environment and its dependencies. Cannot be updated.',
    }),
  ),
  environmentSize: Schema.optionalKey(
    Schema.Literals([
      'ENVIRONMENT_SIZE_UNSPECIFIED',
      'ENVIRONMENT_SIZE_SMALL',
      'ENVIRONMENT_SIZE_MEDIUM',
      'ENVIRONMENT_SIZE_LARGE',
    ]).annotate({
      description:
        'Optional. The size of the Cloud Composer environment. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
    }),
  ),
  gkeCluster: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The Kubernetes Engine cluster used to run this environment.',
      readOnly: true,
    }),
  ),
  maintenanceWindow: Schema.optionalKey(
    MaintenanceWindowSchema.annotate({
      description:
        'Optional. The maintenance window is the period when Cloud Composer components may undergo maintenance. It is defined so that maintenance is not executed during peak hours or critical time periods. The system will not be under maintenance for every occurrence of this window, but when maintenance is planned, it will be scheduled during the window. The maintenance window period must encompass at least 12 hours per week. This may be split into multiple chunks, each with a size of at least 4 hours. If this value is omitted, Cloud Composer components may be subject to maintenance at any time.',
    }),
  ),
  masterAuthorizedNetworksConfig: Schema.optionalKey(
    MasterAuthorizedNetworksConfigSchema.annotate({
      description:
        'Optional. The configuration options for GKE cluster master authorized networks. By default master authorized networks feature is: - in case of private environment: enabled with no external networks allowlisted. - in case of public environment: disabled.',
    }),
  ),
  nodeConfig: Schema.optionalKey(
    NodeConfigSchema.annotate({
      description: 'The configuration used for the Kubernetes Engine cluster.',
    }),
  ),
  nodeCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of nodes in the Kubernetes Engine cluster that will be used to run this environment. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }),
  ),
  privateEnvironmentConfig: Schema.optionalKey(
    PrivateEnvironmentConfigSchema.annotate({
      description: 'The configuration used for the Private IP Cloud Composer environment.',
    }),
  ),
  recoveryConfig: Schema.optionalKey(
    RecoveryConfigSchema.annotate({
      description:
        'Optional. The Recovery settings configuration of an environment. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
    }),
  ),
  softwareConfig: Schema.optionalKey(
    SoftwareConfigSchema.annotate({
      description: 'The configuration settings for software inside the environment.',
    }),
  ),
  webServerConfig: Schema.optionalKey(
    WebServerConfigSchema.annotate({
      description:
        'Optional. The configuration settings for the Airflow web server App Engine instance. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }),
  ),
  webServerNetworkAccessControl: Schema.optionalKey(
    WebServerNetworkAccessControlSchema.annotate({
      description:
        'Optional. The network-level access control policy for the Airflow web server. If unspecified, no network-level access restrictions will be applied.',
    }),
  ),
  workloadsConfig: Schema.optionalKey(
    WorkloadsConfigSchema.annotate({
      description:
        'Optional. The workloads configuration settings for the GKE cluster associated with the Cloud Composer environment. The GKE cluster runs Airflow scheduler, web server and workers workloads. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
    }),
  ),
}).annotate({ description: 'Configuration information for an environment.' })

export type EnvironmentConfig = Schema.Schema.Type<typeof EnvironmentConfigSchema>

export const EnvironmentSchema = Schema.Struct({
  config: Schema.optionalKey(
    EnvironmentConfigSchema.annotate({
      description: 'Configuration parameters for this environment.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which this environment was created.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. User-defined labels for this environment. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the environment, in the form: "projects/{projectId}/locations/{locationId}/environments/{environmentId}" EnvironmentId must start with a lowercase letter followed by up to 63 lowercase letters, numbers, or hyphens, and cannot end with a hyphen.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATING',
      'RUNNING',
      'UPDATING',
      'DELETING',
      'ERROR',
    ]).annotate({ description: 'The current state of the environment.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which this environment was last modified.',
      readOnly: true,
    }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The UUID (Universally Unique IDentifier) associated with this environment. This value is generated when the environment is created.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An environment for running orchestration tasks.' })

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const ExecuteAirflowCommandResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message. Empty if there was no error.' }),
  ),
  executionId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the command execution for polling.' }),
  ),
  pod: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the pod where the command is executed.' }),
  ),
  podNamespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The namespace of the pod where the command is executed.',
    }),
  ),
}).annotate({ description: 'Response to ExecuteAirflowCommandRequest.' })

export type ExecuteAirflowCommandResponse = Schema.Schema.Type<
  typeof ExecuteAirflowCommandResponseSchema
>

export const ExitInfoSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Error message. Empty if there was no error.' }),
  ),
  exitCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The exit code from the command execution.',
    }),
  ),
}).annotate({ description: 'Information about how a command ended.' })

export type ExitInfo = Schema.Schema.Type<typeof ExitInfoSchema>

export const ImageVersionSchema = Schema.Struct({
  creationDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether it is impossible to create an environment with the image version.',
    }),
  ),
  imageVersionId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The string identifier of the ImageVersion, in the form: "composer-x.y.z-airflow-a.b.c"',
    }),
  ),
  isDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether this is the default ImageVersion used by Composer during environment creation if no input ImageVersion is specified.',
    }),
  ),
  releaseDate: Schema.optionalKey(
    DateSchema.annotate({ description: 'The date of the version release.' }),
  ),
  supportedPythonVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'supported python versions' }),
  ),
  upgradeDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether it is impossible to upgrade an environment running with the image version.',
    }),
  ),
}).annotate({ description: 'Image Version information' })

export type ImageVersion = Schema.Schema.Type<typeof ImageVersionSchema>

export const LineSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Text content of the log line.' }),
  ),
  lineNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Number of the line.' }),
  ),
}).annotate({ description: 'Contains information about a single line from logs.' })

export type Line = Schema.Schema.Type<typeof LineSchema>

export const ListEnvironmentsResponseSchema = Schema.Struct({
  environments: Schema.optionalKey(
    Schema.Array(EnvironmentSchema).annotate({
      description: 'The list of environments returned by a ListEnvironmentsRequest.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The page token used to query for the next page if one exists.',
    }),
  ),
}).annotate({ description: 'The environments in a project and location.' })

export type ListEnvironmentsResponse = Schema.Schema.Type<typeof ListEnvironmentsResponseSchema>

export const ListImageVersionsResponseSchema = Schema.Struct({
  imageVersions: Schema.optionalKey(
    Schema.Array(ImageVersionSchema).annotate({
      description: 'The list of supported ImageVersions in a location.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The page token used to query for the next page if one exists.',
    }),
  ),
}).annotate({ description: 'The ImageVersions in a project and location.' })

export type ListImageVersionsResponse = Schema.Schema.Type<typeof ListImageVersionsResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const LoadSnapshotRequestSchema = Schema.Struct({
  skipAirflowOverridesSetting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not to skip setting Airflow overrides when loading the environment's state.",
    }),
  ),
  skipEnvironmentVariablesSetting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not to skip setting environment variables when loading the environment's state.",
    }),
  ),
  skipGcsDataCopying: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not to skip copying Cloud Storage data when loading the environment's state.",
    }),
  ),
  skipPypiPackagesInstallation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether or not to skip installing Pypi packages when loading the environment's state.",
    }),
  ),
  snapshotPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A Cloud Storage path to a snapshot to load, e.g.: "gs://my-bucket/snapshots/project_location_environment_timestamp".',
    }),
  ),
}).annotate({ description: 'Request to load a snapshot into a Cloud Composer environment.' })

export type LoadSnapshotRequest = Schema.Schema.Type<typeof LoadSnapshotRequestSchema>

export const LoadSnapshotResponseSchema = Schema.Struct({}).annotate({
  description: 'Response to LoadSnapshotRequest.',
})

export type LoadSnapshotResponse = Schema.Schema.Type<typeof LoadSnapshotResponseSchema>

export const OperationMetadataSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the operation was submitted to the server.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when the operation terminated, regardless of its success. This field is unset if the operation is still ongoing.',
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'CREATE',
      'DELETE',
      'UPDATE',
      'CHECK',
      'SAVE_SNAPSHOT',
      'LOAD_SNAPSHOT',
    ]).annotate({ description: 'Output only. The type of operation being performed.' }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The resource being operated on, as a [relative resource name]( /apis/design/resource_names#relative_resource_name).',
    }),
  ),
  resourceUuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The UUID of the resource being operated on.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCESSFUL', 'FAILED']).annotate({
      description: 'Output only. The current operation state.',
    }),
  ),
}).annotate({ description: 'Metadata describing an operation.' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const PollAirflowCommandResponseSchema = Schema.Struct({
  exitInfo: Schema.optionalKey(
    ExitInfoSchema.annotate({ description: 'The result exit status of the command.' }),
  ),
  output: Schema.optionalKey(
    Schema.Array(LineSchema).annotate({
      description:
        'Output from the command execution. It may not contain the full output and the caller may need to poll for more lines.',
    }),
  ),
  outputEnd: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the command execution has finished and there is no more output.',
    }),
  ),
}).annotate({ description: 'Response to PollAirflowCommandRequest.' })

export type PollAirflowCommandResponse = Schema.Schema.Type<typeof PollAirflowCommandResponseSchema>

export const RestartWebServerRequestSchema = Schema.Struct({}).annotate({
  description: 'Restart Airflow web server.',
})

export type RestartWebServerRequest = Schema.Schema.Type<typeof RestartWebServerRequestSchema>

export const SaveSnapshotRequestSchema = Schema.Struct({
  snapshotLocation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Location in a Cloud Storage where the snapshot is going to be stored, e.g.: "gs://my-bucket/snapshots".',
    }),
  ),
}).annotate({ description: 'Request to create a snapshot of a Cloud Composer environment.' })

export type SaveSnapshotRequest = Schema.Schema.Type<typeof SaveSnapshotRequestSchema>

export const SaveSnapshotResponseSchema = Schema.Struct({
  snapshotPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The fully-resolved Cloud Storage path of the created snapshot, e.g.: "gs://my-bucket/snapshots/project_location_environment_timestamp". This field is populated only if the snapshot creation was successful.',
    }),
  ),
}).annotate({ description: 'Response to SaveSnapshotRequest.' })

export type SaveSnapshotResponse = Schema.Schema.Type<typeof SaveSnapshotResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ environment: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CheckUpgradeRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1EnvironmentLoadSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environment: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(LoadSnapshotRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1beta1EnvironmentSaveSnapshotHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ environment: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SaveSnapshotRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1beta1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EnvironmentSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV1beta1NameRestartWebServerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(RestartWebServerRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListEnvironmentsResponseSchema),
})

export const postV1beta1ParentEnvironmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EnvironmentSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1beta1ParentImageVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includePastReleases: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListImageVersionsResponseSchema),
})
