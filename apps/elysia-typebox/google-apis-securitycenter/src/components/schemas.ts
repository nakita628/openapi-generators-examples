import { t } from 'elysia'

export const GeolocationSchema = t.Object(
  { regionCode: t.Optional(t.String({ description: 'A CLDR.' })) },
  { description: 'Represents a geographical location for a given access.' },
)

export const ServiceAccountDelegationInfoSchema = t.Object(
  {
    principalEmail: t.Optional(t.String({ description: 'The email address of a Google account.' })),
    principalSubject: t.Optional(
      t.String({
        description:
          "A string representing the principal_subject associated with the identity. As compared to `principal_email`, supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format will be `principal://iam.googleapis.com/{identity pool name}/subjects/{subject}` except for some GKE identities (GKE_WORKLOAD, FREEFORM, GKE_HUB_WORKLOAD) that are still in the legacy format `serviceAccount:{identity pool name}[{subject}]`",
      }),
    ),
  },
  { description: 'Identity delegation history of an authenticated service account.' },
)

export const AccessSchema = t.Object(
  {
    callerIp: t.Optional(t.String({ description: 'Caller\'s IP address, such as "1.1.1.1".' })),
    callerIpGeo: t.Optional(GeolocationSchema),
    methodName: t.Optional(
      t.String({ description: 'The method that the service account called, e.g. "SetIamPolicy".' }),
    ),
    principalEmail: t.Optional(
      t.String({
        description:
          'Associated email, such as "foo@google.com". The email address of the authenticated user or a service account acting on behalf of a third party principal making the request. For third party identity callers, the `principal_subject` field is populated instead of this field. For privacy reasons, the principal email address is sometimes redacted. For more information, see [Caller identities in audit logs](https://cloud.google.com/logging/docs/audit#user-id).',
      }),
    ),
    principalSubject: t.Optional(
      t.String({
        description:
          "A string that represents the principal_subject that is associated with the identity. Unlike `principal_email`, `principal_subject` supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format is `principal://iam.googleapis.com/{identity pool name}/subject/{subject}`. Some GKE identities, such as GKE_WORKLOAD, FREEFORM, and GKE_HUB_WORKLOAD, still use the legacy format `serviceAccount:{identity pool name}[{subject}]`.",
      }),
    ),
    serviceAccountDelegationInfo: t.Optional(
      t.Array(ServiceAccountDelegationInfoSchema, {
        description:
          'The identity delegation history of an authenticated service account that made the request. The `serviceAccountDelegationInfo[]` object contains information about the real authorities that try to access Google Cloud resources by delegating on a service account. When multiple authorities are present, they are guaranteed to be sorted based on the original ordering of the identity delegation events.',
      }),
    ),
    serviceAccountKeyName: t.Optional(
      t.String({
        description:
          'The name of the service account key that was used to create or exchange credentials when authenticating the service account that made the request. This is a scheme-less URI full resource name. For example: "//iam.googleapis.com/projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}/keys/{key}". ',
      }),
    ),
    serviceName: t.Optional(
      t.String({
        description:
          'This is the API service that the service account made a call to, e.g. "iam.googleapis.com"',
      }),
    ),
    userAgentFamily: t.Optional(
      t.String({
        description:
          'Type of user agent associated with the finding. For example, an operating system shell or an embedded or standalone application.',
      }),
    ),
    userName: t.Optional(
      t.String({
        description:
          'A string that represents a username. The username provided depends on the type of the finding and is likely not an IAM principal. For example, this can be a system username if the finding is related to a virtual machine, or it can be an application login username.',
      }),
    ),
  },
  { description: 'Represents an access event.' },
)

export const AccessReviewSchema = t.Object(
  {
    group: t.Optional(
      t.String({ description: 'Group is the API Group of the Resource. "*" means all.' }),
    ),
    name: t.Optional(
      t.String({
        description: 'Name is the name of the resource being requested. Empty means all.',
      }),
    ),
    ns: t.Optional(
      t.String({
        description:
          'Namespace of the action being requested. Currently, there is no distinction between no namespace and all namespaces. Both are represented by "" (empty).',
      }),
    ),
    resource: t.Optional(
      t.String({ description: 'Resource is the optional resource type requested. "*" means all.' }),
    ),
    subresource: t.Optional(
      t.String({ description: 'Subresource is the optional subresource type.' }),
    ),
    verb: t.Optional(
      t.String({
        description:
          'Verb is a Kubernetes resource API verb, like: get, list, watch, create, update, delete, proxy. "*" means all.',
      }),
    ),
    version: t.Optional(
      t.String({ description: 'Version is the API Version of the Resource. "*" means all.' }),
    ),
  },
  {
    description:
      'Conveys information about a Kubernetes access review (e.g. kubectl auth can-i ...) that was involved in a finding.',
  },
)

export const CloudDlpDataProfileSchema = t.Object(
  {
    dataProfile: t.Optional(
      t.String({
        description:
          'Name of the data profile, for example, `projects/123/locations/europe/tableProfiles/8383929`.',
      }),
    ),
  },
  {
    description:
      'The [data profile](https://cloud.google.com/dlp/docs/data-profiles) associated with the finding.',
  },
)

export const CloudDlpInspectionSchema = t.Object(
  {
    fullScan: t.Optional(
      t.Boolean({
        description: 'Whether Cloud DLP scanned the complete resource or a sampled subset.',
      }),
    ),
    infoType: t.Optional(
      t.String({
        description:
          'The [type of information](https://cloud.google.com/dlp/docs/infotypes-reference) found, for example, `EMAIL_ADDRESS` or `STREET_ADDRESS`.',
      }),
    ),
    infoTypeCount: t.Optional(
      t.String({
        description:
          'The number of times Cloud DLP found this infoType within this job and resource.',
      }),
    ),
    inspectJob: t.Optional(
      t.String({
        description:
          'Name of the inspection job, for example, `projects/123/locations/europe/dlpJobs/i-8383929`.',
      }),
    ),
  },
  {
    description:
      'Details about the Cloud Data Loss Prevention (Cloud DLP) [inspection job](https://cloud.google.com/dlp/docs/concepts-job-triggers) that produced the finding.',
  },
)

export const ComplianceSchema = t.Object(
  {
    ids: t.Optional(
      t.Array(t.String(), { description: 'Policies within the standard/benchmark e.g. A.12.4.1' }),
    ),
    standard: t.Optional(
      t.String({
        description:
          'Refers to industry wide standards or benchmarks e.g. "cis", "pci", "owasp", etc.',
      }),
    ),
    version: t.Optional(t.String({ description: 'Version of the standard/benchmark e.g. 1.1' })),
  },
  {
    description:
      'Contains compliance information about a security standard indicating unmet recommendations.',
  },
)

export const ConfigSchema = t.Object(
  {
    moduleEnablementState: t.Optional(
      t.UnionEnum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'], {
        description:
          'The state of enablement for the module at its level of the resource hierarchy.',
        default: undefined,
      }),
    ),
    value: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The configuration value for the module. The absence of this field implies its inheritance from the parent.',
      }),
    ),
  },
  { description: 'Configuration of a module.' },
)

