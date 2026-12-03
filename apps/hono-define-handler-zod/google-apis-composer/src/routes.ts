import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AllowedIpRangeSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Optional. User-provided description. It must contain at most 300 characters.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'IP address or range, defined using CIDR notation, of requests that this rule applies to. Examples: `192.168.1.1` or `192.168.0.0/16` or `2001:db8::/32` or `2001:0db8:0000:0042:0000:8a2e:0370:7334`. IP range prefixes should be properly truncated. For example, `1.2.3.4/24` should be truncated to `1.2.3.0/24`. Similarly, for IPv6, `2001:db8::1/32` should be truncated to `2001:db8::/32`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Allowed IP range with user-provided description.' })

export type AllowedIpRange = z.infer<typeof AllowedIpRangeSchema>

export const CheckUpgradeRequestSchema = z
  .object({
    imageVersion: z
      .string()
      .meta({
        description:
          'The version of the software running in the environment. This encapsulates both the version of Cloud Composer functionality and the version of Apache Airflow. It must match the regular expression `composer-([0-9]+(\\.[0-9]+\\.[0-9]+(-preview\\.[0-9]+)?)?|latest)-airflow-([0-9]+(\\.[0-9]+(\\.[0-9]+)?)?)`. When used as input, the server also checks if the provided version is supported and denies the request for an unsupported version. The Cloud Composer portion of the image version is a full [semantic version](https://semver.org), or an alias in the form of major version number or `latest`. When an alias is provided, the server replaces it with the current Cloud Composer version that satisfies the alias. The Apache Airflow portion of the image version is a full semantic version that points to one of the supported Apache Airflow versions, or an alias in the form of only major or major.minor versions specified. When an alias is provided, the server replaces it with the latest Apache Airflow version that satisfies the alias and is supported in the given Cloud Composer version. In all cases, the resolved image version is stored in the same field. See also [version list](/composer/docs/concepts/versioning/composer-versions) and [versioning overview](/composer/docs/concepts/versioning/composer-versioning-overview).',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to check whether image upgrade will succeed.' })

export type CheckUpgradeRequest = z.infer<typeof CheckUpgradeRequestSchema>

export const CheckUpgradeResponseSchema = z
  .object({
    buildLogUri: z
      .string()
      .meta({
        description: 'Output only. Url for a docker build log of an upgraded image.',
        readOnly: true,
      })
      .exactOptional(),
    containsPypiModulesConflict: z
      .enum(['CONFLICT_RESULT_UNSPECIFIED', 'CONFLICT', 'NO_CONFLICT'])
      .meta({
        description: 'Output only. Whether build has succeeded or failed on modules conflicts.',
        readOnly: true,
      })
      .exactOptional(),
    imageVersion: z
      .string()
      .meta({ description: 'Composer image for which the build was happening.' })
      .exactOptional(),
    pypiConflictBuildLogExtract: z
      .string()
      .meta({
        description:
          'Output only. Extract from a docker image build log containing information about pypi modules conflicts.',
        readOnly: true,
      })
      .exactOptional(),
    pypiDependencies: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Pypi dependencies specified in the environment configuration, at the time when the build was triggered.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Message containing information about the result of an upgrade check operation.',
  })

export type CheckUpgradeResponse = z.infer<typeof CheckUpgradeResponseSchema>

export const CidrBlockSchema = z
  .object({
    cidrBlock: z
      .string()
      .meta({ description: 'CIDR block that must be specified in CIDR notation.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'User-defined name that identifies the CIDR block.' })
      .exactOptional(),
  })
  .meta({ description: 'CIDR block with an optional name.' })

export type CidrBlock = z.infer<typeof CidrBlockSchema>

export const CloudDataLineageIntegrationSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Optional. Whether or not Cloud Data Lineage integration is enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for Cloud Data Lineage integration.' })

export type CloudDataLineageIntegration = z.infer<typeof CloudDataLineageIntegrationSchema>

export const DatabaseConfigSchema = z
  .object({
    machineType: z
      .string()
      .meta({
        description:
          'Optional. Cloud SQL machine type used by Airflow database. It has to be one of: db-n1-standard-2, db-n1-standard-4, db-n1-standard-8 or db-n1-standard-16. If not specified, db-n1-standard-2 will be used. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration of Cloud SQL instance that is used by the Apache Airflow software.',
  })

export type DatabaseConfig = z.infer<typeof DatabaseConfigSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const EncryptionConfigSchema = z
  .object({
    kmsKeyName: z
      .string()
      .meta({
        description:
          "Optional. Customer-managed Encryption Key available through Google's Key Management Service. Cannot be updated. If not specified, Google-managed key will be used.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The encryption options for the Cloud Composer environment and its dependencies. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
  })

export type EncryptionConfig = z.infer<typeof EncryptionConfigSchema>

export const MaintenanceWindowSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Required. Maintenance window end time. It is used only to calculate the duration of the maintenance window. The value for end_time must be in the future, relative to `start_time`.',
      })
      .exactOptional(),
    recurrence: z
      .string()
      .meta({
        description:
          'Required. Maintenance window recurrence. Format is a subset of [RFC-5545](https://tools.ietf.org/html/rfc5545) `RRULE`. The only allowed values for `FREQ` field are `FREQ=DAILY` and `FREQ=WEEKLY;BYDAY=...` Example values: `FREQ=WEEKLY;BYDAY=TU,WE`, `FREQ=DAILY`.',
      })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description: 'Required. Start time of the first recurrence of the maintenance window.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration settings for Cloud Composer maintenance window. The following example: ``` { "startTime":"2019-08-01T01:00:00Z" "endTime":"2019-08-01T07:00:00Z" "recurrence":"FREQ=WEEKLY;BYDAY=TU,WE" } ``` would define a maintenance window between 01 and 07 hours UTC during each Tuesday and Wednesday.',
  })

export type MaintenanceWindow = z.infer<typeof MaintenanceWindowSchema>

export const MasterAuthorizedNetworksConfigSchema = z
  .object({
    cidrBlocks: z
      .array(CidrBlockSchema)
      .meta({
        description:
          'Up to 50 external networks that could access Kubernetes master through HTTPS.',
      })
      .exactOptional(),
    enabled: z
      .boolean()
      .meta({ description: 'Whether or not master authorized networks feature is enabled.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
  })

export type MasterAuthorizedNetworksConfig = z.infer<typeof MasterAuthorizedNetworksConfigSchema>

export const IPAllocationPolicySchema = z
  .object({
    clusterIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'Optional. The IP address range used to allocate IP addresses to pods in the cluster. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true. Set to blank to have GKE choose a range with the default size. Set to /netmask (e.g. `/14`) to have GKE choose a range with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. Specify `cluster_secondary_range_name` or `cluster_ipv4_cidr_block` but not both.',
      })
      .exactOptional(),
    clusterSecondaryRangeName: z
      .string()
      .meta({
        description:
          "Optional. The name of the cluster's secondary range used to allocate IP addresses to pods. Specify either `cluster_secondary_range_name` or `cluster_ipv4_cidr_block` but not both. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true.",
      })
      .exactOptional(),
    servicesIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'Optional. The IP address range of the services IP addresses in this cluster. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true. Set to blank to have GKE choose a range with the default size. Set to /netmask (e.g. `/14`) to have GKE choose a range with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. Specify `services_secondary_range_name` or `services_ipv4_cidr_block` but not both.',
      })
      .exactOptional(),
    servicesSecondaryRangeName: z
      .string()
      .meta({
        description:
          "Optional. The name of the services' secondary range used to allocate IP addresses to the cluster. Specify either `services_secondary_range_name` or `services_ipv4_cidr_block` but not both. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true.",
      })
      .exactOptional(),
    useIpAliases: z
      .boolean()
      .meta({
        description:
          'Optional. Whether or not to enable Alias IPs in the GKE cluster. If `true`, a VPC-native cluster is created. This field is only supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*. Environments in newer versions always use VPC-native GKE clusters.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for controlling how IPs are allocated in the GKE cluster.' })

export type IPAllocationPolicy = z.infer<typeof IPAllocationPolicySchema>

export const NodeConfigSchema = z
  .object({
    diskSizeGb: z
      .int32()
      .meta({
        description:
          'Optional. The disk size in GB used for node VMs. Minimum size is 30GB. If unspecified, defaults to 100GB. Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      })
      .exactOptional(),
    enableIpMasqAgent: z
      .boolean()
      .meta({
        description:
          "Optional. Deploys 'ip-masq-agent' daemon set in the GKE cluster and defines nonMasqueradeCIDRs equals to pod IP range so IP masquerading is used for all destination addresses, except between pods traffic. See: https://cloud.google.com/kubernetes-engine/docs/how-to/ip-masquerade-agent",
      })
      .exactOptional(),
    ipAllocationPolicy: IPAllocationPolicySchema.meta({
      description: 'Optional. The IPAllocationPolicy fields for the GKE cluster.',
    }).exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. The Compute Engine [zone](/compute/docs/regions-zones) in which to deploy the VMs used to run the Apache Airflow software, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/zones/{zoneId}". This `location` must belong to the enclosing environment\'s project and location. If both this field and `nodeConfig.machineType` are specified, `nodeConfig.machineType` must belong to this `location`; if both are unspecified, the service will pick a zone in the Compute Engine region corresponding to the Cloud Composer location, and propagate that choice to both fields. If only one field (`location` or `nodeConfig.machineType`) is specified, the location information from the specified field will be propagated to the unspecified field. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description:
          'Optional. The Compute Engine [machine type](/compute/docs/machine-types) used for cluster instances, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/zones/{zoneId}/machineTypes/{machineTypeId}". The `machineType` must belong to the enclosing environment\'s project and location. If both this field and `nodeConfig.location` are specified, this `machineType` must belong to the `nodeConfig.location`; if both are unspecified, the service will pick a zone in the Compute Engine region corresponding to the Cloud Composer location, and propagate that choice to both fields. If exactly one of this field and `nodeConfig.location` is specified, the location information from the specified field will be propagated to the unspecified field. The `machineTypeId` must not be a [shared-core machine type](/compute/docs/machine-types#sharedcore). If this field is unspecified, the `machineTypeId` defaults to "n1-standard-1". This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      })
      .exactOptional(),
    maxPodsPerNode: z
      .int32()
      .meta({
        description:
          'Optional. The maximum number of pods per node in the Cloud Composer GKE cluster. The value must be between 8 and 110 and it can be set only if the environment is VPC-native. The default value is 32. Values of this field will be propagated both to the `default-pool` node pool of the newly created GKE cluster, and to the default "Maximum Pods per Node" value which is used for newly created node pools if their value is not explicitly set during node pool creation. For more information, see [Optimizing IP address allocation] (https://cloud.google.com/kubernetes-engine/docs/how-to/flexible-pod-cidr). Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'Optional. The Compute Engine network to be used for machine communications, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/global/networks/{networkId}". If unspecified, the default network in the environment\'s project is used. If a [Custom Subnet Network](/vpc/docs/vpc#vpc_networks_and_subnets) is provided, `nodeConfig.subnetwork` must also be provided. For [Shared VPC](/vpc/docs/shared-vpc) subnetwork requirements, see `nodeConfig.subnetwork`.',
      })
      .exactOptional(),
    oauthScopes: z
      .array(z.string())
      .meta({
        description:
          'Optional. The set of Google API scopes to be made available on all node VMs. If `oauth_scopes` is empty, defaults to ["https://www.googleapis.com/auth/cloud-platform"]. Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Optional. The Google Cloud Platform Service Account to be used by the workloads. If a service account is not specified, the "default" Compute Engine service account is used. Cannot be updated.',
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'Optional. The Compute Engine subnetwork to be used for machine communications, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/regions/{regionId}/subnetworks/{subnetworkId}" If a subnetwork is provided, `nodeConfig.network` must also be provided, and the subnetwork must belong to the enclosing environment\'s project and location.',
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Optional. The list of instance tags applied to all node VMs. Tags are used to identify valid sources or targets for network firewalls. Each tag within the list must comply with [RFC1035](https://www.ietf.org/rfc/rfc1035.txt). Cannot be updated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration information for the Kubernetes Engine nodes running the Apache Airflow software.',
  })

export type NodeConfig = z.infer<typeof NodeConfigSchema>

export const NetworkingConfigSchema = z
  .object({
    connectionType: z
      .enum(['CONNECTION_TYPE_UNSPECIFIED', 'VPC_PEERING', 'PRIVATE_SERVICE_CONNECT'])
      .meta({
        description:
          'Optional. Indicates the user requested specifc connection type between Tenant and Customer projects. You cannot set networking connection type in public IP environment.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Configuration options for networking connections in the Composer 2 environment.',
  })

export type NetworkingConfig = z.infer<typeof NetworkingConfigSchema>

export const PrivateClusterConfigSchema = z
  .object({
    enablePrivateEndpoint: z
      .boolean()
      .meta({
        description:
          'Optional. If `true`, access to the public endpoint of the GKE cluster is denied.',
      })
      .exactOptional(),
    masterIpv4CidrBlock: z
      .string()
      .meta({
        description:
          "Optional. The CIDR block from which IPv4 range for GKE master will be reserved. If left blank, the default value of '172.16.0.0/23' is used.",
      })
      .exactOptional(),
    masterIpv4ReservedRange: z
      .string()
      .meta({
        description:
          "Output only. The IP range in CIDR notation to use for the hosted master network. This range is used for assigning internal IP addresses to the cluster master or set of masters and to the internal load balancer virtual IP. This range must not overlap with any other ranges in use within the cluster's network.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration options for the private GKE cluster in a Cloud Composer environment.',
  })

export type PrivateClusterConfig = z.infer<typeof PrivateClusterConfigSchema>

export const PrivateEnvironmentConfigSchema = z
  .object({
    cloudComposerConnectionSubnetwork: z
      .string()
      .meta({
        description:
          'Optional. When specified, the environment will use Private Service Connect instead of VPC peerings to connect to Cloud SQL in the Tenant Project, and the PSC endpoint in the Customer Project will use an IP address from this subnetwork.',
      })
      .exactOptional(),
    cloudComposerNetworkIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'Optional. The CIDR block from which IP range for Cloud Composer Network in tenant project will be reserved. Needs to be disjoint from private_cluster_config.master_ipv4_cidr_block and cloud_sql_ipv4_cidr_block. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
      })
      .exactOptional(),
    cloudComposerNetworkIpv4ReservedRange: z
      .string()
      .meta({
        description:
          "Output only. The IP range reserved for the tenant project's Cloud Composer network. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.",
        readOnly: true,
      })
      .exactOptional(),
    cloudSqlIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'Optional. The CIDR block from which IP range in tenant project will be reserved for Cloud SQL. Needs to be disjoint from web_server_ipv4_cidr_block',
      })
      .exactOptional(),
    enablePrivateEnvironment: z
      .boolean()
      .meta({
        description:
          'Optional. If `true`, a Private IP Cloud Composer environment is created. If this field is set to true, `IPAllocationPolicy.use_ip_aliases` must be set to true for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      })
      .exactOptional(),
    enablePrivatelyUsedPublicIps: z
      .boolean()
      .meta({
        description:
          'Optional. When enabled, IPs from public (non-RFC1918) ranges can be used for `IPAllocationPolicy.cluster_ipv4_cidr_block` and `IPAllocationPolicy.service_ipv4_cidr_block`.',
      })
      .exactOptional(),
    networkingConfig: NetworkingConfigSchema.meta({
      description:
        'Optional. Configuration for the network connections configuration in the environment.',
    }).exactOptional(),
    privateClusterConfig: PrivateClusterConfigSchema.meta({
      description:
        'Optional. Configuration for the private GKE cluster for a Private IP Cloud Composer environment.',
    }).exactOptional(),
    webServerIpv4CidrBlock: z
      .string()
      .meta({
        description:
          'Optional. The CIDR block from which IP range for web server will be reserved. Needs to be disjoint from private_cluster_config.master_ipv4_cidr_block and cloud_sql_ipv4_cidr_block. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      })
      .exactOptional(),
    webServerIpv4ReservedRange: z
      .string()
      .meta({
        description:
          "Output only. The IP range reserved for the tenant project's App Engine VMs. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration information for configuring a Private IP Cloud Composer environment.',
  })

export type PrivateEnvironmentConfig = z.infer<typeof PrivateEnvironmentConfigSchema>

export const ScheduledSnapshotsConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Optional. Whether scheduled snapshots creation is enabled.' })
      .exactOptional(),
    snapshotCreationSchedule: z
      .string()
      .meta({
        description:
          'Optional. The cron expression representing the time when snapshots creation mechanism runs. This field is subject to additional validation around frequency of execution.',
      })
      .exactOptional(),
    snapshotLocation: z
      .string()
      .meta({
        description:
          'Optional. The Cloud Storage location for storing automatically created snapshots.',
      })
      .exactOptional(),
    timeZone: z
      .string()
      .meta({
        description:
          'Optional. Time zone that sets the context to interpret snapshot_creation_schedule.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The configuration for scheduled snapshot creation mechanism.' })

export type ScheduledSnapshotsConfig = z.infer<typeof ScheduledSnapshotsConfigSchema>

export const RecoveryConfigSchema = z
  .object({
    scheduledSnapshotsConfig: ScheduledSnapshotsConfigSchema.meta({
      description: 'Optional. The configuration for scheduled snapshot creation mechanism.',
    }).exactOptional(),
  })
  .meta({ description: 'The Recovery settings of an environment.' })

export type RecoveryConfig = z.infer<typeof RecoveryConfigSchema>

export const SoftwareConfigSchema = z
  .object({
    airflowConfigOverrides: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Apache Airflow configuration properties to override. Property keys contain the section and property names, separated by a hyphen, for example "core-dags_are_paused_at_creation". Section names must not contain hyphens ("-"), opening square brackets ("["), or closing square brackets ("]"). The property name must not be empty and must not contain an equals sign ("=") or semicolon (";"). Section and property names must not contain a period ("."). Apache Airflow configuration property names must be written in [snake_case](https://en.wikipedia.org/wiki/Snake_case). Property values can contain any character, and can be written in any lower/upper case format. Certain Apache Airflow configuration property values are [blocked](/composer/docs/concepts/airflow-configurations), and cannot be overridden.',
      })
      .exactOptional(),
    cloudDataLineageIntegration: CloudDataLineageIntegrationSchema.meta({
      description: 'Optional. The configuration for Cloud Data Lineage integration.',
    }).exactOptional(),
    envVariables: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Additional environment variables to provide to the Apache Airflow scheduler, worker, and webserver processes. Environment variable names must match the regular expression `a-zA-Z_*`. They cannot specify Apache Airflow software configuration overrides (they cannot match the regular expression `AIRFLOW__[A-Z0-9_]+__[A-Z0-9_]+`), and they cannot match any of the following reserved names: * `AIRFLOW_HOME` * `C_FORCE_ROOT` * `CONTAINER_NAME` * `DAGS_FOLDER` * `GCP_PROJECT` * `GCS_BUCKET` * `GKE_CLUSTER_NAME` * `SQL_DATABASE` * `SQL_INSTANCE` * `SQL_PASSWORD` * `SQL_PROJECT` * `SQL_REGION` * `SQL_USER`',
      })
      .exactOptional(),
    imageVersion: z
      .string()
      .meta({
        description:
          'The version of the software running in the environment. This encapsulates both the version of Cloud Composer functionality and the version of Apache Airflow. It must match the regular expression `composer-([0-9]+(\\.[0-9]+\\.[0-9]+(-preview\\.[0-9]+)?)?|latest)-airflow-([0-9]+(\\.[0-9]+(\\.[0-9]+)?)?)`. When used as input, the server also checks if the provided version is supported and denies the request for an unsupported version. The Cloud Composer portion of the image version is a full [semantic version](https://semver.org), or an alias in the form of major version number or `latest`. When an alias is provided, the server replaces it with the current Cloud Composer version that satisfies the alias. The Apache Airflow portion of the image version is a full semantic version that points to one of the supported Apache Airflow versions, or an alias in the form of only major or major.minor versions specified. When an alias is provided, the server replaces it with the latest Apache Airflow version that satisfies the alias and is supported in the given Cloud Composer version. In all cases, the resolved image version is stored in the same field. See also [version list](/composer/docs/concepts/versioning/composer-versions) and [versioning overview](/composer/docs/concepts/versioning/composer-versioning-overview).',
      })
      .exactOptional(),
    pypiPackages: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. Custom Python Package Index (PyPI) packages to be installed in the environment. Keys refer to the lowercase package name such as "numpy" and values are the lowercase extras and version specifier such as "==1.12.0", "[devel,gcp_api]", or "[devel]>=1.8.2, <1.9.2". To specify a package without pinning it to a version specifier, use the empty string as the value.',
      })
      .exactOptional(),
    pythonVersion: z
      .string()
      .meta({
        description:
          "Optional. The major version of Python used to run the Apache Airflow scheduler, worker, and webserver processes. Can be set to '2' or '3'. If not specified, the default is '3'. Cannot be updated. This field is only supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*. Environments in newer versions always use Python major version 3.",
      })
      .exactOptional(),
    schedulerCount: z
      .int32()
      .meta({
        description:
          'Optional. The number of schedulers for Airflow. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-2.*.*.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies the selection and configuration of software inside the environment.',
  })

export type SoftwareConfig = z.infer<typeof SoftwareConfigSchema>

export const WebServerConfigSchema = z
  .object({
    machineType: z
      .string()
      .meta({
        description:
          'Optional. Machine type on which Airflow web server is running. It has to be one of: composer-n1-webserver-2, composer-n1-webserver-4 or composer-n1-webserver-8. If not specified, composer-n1-webserver-2 will be used. Value custom is returned only in response, if Airflow web server parameters were manually changed to a non-standard values.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration settings for the Airflow web server App Engine instance. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
  })

export type WebServerConfig = z.infer<typeof WebServerConfigSchema>

export const WebServerNetworkAccessControlSchema = z
  .object({
    allowedIpRanges: z
      .array(AllowedIpRangeSchema)
      .meta({ description: 'A collection of allowed IP ranges with descriptions.' })
      .exactOptional(),
  })
  .meta({ description: 'Network-level access control policy for the Airflow web server.' })

export type WebServerNetworkAccessControl = z.infer<typeof WebServerNetworkAccessControlSchema>

export const SchedulerResourceSchema = z
  .object({
    count: z.int32().meta({ description: 'Optional. The number of schedulers.' }).exactOptional(),
    cpu: z
      .float32()
      .meta({
        description: 'Optional. CPU request and limit for a single Airflow scheduler replica.',
      })
      .exactOptional(),
    memoryGb: z
      .float32()
      .meta({
        description:
          'Optional. Memory (GB) request and limit for a single Airflow scheduler replica.',
      })
      .exactOptional(),
    storageGb: z
      .float32()
      .meta({
        description:
          'Optional. Storage (GB) request and limit for a single Airflow scheduler replica.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for resources used by Airflow schedulers.' })

export type SchedulerResource = z.infer<typeof SchedulerResourceSchema>

export const TriggererResourceSchema = z
  .object({
    count: z.int32().meta({ description: 'Optional. The number of triggerers.' }).exactOptional(),
    cpu: z
      .float32()
      .meta({
        description: 'Optional. CPU request and limit for a single Airflow triggerer replica.',
      })
      .exactOptional(),
    memoryGb: z
      .float32()
      .meta({
        description:
          'Optional. Memory (GB) request and limit for a single Airflow triggerer replica.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for resources used by Airflow triggerers.' })

export type TriggererResource = z.infer<typeof TriggererResourceSchema>

export const WebServerResourceSchema = z
  .object({
    cpu: z
      .float32()
      .meta({ description: 'Optional. CPU request and limit for Airflow web server.' })
      .exactOptional(),
    memoryGb: z
      .float32()
      .meta({ description: 'Optional. Memory (GB) request and limit for Airflow web server.' })
      .exactOptional(),
    storageGb: z
      .float32()
      .meta({ description: 'Optional. Storage (GB) request and limit for Airflow web server.' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for resources used by Airflow web server.' })

export type WebServerResource = z.infer<typeof WebServerResourceSchema>

export const WorkerResourceSchema = z
  .object({
    cpu: z
      .float32()
      .meta({ description: 'Optional. CPU request and limit for a single Airflow worker replica.' })
      .exactOptional(),
    maxCount: z
      .int32()
      .meta({ description: 'Optional. Maximum number of workers for autoscaling.' })
      .exactOptional(),
    memoryGb: z
      .float32()
      .meta({
        description: 'Optional. Memory (GB) request and limit for a single Airflow worker replica.',
      })
      .exactOptional(),
    minCount: z
      .int32()
      .meta({ description: 'Optional. Minimum number of workers for autoscaling.' })
      .exactOptional(),
    storageGb: z
      .float32()
      .meta({
        description:
          'Optional. Storage (GB) request and limit for a single Airflow worker replica.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for resources used by Airflow workers.' })

export type WorkerResource = z.infer<typeof WorkerResourceSchema>

export const WorkloadsConfigSchema = z
  .object({
    scheduler: SchedulerResourceSchema.meta({
      description: 'Optional. Resources used by Airflow schedulers.',
    }).exactOptional(),
    triggerer: TriggererResourceSchema.meta({
      description: 'Optional. Resources used by Airflow triggerers.',
    }).exactOptional(),
    webServer: WebServerResourceSchema.meta({
      description: 'Optional. Resources used by Airflow web server.',
    }).exactOptional(),
    worker: WorkerResourceSchema.meta({
      description: 'Optional. Resources used by Airflow workers.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The Kubernetes workloads configuration for GKE cluster associated with the Cloud Composer environment. Supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
  })

export type WorkloadsConfig = z.infer<typeof WorkloadsConfigSchema>

export const EnvironmentConfigSchema = z
  .object({
    airflowByoidUri: z
      .string()
      .meta({
        description:
          "Output only. The 'bring your own identity' variant of the URI of the Apache Airflow Web UI hosted within this environment, to be accessed with external identities using workforce identity federation (see [Access environments with workforce identity federation](/composer/docs/composer-2/access-environments-with-workforce-identity-federation)).",
        readOnly: true,
      })
      .exactOptional(),
    airflowUri: z
      .string()
      .meta({
        description:
          'Output only. The URI of the Apache Airflow Web UI hosted within this environment (see [Airflow web interface](/composer/docs/how-to/accessing/airflow-web-interface)).',
        readOnly: true,
      })
      .exactOptional(),
    dagGcsPrefix: z
      .string()
      .meta({
        description:
          'Output only. The Cloud Storage prefix of the DAGs for this environment. Although Cloud Storage objects reside in a flat namespace, a hierarchical file tree can be simulated using "/"-delimited object name prefixes. DAG objects for this environment reside in a simulated directory with the given prefix.',
        readOnly: true,
      })
      .exactOptional(),
    databaseConfig: DatabaseConfigSchema.meta({
      description:
        'Optional. The configuration settings for Cloud SQL instance used internally by Apache Airflow software.',
    }).exactOptional(),
    encryptionConfig: EncryptionConfigSchema.meta({
      description:
        'Optional. The encryption options for the Cloud Composer environment and its dependencies. Cannot be updated.',
    }).exactOptional(),
    environmentSize: z
      .enum([
        'ENVIRONMENT_SIZE_UNSPECIFIED',
        'ENVIRONMENT_SIZE_SMALL',
        'ENVIRONMENT_SIZE_MEDIUM',
        'ENVIRONMENT_SIZE_LARGE',
      ])
      .meta({
        description:
          'Optional. The size of the Cloud Composer environment. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
      })
      .exactOptional(),
    gkeCluster: z
      .string()
      .meta({
        description: 'Output only. The Kubernetes Engine cluster used to run this environment.',
        readOnly: true,
      })
      .exactOptional(),
    maintenanceWindow: MaintenanceWindowSchema.meta({
      description:
        'Optional. The maintenance window is the period when Cloud Composer components may undergo maintenance. It is defined so that maintenance is not executed during peak hours or critical time periods. The system will not be under maintenance for every occurrence of this window, but when maintenance is planned, it will be scheduled during the window. The maintenance window period must encompass at least 12 hours per week. This may be split into multiple chunks, each with a size of at least 4 hours. If this value is omitted, Cloud Composer components may be subject to maintenance at any time.',
    }).exactOptional(),
    masterAuthorizedNetworksConfig: MasterAuthorizedNetworksConfigSchema.meta({
      description:
        'Optional. The configuration options for GKE cluster master authorized networks. By default master authorized networks feature is: - in case of private environment: enabled with no external networks allowlisted. - in case of public environment: disabled.',
    }).exactOptional(),
    nodeConfig: NodeConfigSchema.meta({
      description: 'The configuration used for the Kubernetes Engine cluster.',
    }).exactOptional(),
    nodeCount: z
      .int32()
      .meta({
        description:
          'The number of nodes in the Kubernetes Engine cluster that will be used to run this environment. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      })
      .exactOptional(),
    privateEnvironmentConfig: PrivateEnvironmentConfigSchema.meta({
      description: 'The configuration used for the Private IP Cloud Composer environment.',
    }).exactOptional(),
    recoveryConfig: RecoveryConfigSchema.meta({
      description:
        'Optional. The Recovery settings configuration of an environment. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
    }).exactOptional(),
    softwareConfig: SoftwareConfigSchema.meta({
      description: 'The configuration settings for software inside the environment.',
    }).exactOptional(),
    webServerConfig: WebServerConfigSchema.meta({
      description:
        'Optional. The configuration settings for the Airflow web server App Engine instance. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
    }).exactOptional(),
    webServerNetworkAccessControl: WebServerNetworkAccessControlSchema.meta({
      description:
        'Optional. The network-level access control policy for the Airflow web server. If unspecified, no network-level access restrictions will be applied.',
    }).exactOptional(),
    workloadsConfig: WorkloadsConfigSchema.meta({
      description:
        'Optional. The workloads configuration settings for the GKE cluster associated with the Cloud Composer environment. The GKE cluster runs Airflow scheduler, web server and workers workloads. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
    }).exactOptional(),
  })
  .meta({ description: 'Configuration information for an environment.' })

export type EnvironmentConfig = z.infer<typeof EnvironmentConfigSchema>

export const EnvironmentSchema = z
  .object({
    config: EnvironmentConfigSchema.meta({
      description: 'Configuration parameters for this environment.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which this environment was created.',
        readOnly: true,
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Optional. User-defined labels for this environment. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the environment, in the form: "projects/{projectId}/locations/{locationId}/environments/{environmentId}" EnvironmentId must start with a lowercase letter followed by up to 63 lowercase letters, numbers, or hyphens, and cannot end with a hyphen.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'CREATING', 'RUNNING', 'UPDATING', 'DELETING', 'ERROR'])
      .meta({ description: 'The current state of the environment.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time at which this environment was last modified.',
        readOnly: true,
      })
      .exactOptional(),
    uuid: z
      .string()
      .meta({
        description:
          'Output only. The UUID (Universally Unique IDentifier) associated with this environment. This value is generated when the environment is created.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An environment for running orchestration tasks.' })

export type Environment = z.infer<typeof EnvironmentSchema>

export const ExecuteAirflowCommandResponseSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error message. Empty if there was no error.' })
      .exactOptional(),
    executionId: z
      .string()
      .meta({ description: 'The unique ID of the command execution for polling.' })
      .exactOptional(),
    pod: z
      .string()
      .meta({ description: 'The name of the pod where the command is executed.' })
      .exactOptional(),
    podNamespace: z
      .string()
      .meta({ description: 'The namespace of the pod where the command is executed.' })
      .exactOptional(),
  })
  .meta({ description: 'Response to ExecuteAirflowCommandRequest.' })

export type ExecuteAirflowCommandResponse = z.infer<typeof ExecuteAirflowCommandResponseSchema>

export const ExitInfoSchema = z
  .object({
    error: z
      .string()
      .meta({ description: 'Error message. Empty if there was no error.' })
      .exactOptional(),
    exitCode: z
      .int32()
      .meta({ description: 'The exit code from the command execution.' })
      .exactOptional(),
  })
  .meta({ description: 'Information about how a command ended.' })

export type ExitInfo = z.infer<typeof ExitInfoSchema>

export const ImageVersionSchema = z
  .object({
    creationDisabled: z
      .boolean()
      .meta({
        description: 'Whether it is impossible to create an environment with the image version.',
      })
      .exactOptional(),
    imageVersionId: z
      .string()
      .meta({
        description:
          'The string identifier of the ImageVersion, in the form: "composer-x.y.z-airflow-a.b.c"',
      })
      .exactOptional(),
    isDefault: z
      .boolean()
      .meta({
        description:
          'Whether this is the default ImageVersion used by Composer during environment creation if no input ImageVersion is specified.',
      })
      .exactOptional(),
    releaseDate: DateSchema.meta({
      description: 'The date of the version release.',
    }).exactOptional(),
    supportedPythonVersions: z
      .array(z.string())
      .meta({ description: 'supported python versions' })
      .exactOptional(),
    upgradeDisabled: z
      .boolean()
      .meta({
        description:
          'Whether it is impossible to upgrade an environment running with the image version.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Image Version information' })

export type ImageVersion = z.infer<typeof ImageVersionSchema>

export const LineSchema = z
  .object({
    content: z.string().meta({ description: 'Text content of the log line.' }).exactOptional(),
    lineNumber: z.int32().meta({ description: 'Number of the line.' }).exactOptional(),
  })
  .meta({ description: 'Contains information about a single line from logs.' })

export type Line = z.infer<typeof LineSchema>

export const ListEnvironmentsResponseSchema = z
  .object({
    environments: z
      .array(EnvironmentSchema)
      .meta({ description: 'The list of environments returned by a ListEnvironmentsRequest.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The page token used to query for the next page if one exists.' })
      .exactOptional(),
  })
  .meta({ description: 'The environments in a project and location.' })

export type ListEnvironmentsResponse = z.infer<typeof ListEnvironmentsResponseSchema>

export const ListImageVersionsResponseSchema = z
  .object({
    imageVersions: z
      .array(ImageVersionSchema)
      .meta({ description: 'The list of supported ImageVersions in a location.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The page token used to query for the next page if one exists.' })
      .exactOptional(),
  })
  .meta({ description: 'The ImageVersions in a project and location.' })

export type ListImageVersionsResponse = z.infer<typeof ListImageVersionsResponseSchema>

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const LoadSnapshotRequestSchema = z
  .object({
    skipAirflowOverridesSetting: z
      .boolean()
      .meta({
        description:
          "Whether or not to skip setting Airflow overrides when loading the environment's state.",
      })
      .exactOptional(),
    skipEnvironmentVariablesSetting: z
      .boolean()
      .meta({
        description:
          "Whether or not to skip setting environment variables when loading the environment's state.",
      })
      .exactOptional(),
    skipGcsDataCopying: z
      .boolean()
      .meta({
        description:
          "Whether or not to skip copying Cloud Storage data when loading the environment's state.",
      })
      .exactOptional(),
    skipPypiPackagesInstallation: z
      .boolean()
      .meta({
        description:
          "Whether or not to skip installing Pypi packages when loading the environment's state.",
      })
      .exactOptional(),
    snapshotPath: z
      .string()
      .meta({
        description:
          'A Cloud Storage path to a snapshot to load, e.g.: "gs://my-bucket/snapshots/project_location_environment_timestamp".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to load a snapshot into a Cloud Composer environment.' })

export type LoadSnapshotRequest = z.infer<typeof LoadSnapshotRequestSchema>

export const LoadSnapshotResponseSchema = z
  .object({})
  .meta({ description: 'Response to LoadSnapshotRequest.' })

export type LoadSnapshotResponse = z.infer<typeof LoadSnapshotResponseSchema>

export const OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. The time the operation was submitted to the server.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          'Output only. The time when the operation terminated, regardless of its success. This field is unset if the operation is still ongoing.',
      })
      .exactOptional(),
    operationType: z
      .enum([
        'TYPE_UNSPECIFIED',
        'CREATE',
        'DELETE',
        'UPDATE',
        'CHECK',
        'SAVE_SNAPSHOT',
        'LOAD_SNAPSHOT',
      ])
      .meta({ description: 'Output only. The type of operation being performed.' })
      .exactOptional(),
    resource: z
      .string()
      .meta({
        description:
          'Output only. The resource being operated on, as a [relative resource name]( /apis/design/resource_names#relative_resource_name).',
      })
      .exactOptional(),
    resourceUuid: z
      .string()
      .meta({ description: 'Output only. The UUID of the resource being operated on.' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCESSFUL', 'FAILED'])
      .meta({ description: 'Output only. The current operation state.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing an operation.' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const PollAirflowCommandResponseSchema = z
  .object({
    exitInfo: ExitInfoSchema.meta({
      description: 'The result exit status of the command.',
    }).exactOptional(),
    output: z
      .array(LineSchema)
      .meta({
        description:
          'Output from the command execution. It may not contain the full output and the caller may need to poll for more lines.',
      })
      .exactOptional(),
    outputEnd: z
      .boolean()
      .meta({
        description: 'Whether the command execution has finished and there is no more output.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to PollAirflowCommandRequest.' })

export type PollAirflowCommandResponse = z.infer<typeof PollAirflowCommandResponseSchema>

export const RestartWebServerRequestSchema = z
  .object({})
  .meta({ description: 'Restart Airflow web server.' })

export type RestartWebServerRequest = z.infer<typeof RestartWebServerRequestSchema>

export const SaveSnapshotRequestSchema = z
  .object({
    snapshotLocation: z
      .string()
      .meta({
        description:
          'Location in a Cloud Storage where the snapshot is going to be stored, e.g.: "gs://my-bucket/snapshots".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request to create a snapshot of a Cloud Composer environment.' })

export type SaveSnapshotRequest = z.infer<typeof SaveSnapshotRequestSchema>

export const SaveSnapshotResponseSchema = z
  .object({
    snapshotPath: z
      .string()
      .meta({
        description:
          'The fully-resolved Cloud Storage path of the created snapshot, e.g.: "gs://my-bucket/snapshots/project_location_environment_timestamp". This field is populated only if the snapshot creation was successful.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response to SaveSnapshotRequest.' })

export type SaveSnapshotResponse = z.infer<typeof SaveSnapshotResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ environment: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CheckUpgradeRequestSchema,
  response: OperationSchema,
})

export const postV1beta1EnvironmentLoadSnapshotHandler = defineHandler({
  param: z.object({ environment: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: LoadSnapshotRequestSchema,
  response: OperationSchema,
})

export const postV1beta1EnvironmentSaveSnapshotHandler = defineHandler({
  param: z.object({ environment: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SaveSnapshotRequestSchema,
  response: OperationSchema,
})

export const getV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: OperationSchema,
})

export const deleteV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV1beta1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: EnvironmentSchema,
  response: OperationSchema,
})

export const getV1beta1NameOperationsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListOperationsResponseSchema,
})

export const postV1beta1NameRestartWebServerHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RestartWebServerRequestSchema,
  response: OperationSchema,
})

export const getV1beta1ParentEnvironmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListEnvironmentsResponseSchema,
})

export const postV1beta1ParentEnvironmentsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EnvironmentSchema,
  response: OperationSchema,
})

export const getV1beta1ParentImageVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includePastReleases: z.stringbool().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListImageVersionsResponseSchema,
})
