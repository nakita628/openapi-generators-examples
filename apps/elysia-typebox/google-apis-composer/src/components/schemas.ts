import { t } from 'elysia'

export const AllowedIpRangeSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'Optional. User-provided description. It must contain at most 300 characters.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'IP address or range, defined using CIDR notation, of requests that this rule applies to. Examples: `192.168.1.1` or `192.168.0.0/16` or `2001:db8::/32` or `2001:0db8:0000:0042:0000:8a2e:0370:7334`. IP range prefixes should be properly truncated. For example, `1.2.3.4/24` should be truncated to `1.2.3.0/24`. Similarly, for IPv6, `2001:db8::1/32` should be truncated to `2001:db8::/32`.',
      }),
    ),
  },
  { description: 'Allowed IP range with user-provided description.' },
)

export const CheckUpgradeRequestSchema = t.Object(
  {
    imageVersion: t.Optional(
      t.String({
        description:
          'The version of the software running in the environment. This encapsulates both the version of Cloud Composer functionality and the version of Apache Airflow. It must match the regular expression `composer-([0-9]+(\\.[0-9]+\\.[0-9]+(-preview\\.[0-9]+)?)?|latest)-airflow-([0-9]+(\\.[0-9]+(\\.[0-9]+)?)?)`. When used as input, the server also checks if the provided version is supported and denies the request for an unsupported version. The Cloud Composer portion of the image version is a full [semantic version](https://semver.org), or an alias in the form of major version number or `latest`. When an alias is provided, the server replaces it with the current Cloud Composer version that satisfies the alias. The Apache Airflow portion of the image version is a full semantic version that points to one of the supported Apache Airflow versions, or an alias in the form of only major or major.minor versions specified. When an alias is provided, the server replaces it with the latest Apache Airflow version that satisfies the alias and is supported in the given Cloud Composer version. In all cases, the resolved image version is stored in the same field. See also [version list](/composer/docs/concepts/versioning/composer-versions) and [versioning overview](/composer/docs/concepts/versioning/composer-versioning-overview).',
      }),
    ),
  },
  { description: 'Request to check whether image upgrade will succeed.' },
)

export const CheckUpgradeResponseSchema = t.Object(
  {
    buildLogUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Url for a docker build log of an upgraded image.',
        readOnly: true,
      }),
    ),
    containsPypiModulesConflict: t.ReadonlyOptional(
      t.UnionEnum(['CONFLICT_RESULT_UNSPECIFIED', 'CONFLICT', 'NO_CONFLICT'], {
        description: 'Output only. Whether build has succeeded or failed on modules conflicts.',
        readOnly: true,
        default: undefined,
      }),
    ),
    imageVersion: t.Optional(
      t.String({ description: 'Composer image for which the build was happening.' }),
    ),
    pypiConflictBuildLogExtract: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Extract from a docker image build log containing information about pypi modules conflicts.',
        readOnly: true,
      }),
    ),
    pypiDependencies: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Pypi dependencies specified in the environment configuration, at the time when the build was triggered.',
      }),
    ),
  },
  { description: 'Message containing information about the result of an upgrade check operation.' },
)

export const CidrBlockSchema = t.Object(
  {
    cidrBlock: t.Optional(
      t.String({ description: 'CIDR block that must be specified in CIDR notation.' }),
    ),
    displayName: t.Optional(
      t.String({ description: 'User-defined name that identifies the CIDR block.' }),
    ),
  },
  { description: 'CIDR block with an optional name.' },
)

export const CloudDataLineageIntegrationSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({
        description: 'Optional. Whether or not Cloud Data Lineage integration is enabled.',
      }),
    ),
  },
  { description: 'Configuration for Cloud Data Lineage integration.' },
)