export const ConnectionSchema = t.Object(
  {
    destinationIp: t.Optional(
      t.String({
        description:
          'Destination IP address. Not present for sockets that are listening and not connected.',
      }),
    ),
    destinationPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Destination port. Not present for sockets that are listening and not connected.',
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(['PROTOCOL_UNSPECIFIED', 'ICMP', 'TCP', 'UDP', 'GRE', 'ESP'], {
        description: 'IANA Internet Protocol Number such as TCP(6) and UDP(17).',
        default: undefined,
      }),
    ),
    sourceIp: t.Optional(t.String({ description: 'Source IP address.' })),
    sourcePort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Source port.',
      }),
    ),
  },
  { description: 'Contains information about the IP connection associated with the finding.' },
)

export const ContactSchema = t.Object(
  {
    email: t.Optional(
      t.String({ description: 'An email address. For example, "`person123@company.com`".' }),
    ),
  },
  { description: 'The email address of a contact.' },
)

export const ContactDetailsSchema = t.Object(
  { contacts: t.Optional(t.Array(ContactSchema, { description: 'A list of contacts' })) },
  { description: 'The details pertaining to specific contacts' },
)

export const LabelSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Label name.' })),
    value: t.Optional(t.String({ description: 'Label value.' })),
  },
  {
    description:
      'Label represents a generic name=value label. Label has separate name and value fields to support filtering with contains().',
  },
)

export const ContainerSchema = t.Object(
  {
    imageId: t.Optional(
      t.String({
        description:
          'Optional container image id, when provided by the container runtime. Uniquely identifies the container image launched using a container image digest.',
      }),
    ),
    labels: t.Optional(
      t.Array(LabelSchema, {
        description: 'Container labels, as provided by the container runtime.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Container name.' })),
    uri: t.Optional(
      t.String({
        description:
          'Container image URI provided when configuring a pod/container. May identify a container image version using mutable tags.',
      }),
    ),
  },
  { description: 'Container associated with the finding.' },
)

export const ContainerThreatDetectionSettingsSchema = t.Object(
  {
    modules: t.Optional(
      t.Record(t.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the ContainerThreatDetectionSettings. Formats: * organizations/{organization}/containerThreatDetectionSettings * folders/{folder}/containerThreatDetectionSettings * projects/{project}/containerThreatDetectionSettings * projects/{project}/locations/{location}/clusters/{cluster}/containerThreatDetectionSettings',
      }),
    ),
    serviceAccount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The service account used by Container Threat Detection for scanning. Service accounts are scoped at the project level meaning this field will be empty at any level above a project.',
        readOnly: true,
      }),
    ),
    serviceEnablementState: t.Optional(
      t.UnionEnum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'], {
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Resource capturing the settings for the Container Threat Detection service.' },
)

export const Cvssv3Schema = t.Object(
  {
    attackComplexity: t.Optional(
      t.UnionEnum(
        ['ATTACK_COMPLEXITY_UNSPECIFIED', 'ATTACK_COMPLEXITY_LOW', 'ATTACK_COMPLEXITY_HIGH'],
        {
          description:
            "This metric describes the conditions beyond the attacker's control that must exist in order to exploit the vulnerability.",
          default: undefined,
        },
      ),
    ),
    attackVector: t.Optional(
      t.UnionEnum(
        [
          'ATTACK_VECTOR_UNSPECIFIED',
          'ATTACK_VECTOR_NETWORK',
          'ATTACK_VECTOR_ADJACENT',
          'ATTACK_VECTOR_LOCAL',
          'ATTACK_VECTOR_PHYSICAL',
        ],
        {
          description:
            'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. This metric reflects the context by which vulnerability exploitation is possible.',
          default: undefined,
        },
      ),
    ),
    availabilityImpact: t.Optional(
      t.UnionEnum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'], {
        description:
          'This metric measures the impact to the availability of the impacted component resulting from a successfully exploited vulnerability.',
        default: undefined,
      }),
    ),
    baseScore: t.Optional(
      t.Number({
        format: 'double',
        description: 'The base score is a function of the base metric scores.',
      }),
    ),
    confidentialityImpact: t.Optional(
      t.UnionEnum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'], {
        description:
          'This metric measures the impact to the confidentiality of the information resources managed by a software component due to a successfully exploited vulnerability.',
        default: undefined,
      }),
    ),
    integrityImpact: t.Optional(
      t.UnionEnum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'], {
        description:
          'This metric measures the impact to integrity of a successfully exploited vulnerability.',
        default: undefined,
      }),
    ),
    privilegesRequired: t.Optional(
      t.UnionEnum(
        [
          'PRIVILEGES_REQUIRED_UNSPECIFIED',
          'PRIVILEGES_REQUIRED_NONE',
          'PRIVILEGES_REQUIRED_LOW',
          'PRIVILEGES_REQUIRED_HIGH',
        ],
        {
          description:
            'This metric describes the level of privileges an attacker must possess before successfully exploiting the vulnerability.',
          default: undefined,
        },
      ),
    ),
    scope: t.Optional(
      t.UnionEnum(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED'], {
        description:
          'The Scope metric captures whether a vulnerability in one vulnerable component impacts resources in components beyond its security scope.',
        default: undefined,
      }),
    ),
    userInteraction: t.Optional(
      t.UnionEnum(
        ['USER_INTERACTION_UNSPECIFIED', 'USER_INTERACTION_NONE', 'USER_INTERACTION_REQUIRED'],
        {
          description:
            'This metric captures the requirement for a human user, other than the attacker, to participate in the successful compromise of the vulnerable component.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Common Vulnerability Scoring System version 3.' },
)

export const ReferenceSchema = t.Object(
  {
    source: t.Optional(t.String({ description: 'Source of the reference e.g. NVD' })),
    uri: t.Optional(
      t.String({
        description:
          'Uri for the mentioned source e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527.',
      }),
    ),
  },
  { description: 'Additional Links' },
)

export const CveSchema = t.Object(
  {
    cvssv3: t.Optional(Cvssv3Schema),
    id: t.Optional(
      t.String({ description: 'The unique identifier for the vulnerability. e.g. CVE-2021-34527' }),
    ),
    references: t.Optional(
      t.Array(ReferenceSchema, {
        description:
          'Additional information about the CVE. e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527',
      }),
    ),
    upstreamFixAvailable: t.Optional(
      t.Boolean({ description: 'Whether upstream fix is available for the CVE.' }),
    ),
  },
  {
    description:
      'CVE stands for Common Vulnerabilities and Exposures. More information: https://cve.mitre.org',
  },
)

export const DatabaseSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({ description: 'The human readable name of the database the user connected to.' }),
    ),
    grantees: t.Optional(
      t.Array(t.String(), {
        description:
          'The target usernames/roles/groups of a SQL privilege grant (not an IAM policy change).',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The full resource name of the database the user connected to, if it is supported by CAI. (https://google.aip.dev/122#full-resource-names)',
      }),
    ),
    query: t.Optional(
      t.String({ description: 'The SQL statement associated with the relevant access.' }),
    ),
    userName: t.Optional(
      t.String({
        description:
          'The username used to connect to the DB. This may not necessarily be an IAM principal, and has no required format.',
      }),
    ),
  },
  {
    description:
      'Represents database access information, such as queries. A database may be a sub-resource of an instance (as in the case of CloudSQL instances or Cloud Spanner instances), or the database instance itself. Some database resources may not have the full resource name populated because these resource types are not yet supported by Cloud Asset Inventory (e.g. CloudSQL databases). In these cases only the display name will be provided.',
  },
)

export const DetailsSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: 'The time the subscription has or will end.' })),
    startTime: t.Optional(
      t.String({ description: 'The time the subscription has or will start.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'STANDARD', 'TRIAL', 'ALPHA', 'DEMO', 'PAY_AS_YOU_GO'], {
        description: 'The type of subscription',
        default: undefined,
      }),
    ),
  },
  { description: 'Details of a subscription.' },
)

export const DetectionSchema = t.Object(
  {
    binary: t.Optional(
      t.String({
        description: 'The name of the binary associated with the memory hash signature detection.',
      }),
    ),
    percentPagesMatched: t.Optional(
      t.Number({
        format: 'double',
        description: 'The percentage of memory page hashes in the signature that were matched.',
      }),
    ),
  },
  { description: 'Memory hash detection contributing to the binary family match.' },
)

export const EnvironmentVariableSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: 'Environment variable name as a JSON encoded string.' }),
    ),
    val: t.Optional(
      t.String({ description: 'Environment variable value as a JSON encoded string.' }),
    ),
  },
  {
    description:
      'EnvironmentVariable is a name-value pair to store environment variables for Process.',
  },
)

export const EventThreatDetectionSettingsSchema = t.Object(
  {
    modules: t.Optional(
      t.Record(t.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the EventThreatDetectionSettings. Formats: * organizations/{organization}/eventThreatDetectionSettings * folders/{folder}/eventThreatDetectionSettings * projects/{project}/eventThreatDetectionSettings',
      }),
    ),
    serviceEnablementState: t.Optional(
      t.UnionEnum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'], {
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Resource capturing the settings for the Event Threat Detection service.' },
)

export const ExfilResourceSchema = t.Object(
  {
    components: t.Optional(
      t.Array(t.String(), {
        description:
          'Subcomponents of the asset that is exfiltrated - these could be URIs used during exfiltration, table names, databases, filenames, etc. For example, multiple tables may be exfiltrated from the same CloudSQL instance, or multiple files from the same Cloud Storage bucket.',
      }),
    ),
    name: t.Optional(
      t.String({ description: "Resource's URI (https://google.aip.dev/122#full-resource-names)" }),
    ),
  },
  { description: 'Resource that has been exfiltrated or exfiltrated_to.' },
)

export const ExfiltrationSchema = t.Object(
  {
    sources: t.Optional(
      t.Array(ExfilResourceSchema, {
        description:
          'If there are multiple sources, then the data is considered "joined" between them. For instance, BigQuery can join multiple tables, and each table would be considered a source.',
      }),
    ),
    targets: t.Optional(
      t.Array(ExfilResourceSchema, {
        description:
          'If there are multiple targets, each target would get a complete copy of the "joined" source data.',
      }),
    ),
  },
  {
    description:
      'Exfiltration represents a data exfiltration attempt of one or more sources to one or more targets. Sources represent the source of data that is exfiltrated, and Targets represents the destination the data was copied to.',
  },
)

export const ExprSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: t.Optional(
      t.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: t.Optional(
      t.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: t.Optional(
      t.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export const FileSchema = t.Object(
  {
    contents: t.Optional(
      t.String({
        description:
          'Prefix of the file contents as a JSON encoded string. (Currently only populated for Malicious Script Executed findings.)',
      }),
    ),
    hashedSize: t.Optional(
      t.String({
        description:
          'The length in bytes of the file prefix that was hashed. If hashed_size == size, any hashes reported represent the entire file.',
      }),
    ),
    partiallyHashed: t.Optional(
      t.Boolean({ description: 'True when the hash covers only a prefix of the file.' }),
    ),
    path: t.Optional(
      t.String({ description: 'Absolute path of the file as a JSON encoded string.' }),
    ),
    sha256: t.Optional(
      t.String({
        description:
          'SHA256 hash of the first hashed_size bytes of the file encoded as a hex string. If hashed_size == size, sha256 represents the SHA256 hash of the entire file.',
      }),
    ),
    size: t.Optional(t.String({ description: 'Size of the file in bytes.' })),
  },
  {
    description:
      'File information about the related binary/library used by an executable, or the script used by a script interpreter',
  },
)

export const GoogleCloudSecuritycenterV1ExternalSystemSchema = t.Object(
  {
    assignees: t.Optional(
      t.Array(t.String(), {
        description: 'References primary/secondary etc assignees in the external system.',
      }),
    ),
    externalSystemUpdateTime: t.Optional(
      t.String({
        description:
          "The most recent time when the corresponding finding's ticket/tracker was updated in the external system.",
      }),
    ),
    externalUid: t.Optional(
      t.String({
        description: "Identifier that's used to track the given finding in the external system.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Full resource name of the external system, for example: "organizations/1234/sources/5678/findings/123456/externalSystems/jira", "folders/1234/sources/5678/findings/123456/externalSystems/jira", "projects/1234/sources/5678/findings/123456/externalSystems/jira"',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          "Most recent status of the corresponding finding's ticket/tracker in the external system.",
      }),
    ),
  },
  { description: 'Representation of third party SIEM/SOAR fields within SCC.' },
)

export const IamBindingSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['ACTION_UNSPECIFIED', 'ADD', 'REMOVE'], {
        description: 'The action that was performed on a Binding.',
        default: undefined,
      }),
    ),
    member: t.Optional(
      t.String({
        description:
          'A single identity requesting access for a Cloud Platform resource, e.g. "foo@google.com".',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to "members". For example, "roles/viewer", "roles/editor", or "roles/owner".',
      }),
    ),
  },
  {
    description:
      "Represents a particular IAM binding, which captures a member's role addition, removal, or state.",
  },
)

export const MemoryHashSignatureSchema = t.Object(
  {
    binaryFamily: t.Optional(t.String({ description: 'The binary family.' })),
    detections: t.Optional(
      t.Array(DetectionSchema, {
        description: 'The list of memory hash detections contributing to the binary family match.',
      }),
    ),
  },
  { description: 'A signature corresponding to memory page hashes.' },
)

export const YaraRuleSignatureSchema = t.Object(
  { yaraRule: t.Optional(t.String({ description: 'The name of the YARA rule.' })) },
  { description: 'A signature corresponding to a YARA rule.' },
)

export const ProcessSignatureSchema = t.Object(
  {
    memoryHashSignature: t.Optional(MemoryHashSignatureSchema),
    yaraRuleSignature: t.Optional(YaraRuleSignatureSchema),
  },
  { description: 'Indicates what signature matched this process.' },
)

export const IndicatorSchema = t.Object(
  {
    domains: t.Optional(
      t.Array(t.String(), { description: 'List of domains associated to the Finding.' }),
    ),
    ipAddresses: t.Optional(
      t.Array(t.String(), {
        description: 'The list of IP addresses that are associated with the finding.',
      }),
    ),
    signatures: t.Optional(
      t.Array(ProcessSignatureSchema, {
        description:
          'The list of matched signatures indicating that the given process is present in the environment.',
      }),
    ),
    uris: t.Optional(
      t.Array(t.String(), { description: 'The list of URIs associated to the Findings.' }),
    ),
  },
  {
    description:
      "Represents what's commonly known as an _indicator of compromise_ (IoC) in computer forensics. This is an artifact observed on a network or in an operating system that, with high confidence, indicates a computer intrusion. For more information, see [Indicator of compromise](https://en.wikipedia.org/wiki/Indicator_of_compromise).",
  },
)