export const DatabaseConfigSchema = t.Object(
  {
    machineType: t.Optional(
      t.String({
        description:
          'Optional. Cloud SQL machine type used by Airflow database. It has to be one of: db-n1-standard-2, db-n1-standard-4, db-n1-standard-8 or db-n1-standard-16. If not specified, db-n1-standard-2 will be used. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
  },
  {
    description:
      'The configuration of Cloud SQL instance that is used by the Apache Airflow software.',
  },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const EncryptionConfigSchema = t.Object(
  {
    kmsKeyName: t.Optional(
      t.String({
        description:
          "Optional. Customer-managed Encryption Key available through Google's Key Management Service. Cannot be updated. If not specified, Google-managed key will be used.",
      }),
    ),
  },
  {
    description:
      'The encryption options for the Cloud Composer environment and its dependencies. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
  },
)

export const MaintenanceWindowSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Required. Maintenance window end time. It is used only to calculate the duration of the maintenance window. The value for end_time must be in the future, relative to `start_time`.',
      }),
    ),
    recurrence: t.Optional(
      t.String({
        description:
          'Required. Maintenance window recurrence. Format is a subset of [RFC-5545](https://tools.ietf.org/html/rfc5545) `RRULE`. The only allowed values for `FREQ` field are `FREQ=DAILY` and `FREQ=WEEKLY;BYDAY=...` Example values: `FREQ=WEEKLY;BYDAY=TU,WE`, `FREQ=DAILY`.',
      }),
    ),
    startTime: t.Optional(
      t.String({
        description: 'Required. Start time of the first recurrence of the maintenance window.',
      }),
    ),
  },
  {
    description:
      'The configuration settings for Cloud Composer maintenance window. The following example: ``` { "startTime":"2019-08-01T01:00:00Z" "endTime":"2019-08-01T07:00:00Z" "recurrence":"FREQ=WEEKLY;BYDAY=TU,WE" } ``` would define a maintenance window between 01 and 07 hours UTC during each Tuesday and Wednesday.',
  },
)

export const MasterAuthorizedNetworksConfigSchema = t.Object(
  {
    cidrBlocks: t.Optional(
      t.Array(CidrBlockSchema, {
        description:
          'Up to 50 external networks that could access Kubernetes master through HTTPS.',
      }),
    ),
    enabled: t.Optional(
      t.Boolean({ description: 'Whether or not master authorized networks feature is enabled.' }),
    ),
  },
  {
    description:
      'Configuration options for the master authorized networks feature. Enabled master authorized networks will disallow all external traffic to access Kubernetes master through HTTPS except traffic from the given CIDR blocks, Google Compute Engine Public IPs and Google Prod IPs.',
  },
)

export const IPAllocationPolicySchema = t.Object(
  {
    clusterIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'Optional. The IP address range used to allocate IP addresses to pods in the cluster. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true. Set to blank to have GKE choose a range with the default size. Set to /netmask (e.g. `/14`) to have GKE choose a range with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. Specify `cluster_secondary_range_name` or `cluster_ipv4_cidr_block` but not both.',
      }),
    ),
    clusterSecondaryRangeName: t.Optional(
      t.String({
        description:
          "Optional. The name of the cluster's secondary range used to allocate IP addresses to pods. Specify either `cluster_secondary_range_name` or `cluster_ipv4_cidr_block` but not both. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true.",
      }),
    ),
    servicesIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'Optional. The IP address range of the services IP addresses in this cluster. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true. Set to blank to have GKE choose a range with the default size. Set to /netmask (e.g. `/14`) to have GKE choose a range with a specific netmask. Set to a [CIDR](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing) notation (e.g. `10.96.0.0/14`) from the RFC-1918 private networks (e.g. `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) to pick a specific range to use. Specify `services_secondary_range_name` or `services_ipv4_cidr_block` but not both.',
      }),
    ),
    servicesSecondaryRangeName: t.Optional(
      t.String({
        description:
          "Optional. The name of the services' secondary range used to allocate IP addresses to the cluster. Specify either `services_secondary_range_name` or `services_ipv4_cidr_block` but not both. For Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*, this field is applicable only when `use_ip_aliases` is true.",
      }),
    ),
    useIpAliases: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether or not to enable Alias IPs in the GKE cluster. If `true`, a VPC-native cluster is created. This field is only supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*. Environments in newer versions always use VPC-native GKE clusters.',
      }),
    ),
  },
  { description: 'Configuration for controlling how IPs are allocated in the GKE cluster.' },
)