export const KernelRootkitSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Rootkit name when available.' })),
    unexpectedCodeModification: t.Optional(
      t.Boolean({
        description: 'True when unexpected modifications of kernel code memory are present.',
      }),
    ),
    unexpectedFtraceHandler: t.Optional(
      t.Boolean({
        description:
          'True when `ftrace` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
      }),
    ),
    unexpectedInterruptHandler: t.Optional(
      t.Boolean({
        description:
          'True when interrupt handlers that are are not in the expected kernel or module code regions are present.',
      }),
    ),
    unexpectedKernelCodePages: t.Optional(
      t.Boolean({
        description:
          'True when kernel code pages that are not in the expected kernel or module code regions are present.',
      }),
    ),
    unexpectedKprobeHandler: t.Optional(
      t.Boolean({
        description:
          'True when `kprobe` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
      }),
    ),
    unexpectedProcessesInRunqueue: t.Optional(
      t.Boolean({
        description:
          'True when unexpected processes in the scheduler run queue are present. Such processes are in the run queue, but not in the process task list.',
      }),
    ),
    unexpectedReadOnlyDataModification: t.Optional(
      t.Boolean({
        description:
          'True when unexpected modifications of kernel read-only data memory are present.',
      }),
    ),
    unexpectedSystemCallHandler: t.Optional(
      t.Boolean({
        description:
          'True when system call handlers that are are not in the expected kernel or module code regions are present.',
      }),
    ),
  },
  { description: 'Kernel mode rootkit signatures.' },
)

export const RoleSchema = t.Object(
  {
    kind: t.Optional(
      t.UnionEnum(['KIND_UNSPECIFIED', 'ROLE', 'CLUSTER_ROLE'], {
        description: 'Role type.',
        default: undefined,
      }),
    ),
    name: t.Optional(t.String({ description: 'Role name.' })),
    ns: t.Optional(t.String({ description: 'Role namespace.' })),
  },
  { description: 'Kubernetes Role or ClusterRole.' },
)

export const SubjectSchema = t.Object(
  {
    kind: t.Optional(
      t.UnionEnum(['AUTH_TYPE_UNSPECIFIED', 'USER', 'SERVICEACCOUNT', 'GROUP'], {
        description: 'Authentication type for subject.',
        default: undefined,
      }),
    ),
    name: t.Optional(t.String({ description: 'Name for subject.' })),
    ns: t.Optional(t.String({ description: 'Namespace for subject.' })),
  },
  { description: 'Represents a Kubernetes Subject.' },
)

export const GoogleCloudSecuritycenterV1BindingSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name for binding.' })),
    ns: t.Optional(t.String({ description: 'Namespace for binding.' })),
    role: t.Optional(RoleSchema),
    subjects: t.Optional(
      t.Array(SubjectSchema, {
        description:
          'Represents one or more subjects that are bound to the role. Not always available for PATCH requests.',
      }),
    ),
  },
  { description: 'Represents a Kubernetes RoleBinding or ClusterRoleBinding.' },
)

export const NodeSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description: 'Full Resource name of the Compute Engine VM running the cluster node.',
      }),
    ),
  },
  { description: 'Kubernetes Nodes associated with the finding.' },
)

export const NodePoolSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Kubernetes Node pool name.' })),
    nodes: t.Optional(t.Array(NodeSchema, { description: 'Nodes associated with the finding.' })),
  },
  { description: 'Provides GKE Node Pool information.' },
)

export const PodSchema = t.Object(
  {
    containers: t.Optional(
      t.Array(ContainerSchema, {
        description: 'Pod containers associated with this finding, if any.',
      }),
    ),
    labels: t.Optional(
      t.Array(LabelSchema, {
        description: 'Pod labels. For Kubernetes containers, these are applied to the container.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Kubernetes Pod name.' })),
    ns: t.Optional(t.String({ description: 'Kubernetes Pod namespace.' })),
  },
  { description: 'Kubernetes Pod.' },
)

export const KubernetesSchema = t.Object(
  {
    accessReviews: t.Optional(
      t.Array(AccessReviewSchema, {
        description:
          'Provides information on any Kubernetes access reviews (i.e. privilege checks) relevant to the finding.',
      }),
    ),
    bindings: t.Optional(
      t.Array(GoogleCloudSecuritycenterV1BindingSchema, {
        description:
          'Provides Kubernetes role binding information for findings that involve RoleBindings or ClusterRoleBindings.',
      }),
    ),
    nodePools: t.Optional(
      t.Array(NodePoolSchema, {
        description:
          'GKE Node Pools associated with the finding. This field will contain NodePool information for each Node, when it is available.',
      }),
    ),
    nodes: t.Optional(
      t.Array(NodeSchema, { description: 'Provides Kubernetes Node information.' }),
    ),
    pods: t.Optional(
      t.Array(PodSchema, {
        description:
          'Kubernetes Pods associated with the finding. This field will contain Pod records for each container that is owned by a Pod.',
      }),
    ),
    roles: t.Optional(
      t.Array(RoleSchema, {
        description:
          'Provides Kubernetes role information for findings that involve Roles or ClusterRoles.',
      }),
    ),
  },
  { description: 'Kubernetes-related attributes.' },
)

export const MitreAttackSchema = t.Object(
  {
    additionalTactics: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'TACTIC_UNSPECIFIED',
            'RECONNAISSANCE',
            'RESOURCE_DEVELOPMENT',
            'INITIAL_ACCESS',
            'EXECUTION',
            'PERSISTENCE',
            'PRIVILEGE_ESCALATION',
            'DEFENSE_EVASION',
            'CREDENTIAL_ACCESS',
            'DISCOVERY',
            'LATERAL_MOVEMENT',
            'COLLECTION',
            'COMMAND_AND_CONTROL',
            'EXFILTRATION',
            'IMPACT',
          ],
          { default: undefined },
        ),
        { description: 'Additional MITRE ATT&CK tactics related to this finding, if any.' },
      ),
    ),
    additionalTechniques: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'TECHNIQUE_UNSPECIFIED',
            'ACTIVE_SCANNING',
            'SCANNING_IP_BLOCKS',
            'INGRESS_TOOL_TRANSFER',
            'NATIVE_API',
            'SHARED_MODULES',
            'COMMAND_AND_SCRIPTING_INTERPRETER',
            'UNIX_SHELL',
            'RESOURCE_HIJACKING',
            'PROXY',
            'EXTERNAL_PROXY',
            'MULTI_HOP_PROXY',
            'DYNAMIC_RESOLUTION',
            'UNSECURED_CREDENTIALS',
            'VALID_ACCOUNTS',
            'LOCAL_ACCOUNTS',
            'CLOUD_ACCOUNTS',
            'NETWORK_DENIAL_OF_SERVICE',
            'PERMISSION_GROUPS_DISCOVERY',
            'CLOUD_GROUPS',
            'EXFILTRATION_OVER_WEB_SERVICE',
            'EXFILTRATION_TO_CLOUD_STORAGE',
            'ACCOUNT_MANIPULATION',
            'SSH_AUTHORIZED_KEYS',
            'CREATE_OR_MODIFY_SYSTEM_PROCESS',
            'STEAL_WEB_SESSION_COOKIE',
            'MODIFY_CLOUD_COMPUTE_INFRASTRUCTURE',
            'EXPLOIT_PUBLIC_FACING_APPLICATION',
            'MODIFY_AUTHENTICATION_PROCESS',
            'DATA_DESTRUCTION',
            'DOMAIN_POLICY_MODIFICATION',
            'IMPAIR_DEFENSES',
            'NETWORK_SERVICE_DISCOVERY',
            'ACCESS_TOKEN_MANIPULATION',
            'ABUSE_ELEVATION_CONTROL_MECHANISM',
            'DEFAULT_ACCOUNTS',
          ],
          { default: undefined },
        ),
        {
          description:
            'Additional MITRE ATT&CK techniques related to this finding, if any, along with any of their respective parent techniques.',
        },
      ),
    ),
    primaryTactic: t.Optional(
      t.UnionEnum(
        [
          'TACTIC_UNSPECIFIED',
          'RECONNAISSANCE',
          'RESOURCE_DEVELOPMENT',
          'INITIAL_ACCESS',
          'EXECUTION',
          'PERSISTENCE',
          'PRIVILEGE_ESCALATION',
          'DEFENSE_EVASION',
          'CREDENTIAL_ACCESS',
          'DISCOVERY',
          'LATERAL_MOVEMENT',
          'COLLECTION',
          'COMMAND_AND_CONTROL',
          'EXFILTRATION',
          'IMPACT',
        ],
        {
          description: 'The MITRE ATT&CK tactic most closely represented by this finding, if any.',
          default: undefined,
        },
      ),
    ),
    primaryTechniques: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'TECHNIQUE_UNSPECIFIED',
            'ACTIVE_SCANNING',
            'SCANNING_IP_BLOCKS',
            'INGRESS_TOOL_TRANSFER',
            'NATIVE_API',
            'SHARED_MODULES',
            'COMMAND_AND_SCRIPTING_INTERPRETER',
            'UNIX_SHELL',
            'RESOURCE_HIJACKING',
            'PROXY',
            'EXTERNAL_PROXY',
            'MULTI_HOP_PROXY',
            'DYNAMIC_RESOLUTION',
            'UNSECURED_CREDENTIALS',
            'VALID_ACCOUNTS',
            'LOCAL_ACCOUNTS',
            'CLOUD_ACCOUNTS',
            'NETWORK_DENIAL_OF_SERVICE',
            'PERMISSION_GROUPS_DISCOVERY',
            'CLOUD_GROUPS',
            'EXFILTRATION_OVER_WEB_SERVICE',
            'EXFILTRATION_TO_CLOUD_STORAGE',
            'ACCOUNT_MANIPULATION',
            'SSH_AUTHORIZED_KEYS',
            'CREATE_OR_MODIFY_SYSTEM_PROCESS',
            'STEAL_WEB_SESSION_COOKIE',
            'MODIFY_CLOUD_COMPUTE_INFRASTRUCTURE',
            'EXPLOIT_PUBLIC_FACING_APPLICATION',
            'MODIFY_AUTHENTICATION_PROCESS',
            'DATA_DESTRUCTION',
            'DOMAIN_POLICY_MODIFICATION',
            'IMPAIR_DEFENSES',
            'NETWORK_SERVICE_DISCOVERY',
            'ACCESS_TOKEN_MANIPULATION',
            'ABUSE_ELEVATION_CONTROL_MECHANISM',
            'DEFAULT_ACCOUNTS',
          ],
          { default: undefined },
        ),
        {
          description:
            'The MITRE ATT&CK technique most closely represented by this finding, if any. primary_techniques is a repeated field because there are multiple levels of MITRE ATT&CK techniques. If the technique most closely represented by this finding is a sub-technique (e.g. `SCANNING_IP_BLOCKS`), both the sub-technique and its parent technique(s) will be listed (e.g. `SCANNING_IP_BLOCKS`, `ACTIVE_SCANNING`).',
        },
      ),
    ),
    version: t.Optional(
      t.String({
        description: 'The MITRE ATT&CK version referenced by the above fields. E.g. "8".',
      }),
    ),
  },
  {
    description:
      'MITRE ATT&CK tactics and techniques related to this finding. See: https://attack.mitre.org',
  },
)

export const ProcessSchema = t.Object(
  {
    args: t.Optional(
      t.Array(t.String(), { description: 'Process arguments as JSON encoded strings.' }),
    ),
    argumentsTruncated: t.Optional(t.Boolean({ description: 'True if `args` is incomplete.' })),
    binary: t.Optional(FileSchema),
    envVariables: t.Optional(
      t.Array(EnvironmentVariableSchema, { description: 'Process environment variables.' }),
    ),
    envVariablesTruncated: t.Optional(
      t.Boolean({ description: 'True if `env_variables` is incomplete.' }),
    ),
    libraries: t.Optional(
      t.Array(FileSchema, { description: 'File information for libraries loaded by the process.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The process name visible in utilities like `top` and `ps`; it can be accessed via `/proc/[pid]/comm` and changed with `prctl(PR_SET_NAME)`.',
      }),
    ),
    parentPid: t.Optional(t.String({ description: 'The parent process id.' })),
    pid: t.Optional(t.String({ description: 'The process id.' })),
    script: t.Optional(FileSchema),
  },
  { description: 'Represents an operating system process.' },
)

export const SecurityMarksSchema = t.Object(
  {
    canonicalName: t.Optional(
      t.String({
        description:
          'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
      }),
    ),
    marks: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
      }),
    ),
  },
  {
    description:
      'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
  },
)

export const VulnerabilitySchema = t.Object(
  { cve: t.Optional(CveSchema) },
  { description: 'Refers to common vulnerability fields e.g. cve, cvss, cwe etc.' },
)