export const NodeConfigSchema = t.Object(
  {
    diskSizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The disk size in GB used for node VMs. Minimum size is 30GB. If unspecified, defaults to 100GB. Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    enableIpMasqAgent: t.Optional(
      t.Boolean({
        description:
          "Optional. Deploys 'ip-masq-agent' daemon set in the GKE cluster and defines nonMasqueradeCIDRs equals to pod IP range so IP masquerading is used for all destination addresses, except between pods traffic. See: https://cloud.google.com/kubernetes-engine/docs/how-to/ip-masquerade-agent",
      }),
    ),
    ipAllocationPolicy: t.Optional(IPAllocationPolicySchema),
    location: t.Optional(
      t.String({
        description:
          'Optional. The Compute Engine [zone](/compute/docs/regions-zones) in which to deploy the VMs used to run the Apache Airflow software, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/zones/{zoneId}". This `location` must belong to the enclosing environment\'s project and location. If both this field and `nodeConfig.machineType` are specified, `nodeConfig.machineType` must belong to this `location`; if both are unspecified, the service will pick a zone in the Compute Engine region corresponding to the Cloud Composer location, and propagate that choice to both fields. If only one field (`location` or `nodeConfig.machineType`) is specified, the location information from the specified field will be propagated to the unspecified field. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    machineType: t.Optional(
      t.String({
        description:
          'Optional. The Compute Engine [machine type](/compute/docs/machine-types) used for cluster instances, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/zones/{zoneId}/machineTypes/{machineTypeId}". The `machineType` must belong to the enclosing environment\'s project and location. If both this field and `nodeConfig.location` are specified, this `machineType` must belong to the `nodeConfig.location`; if both are unspecified, the service will pick a zone in the Compute Engine region corresponding to the Cloud Composer location, and propagate that choice to both fields. If exactly one of this field and `nodeConfig.location` is specified, the location information from the specified field will be propagated to the unspecified field. The `machineTypeId` must not be a [shared-core machine type](/compute/docs/machine-types#sharedcore). If this field is unspecified, the `machineTypeId` defaults to "n1-standard-1". This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    maxPodsPerNode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The maximum number of pods per node in the Cloud Composer GKE cluster. The value must be between 8 and 110 and it can be set only if the environment is VPC-native. The default value is 32. Values of this field will be propagated both to the `default-pool` node pool of the newly created GKE cluster, and to the default "Maximum Pods per Node" value which is used for newly created node pools if their value is not explicitly set during node pool creation. For more information, see [Optimizing IP address allocation] (https://cloud.google.com/kubernetes-engine/docs/how-to/flexible-pod-cidr). Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    network: t.Optional(
      t.String({
        description:
          'Optional. The Compute Engine network to be used for machine communications, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/global/networks/{networkId}". If unspecified, the default network in the environment\'s project is used. If a [Custom Subnet Network](/vpc/docs/vpc#vpc_networks_and_subnets) is provided, `nodeConfig.subnetwork` must also be provided. For [Shared VPC](/vpc/docs/shared-vpc) subnetwork requirements, see `nodeConfig.subnetwork`.',
      }),
    ),
    oauthScopes: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The set of Google API scopes to be made available on all node VMs. If `oauth_scopes` is empty, defaults to ["https://www.googleapis.com/auth/cloud-platform"]. Cannot be updated. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    serviceAccount: t.Optional(
      t.String({
        description:
          'Optional. The Google Cloud Platform Service Account to be used by the workloads. If a service account is not specified, the "default" Compute Engine service account is used. Cannot be updated.',
      }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'Optional. The Compute Engine subnetwork to be used for machine communications, specified as a [relative resource name](/apis/design/resource_names#relative_resource_name). For example: "projects/{projectId}/regions/{regionId}/subnetworks/{subnetworkId}" If a subnetwork is provided, `nodeConfig.network` must also be provided, and the subnetwork must belong to the enclosing environment\'s project and location.',
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The list of instance tags applied to all node VMs. Tags are used to identify valid sources or targets for network firewalls. Each tag within the list must comply with [RFC1035](https://www.ietf.org/rfc/rfc1035.txt). Cannot be updated.',
      }),
    ),
  },
  {
    description:
      'The configuration information for the Kubernetes Engine nodes running the Apache Airflow software.',
  },
)

export const NetworkingConfigSchema = t.Object(
  {
    connectionType: t.Optional(
      t.UnionEnum(['CONNECTION_TYPE_UNSPECIFIED', 'VPC_PEERING', 'PRIVATE_SERVICE_CONNECT'], {
        description:
          'Optional. Indicates the user requested specifc connection type between Tenant and Customer projects. You cannot set networking connection type in public IP environment.',
        default: undefined,
      }),
    ),
  },
  {
    description: 'Configuration options for networking connections in the Composer 2 environment.',
  },
)

export const PrivateClusterConfigSchema = t.Object(
  {
    enablePrivateEndpoint: t.Optional(
      t.Boolean({
        description:
          'Optional. If `true`, access to the public endpoint of the GKE cluster is denied.',
      }),
    ),
    masterIpv4CidrBlock: t.Optional(
      t.String({
        description:
          "Optional. The CIDR block from which IPv4 range for GKE master will be reserved. If left blank, the default value of '172.16.0.0/23' is used.",
      }),
    ),
    masterIpv4ReservedRange: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The IP range in CIDR notation to use for the hosted master network. This range is used for assigning internal IP addresses to the cluster master or set of masters and to the internal load balancer virtual IP. This range must not overlap with any other ranges in use within the cluster's network.",
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Configuration options for the private GKE cluster in a Cloud Composer environment.',
  },
)

export const PrivateEnvironmentConfigSchema = t.Object(
  {
    cloudComposerConnectionSubnetwork: t.Optional(
      t.String({
        description:
          'Optional. When specified, the environment will use Private Service Connect instead of VPC peerings to connect to Cloud SQL in the Tenant Project, and the PSC endpoint in the Customer Project will use an IP address from this subnetwork.',
      }),
    ),
    cloudComposerNetworkIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'Optional. The CIDR block from which IP range for Cloud Composer Network in tenant project will be reserved. Needs to be disjoint from private_cluster_config.master_ipv4_cidr_block and cloud_sql_ipv4_cidr_block. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
      }),
    ),
    cloudComposerNetworkIpv4ReservedRange: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The IP range reserved for the tenant project's Cloud Composer network. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.",
        readOnly: true,
      }),
    ),
    cloudSqlIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'Optional. The CIDR block from which IP range in tenant project will be reserved for Cloud SQL. Needs to be disjoint from web_server_ipv4_cidr_block',
      }),
    ),
    enablePrivateEnvironment: t.Optional(
      t.Boolean({
        description:
          'Optional. If `true`, a Private IP Cloud Composer environment is created. If this field is set to true, `IPAllocationPolicy.use_ip_aliases` must be set to true for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    enablePrivatelyUsedPublicIps: t.Optional(
      t.Boolean({
        description:
          'Optional. When enabled, IPs from public (non-RFC1918) ranges can be used for `IPAllocationPolicy.cluster_ipv4_cidr_block` and `IPAllocationPolicy.service_ipv4_cidr_block`.',
      }),
    ),
    networkingConfig: t.Optional(NetworkingConfigSchema),
    privateClusterConfig: t.Optional(PrivateClusterConfigSchema),
    webServerIpv4CidrBlock: t.Optional(
      t.String({
        description:
          'Optional. The CIDR block from which IP range for web server will be reserved. Needs to be disjoint from private_cluster_config.master_ipv4_cidr_block and cloud_sql_ipv4_cidr_block. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    webServerIpv4ReservedRange: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The IP range reserved for the tenant project's App Engine VMs. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.",
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'The configuration information for configuring a Private IP Cloud Composer environment.',
  },
)

export const ScheduledSnapshotsConfigSchema = t.Object(
  {
    enabled: t.Optional(
      t.Boolean({ description: 'Optional. Whether scheduled snapshots creation is enabled.' }),
    ),
    snapshotCreationSchedule: t.Optional(
      t.String({
        description:
          'Optional. The cron expression representing the time when snapshots creation mechanism runs. This field is subject to additional validation around frequency of execution.',
      }),
    ),
    snapshotLocation: t.Optional(
      t.String({
        description:
          'Optional. The Cloud Storage location for storing automatically created snapshots.',
      }),
    ),
    timeZone: t.Optional(
      t.String({
        description:
          'Optional. Time zone that sets the context to interpret snapshot_creation_schedule.',
      }),
    ),
  },
  { description: 'The configuration for scheduled snapshot creation mechanism.' },
)

export const RecoveryConfigSchema = t.Object(
  { scheduledSnapshotsConfig: t.Optional(ScheduledSnapshotsConfigSchema) },
  { description: 'The Recovery settings of an environment.' },
)

export const SoftwareConfigSchema = t.Object(
  {
    airflowConfigOverrides: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Apache Airflow configuration properties to override. Property keys contain the section and property names, separated by a hyphen, for example "core-dags_are_paused_at_creation". Section names must not contain hyphens ("-"), opening square brackets ("["), or closing square brackets ("]"). The property name must not be empty and must not contain an equals sign ("=") or semicolon (";"). Section and property names must not contain a period ("."). Apache Airflow configuration property names must be written in [snake_case](https://en.wikipedia.org/wiki/Snake_case). Property values can contain any character, and can be written in any lower/upper case format. Certain Apache Airflow configuration property values are [blocked](/composer/docs/concepts/airflow-configurations), and cannot be overridden.',
      }),
    ),
    cloudDataLineageIntegration: t.Optional(CloudDataLineageIntegrationSchema),
    envVariables: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Additional environment variables to provide to the Apache Airflow scheduler, worker, and webserver processes. Environment variable names must match the regular expression `a-zA-Z_*`. They cannot specify Apache Airflow software configuration overrides (they cannot match the regular expression `AIRFLOW__[A-Z0-9_]+__[A-Z0-9_]+`), and they cannot match any of the following reserved names: * `AIRFLOW_HOME` * `C_FORCE_ROOT` * `CONTAINER_NAME` * `DAGS_FOLDER` * `GCP_PROJECT` * `GCS_BUCKET` * `GKE_CLUSTER_NAME` * `SQL_DATABASE` * `SQL_INSTANCE` * `SQL_PASSWORD` * `SQL_PROJECT` * `SQL_REGION` * `SQL_USER`',
      }),
    ),
    imageVersion: t.Optional(
      t.String({
        description:
          'The version of the software running in the environment. This encapsulates both the version of Cloud Composer functionality and the version of Apache Airflow. It must match the regular expression `composer-([0-9]+(\\.[0-9]+\\.[0-9]+(-preview\\.[0-9]+)?)?|latest)-airflow-([0-9]+(\\.[0-9]+(\\.[0-9]+)?)?)`. When used as input, the server also checks if the provided version is supported and denies the request for an unsupported version. The Cloud Composer portion of the image version is a full [semantic version](https://semver.org), or an alias in the form of major version number or `latest`. When an alias is provided, the server replaces it with the current Cloud Composer version that satisfies the alias. The Apache Airflow portion of the image version is a full semantic version that points to one of the supported Apache Airflow versions, or an alias in the form of only major or major.minor versions specified. When an alias is provided, the server replaces it with the latest Apache Airflow version that satisfies the alias and is supported in the given Cloud Composer version. In all cases, the resolved image version is stored in the same field. See also [version list](/composer/docs/concepts/versioning/composer-versions) and [versioning overview](/composer/docs/concepts/versioning/composer-versioning-overview).',
      }),
    ),
    pypiPackages: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Custom Python Package Index (PyPI) packages to be installed in the environment. Keys refer to the lowercase package name such as "numpy" and values are the lowercase extras and version specifier such as "==1.12.0", "[devel,gcp_api]", or "[devel]>=1.8.2, <1.9.2". To specify a package without pinning it to a version specifier, use the empty string as the value.',
      }),
    ),
    pythonVersion: t.Optional(
      t.String({
        description:
          "Optional. The major version of Python used to run the Apache Airflow scheduler, worker, and webserver processes. Can be set to '2' or '3'. If not specified, the default is '3'. Cannot be updated. This field is only supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*. Environments in newer versions always use Python major version 3.",
      }),
    ),
    schedulerCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The number of schedulers for Airflow. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-2.*.*.',
      }),
    ),
  },
  { description: 'Specifies the selection and configuration of software inside the environment.' },
)