export const FindingSchema = t.Object(
  {
    access: t.Optional(AccessSchema),
    canonicalName: t.Optional(
      t.String({
        description:
          'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
      }),
    ),
    category: t.Optional(
      t.String({
        description:
          'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
      }),
    ),
    cloudDlpDataProfile: t.Optional(CloudDlpDataProfileSchema),
    cloudDlpInspection: t.Optional(CloudDlpInspectionSchema),
    compliances: t.Optional(
      t.Array(ComplianceSchema, {
        description:
          'Contains compliance information for security standards associated to the finding.',
      }),
    ),
    connections: t.Optional(
      t.Array(ConnectionSchema, {
        description: 'Contains information about the IP connection associated with the finding.',
      }),
    ),
    contacts: t.ReadonlyOptional(
      t.Record(t.String(), ContactDetailsSchema, {
        description:
          'Output only. Map containing the points of contact for the given finding. The key represents the type of contact, while the value contains a list of all the contacts that pertain. Please refer to: https://cloud.google.com/resource-manager/docs/managing-notification-contacts#notification-categories { "security": { "contacts": [ { "email": "person1@company.com" }, { "email": "person2@company.com" } ] } }',
        readOnly: true,
      }),
    ),
    containers: t.Optional(
      t.Array(ContainerSchema, {
        description:
          'Containers associated with the finding. This field provides information for both Kubernetes and non-Kubernetes containers.',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description: 'The time at which the finding was created in Security Command Center.',
      }),
    ),
    database: t.Optional(DatabaseSchema),
    description: t.Optional(t.String({ description: 'Contains more details about the finding.' })),
    eventTime: t.Optional(
      t.String({
        description:
          'The time the finding was first detected. If an existing finding is updated, then this is the time the update occurred. For example, if the finding represents an open firewall, this property captures the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding is later resolved, then this time reflects when the finding was resolved. This must not be set to a value greater than the current timestamp.',
      }),
    ),
    exfiltration: t.Optional(ExfiltrationSchema),
    externalSystems: t.ReadonlyOptional(
      t.Record(t.String(), GoogleCloudSecuritycenterV1ExternalSystemSchema, {
        description:
          'Output only. Third party SIEM/SOAR fields within SCC, contains external system information and external system finding fields.',
        readOnly: true,
      }),
    ),
    externalUri: t.Optional(
      t.String({
        description:
          'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
      }),
    ),
    files: t.Optional(t.Array(FileSchema, { description: 'File associated with the finding.' })),
    findingClass: t.Optional(
      t.UnionEnum(
        [
          'FINDING_CLASS_UNSPECIFIED',
          'THREAT',
          'VULNERABILITY',
          'MISCONFIGURATION',
          'OBSERVATION',
          'SCC_ERROR',
        ],
        { description: 'The class of the finding.', default: undefined },
      ),
    ),
    iamBindings: t.Optional(
      t.Array(IamBindingSchema, {
        description: 'Represents IAM bindings associated with the finding.',
      }),
    ),
    indicator: t.Optional(IndicatorSchema),
    kernelRootkit: t.Optional(KernelRootkitSchema),
    kubernetes: t.Optional(KubernetesSchema),
    mitreAttack: t.Optional(MitreAttackSchema),
    moduleName: t.Optional(
      t.String({
        description:
          'Unique identifier of the module which generated the finding. Example: folders/598186756061/securityHealthAnalyticsSettings/customModules/56799441161885',
      }),
    ),
    mute: t.Optional(
      t.UnionEnum(['MUTE_UNSPECIFIED', 'MUTED', 'UNMUTED', 'UNDEFINED'], {
        description:
          "Indicates the mute state of a finding (either muted, unmuted or undefined). Unlike other attributes of a finding, a finding provider shouldn't set the value of mute.",
        default: undefined,
      }),
    ),
    muteInitiator: t.Optional(
      t.String({
        description:
          'Records additional information about the mute operation, for example, the [mute configuration](/security-command-center/docs/how-to-mute-findings) that muted the finding and the user who muted the finding.',
      }),
    ),
    muteUpdateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The most recent time this finding was muted or unmuted.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The [relative resource name](https://cloud.google.com/apis/design/resource_names#relative_resource_name) of the finding. Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}", "projects/{project_id}/sources/{source_id}/findings/{finding_id}".',
      }),
    ),
    nextSteps: t.Optional(t.String({ description: 'Steps to address the finding.' })),
    parent: t.Optional(
      t.String({
        description:
          'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
      }),
    ),
    parentDisplayName: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The human readable display name of the finding source such as "Event Threat Detection" or "Security Health Analytics".',
        readOnly: true,
      }),
    ),
    processes: t.Optional(
      t.Array(ProcessSchema, {
        description: 'Represents operating system processes associated with the Finding.',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
      }),
    ),
    securityMarks: t.ReadonlyOptional(SecurityMarksSchema),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'], {
        description:
          'The severity of the finding. This field is managed by the source that writes the finding.',
        default: undefined,
      }),
    ),
    sourceProperties: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE'], {
        description: 'The state of the finding.',
        default: undefined,
      }),
    ),
    vulnerability: t.Optional(VulnerabilitySchema),
  },
  {
    description:
      'Security Command Center finding. A finding is a record of assessment data like security, risk, health, or privacy, that is ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, a cross-site scripting (XSS) vulnerability in an App Engine application is a finding.',
  },
)

export const FolderSchema = t.Object(
  {
    resourceFolder: t.Optional(
      t.String({
        description:
          'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      }),
    ),
    resourceFolderDisplayName: t.Optional(
      t.String({ description: 'The user defined display name for this folder.' }),
    ),
  },
  { description: 'Message that contains the resource name and display name of a folder resource.' },
)

export const GoogleCloudSecuritycenterV1BigQueryExportSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the BigQuery export was created. This field is set by the server and will be ignored if provided on export on creation.',
        readOnly: true,
      }),
    ),
    dataset: t.Optional(
      t.String({
        description:
          'The dataset to write findings\' updates to. Its format is "projects/[project_id]/datasets/[bigquery_dataset_id]". BigQuery Dataset unique ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_).',
      }),
    ),
    description: t.Optional(
      t.String({ description: 'The description of the export (max of 1024 characters).' }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'Expression that defines the filter to apply across create/update events of findings. The expression is a list of zero or more restrictions combined via logical operators `AND` and `OR`. Parentheses are supported, and `OR` has higher precedence than `AND`. Restrictions have the form ` ` and may have a `-` character in front of them to indicate negation. The fields map to those defined in the corresponding resource. The supported operators are: * `=` for all value types. * `>`, `<`, `>=`, `<=` for integer values. * `:`, meaning substring matching, for strings. The supported value types are: * string literals in quotes. * integer literals without quotes. * boolean literals `true` and `false` without quotes.',
      }),
    ),
    mostRecentEditor: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Email address of the user who last edited the BigQuery export. This field is set by the server and will be ignored if provided on export creation or update.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The relative resource name of this export. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name. Example format: "organizations/{organization_id}/bigQueryExports/{export_id}" Example format: "folders/{folder_id}/bigQueryExports/{export_id}" Example format: "projects/{project_id}/bigQueryExports/{export_id}" This field is provided in responses, and is ignored when provided in create requests.',
      }),
    ),
    principal: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The service account that needs permission to create table and upload data to the BigQuery dataset.',
        readOnly: true,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The most recent time at which the BigQuery export was updated. This field is set by the server and will be ignored if provided on export creation or update.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Configures how to deliver Findings to BigQuery Instance.' },
)

export const GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema = t.Object(
  {},
  { description: 'The response to a BulkMute request. Contains the LRO information.' },
)

export const GoogleCloudSecuritycenterV1PropertySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Name of the property for the custom output.' })),
    valueExpression: t.Optional(ExprSchema),
  },
  { description: 'An individual name-value pair that defines a custom source property.' },
)

export const GoogleCloudSecuritycenterV1CustomOutputSpecSchema = t.Object(
  {
    properties: t.Optional(
      t.Array(GoogleCloudSecuritycenterV1PropertySchema, {
        description: 'A list of custom output properties to add to the finding.',
      }),
    ),
  },
  {
    description:
      'A set of optional name-value pairs that define custom source properties to return with each finding that is generated by the custom module. The custom source properties that are defined here are included in the finding JSON under `sourceProperties`.',
  },
)

export const GoogleCloudSecuritycenterV1ResourceSelectorSchema = t.Object(
  {
    resourceTypes: t.Optional(
      t.Array(t.String(), { description: 'The resource types to run the detector on.' }),
    ),
  },
  { description: 'Resource for selecting resource type.' },
)