export const WebServerConfigSchema = t.Object(
  {
    machineType: t.Optional(
      t.String({
        description:
          'Optional. Machine type on which Airflow web server is running. It has to be one of: composer-n1-webserver-2, composer-n1-webserver-4 or composer-n1-webserver-8. If not specified, composer-n1-webserver-2 will be used. Value custom is returned only in response, if Airflow web server parameters were manually changed to a non-standard values.',
      }),
    ),
  },
  {
    description:
      'The configuration settings for the Airflow web server App Engine instance. Supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
  },
)

export const WebServerNetworkAccessControlSchema = t.Object(
  {
    allowedIpRanges: t.Optional(
      t.Array(AllowedIpRangeSchema, {
        description: 'A collection of allowed IP ranges with descriptions.',
      }),
    ),
  },
  { description: 'Network-level access control policy for the Airflow web server.' },
)

export const SchedulerResourceSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional. The number of schedulers.',
      }),
    ),
    cpu: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. CPU request and limit for a single Airflow scheduler replica.',
      }),
    ),
    memoryGb: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Optional. Memory (GB) request and limit for a single Airflow scheduler replica.',
      }),
    ),
    storageGb: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Optional. Storage (GB) request and limit for a single Airflow scheduler replica.',
      }),
    ),
  },
  { description: 'Configuration for resources used by Airflow schedulers.' },
)

export const TriggererResourceSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional. The number of triggerers.',
      }),
    ),
    cpu: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. CPU request and limit for a single Airflow triggerer replica.',
      }),
    ),
    memoryGb: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Optional. Memory (GB) request and limit for a single Airflow triggerer replica.',
      }),
    ),
  },
  { description: 'Configuration for resources used by Airflow triggerers.' },
)

export const WebServerResourceSchema = t.Object(
  {
    cpu: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. CPU request and limit for Airflow web server.',
      }),
    ),
    memoryGb: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. Memory (GB) request and limit for Airflow web server.',
      }),
    ),
    storageGb: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. Storage (GB) request and limit for Airflow web server.',
      }),
    ),
  },
  { description: 'Configuration for resources used by Airflow web server.' },
)

export const WorkerResourceSchema = t.Object(
  {
    cpu: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. CPU request and limit for a single Airflow worker replica.',
      }),
    ),
    maxCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional. Maximum number of workers for autoscaling.',
      }),
    ),
    memoryGb: t.Optional(
      t.Number({
        format: 'float',
        description: 'Optional. Memory (GB) request and limit for a single Airflow worker replica.',
      }),
    ),
    minCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional. Minimum number of workers for autoscaling.',
      }),
    ),
    storageGb: t.Optional(
      t.Number({
        format: 'float',
        description:
          'Optional. Storage (GB) request and limit for a single Airflow worker replica.',
      }),
    ),
  },
  { description: 'Configuration for resources used by Airflow workers.' },
)