export const GoogleCloudSecuritycenterV1CustomConfigSchema = t.Object(
  {
    customOutput: t.Optional(GoogleCloudSecuritycenterV1CustomOutputSpecSchema),
    description: t.Optional(
      t.String({
        description:
          'Text that describes the vulnerability or misconfiguration that the custom module detects. This explanation is returned with each finding instance to help investigators understand the detected issue. The text must be enclosed in quotation marks.',
      }),
    ),
    predicate: t.Optional(ExprSchema),
    recommendation: t.Optional(
      t.String({
        description:
          'An explanation of the recommended steps that security teams can take to resolve the detected issue. This explanation is returned with each finding generated by this module in the `nextSteps` property of the finding JSON.',
      }),
    ),
    resourceSelector: t.Optional(GoogleCloudSecuritycenterV1ResourceSelectorSchema),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'], {
        description: 'The severity to assign to findings generated by the module.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Defines the properties in a custom module configuration for Security Health Analytics. Use the custom module configuration to create custom detectors that generate custom findings for resources that you specify.',
  },
)

export const GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema =
  t.Object(
    {
      customConfig: t.ReadonlyOptional(GoogleCloudSecuritycenterV1CustomConfigSchema),
      displayName: t.ReadonlyOptional(
        t.String({
          description:
            'Output only. The display name for the custom module. The name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
          readOnly: true,
        }),
      ),
      enablementState: t.ReadonlyOptional(
        t.UnionEnum(['ENABLEMENT_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED'], {
          description:
            'Output only. The effective state of enablement for the module at the given level of the hierarchy.',
          readOnly: true,
          default: undefined,
        }),
      ),
      name: t.ReadonlyOptional(
        t.String({
          description:
            'Output only. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}"',
          readOnly: true,
        }),
      ),
    },
    {
      description:
        'An EffectiveSecurityHealthAnalyticsCustomModule is the representation of a Security Health Analytics custom module at a specified level of the resource hierarchy: organization, folder, or project. If a custom module is inherited from a parent organization or folder, the value of the `enablementState` property in EffectiveSecurityHealthAnalyticsCustomModule is set to the value that is effective in the parent, instead of `INHERITED`. For example, if the module is enabled in a parent organization or folder, the effective enablement_state for the module in all child folders or projects is also `enabled`. EffectiveSecurityHealthAnalyticsCustomModule is read-only.',
    },
  )

export const GoogleCloudSecuritycenterV1MuteConfigSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time at which the mute config was created. This field is set by the server and will be ignored if provided on config creation.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'A description of the mute config.' })),
    displayName: t.Optional(
      t.String({ description: 'The human readable name to be displayed for the mute config.' }),
    ),
    filter: t.Optional(
      t.String({
        description:
          'Required. An expression that defines the filter to apply across create/update events of findings. While creating a filter string, be mindful of the scope in which the mute configuration is being created. E.g., If a filter contains project = X but is created under the project = Y scope, it might not match any findings. The following field and operator combinations are supported: * severity: `=`, `:` * category: `=`, `:` * resource.name: `=`, `:` * resource.project_name: `=`, `:` * resource.project_display_name: `=`, `:` * resource.folders.resource_folder: `=`, `:` * resource.parent_name: `=`, `:` * resource.parent_display_name: `=`, `:` * resource.type: `=`, `:` * finding_class: `=`, `:` * indicator.ip_addresses: `=`, `:` * indicator.domains: `=`, `:`',
      }),
    ),
    mostRecentEditor: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Email address of the user who last edited the mute config. This field is set by the server and will be ignored if provided on config creation or update.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'This field will be ignored if provided on config creation. Format "organizations/{organization}/muteConfigs/{mute_config}" "folders/{folder}/muteConfigs/{mute_config}" "projects/{project}/muteConfigs/{mute_config}"',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The most recent time at which the mute config was updated. This field is set by the server and will be ignored if provided on config creation or update.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A mute config is a Cloud SCC resource that contains the configuration to mute create/update events of findings.',
  },
)

export const GoogleCloudSecuritycenterV1ResourceSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'The human readable name of the resource.' })),
    folders: t.ReadonlyOptional(
      t.Array(FolderSchema, {
        description:
          'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      }),
    ),
    parent: t.Optional(t.String({ description: "The full resource name of resource's parent." })),
    parentDisplayName: t.Optional(
      t.String({ description: "The human readable name of resource's parent." }),
    ),
    project: t.Optional(
      t.String({ description: 'The full resource name of project that the resource belongs to.' }),
    ),
    projectDisplayName: t.Optional(
      t.String({ description: 'The project ID that the resource belongs to.' }),
    ),
    type: t.Optional(t.String({ description: 'The full resource type of the resource.' })),
  },
  { description: 'Information related to the Google Cloud resource.' },
)

export const GoogleCloudSecuritycenterV1NotificationMessageSchema = t.Object(
  {
    finding: t.Optional(FindingSchema),
    notificationConfigName: t.Optional(
      t.String({
        description: 'Name of the notification config that generated current notification.',
      }),
    ),
    resource: t.Optional(GoogleCloudSecuritycenterV1ResourceSchema),
  },
  { description: "Cloud SCC's Notification" },
)

export const GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema = t.Object(
  {
    duration: t.Optional(
      t.String({ description: 'The duration between asset discovery run start and end' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED'], {
        description: 'The state of an asset discovery run.',
        default: undefined,
      }),
    ),
  },
  { description: 'Response of asset discovery run' },
)

export const GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema = t.Object(
  {
    ancestorModule: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. If empty, indicates that the custom module was created in the organization, folder, or project in which you are viewing the custom module. Otherwise, `ancestor_module` specifies the organization or folder from which the custom module is inherited.',
        readOnly: true,
      }),
    ),
    customConfig: t.Optional(GoogleCloudSecuritycenterV1CustomConfigSchema),
    displayName: t.Optional(
      t.String({
        description:
          'The display name of the Security Health Analytics custom module. This display name becomes the finding category for all findings that are returned by this custom module. The display name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
      }),
    ),
    enablementState: t.Optional(
      t.UnionEnum(['ENABLEMENT_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED', 'INHERITED'], {
        description: 'The enablement state of the custom module.',
        default: undefined,
      }),
    ),
    lastEditor: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The editor that last updated the custom module.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Immutable. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/customModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/customModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/customModules/{customModule}" The id {customModule} is server-generated and is not user settable. It will be a numeric id containing 1-20 digits.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the custom module was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Represents an instance of a Security Health Analytics custom module, including its full module name, display name, enablement state, and last updated time. You can create a custom module at the organization, folder, or project level. Custom modules that you create at the organization or folder level are inherited by the child folders and projects.',
  },
)

export const GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema = t.Object(
  {
    duration: t.Optional(
      t.String({ description: 'The duration between asset discovery run start and end' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED'], {
        description: 'The state of an asset discovery run.',
        default: undefined,
      }),
    ),
  },
  { description: 'Response of asset discovery run' },
)

export const GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema = t.Object(
  {
    canonicalName: t.Optional(
      t.String({
        description:
          'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
      }),
    ),
    marks: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
      }),
    ),
  },
  {
    description:
      'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
  },
)