export const WorkloadsConfigSchema = t.Object(
  {
    scheduler: t.Optional(SchedulerResourceSchema),
    triggerer: t.Optional(TriggererResourceSchema),
    webServer: t.Optional(WebServerResourceSchema),
    worker: t.Optional(WorkerResourceSchema),
  },
  {
    description:
      'The Kubernetes workloads configuration for GKE cluster associated with the Cloud Composer environment. Supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
  },
)

export const EnvironmentConfigSchema = t.Object(
  {
    airflowByoidUri: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The 'bring your own identity' variant of the URI of the Apache Airflow Web UI hosted within this environment, to be accessed with external identities using workforce identity federation (see [Access environments with workforce identity federation](/composer/docs/composer-2/access-environments-with-workforce-identity-federation)).",
        readOnly: true,
      }),
    ),
    airflowUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The URI of the Apache Airflow Web UI hosted within this environment (see [Airflow web interface](/composer/docs/how-to/accessing/airflow-web-interface)).',
        readOnly: true,
      }),
    ),
    dagGcsPrefix: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The Cloud Storage prefix of the DAGs for this environment. Although Cloud Storage objects reside in a flat namespace, a hierarchical file tree can be simulated using "/"-delimited object name prefixes. DAG objects for this environment reside in a simulated directory with the given prefix.',
        readOnly: true,
      }),
    ),
    databaseConfig: t.Optional(DatabaseConfigSchema),
    encryptionConfig: t.Optional(EncryptionConfigSchema),
    environmentSize: t.Optional(
      t.UnionEnum(
        [
          'ENVIRONMENT_SIZE_UNSPECIFIED',
          'ENVIRONMENT_SIZE_SMALL',
          'ENVIRONMENT_SIZE_MEDIUM',
          'ENVIRONMENT_SIZE_LARGE',
        ],
        {
          description:
            'Optional. The size of the Cloud Composer environment. This field is supported for Cloud Composer environments in versions composer-2.*.*-airflow-*.*.* and newer.',
          default: undefined,
        },
      ),
    ),
    gkeCluster: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The Kubernetes Engine cluster used to run this environment.',
        readOnly: true,
      }),
    ),
    maintenanceWindow: t.Optional(MaintenanceWindowSchema),
    masterAuthorizedNetworksConfig: t.Optional(MasterAuthorizedNetworksConfigSchema),
    nodeConfig: t.Optional(NodeConfigSchema),
    nodeCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of nodes in the Kubernetes Engine cluster that will be used to run this environment. This field is supported for Cloud Composer environments in versions composer-1.*.*-airflow-*.*.*.',
      }),
    ),
    privateEnvironmentConfig: t.Optional(PrivateEnvironmentConfigSchema),
    recoveryConfig: t.Optional(RecoveryConfigSchema),
    softwareConfig: t.Optional(SoftwareConfigSchema),
    webServerConfig: t.Optional(WebServerConfigSchema),
    webServerNetworkAccessControl: t.Optional(WebServerNetworkAccessControlSchema),
    workloadsConfig: t.Optional(WorkloadsConfigSchema),
  },
  { description: 'Configuration information for an environment.' },
)

export const EnvironmentSchema = t.Object(
  {
    config: t.Optional(EnvironmentConfigSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which this environment was created.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. User-defined labels for this environment. The labels map can contain no more than 64 entries. Entries of the labels map are UTF8 strings that comply with the following restrictions: * Keys must conform to regexp: \\p{Ll}\\p{Lo}{0,62} * Values must conform to regexp: [\\p{Ll}\\p{Lo}\\p{N}_-]{0,63} * Both keys and values are additionally constrained to be <= 128 bytes in size.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the environment, in the form: "projects/{projectId}/locations/{locationId}/environments/{environmentId}" EnvironmentId must start with a lowercase letter followed by up to 63 lowercase letters, numbers, or hyphens, and cannot end with a hyphen.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'CREATING', 'RUNNING', 'UPDATING', 'DELETING', 'ERROR'], {
        description: 'The current state of the environment.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which this environment was last modified.',
        readOnly: true,
      }),
    ),
    uuid: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The UUID (Universally Unique IDentifier) associated with this environment. This value is generated when the environment is created.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An environment for running orchestration tasks.' },
)

export const ExecuteAirflowCommandResponseSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'Error message. Empty if there was no error.' })),
    executionId: t.Optional(
      t.String({ description: 'The unique ID of the command execution for polling.' }),
    ),
    pod: t.Optional(
      t.String({ description: 'The name of the pod where the command is executed.' }),
    ),
    podNamespace: t.Optional(
      t.String({ description: 'The namespace of the pod where the command is executed.' }),
    ),
  },
  { description: 'Response to ExecuteAirflowCommandRequest.' },
)

export const ExitInfoSchema = t.Object(
  {
    error: t.Optional(t.String({ description: 'Error message. Empty if there was no error.' })),
    exitCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The exit code from the command execution.',
      }),
    ),
  },
  { description: 'Information about how a command ended.' },
)

export const ImageVersionSchema = t.Object(
  {
    creationDisabled: t.Optional(
      t.Boolean({
        description: 'Whether it is impossible to create an environment with the image version.',
      }),
    ),
    imageVersionId: t.Optional(
      t.String({
        description:
          'The string identifier of the ImageVersion, in the form: "composer-x.y.z-airflow-a.b.c"',
      }),
    ),
    isDefault: t.Optional(
      t.Boolean({
        description:
          'Whether this is the default ImageVersion used by Composer during environment creation if no input ImageVersion is specified.',
      }),
    ),
    releaseDate: t.Optional(DateSchema),
    supportedPythonVersions: t.Optional(
      t.Array(t.String(), { description: 'supported python versions' }),
    ),
    upgradeDisabled: t.Optional(
      t.Boolean({
        description:
          'Whether it is impossible to upgrade an environment running with the image version.',
      }),
    ),
  },
  { description: 'Image Version information' },
)

export const LineSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'Text content of the log line.' })),
    lineNumber: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of the line.',
      }),
    ),
  },
  { description: 'Contains information about a single line from logs.' },
)