export const GoogleCloudSecuritycenterV1p1beta1FindingSchema = t.Object(
  {
    canonicalName: t.Optional(
      t.String({
        description:
          'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
      }),
    ),
    category: t.Optional(
      t.String({
        description:
          'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
      }),
    ),
    createTime: t.Optional(
      t.String({
        description: 'The time at which the finding was created in Security Command Center.',
      }),
    ),
    eventTime: t.Optional(
      t.String({
        description:
          'The time at which the event took place, or when an update to the finding occurred. For example, if the finding represents an open firewall it would capture the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding were to be resolved afterward, this time would reflect when the finding was resolved. Must not be set to a value greater than the current timestamp.',
      }),
    ),
    externalUri: t.Optional(
      t.String({
        description:
          'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The relative resource name of this finding. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}"',
      }),
    ),
    parent: t.Optional(
      t.String({
        description:
          'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
      }),
    ),
    resourceName: t.Optional(
      t.String({
        description:
          'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
      }),
    ),
    securityMarks: t.ReadonlyOptional(GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema),
    severity: t.Optional(
      t.UnionEnum(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'], {
        description:
          'The severity of the finding. This field is managed by the source that writes the finding.',
        default: undefined,
      }),
    ),
    sourceProperties: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE'], {
        description: 'The state of the finding.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Security Command Center finding. A finding is a record of assessment data (security, risk, health or privacy) ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, an XSS vulnerability in an App Engine application is a finding.',
  },
)

export const GoogleCloudSecuritycenterV1p1beta1FolderSchema = t.Object(
  {
    resourceFolder: t.Optional(
      t.String({
        description:
          'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      }),
    ),
    resourceFolderDisplayName: t.Optional(
      t.String({ description: 'The user defined display name for this folder.' }),
    ),
  },
  { description: 'Message that contains the resource name and display name of a folder resource.' },
)

export const GoogleCloudSecuritycenterV1p1beta1ResourceSchema = t.Object(
  {
    folders: t.ReadonlyOptional(
      t.Array(GoogleCloudSecuritycenterV1p1beta1FolderSchema, {
        description:
          'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      }),
    ),
    parent: t.Optional(t.String({ description: "The full resource name of resource's parent." })),
    parentDisplayName: t.Optional(
      t.String({ description: "The human readable name of resource's parent." }),
    ),
    project: t.Optional(
      t.String({ description: 'The full resource name of project that the resource belongs to.' }),
    ),
    projectDisplayName: t.Optional(
      t.String({ description: 'The project id that the resource belongs to.' }),
    ),
  },
  { description: 'Information related to the Google Cloud resource.' },
)

export const GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema = t.Object(
  {
    finding: t.Optional(GoogleCloudSecuritycenterV1p1beta1FindingSchema),
    notificationConfigName: t.Optional(
      t.String({
        description: 'Name of the notification config that generated current notification.',
      }),
    ),
    resource: t.Optional(GoogleCloudSecuritycenterV1p1beta1ResourceSchema),
  },
  { description: "Security Command Center's Notification" },
)

export const GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema = t.Object(
  {
    duration: t.Optional(
      t.String({ description: 'The duration between asset discovery run start and end' }),
    ),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED'], {
        description: 'The state of an asset discovery run.',
        default: undefined,
      }),
    ),
  },
  { description: 'Response of asset discovery run' },
)

export const OnboardingStateSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The resource name of the OnboardingState. Format: organizations/{organization}/onboardingState Format: folders/{folder}/onboardingState Format: projects/{project}/onboardingState',
      }),
    ),
    onboardingLevel: t.Optional(
      t.UnionEnum(
        [
          'ONBOARDING_LEVEL_UNSPECIFIED',
          'ONBOARDING_LEVEL_PROJECT',
          'ONBOARDING_LEVEL_ORGANIZATION',
        ],
        {
          description:
            "Describes the level a given organization, folder, or project is onboarded with SCC. If the resource wasn't onboarded, NOT_FOUND would have been thrown.",
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Resource capturing onboarding information for a given CRM resource.' },
)

export const RapidVulnerabilityDetectionSettingsSchema = t.Object(
  {
    modules: t.Optional(
      t.Record(t.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the RapidVulnerabilityDetectionSettings. Formats: * organizations/{organization}/rapidVulnerabilityDetectionSettings * folders/{folder}/rapidVulnerabilityDetectionSettings * projects/{project}/rapidVulnerabilityDetectionSettings',
      }),
    ),
    serviceEnablementState: t.Optional(
      t.UnionEnum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'], {
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Resource capturing the settings for the Rapid Vulnerability Detection service.' },
)

export const SecurityCenterSettingsSchema = t.Object(
  {
    logSinkProject: t.Optional(
      t.String({
        description:
          'The resource name of the project to send logs to. This project must be part of the organization this resource resides in. The format is `projects/{project_id}`. An empty value disables logging. This value is only referenced by services that support log sink. Please refer to the documentation for an updated list of compatible services. This may only be specified for organization level onboarding.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the SecurityCenterSettings. Format: organizations/{organization}/securityCenterSettings Format: folders/{folder}/securityCenterSettings Format: projects/{project}/securityCenterSettings',
      }),
    ),
    onboardingTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp of when the customer organization was onboarded to SCC.',
        readOnly: true,
      }),
    ),
    orgServiceAccount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The organization level service account to be used for security center components.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Resource capturing the settings for Security Center.' },
)

export const SecurityHealthAnalyticsSettingsSchema = t.Object(
  {
    modules: t.Optional(
      t.Record(t.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the SecurityHealthAnalyticsSettings. Formats: * organizations/{organization}/securityHealthAnalyticsSettings * folders/{folder}/securityHealthAnalyticsSettings * projects/{project}/securityHealthAnalyticsSettings',
      }),
    ),
    serviceAccount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The service account used by Security Health Analytics detectors.',
        readOnly: true,
      }),
    ),
    serviceEnablementState: t.Optional(
      t.UnionEnum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'], {
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Resource capturing the settings for the Security Health Analytics service.' },
)

export const SubscriptionSchema = t.Object(
  {
    details: t.Optional(DetailsSchema),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the subscription. Format: organizations/{organization}/subscription',
      }),
    ),
    tier: t.Optional(
      t.UnionEnum(['TIER_UNSPECIFIED', 'STANDARD', 'PREMIUM'], {
        description: 'The tier of SCC features this organization currently has access to.',
        default: undefined,
      }),
    ),
  },
  { description: "Resource capturing the state of an organization's subscription." },
)

export const VirtualMachineThreatDetectionSettingsSchema = t.Object(
  {
    modules: t.Optional(
      t.Record(t.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the VirtualMachineThreatDetectionSettings. Formats: * organizations/{organization}/virtualMachineThreatDetectionSettings * folders/{folder}/virtualMachineThreatDetectionSettings * projects/{project}/virtualMachineThreatDetectionSettings',
      }),
    ),
    serviceAccount: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The service account used by Virtual Machine Threat Detection detectors.',
        readOnly: true,
      }),
    ),
    serviceEnablementState: t.Optional(
      t.UnionEnum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'], {
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Resource capturing the settings for the Virtual Machine Threat Detection service.',
  },
)

export const WebSecurityScannerSettingsSchema = t.Object(
  {
    modules: t.Optional(
      t.Record(t.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name of the WebSecurityScannerSettings. Formats: * organizations/{organization}/webSecurityScannerSettings * folders/{folder}/webSecurityScannerSettings * projects/{project}/webSecurityScannerSettings',
      }),
    ),
    serviceEnablementState: t.Optional(
      t.UnionEnum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'], {
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Resource capturing the settings for the Web Security Scanner service.' },
)