export const ListEnvironmentsResponseSchema = t.Object(
  {
    environments: t.Optional(
      t.Array(EnvironmentSchema, {
        description: 'The list of environments returned by a ListEnvironmentsRequest.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The page token used to query for the next page if one exists.' }),
    ),
  },
  { description: 'The environments in a project and location.' },
)

export const ListImageVersionsResponseSchema = t.Object(
  {
    imageVersions: t.Optional(
      t.Array(ImageVersionSchema, {
        description: 'The list of supported ImageVersions in a location.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'The page token used to query for the next page if one exists.' }),
    ),
  },
  { description: 'The ImageVersions in a project and location.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const LoadSnapshotRequestSchema = t.Object(
  {
    skipAirflowOverridesSetting: t.Optional(
      t.Boolean({
        description:
          "Whether or not to skip setting Airflow overrides when loading the environment's state.",
      }),
    ),
    skipEnvironmentVariablesSetting: t.Optional(
      t.Boolean({
        description:
          "Whether or not to skip setting environment variables when loading the environment's state.",
      }),
    ),
    skipGcsDataCopying: t.Optional(
      t.Boolean({
        description:
          "Whether or not to skip copying Cloud Storage data when loading the environment's state.",
      }),
    ),
    skipPypiPackagesInstallation: t.Optional(
      t.Boolean({
        description:
          "Whether or not to skip installing Pypi packages when loading the environment's state.",
      }),
    ),
    snapshotPath: t.Optional(
      t.String({
        description:
          'A Cloud Storage path to a snapshot to load, e.g.: "gs://my-bucket/snapshots/project_location_environment_timestamp".',
      }),
    ),
  },
  { description: 'Request to load a snapshot into a Cloud Composer environment.' },
)

export const LoadSnapshotResponseSchema = t.Object(
  {},
  { description: 'Response to LoadSnapshotRequest.' },
)

export const OperationMetadataSchema = t.Object(
  {
    createTime: t.Optional(
      t.String({ description: 'Output only. The time the operation was submitted to the server.' }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          'Output only. The time when the operation terminated, regardless of its success. This field is unset if the operation is still ongoing.',
      }),
    ),
    operationType: t.Optional(
      t.UnionEnum(
        [
          'TYPE_UNSPECIFIED',
          'CREATE',
          'DELETE',
          'UPDATE',
          'CHECK',
          'SAVE_SNAPSHOT',
          'LOAD_SNAPSHOT',
        ],
        { description: 'Output only. The type of operation being performed.', default: undefined },
      ),
    ),
    resource: t.Optional(
      t.String({
        description:
          'Output only. The resource being operated on, as a [relative resource name]( /apis/design/resource_names#relative_resource_name).',
      }),
    ),
    resourceUuid: t.Optional(
      t.String({ description: 'Output only. The UUID of the resource being operated on.' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCESSFUL', 'FAILED'], {
        description: 'Output only. The current operation state.',
        default: undefined,
      }),
    ),
  },
  { description: 'Metadata describing an operation.' },
)

export const PollAirflowCommandResponseSchema = t.Object(
  {
    exitInfo: t.Optional(ExitInfoSchema),
    output: t.Optional(
      t.Array(LineSchema, {
        description:
          'Output from the command execution. It may not contain the full output and the caller may need to poll for more lines.',
      }),
    ),
    outputEnd: t.Optional(
      t.Boolean({
        description: 'Whether the command execution has finished and there is no more output.',
      }),
    ),
  },
  { description: 'Response to PollAirflowCommandRequest.' },
)

export const RestartWebServerRequestSchema = t.Object(
  {},
  { description: 'Restart Airflow web server.' },
)

export const SaveSnapshotRequestSchema = t.Object(
  {
    snapshotLocation: t.Optional(
      t.String({
        description:
          'Location in a Cloud Storage where the snapshot is going to be stored, e.g.: "gs://my-bucket/snapshots".',
      }),
    ),
  },
  { description: 'Request to create a snapshot of a Cloud Composer environment.' },
)

export const SaveSnapshotResponseSchema = t.Object(
  {
    snapshotPath: t.Optional(
      t.String({
        description:
          'The fully-resolved Cloud Storage path of the created snapshot, e.g.: "gs://my-bucket/snapshots/project_location_environment_timestamp". This field is populated only if the snapshot creation was successful.',
      }),
    ),
  },
  { description: 'Response to SaveSnapshotRequest.' },
)
