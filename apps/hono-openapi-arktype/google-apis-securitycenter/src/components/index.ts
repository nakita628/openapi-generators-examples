import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GeolocationSchema = type({ 'regionCode?': type('string').describe('A CLDR.') })
  .describe('Represents a geographical location for a given access.')
  .configure({ ref: 'Geolocation' })

export type Geolocation = typeof GeolocationSchema.infer

export const ServiceAccountDelegationInfoSchema = type({
  'principalEmail?': type('string').describe('The email address of a Google account.'),
  'principalSubject?': type('string').describe(
    "A string representing the principal_subject associated with the identity. As compared to `principal_email`, supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format will be `principal://iam.googleapis.com/{identity pool name}/subjects/{subject}` except for some GKE identities (GKE_WORKLOAD, FREEFORM, GKE_HUB_WORKLOAD) that are still in the legacy format `serviceAccount:{identity pool name}[{subject}]`",
  ),
})
  .describe('Identity delegation history of an authenticated service account.')
  .configure({ ref: 'ServiceAccountDelegationInfo' })

export type ServiceAccountDelegationInfo = typeof ServiceAccountDelegationInfoSchema.infer

export const AccessSchema = type({
  'callerIp?': type('string').describe('Caller\'s IP address, such as "1.1.1.1".'),
  'callerIpGeo?': GeolocationSchema.describe(
    "The caller IP's geolocation, which identifies where the call came from.",
  ),
  'methodName?': type('string').describe(
    'The method that the service account called, e.g. "SetIamPolicy".',
  ),
  'principalEmail?': type('string').describe(
    'Associated email, such as "foo@google.com". The email address of the authenticated user or a service account acting on behalf of a third party principal making the request. For third party identity callers, the `principal_subject` field is populated instead of this field. For privacy reasons, the principal email address is sometimes redacted. For more information, see [Caller identities in audit logs](https://cloud.google.com/logging/docs/audit#user-id).',
  ),
  'principalSubject?': type('string').describe(
    "A string that represents the principal_subject that is associated with the identity. Unlike `principal_email`, `principal_subject` supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format is `principal://iam.googleapis.com/{identity pool name}/subject/{subject}`. Some GKE identities, such as GKE_WORKLOAD, FREEFORM, and GKE_HUB_WORKLOAD, still use the legacy format `serviceAccount:{identity pool name}[{subject}]`.",
  ),
  'serviceAccountDelegationInfo?': type(ServiceAccountDelegationInfoSchema)
    .array()
    .describe(
      'The identity delegation history of an authenticated service account that made the request. The `serviceAccountDelegationInfo[]` object contains information about the real authorities that try to access Google Cloud resources by delegating on a service account. When multiple authorities are present, they are guaranteed to be sorted based on the original ordering of the identity delegation events.',
    ),
  'serviceAccountKeyName?': type('string').describe(
    'The name of the service account key that was used to create or exchange credentials when authenticating the service account that made the request. This is a scheme-less URI full resource name. For example: "//iam.googleapis.com/projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}/keys/{key}". ',
  ),
  'serviceName?': type('string').describe(
    'This is the API service that the service account made a call to, e.g. "iam.googleapis.com"',
  ),
  'userAgentFamily?': type('string').describe(
    'Type of user agent associated with the finding. For example, an operating system shell or an embedded or standalone application.',
  ),
  'userName?': type('string').describe(
    'A string that represents a username. The username provided depends on the type of the finding and is likely not an IAM principal. For example, this can be a system username if the finding is related to a virtual machine, or it can be an application login username.',
  ),
})
  .describe('Represents an access event.')
  .configure({ ref: 'Access' })

export type Access = typeof AccessSchema.infer

export const AccessReviewSchema = type({
  'group?': type('string').describe('Group is the API Group of the Resource. "*" means all.'),
  'name?': type('string').describe(
    'Name is the name of the resource being requested. Empty means all.',
  ),
  'ns?': type('string').describe(
    'Namespace of the action being requested. Currently, there is no distinction between no namespace and all namespaces. Both are represented by "" (empty).',
  ),
  'resource?': type('string').describe(
    'Resource is the optional resource type requested. "*" means all.',
  ),
  'subresource?': type('string').describe('Subresource is the optional subresource type.'),
  'verb?': type('string').describe(
    'Verb is a Kubernetes resource API verb, like: get, list, watch, create, update, delete, proxy. "*" means all.',
  ),
  'version?': type('string').describe('Version is the API Version of the Resource. "*" means all.'),
})
  .describe(
    'Conveys information about a Kubernetes access review (e.g. kubectl auth can-i ...) that was involved in a finding.',
  )
  .configure({ ref: 'AccessReview' })

export type AccessReview = typeof AccessReviewSchema.infer

export const CloudDlpDataProfileSchema = type({
  'dataProfile?': type('string').describe(
    'Name of the data profile, for example, `projects/123/locations/europe/tableProfiles/8383929`.',
  ),
})
  .describe(
    'The [data profile](https://cloud.google.com/dlp/docs/data-profiles) associated with the finding.',
  )
  .configure({ ref: 'CloudDlpDataProfile' })

export type CloudDlpDataProfile = typeof CloudDlpDataProfileSchema.infer

export const CloudDlpInspectionSchema = type({
  'fullScan?': type('boolean').describe(
    'Whether Cloud DLP scanned the complete resource or a sampled subset.',
  ),
  'infoType?': type('string').describe(
    'The [type of information](https://cloud.google.com/dlp/docs/infotypes-reference) found, for example, `EMAIL_ADDRESS` or `STREET_ADDRESS`.',
  ),
  'infoTypeCount?': type('string').describe(
    'The number of times Cloud DLP found this infoType within this job and resource.',
  ),
  'inspectJob?': type('string').describe(
    'Name of the inspection job, for example, `projects/123/locations/europe/dlpJobs/i-8383929`.',
  ),
})
  .describe(
    'Details about the Cloud Data Loss Prevention (Cloud DLP) [inspection job](https://cloud.google.com/dlp/docs/concepts-job-triggers) that produced the finding.',
  )
  .configure({ ref: 'CloudDlpInspection' })

export type CloudDlpInspection = typeof CloudDlpInspectionSchema.infer

export const ComplianceSchema = type({
  'ids?': type('string[]').describe('Policies within the standard/benchmark e.g. A.12.4.1'),
  'standard?': type('string').describe(
    'Refers to industry wide standards or benchmarks e.g. "cis", "pci", "owasp", etc.',
  ),
  'version?': type('string').describe('Version of the standard/benchmark e.g. 1.1'),
})
  .describe(
    'Contains compliance information about a security standard indicating unmet recommendations.',
  )
  .configure({ ref: 'Compliance' })

export type Compliance = typeof ComplianceSchema.infer

export const ConfigSchema = type({
  'moduleEnablementState?': type(
    "'ENABLEMENT_STATE_UNSPECIFIED' | 'INHERITED' | 'ENABLED' | 'DISABLED'",
  ).describe('The state of enablement for the module at its level of the resource hierarchy.'),
  'value?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'The configuration value for the module. The absence of this field implies its inheritance from the parent.',
  ),
})
  .describe('Configuration of a module.')
  .configure({ ref: 'Config' })

export type Config = typeof ConfigSchema.infer

export const ConnectionSchema = type({
  'destinationIp?': type('string').describe(
    'Destination IP address. Not present for sockets that are listening and not connected.',
  ),
  'destinationPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Destination port. Not present for sockets that are listening and not connected.',
  ),
  'protocol?': type("'PROTOCOL_UNSPECIFIED' | 'ICMP' | 'TCP' | 'UDP' | 'GRE' | 'ESP'").describe(
    'IANA Internet Protocol Number such as TCP(6) and UDP(17).',
  ),
  'sourceIp?': type('string').describe('Source IP address.'),
  'sourcePort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Source port.',
  ),
})
  .describe('Contains information about the IP connection associated with the finding.')
  .configure({ ref: 'Connection' })

export type Connection = typeof ConnectionSchema.infer

export const ContactSchema = type({
  'email?': type('string').describe('An email address. For example, "`person123@company.com`".'),
})
  .describe('The email address of a contact.')
  .configure({ ref: 'Contact' })

export type Contact = typeof ContactSchema.infer

export const ContactDetailsSchema = type({
  'contacts?': type(ContactSchema).array().describe('A list of contacts'),
})
  .describe('The details pertaining to specific contacts')
  .configure({ ref: 'ContactDetails' })

export type ContactDetails = typeof ContactDetailsSchema.infer

export const LabelSchema = type({
  'name?': type('string').describe('Label name.'),
  'value?': type('string').describe('Label value.'),
})
  .describe(
    'Label represents a generic name=value label. Label has separate name and value fields to support filtering with contains().',
  )
  .configure({ ref: 'Label' })

export type Label = typeof LabelSchema.infer

export const ContainerSchema = type({
  'imageId?': type('string').describe(
    'Optional container image id, when provided by the container runtime. Uniquely identifies the container image launched using a container image digest.',
  ),
  'labels?': type(LabelSchema)
    .array()
    .describe('Container labels, as provided by the container runtime.'),
  'name?': type('string').describe('Container name.'),
  'uri?': type('string').describe(
    'Container image URI provided when configuring a pod/container. May identify a container image version using mutable tags.',
  ),
})
  .describe('Container associated with the finding.')
  .configure({ ref: 'Container' })

export type Container = typeof ContainerSchema.infer

export const ContainerThreatDetectionSettingsSchema = type({
  'modules?': type({ '[string]': ConfigSchema }).describe(
    "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
  ),
  'name?': type('string').describe(
    'The resource name of the ContainerThreatDetectionSettings. Formats: * organizations/{organization}/containerThreatDetectionSettings * folders/{folder}/containerThreatDetectionSettings * projects/{project}/containerThreatDetectionSettings * projects/{project}/locations/{location}/clusters/{cluster}/containerThreatDetectionSettings',
  ),
  'serviceAccount?': type('string').describe(
    'Output only. The service account used by Container Threat Detection for scanning. Service accounts are scoped at the project level meaning this field will be empty at any level above a project.',
  ),
  'serviceEnablementState?': type(
    "'ENABLEMENT_STATE_UNSPECIFIED' | 'INHERITED' | 'ENABLED' | 'DISABLED'",
  ).describe(
    'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
  ),
  'updateTime?': type('string').describe('Output only. The time the settings were last updated.'),
})
  .describe('Resource capturing the settings for the Container Threat Detection service.')
  .configure({ ref: 'ContainerThreatDetectionSettings' })

export type ContainerThreatDetectionSettings = typeof ContainerThreatDetectionSettingsSchema.infer

export const Cvssv3Schema = type({
  'attackComplexity?': type(
    "'ATTACK_COMPLEXITY_UNSPECIFIED' | 'ATTACK_COMPLEXITY_LOW' | 'ATTACK_COMPLEXITY_HIGH'",
  ).describe(
    "This metric describes the conditions beyond the attacker's control that must exist in order to exploit the vulnerability.",
  ),
  'attackVector?': type(
    "'ATTACK_VECTOR_UNSPECIFIED' | 'ATTACK_VECTOR_NETWORK' | 'ATTACK_VECTOR_ADJACENT' | 'ATTACK_VECTOR_LOCAL' | 'ATTACK_VECTOR_PHYSICAL'",
  ).describe(
    'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. This metric reflects the context by which vulnerability exploitation is possible.',
  ),
  'availabilityImpact?': type(
    "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE'",
  ).describe(
    'This metric measures the impact to the availability of the impacted component resulting from a successfully exploited vulnerability.',
  ),
  'baseScore?': type('number').describe('The base score is a function of the base metric scores.'),
  'confidentialityImpact?': type(
    "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE'",
  ).describe(
    'This metric measures the impact to the confidentiality of the information resources managed by a software component due to a successfully exploited vulnerability.',
  ),
  'integrityImpact?': type(
    "'IMPACT_UNSPECIFIED' | 'IMPACT_HIGH' | 'IMPACT_LOW' | 'IMPACT_NONE'",
  ).describe(
    'This metric measures the impact to integrity of a successfully exploited vulnerability.',
  ),
  'privilegesRequired?': type(
    "'PRIVILEGES_REQUIRED_UNSPECIFIED' | 'PRIVILEGES_REQUIRED_NONE' | 'PRIVILEGES_REQUIRED_LOW' | 'PRIVILEGES_REQUIRED_HIGH'",
  ).describe(
    'This metric describes the level of privileges an attacker must possess before successfully exploiting the vulnerability.',
  ),
  'scope?': type("'SCOPE_UNSPECIFIED' | 'SCOPE_UNCHANGED' | 'SCOPE_CHANGED'").describe(
    'The Scope metric captures whether a vulnerability in one vulnerable component impacts resources in components beyond its security scope.',
  ),
  'userInteraction?': type(
    "'USER_INTERACTION_UNSPECIFIED' | 'USER_INTERACTION_NONE' | 'USER_INTERACTION_REQUIRED'",
  ).describe(
    'This metric captures the requirement for a human user, other than the attacker, to participate in the successful compromise of the vulnerable component.',
  ),
})
  .describe('Common Vulnerability Scoring System version 3.')
  .configure({ ref: 'Cvssv3' })

export type Cvssv3 = typeof Cvssv3Schema.infer

export const ReferenceSchema = type({
  'source?': type('string').describe('Source of the reference e.g. NVD'),
  'uri?': type('string').describe(
    'Uri for the mentioned source e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527.',
  ),
})
  .describe('Additional Links')
  .configure({ ref: 'Reference' })

export type Reference = typeof ReferenceSchema.infer

export const CveSchema = type({
  'cvssv3?': Cvssv3Schema.describe(
    'Describe Common Vulnerability Scoring System specified at https://www.first.org/cvss/v3.1/specification-document',
  ),
  'id?': type('string').describe(
    'The unique identifier for the vulnerability. e.g. CVE-2021-34527',
  ),
  'references?': type(ReferenceSchema)
    .array()
    .describe(
      'Additional information about the CVE. e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527',
    ),
  'upstreamFixAvailable?': type('boolean').describe(
    'Whether upstream fix is available for the CVE.',
  ),
})
  .describe(
    'CVE stands for Common Vulnerabilities and Exposures. More information: https://cve.mitre.org',
  )
  .configure({ ref: 'Cve' })

export type Cve = typeof CveSchema.infer

export const DatabaseSchema = type({
  'displayName?': type('string').describe(
    'The human readable name of the database the user connected to.',
  ),
  'grantees?': type('string[]').describe(
    'The target usernames/roles/groups of a SQL privilege grant (not an IAM policy change).',
  ),
  'name?': type('string').describe(
    'The full resource name of the database the user connected to, if it is supported by CAI. (https://google.aip.dev/122#full-resource-names)',
  ),
  'query?': type('string').describe('The SQL statement associated with the relevant access.'),
  'userName?': type('string').describe(
    'The username used to connect to the DB. This may not necessarily be an IAM principal, and has no required format.',
  ),
})
  .describe(
    'Represents database access information, such as queries. A database may be a sub-resource of an instance (as in the case of CloudSQL instances or Cloud Spanner instances), or the database instance itself. Some database resources may not have the full resource name populated because these resource types are not yet supported by Cloud Asset Inventory (e.g. CloudSQL databases). In these cases only the display name will be provided.',
  )
  .configure({ ref: 'Database' })

export type Database = typeof DatabaseSchema.infer

export const DetailsSchema = type({
  'endTime?': type('string').describe('The time the subscription has or will end.'),
  'startTime?': type('string').describe('The time the subscription has or will start.'),
  'type?': type(
    "'TYPE_UNSPECIFIED' | 'STANDARD' | 'TRIAL' | 'ALPHA' | 'DEMO' | 'PAY_AS_YOU_GO'",
  ).describe('The type of subscription'),
})
  .describe('Details of a subscription.')
  .configure({ ref: 'Details' })

export type Details = typeof DetailsSchema.infer

export const DetectionSchema = type({
  'binary?': type('string').describe(
    'The name of the binary associated with the memory hash signature detection.',
  ),
  'percentPagesMatched?': type('number').describe(
    'The percentage of memory page hashes in the signature that were matched.',
  ),
})
  .describe('Memory hash detection contributing to the binary family match.')
  .configure({ ref: 'Detection' })

export type Detection = typeof DetectionSchema.infer

export const EnvironmentVariableSchema = type({
  'name?': type('string').describe('Environment variable name as a JSON encoded string.'),
  'val?': type('string').describe('Environment variable value as a JSON encoded string.'),
})
  .describe('EnvironmentVariable is a name-value pair to store environment variables for Process.')
  .configure({ ref: 'EnvironmentVariable' })

export type EnvironmentVariable = typeof EnvironmentVariableSchema.infer

export const EventThreatDetectionSettingsSchema = type({
  'modules?': type({ '[string]': ConfigSchema }).describe(
    "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
  ),
  'name?': type('string').describe(
    'The resource name of the EventThreatDetectionSettings. Formats: * organizations/{organization}/eventThreatDetectionSettings * folders/{folder}/eventThreatDetectionSettings * projects/{project}/eventThreatDetectionSettings',
  ),
  'serviceEnablementState?': type(
    "'ENABLEMENT_STATE_UNSPECIFIED' | 'INHERITED' | 'ENABLED' | 'DISABLED'",
  ).describe(
    'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
  ),
  'updateTime?': type('string').describe('Output only. The time the settings were last updated.'),
})
  .describe('Resource capturing the settings for the Event Threat Detection service.')
  .configure({ ref: 'EventThreatDetectionSettings' })

export type EventThreatDetectionSettings = typeof EventThreatDetectionSettingsSchema.infer

export const ExfilResourceSchema = type({
  'components?': type('string[]').describe(
    'Subcomponents of the asset that is exfiltrated - these could be URIs used during exfiltration, table names, databases, filenames, etc. For example, multiple tables may be exfiltrated from the same CloudSQL instance, or multiple files from the same Cloud Storage bucket.',
  ),
  'name?': type('string').describe(
    "Resource's URI (https://google.aip.dev/122#full-resource-names)",
  ),
})
  .describe('Resource that has been exfiltrated or exfiltrated_to.')
  .configure({ ref: 'ExfilResource' })

export type ExfilResource = typeof ExfilResourceSchema.infer

export const ExfiltrationSchema = type({
  'sources?': type(ExfilResourceSchema)
    .array()
    .describe(
      'If there are multiple sources, then the data is considered "joined" between them. For instance, BigQuery can join multiple tables, and each table would be considered a source.',
    ),
  'targets?': type(ExfilResourceSchema)
    .array()
    .describe(
      'If there are multiple targets, each target would get a complete copy of the "joined" source data.',
    ),
})
  .describe(
    'Exfiltration represents a data exfiltration attempt of one or more sources to one or more targets. Sources represent the source of data that is exfiltrated, and Targets represents the destination the data was copied to.',
  )
  .configure({ ref: 'Exfiltration' })

export type Exfiltration = typeof ExfiltrationSchema.infer

export const ExprSchema = type({
  'description?': type('string').describe(
    'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
  ),
  'expression?': type('string').describe(
    'Textual representation of an expression in Common Expression Language syntax.',
  ),
  'location?': type('string').describe(
    'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
  ),
  'title?': type('string').describe(
    'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
  ),
})
  .describe(
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  )
  .configure({ ref: 'Expr' })

export type Expr = typeof ExprSchema.infer

export const FileSchema = type({
  'contents?': type('string').describe(
    'Prefix of the file contents as a JSON encoded string. (Currently only populated for Malicious Script Executed findings.)',
  ),
  'hashedSize?': type('string').describe(
    'The length in bytes of the file prefix that was hashed. If hashed_size == size, any hashes reported represent the entire file.',
  ),
  'partiallyHashed?': type('boolean').describe(
    'True when the hash covers only a prefix of the file.',
  ),
  'path?': type('string').describe('Absolute path of the file as a JSON encoded string.'),
  'sha256?': type('string').describe(
    'SHA256 hash of the first hashed_size bytes of the file encoded as a hex string. If hashed_size == size, sha256 represents the SHA256 hash of the entire file.',
  ),
  'size?': type('string').describe('Size of the file in bytes.'),
})
  .describe(
    'File information about the related binary/library used by an executable, or the script used by a script interpreter',
  )
  .configure({ ref: 'File' })

export type File = typeof FileSchema.infer

export const GoogleCloudSecuritycenterV1ExternalSystemSchema = type({
  'assignees?': type('string[]').describe(
    'References primary/secondary etc assignees in the external system.',
  ),
  'externalSystemUpdateTime?': type('string').describe(
    "The most recent time when the corresponding finding's ticket/tracker was updated in the external system.",
  ),
  'externalUid?': type('string').describe(
    "Identifier that's used to track the given finding in the external system.",
  ),
  'name?': type('string').describe(
    'Full resource name of the external system, for example: "organizations/1234/sources/5678/findings/123456/externalSystems/jira", "folders/1234/sources/5678/findings/123456/externalSystems/jira", "projects/1234/sources/5678/findings/123456/externalSystems/jira"',
  ),
  'status?': type('string').describe(
    "Most recent status of the corresponding finding's ticket/tracker in the external system.",
  ),
})
  .describe('Representation of third party SIEM/SOAR fields within SCC.')
  .configure({ ref: 'GoogleCloudSecuritycenterV1ExternalSystem' })

export type GoogleCloudSecuritycenterV1ExternalSystem =
  typeof GoogleCloudSecuritycenterV1ExternalSystemSchema.infer

export const IamBindingSchema = type({
  'action?': type("'ACTION_UNSPECIFIED' | 'ADD' | 'REMOVE'").describe(
    'The action that was performed on a Binding.',
  ),
  'member?': type('string').describe(
    'A single identity requesting access for a Cloud Platform resource, e.g. "foo@google.com".',
  ),
  'role?': type('string').describe(
    'Role that is assigned to "members". For example, "roles/viewer", "roles/editor", or "roles/owner".',
  ),
})
  .describe(
    "Represents a particular IAM binding, which captures a member's role addition, removal, or state.",
  )
  .configure({ ref: 'IamBinding' })

export type IamBinding = typeof IamBindingSchema.infer

export const MemoryHashSignatureSchema = type({
  'binaryFamily?': type('string').describe('The binary family.'),
  'detections?': type(DetectionSchema)
    .array()
    .describe('The list of memory hash detections contributing to the binary family match.'),
})
  .describe('A signature corresponding to memory page hashes.')
  .configure({ ref: 'MemoryHashSignature' })

export type MemoryHashSignature = typeof MemoryHashSignatureSchema.infer

export const YaraRuleSignatureSchema = type({
  'yaraRule?': type('string').describe('The name of the YARA rule.'),
})
  .describe('A signature corresponding to a YARA rule.')
  .configure({ ref: 'YaraRuleSignature' })

export type YaraRuleSignature = typeof YaraRuleSignatureSchema.infer

export const ProcessSignatureSchema = type({
  'memoryHashSignature?': MemoryHashSignatureSchema.describe(
    'Signature indicating that a binary family was matched.',
  ),
  'yaraRuleSignature?': YaraRuleSignatureSchema.describe(
    'Signature indicating that a YARA rule was matched.',
  ),
})
  .describe('Indicates what signature matched this process.')
  .configure({ ref: 'ProcessSignature' })

export type ProcessSignature = typeof ProcessSignatureSchema.infer

export const IndicatorSchema = type({
  'domains?': type('string[]').describe('List of domains associated to the Finding.'),
  'ipAddresses?': type('string[]').describe(
    'The list of IP addresses that are associated with the finding.',
  ),
  'signatures?': type(ProcessSignatureSchema)
    .array()
    .describe(
      'The list of matched signatures indicating that the given process is present in the environment.',
    ),
  'uris?': type('string[]').describe('The list of URIs associated to the Findings.'),
})
  .describe(
    "Represents what's commonly known as an _indicator of compromise_ (IoC) in computer forensics. This is an artifact observed on a network or in an operating system that, with high confidence, indicates a computer intrusion. For more information, see [Indicator of compromise](https://en.wikipedia.org/wiki/Indicator_of_compromise).",
  )
  .configure({ ref: 'Indicator' })

export type Indicator = typeof IndicatorSchema.infer

export const KernelRootkitSchema = type({
  'name?': type('string').describe('Rootkit name when available.'),
  'unexpectedCodeModification?': type('boolean').describe(
    'True when unexpected modifications of kernel code memory are present.',
  ),
  'unexpectedFtraceHandler?': type('boolean').describe(
    'True when `ftrace` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
  ),
  'unexpectedInterruptHandler?': type('boolean').describe(
    'True when interrupt handlers that are are not in the expected kernel or module code regions are present.',
  ),
  'unexpectedKernelCodePages?': type('boolean').describe(
    'True when kernel code pages that are not in the expected kernel or module code regions are present.',
  ),
  'unexpectedKprobeHandler?': type('boolean').describe(
    'True when `kprobe` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
  ),
  'unexpectedProcessesInRunqueue?': type('boolean').describe(
    'True when unexpected processes in the scheduler run queue are present. Such processes are in the run queue, but not in the process task list.',
  ),
  'unexpectedReadOnlyDataModification?': type('boolean').describe(
    'True when unexpected modifications of kernel read-only data memory are present.',
  ),
  'unexpectedSystemCallHandler?': type('boolean').describe(
    'True when system call handlers that are are not in the expected kernel or module code regions are present.',
  ),
})
  .describe('Kernel mode rootkit signatures.')
  .configure({ ref: 'KernelRootkit' })

export type KernelRootkit = typeof KernelRootkitSchema.infer

export const RoleSchema = type({
  'kind?': type("'KIND_UNSPECIFIED' | 'ROLE' | 'CLUSTER_ROLE'").describe('Role type.'),
  'name?': type('string').describe('Role name.'),
  'ns?': type('string').describe('Role namespace.'),
})
  .describe('Kubernetes Role or ClusterRole.')
  .configure({ ref: 'Role' })

export type Role = typeof RoleSchema.infer

export const SubjectSchema = type({
  'kind?': type("'AUTH_TYPE_UNSPECIFIED' | 'USER' | 'SERVICEACCOUNT' | 'GROUP'").describe(
    'Authentication type for subject.',
  ),
  'name?': type('string').describe('Name for subject.'),
  'ns?': type('string').describe('Namespace for subject.'),
})
  .describe('Represents a Kubernetes Subject.')
  .configure({ ref: 'Subject' })

export type Subject = typeof SubjectSchema.infer

export const GoogleCloudSecuritycenterV1BindingSchema = type({
  'name?': type('string').describe('Name for binding.'),
  'ns?': type('string').describe('Namespace for binding.'),
  'role?': RoleSchema.describe('The Role or ClusterRole referenced by the binding.'),
  'subjects?': type(SubjectSchema)
    .array()
    .describe(
      'Represents one or more subjects that are bound to the role. Not always available for PATCH requests.',
    ),
})
  .describe('Represents a Kubernetes RoleBinding or ClusterRoleBinding.')
  .configure({ ref: 'GoogleCloudSecuritycenterV1Binding' })

export type GoogleCloudSecuritycenterV1Binding =
  typeof GoogleCloudSecuritycenterV1BindingSchema.infer

export const NodeSchema = type({
  'name?': type('string').describe(
    'Full Resource name of the Compute Engine VM running the cluster node.',
  ),
})
  .describe('Kubernetes Nodes associated with the finding.')
  .configure({ ref: 'Node' })

export type Node = typeof NodeSchema.infer

export const NodePoolSchema = type({
  'name?': type('string').describe('Kubernetes Node pool name.'),
  'nodes?': type(NodeSchema).array().describe('Nodes associated with the finding.'),
})
  .describe('Provides GKE Node Pool information.')
  .configure({ ref: 'NodePool' })

export type NodePool = typeof NodePoolSchema.infer

export const PodSchema = type({
  'containers?': type(ContainerSchema)
    .array()
    .describe('Pod containers associated with this finding, if any.'),
  'labels?': type(LabelSchema)
    .array()
    .describe('Pod labels. For Kubernetes containers, these are applied to the container.'),
  'name?': type('string').describe('Kubernetes Pod name.'),
  'ns?': type('string').describe('Kubernetes Pod namespace.'),
})
  .describe('Kubernetes Pod.')
  .configure({ ref: 'Pod' })

export type Pod = typeof PodSchema.infer

export const KubernetesSchema = type({
  'accessReviews?': type(AccessReviewSchema)
    .array()
    .describe(
      'Provides information on any Kubernetes access reviews (i.e. privilege checks) relevant to the finding.',
    ),
  'bindings?': type(GoogleCloudSecuritycenterV1BindingSchema)
    .array()
    .describe(
      'Provides Kubernetes role binding information for findings that involve RoleBindings or ClusterRoleBindings.',
    ),
  'nodePools?': type(NodePoolSchema)
    .array()
    .describe(
      'GKE Node Pools associated with the finding. This field will contain NodePool information for each Node, when it is available.',
    ),
  'nodes?': type(NodeSchema).array().describe('Provides Kubernetes Node information.'),
  'pods?': type(PodSchema)
    .array()
    .describe(
      'Kubernetes Pods associated with the finding. This field will contain Pod records for each container that is owned by a Pod.',
    ),
  'roles?': type(RoleSchema)
    .array()
    .describe(
      'Provides Kubernetes role information for findings that involve Roles or ClusterRoles.',
    ),
})
  .describe('Kubernetes-related attributes.')
  .configure({ ref: 'Kubernetes' })

export type Kubernetes = typeof KubernetesSchema.infer

export const MitreAttackSchema = type({
  'additionalTactics?': type(
    "'TACTIC_UNSPECIFIED' | 'RECONNAISSANCE' | 'RESOURCE_DEVELOPMENT' | 'INITIAL_ACCESS' | 'EXECUTION' | 'PERSISTENCE' | 'PRIVILEGE_ESCALATION' | 'DEFENSE_EVASION' | 'CREDENTIAL_ACCESS' | 'DISCOVERY' | 'LATERAL_MOVEMENT' | 'COLLECTION' | 'COMMAND_AND_CONTROL' | 'EXFILTRATION' | 'IMPACT'",
  )
    .array()
    .describe('Additional MITRE ATT&CK tactics related to this finding, if any.'),
  'additionalTechniques?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'Additional MITRE ATT&CK techniques related to this finding, if any, along with any of their respective parent techniques.',
    ),
  'primaryTactic?': type(
    "'TACTIC_UNSPECIFIED' | 'RECONNAISSANCE' | 'RESOURCE_DEVELOPMENT' | 'INITIAL_ACCESS' | 'EXECUTION' | 'PERSISTENCE' | 'PRIVILEGE_ESCALATION' | 'DEFENSE_EVASION' | 'CREDENTIAL_ACCESS' | 'DISCOVERY' | 'LATERAL_MOVEMENT' | 'COLLECTION' | 'COMMAND_AND_CONTROL' | 'EXFILTRATION' | 'IMPACT'",
  ).describe('The MITRE ATT&CK tactic most closely represented by this finding, if any.'),
  'primaryTechniques?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'The MITRE ATT&CK technique most closely represented by this finding, if any. primary_techniques is a repeated field because there are multiple levels of MITRE ATT&CK techniques. If the technique most closely represented by this finding is a sub-technique (e.g. `SCANNING_IP_BLOCKS`), both the sub-technique and its parent technique(s) will be listed (e.g. `SCANNING_IP_BLOCKS`, `ACTIVE_SCANNING`).',
    ),
  'version?': type('string').describe(
    'The MITRE ATT&CK version referenced by the above fields. E.g. "8".',
  ),
})
  .describe(
    'MITRE ATT&CK tactics and techniques related to this finding. See: https://attack.mitre.org',
  )
  .configure({ ref: 'MitreAttack' })

export type MitreAttack = typeof MitreAttackSchema.infer

export const ProcessSchema = type({
  'args?': type('string[]').describe('Process arguments as JSON encoded strings.'),
  'argumentsTruncated?': type('boolean').describe('True if `args` is incomplete.'),
  'binary?': FileSchema.describe('File information for the process executable.'),
  'envVariables?': type(EnvironmentVariableSchema)
    .array()
    .describe('Process environment variables.'),
  'envVariablesTruncated?': type('boolean').describe('True if `env_variables` is incomplete.'),
  'libraries?': type(FileSchema)
    .array()
    .describe('File information for libraries loaded by the process.'),
  'name?': type('string').describe(
    'The process name visible in utilities like `top` and `ps`; it can be accessed via `/proc/[pid]/comm` and changed with `prctl(PR_SET_NAME)`.',
  ),
  'parentPid?': type('string').describe('The parent process id.'),
  'pid?': type('string').describe('The process id.'),
  'script?': FileSchema.describe(
    'When the process represents the invocation of a script, `binary` provides information about the interpreter while `script` provides information about the script file provided to the interpreter.',
  ),
})
  .describe('Represents an operating system process.')
  .configure({ ref: 'Process' })

export type Process = typeof ProcessSchema.infer

export const SecurityMarksSchema = type({
  'canonicalName?': type('string').describe(
    'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
  ),
  'marks?': type({ '[string]': 'string' }).describe(
    'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
  ),
  'name?': type('string').describe(
    'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
  ),
})
  .describe(
    'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
  )
  .configure({ ref: 'SecurityMarks' })

export type SecurityMarks = typeof SecurityMarksSchema.infer

export const VulnerabilitySchema = type({
  'cve?': CveSchema.describe(
    'CVE stands for Common Vulnerabilities and Exposures (https://cve.mitre.org/about/)',
  ),
})
  .describe('Refers to common vulnerability fields e.g. cve, cvss, cwe etc.')
  .configure({ ref: 'Vulnerability' })

export type Vulnerability = typeof VulnerabilitySchema.infer

export const FindingSchema = type({
  'access?': AccessSchema.describe(
    'Access details associated with the finding, such as more information on the caller, which method was accessed, and from where.',
  ),
  'canonicalName?': type('string').describe(
    'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
  ),
  'category?': type('string').describe(
    'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
  ),
  'cloudDlpDataProfile?': CloudDlpDataProfileSchema.describe(
    'Cloud DLP data profile that is associated with the finding.',
  ),
  'cloudDlpInspection?': CloudDlpInspectionSchema.describe(
    'Cloud Data Loss Prevention (Cloud DLP) inspection results that are associated with the finding.',
  ),
  'compliances?': type(ComplianceSchema)
    .array()
    .describe('Contains compliance information for security standards associated to the finding.'),
  'connections?': type(ConnectionSchema)
    .array()
    .describe('Contains information about the IP connection associated with the finding.'),
  'contacts?': type({ '[string]': ContactDetailsSchema }).describe(
    'Output only. Map containing the points of contact for the given finding. The key represents the type of contact, while the value contains a list of all the contacts that pertain. Please refer to: https://cloud.google.com/resource-manager/docs/managing-notification-contacts#notification-categories { "security": { "contacts": [ { "email": "person1@company.com" }, { "email": "person2@company.com" } ] } }',
  ),
  'containers?': type(ContainerSchema)
    .array()
    .describe(
      'Containers associated with the finding. This field provides information for both Kubernetes and non-Kubernetes containers.',
    ),
  'createTime?': type('string').describe(
    'The time at which the finding was created in Security Command Center.',
  ),
  'database?': DatabaseSchema.describe('Database associated with the finding.'),
  'description?': type('string').describe('Contains more details about the finding.'),
  'eventTime?': type('string').describe(
    'The time the finding was first detected. If an existing finding is updated, then this is the time the update occurred. For example, if the finding represents an open firewall, this property captures the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding is later resolved, then this time reflects when the finding was resolved. This must not be set to a value greater than the current timestamp.',
  ),
  'exfiltration?': ExfiltrationSchema.describe(
    'Represents exfiltrations associated with the finding.',
  ),
  'externalSystems?': type({
    '[string]': GoogleCloudSecuritycenterV1ExternalSystemSchema,
  }).describe(
    'Output only. Third party SIEM/SOAR fields within SCC, contains external system information and external system finding fields.',
  ),
  'externalUri?': type('string').describe(
    'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
  ),
  'files?': type(FileSchema).array().describe('File associated with the finding.'),
  'findingClass?': type(
    "'FINDING_CLASS_UNSPECIFIED' | 'THREAT' | 'VULNERABILITY' | 'MISCONFIGURATION' | 'OBSERVATION' | 'SCC_ERROR'",
  ).describe('The class of the finding.'),
  'iamBindings?': type(IamBindingSchema)
    .array()
    .describe('Represents IAM bindings associated with the finding.'),
  'indicator?': IndicatorSchema.describe(
    "Represents what's commonly known as an *indicator of compromise* (IoC) in computer forensics. This is an artifact observed on a network or in an operating system that, with high confidence, indicates a computer intrusion. For more information, see [Indicator of compromise](https://en.wikipedia.org/wiki/Indicator_of_compromise).",
  ),
  'kernelRootkit?': KernelRootkitSchema.describe('Signature of the kernel rootkit.'),
  'kubernetes?': KubernetesSchema.describe('Kubernetes resources associated with the finding.'),
  'mitreAttack?': MitreAttackSchema.describe(
    'MITRE ATT&CK tactics and techniques related to this finding. See: https://attack.mitre.org',
  ),
  'moduleName?': type('string').describe(
    'Unique identifier of the module which generated the finding. Example: folders/598186756061/securityHealthAnalyticsSettings/customModules/56799441161885',
  ),
  'mute?': type("'MUTE_UNSPECIFIED' | 'MUTED' | 'UNMUTED' | 'UNDEFINED'").describe(
    "Indicates the mute state of a finding (either muted, unmuted or undefined). Unlike other attributes of a finding, a finding provider shouldn't set the value of mute.",
  ),
  'muteInitiator?': type('string').describe(
    'Records additional information about the mute operation, for example, the [mute configuration](/security-command-center/docs/how-to-mute-findings) that muted the finding and the user who muted the finding.',
  ),
  'muteUpdateTime?': type('string').describe(
    'Output only. The most recent time this finding was muted or unmuted.',
  ),
  'name?': type('string').describe(
    'The [relative resource name](https://cloud.google.com/apis/design/resource_names#relative_resource_name) of the finding. Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}", "projects/{project_id}/sources/{source_id}/findings/{finding_id}".',
  ),
  'nextSteps?': type('string').describe('Steps to address the finding.'),
  'parent?': type('string').describe(
    'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
  ),
  'parentDisplayName?': type('string').describe(
    'Output only. The human readable display name of the finding source such as "Event Threat Detection" or "Security Health Analytics".',
  ),
  'processes?': type(ProcessSchema)
    .array()
    .describe('Represents operating system processes associated with the Finding.'),
  'resourceName?': type('string').describe(
    'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
  ),
  'securityMarks?': SecurityMarksSchema.describe(
    'Output only. User specified security marks. These marks are entirely managed by the user and come from the SecurityMarks resource that belongs to the finding.',
  ),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'").describe(
    'The severity of the finding. This field is managed by the source that writes the finding.',
  ),
  'sourceProperties?': type({ '[string]': 'unknown' }).describe(
    'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'INACTIVE'").describe(
    'The state of the finding.',
  ),
  'vulnerability?': VulnerabilitySchema.describe(
    'Represents vulnerability-specific fields like CVE and CVSS scores. CVE stands for Common Vulnerabilities and Exposures (https://cve.mitre.org/about/)',
  ),
})
  .describe(
    'Security Command Center finding. A finding is a record of assessment data like security, risk, health, or privacy, that is ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, a cross-site scripting (XSS) vulnerability in an App Engine application is a finding.',
  )
  .configure({ ref: 'Finding' })

export type Finding = typeof FindingSchema.infer

export const FolderSchema = type({
  'resourceFolder?': type('string').describe(
    'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
  ),
  'resourceFolderDisplayName?': type('string').describe(
    'The user defined display name for this folder.',
  ),
})
  .describe('Message that contains the resource name and display name of a folder resource.')
  .configure({ ref: 'Folder' })

export type Folder = typeof FolderSchema.infer

export const GoogleCloudSecuritycenterV1BigQueryExportSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time at which the BigQuery export was created. This field is set by the server and will be ignored if provided on export on creation.',
  ),
  'dataset?': type('string').describe(
    'The dataset to write findings\' updates to. Its format is "projects/[project_id]/datasets/[bigquery_dataset_id]". BigQuery Dataset unique ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_).',
  ),
  'description?': type('string').describe(
    'The description of the export (max of 1024 characters).',
  ),
  'filter?': type('string').describe(
    'Expression that defines the filter to apply across create/update events of findings. The expression is a list of zero or more restrictions combined via logical operators `AND` and `OR`. Parentheses are supported, and `OR` has higher precedence than `AND`. Restrictions have the form ` ` and may have a `-` character in front of them to indicate negation. The fields map to those defined in the corresponding resource. The supported operators are: * `=` for all value types. * `>`, `<`, `>=`, `<=` for integer values. * `:`, meaning substring matching, for strings. The supported value types are: * string literals in quotes. * integer literals without quotes. * boolean literals `true` and `false` without quotes.',
  ),
  'mostRecentEditor?': type('string').describe(
    'Output only. Email address of the user who last edited the BigQuery export. This field is set by the server and will be ignored if provided on export creation or update.',
  ),
  'name?': type('string').describe(
    'The relative resource name of this export. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name. Example format: "organizations/{organization_id}/bigQueryExports/{export_id}" Example format: "folders/{folder_id}/bigQueryExports/{export_id}" Example format: "projects/{project_id}/bigQueryExports/{export_id}" This field is provided in responses, and is ignored when provided in create requests.',
  ),
  'principal?': type('string').describe(
    'Output only. The service account that needs permission to create table and upload data to the BigQuery dataset.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The most recent time at which the BigQuery export was updated. This field is set by the server and will be ignored if provided on export creation or update.',
  ),
})
  .describe('Configures how to deliver Findings to BigQuery Instance.')
  .configure({ ref: 'GoogleCloudSecuritycenterV1BigQueryExport' })

export type GoogleCloudSecuritycenterV1BigQueryExport =
  typeof GoogleCloudSecuritycenterV1BigQueryExportSchema.infer

export const GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema = type({})
  .describe('The response to a BulkMute request. Contains the LRO information.')
  .configure({ ref: 'GoogleCloudSecuritycenterV1BulkMuteFindingsResponse' })

export type GoogleCloudSecuritycenterV1BulkMuteFindingsResponse =
  typeof GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema.infer

export const GoogleCloudSecuritycenterV1PropertySchema = type({
  'name?': type('string').describe('Name of the property for the custom output.'),
  'valueExpression?': ExprSchema.describe(
    'The CEL expression for the custom output. A resource property can be specified to return the value of the property or a text string enclosed in quotation marks.',
  ),
})
  .describe('An individual name-value pair that defines a custom source property.')
  .configure({ ref: 'GoogleCloudSecuritycenterV1Property' })

export type GoogleCloudSecuritycenterV1Property =
  typeof GoogleCloudSecuritycenterV1PropertySchema.infer

export const GoogleCloudSecuritycenterV1CustomOutputSpecSchema = type({
  'properties?': type(GoogleCloudSecuritycenterV1PropertySchema)
    .array()
    .describe('A list of custom output properties to add to the finding.'),
})
  .describe(
    'A set of optional name-value pairs that define custom source properties to return with each finding that is generated by the custom module. The custom source properties that are defined here are included in the finding JSON under `sourceProperties`.',
  )
  .configure({ ref: 'GoogleCloudSecuritycenterV1CustomOutputSpec' })

export type GoogleCloudSecuritycenterV1CustomOutputSpec =
  typeof GoogleCloudSecuritycenterV1CustomOutputSpecSchema.infer

export const GoogleCloudSecuritycenterV1ResourceSelectorSchema = type({
  'resourceTypes?': type('string[]').describe('The resource types to run the detector on.'),
})
  .describe('Resource for selecting resource type.')
  .configure({ ref: 'GoogleCloudSecuritycenterV1ResourceSelector' })

export type GoogleCloudSecuritycenterV1ResourceSelector =
  typeof GoogleCloudSecuritycenterV1ResourceSelectorSchema.infer

export const GoogleCloudSecuritycenterV1CustomConfigSchema = type({
  'customOutput?': GoogleCloudSecuritycenterV1CustomOutputSpecSchema.describe(
    'Custom output properties.',
  ),
  'description?': type('string').describe(
    'Text that describes the vulnerability or misconfiguration that the custom module detects. This explanation is returned with each finding instance to help investigators understand the detected issue. The text must be enclosed in quotation marks.',
  ),
  'predicate?': ExprSchema.describe(
    'The CEL expression to evaluate to produce findings. When the expression evaluates to true against a resource, a finding is generated.',
  ),
  'recommendation?': type('string').describe(
    'An explanation of the recommended steps that security teams can take to resolve the detected issue. This explanation is returned with each finding generated by this module in the `nextSteps` property of the finding JSON.',
  ),
  'resourceSelector?': GoogleCloudSecuritycenterV1ResourceSelectorSchema.describe(
    'The resource types that the custom module operates on. Each custom module can specify up to 5 resource types.',
  ),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'").describe(
    'The severity to assign to findings generated by the module.',
  ),
})
  .describe(
    'Defines the properties in a custom module configuration for Security Health Analytics. Use the custom module configuration to create custom detectors that generate custom findings for resources that you specify.',
  )
  .configure({ ref: 'GoogleCloudSecuritycenterV1CustomConfig' })

export type GoogleCloudSecuritycenterV1CustomConfig =
  typeof GoogleCloudSecuritycenterV1CustomConfigSchema.infer

export const GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema = type({
  'customConfig?': GoogleCloudSecuritycenterV1CustomConfigSchema.describe(
    'Output only. The user-specified configuration for the module.',
  ),
  'displayName?': type('string').describe(
    'Output only. The display name for the custom module. The name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
  ),
  'enablementState?': type("'ENABLEMENT_STATE_UNSPECIFIED' | 'ENABLED' | 'DISABLED'").describe(
    'Output only. The effective state of enablement for the module at the given level of the hierarchy.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}"',
  ),
})
  .describe(
    'An EffectiveSecurityHealthAnalyticsCustomModule is the representation of a Security Health Analytics custom module at a specified level of the resource hierarchy: organization, folder, or project. If a custom module is inherited from a parent organization or folder, the value of the `enablementState` property in EffectiveSecurityHealthAnalyticsCustomModule is set to the value that is effective in the parent, instead of `INHERITED`. For example, if the module is enabled in a parent organization or folder, the effective enablement_state for the module in all child folders or projects is also `enabled`. EffectiveSecurityHealthAnalyticsCustomModule is read-only.',
  )
  .configure({ ref: 'GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModule' })

export type GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModule =
  typeof GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema.infer

export const GoogleCloudSecuritycenterV1MuteConfigSchema = type({
  'createTime?': type('string').describe(
    'Output only. The time at which the mute config was created. This field is set by the server and will be ignored if provided on config creation.',
  ),
  'description?': type('string').describe('A description of the mute config.'),
  'displayName?': type('string').describe(
    'The human readable name to be displayed for the mute config.',
  ),
  'filter?': type('string').describe(
    'Required. An expression that defines the filter to apply across create/update events of findings. While creating a filter string, be mindful of the scope in which the mute configuration is being created. E.g., If a filter contains project = X but is created under the project = Y scope, it might not match any findings. The following field and operator combinations are supported: * severity: `=`, `:` * category: `=`, `:` * resource.name: `=`, `:` * resource.project_name: `=`, `:` * resource.project_display_name: `=`, `:` * resource.folders.resource_folder: `=`, `:` * resource.parent_name: `=`, `:` * resource.parent_display_name: `=`, `:` * resource.type: `=`, `:` * finding_class: `=`, `:` * indicator.ip_addresses: `=`, `:` * indicator.domains: `=`, `:`',
  ),
  'mostRecentEditor?': type('string').describe(
    'Output only. Email address of the user who last edited the mute config. This field is set by the server and will be ignored if provided on config creation or update.',
  ),
  'name?': type('string').describe(
    'This field will be ignored if provided on config creation. Format "organizations/{organization}/muteConfigs/{mute_config}" "folders/{folder}/muteConfigs/{mute_config}" "projects/{project}/muteConfigs/{mute_config}"',
  ),
  'updateTime?': type('string').describe(
    'Output only. The most recent time at which the mute config was updated. This field is set by the server and will be ignored if provided on config creation or update.',
  ),
})
  .describe(
    'A mute config is a Cloud SCC resource that contains the configuration to mute create/update events of findings.',
  )
  .configure({ ref: 'GoogleCloudSecuritycenterV1MuteConfig' })

export type GoogleCloudSecuritycenterV1MuteConfig =
  typeof GoogleCloudSecuritycenterV1MuteConfigSchema.infer

export const GoogleCloudSecuritycenterV1ResourceSchema = type({
  'displayName?': type('string').describe('The human readable name of the resource.'),
  'folders?': type(FolderSchema)
    .array()
    .describe(
      'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
    ),
  'name?': type('string').describe(
    'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
  ),
  'parent?': type('string').describe("The full resource name of resource's parent."),
  'parentDisplayName?': type('string').describe("The human readable name of resource's parent."),
  'project?': type('string').describe(
    'The full resource name of project that the resource belongs to.',
  ),
  'projectDisplayName?': type('string').describe('The project ID that the resource belongs to.'),
  'type?': type('string').describe('The full resource type of the resource.'),
})
  .describe('Information related to the Google Cloud resource.')
  .configure({ ref: 'GoogleCloudSecuritycenterV1Resource' })

export type GoogleCloudSecuritycenterV1Resource =
  typeof GoogleCloudSecuritycenterV1ResourceSchema.infer

export const GoogleCloudSecuritycenterV1NotificationMessageSchema = type({
  'finding?': FindingSchema.describe(
    "If it's a Finding based notification config, this field will be populated.",
  ),
  'notificationConfigName?': type('string').describe(
    'Name of the notification config that generated current notification.',
  ),
  'resource?': GoogleCloudSecuritycenterV1ResourceSchema.describe(
    "The Cloud resource tied to this notification's Finding.",
  ),
})
  .describe("Cloud SCC's Notification")
  .configure({ ref: 'GoogleCloudSecuritycenterV1NotificationMessage' })

export type GoogleCloudSecuritycenterV1NotificationMessage =
  typeof GoogleCloudSecuritycenterV1NotificationMessageSchema.infer

export const GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema = type({
  'duration?': type('string').describe('The duration between asset discovery run start and end'),
  'state?': type("'STATE_UNSPECIFIED' | 'COMPLETED' | 'SUPERSEDED' | 'TERMINATED'").describe(
    'The state of an asset discovery run.',
  ),
})
  .describe('Response of asset discovery run')
  .configure({ ref: 'GoogleCloudSecuritycenterV1RunAssetDiscoveryResponse' })

export type GoogleCloudSecuritycenterV1RunAssetDiscoveryResponse =
  typeof GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema.infer

export const GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema = type({
  'ancestorModule?': type('string').describe(
    'Output only. If empty, indicates that the custom module was created in the organization, folder, or project in which you are viewing the custom module. Otherwise, `ancestor_module` specifies the organization or folder from which the custom module is inherited.',
  ),
  'customConfig?': GoogleCloudSecuritycenterV1CustomConfigSchema.describe(
    'The user specified custom configuration for the module.',
  ),
  'displayName?': type('string').describe(
    'The display name of the Security Health Analytics custom module. This display name becomes the finding category for all findings that are returned by this custom module. The display name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
  ),
  'enablementState?': type(
    "'ENABLEMENT_STATE_UNSPECIFIED' | 'ENABLED' | 'DISABLED' | 'INHERITED'",
  ).describe('The enablement state of the custom module.'),
  'lastEditor?': type('string').describe(
    'Output only. The editor that last updated the custom module.',
  ),
  'name?': type('string').describe(
    'Immutable. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/customModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/customModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/customModules/{customModule}" The id {customModule} is server-generated and is not user settable. It will be a numeric id containing 1-20 digits.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time at which the custom module was last updated.',
  ),
})
  .describe(
    'Represents an instance of a Security Health Analytics custom module, including its full module name, display name, enablement state, and last updated time. You can create a custom module at the organization, folder, or project level. Custom modules that you create at the organization or folder level are inherited by the child folders and projects.',
  )
  .configure({ ref: 'GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModule' })

export type GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModule =
  typeof GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema.infer

export const GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema = type({
  'duration?': type('string').describe('The duration between asset discovery run start and end'),
  'state?': type("'STATE_UNSPECIFIED' | 'COMPLETED' | 'SUPERSEDED' | 'TERMINATED'").describe(
    'The state of an asset discovery run.',
  ),
})
  .describe('Response of asset discovery run')
  .configure({ ref: 'GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponse' })

export type GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponse =
  typeof GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema.infer

export const GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema = type({
  'canonicalName?': type('string').describe(
    'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
  ),
  'marks?': type({ '[string]': 'string' }).describe(
    'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
  ),
  'name?': type('string').describe(
    'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
  ),
})
  .describe(
    'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
  )
  .configure({ ref: 'GoogleCloudSecuritycenterV1p1beta1SecurityMarks' })

export type GoogleCloudSecuritycenterV1p1beta1SecurityMarks =
  typeof GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema.infer

export const GoogleCloudSecuritycenterV1p1beta1FindingSchema = type({
  'canonicalName?': type('string').describe(
    'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
  ),
  'category?': type('string').describe(
    'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
  ),
  'createTime?': type('string').describe(
    'The time at which the finding was created in Security Command Center.',
  ),
  'eventTime?': type('string').describe(
    'The time at which the event took place, or when an update to the finding occurred. For example, if the finding represents an open firewall it would capture the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding were to be resolved afterward, this time would reflect when the finding was resolved. Must not be set to a value greater than the current timestamp.',
  ),
  'externalUri?': type('string').describe(
    'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
  ),
  'name?': type('string').describe(
    'The relative resource name of this finding. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}"',
  ),
  'parent?': type('string').describe(
    'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
  ),
  'resourceName?': type('string').describe(
    'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
  ),
  'securityMarks?': GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema.describe(
    'Output only. User specified security marks. These marks are entirely managed by the user and come from the SecurityMarks resource that belongs to the finding.',
  ),
  'severity?': type("'SEVERITY_UNSPECIFIED' | 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW'").describe(
    'The severity of the finding. This field is managed by the source that writes the finding.',
  ),
  'sourceProperties?': type({ '[string]': 'unknown' }).describe(
    'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'INACTIVE'").describe(
    'The state of the finding.',
  ),
})
  .describe(
    'Security Command Center finding. A finding is a record of assessment data (security, risk, health or privacy) ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, an XSS vulnerability in an App Engine application is a finding.',
  )
  .configure({ ref: 'GoogleCloudSecuritycenterV1p1beta1Finding' })

export type GoogleCloudSecuritycenterV1p1beta1Finding =
  typeof GoogleCloudSecuritycenterV1p1beta1FindingSchema.infer

export const GoogleCloudSecuritycenterV1p1beta1FolderSchema = type({
  'resourceFolder?': type('string').describe(
    'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
  ),
  'resourceFolderDisplayName?': type('string').describe(
    'The user defined display name for this folder.',
  ),
})
  .describe('Message that contains the resource name and display name of a folder resource.')
  .configure({ ref: 'GoogleCloudSecuritycenterV1p1beta1Folder' })

export type GoogleCloudSecuritycenterV1p1beta1Folder =
  typeof GoogleCloudSecuritycenterV1p1beta1FolderSchema.infer

export const GoogleCloudSecuritycenterV1p1beta1ResourceSchema = type({
  'folders?': type(GoogleCloudSecuritycenterV1p1beta1FolderSchema)
    .array()
    .describe(
      'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
    ),
  'name?': type('string').describe(
    'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
  ),
  'parent?': type('string').describe("The full resource name of resource's parent."),
  'parentDisplayName?': type('string').describe("The human readable name of resource's parent."),
  'project?': type('string').describe(
    'The full resource name of project that the resource belongs to.',
  ),
  'projectDisplayName?': type('string').describe('The project id that the resource belongs to.'),
})
  .describe('Information related to the Google Cloud resource.')
  .configure({ ref: 'GoogleCloudSecuritycenterV1p1beta1Resource' })

export type GoogleCloudSecuritycenterV1p1beta1Resource =
  typeof GoogleCloudSecuritycenterV1p1beta1ResourceSchema.infer

export const GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema = type({
  'finding?': GoogleCloudSecuritycenterV1p1beta1FindingSchema.describe(
    "If it's a Finding based notification config, this field will be populated.",
  ),
  'notificationConfigName?': type('string').describe(
    'Name of the notification config that generated current notification.',
  ),
  'resource?': GoogleCloudSecuritycenterV1p1beta1ResourceSchema.describe(
    'The Cloud resource tied to the notification.',
  ),
})
  .describe("Security Command Center's Notification")
  .configure({ ref: 'GoogleCloudSecuritycenterV1p1beta1NotificationMessage' })

export type GoogleCloudSecuritycenterV1p1beta1NotificationMessage =
  typeof GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema.infer

export const GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema = type({
  'duration?': type('string').describe('The duration between asset discovery run start and end'),
  'state?': type("'STATE_UNSPECIFIED' | 'COMPLETED' | 'SUPERSEDED' | 'TERMINATED'").describe(
    'The state of an asset discovery run.',
  ),
})
  .describe('Response of asset discovery run')
  .configure({ ref: 'GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponse' })

export type GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponse =
  typeof GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema.infer

export const OnboardingStateSchema = type({
  'name?': type('string').describe(
    'The resource name of the OnboardingState. Format: organizations/{organization}/onboardingState Format: folders/{folder}/onboardingState Format: projects/{project}/onboardingState',
  ),
  'onboardingLevel?': type(
    "'ONBOARDING_LEVEL_UNSPECIFIED' | 'ONBOARDING_LEVEL_PROJECT' | 'ONBOARDING_LEVEL_ORGANIZATION'",
  ).describe(
    "Describes the level a given organization, folder, or project is onboarded with SCC. If the resource wasn't onboarded, NOT_FOUND would have been thrown.",
  ),
})
  .describe('Resource capturing onboarding information for a given CRM resource.')
  .configure({ ref: 'OnboardingState' })

export type OnboardingState = typeof OnboardingStateSchema.infer

export const RapidVulnerabilityDetectionSettingsSchema = type({
  'modules?': type({ '[string]': ConfigSchema }).describe(
    "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
  ),
  'name?': type('string').describe(
    'The resource name of the RapidVulnerabilityDetectionSettings. Formats: * organizations/{organization}/rapidVulnerabilityDetectionSettings * folders/{folder}/rapidVulnerabilityDetectionSettings * projects/{project}/rapidVulnerabilityDetectionSettings',
  ),
  'serviceEnablementState?': type(
    "'ENABLEMENT_STATE_UNSPECIFIED' | 'INHERITED' | 'ENABLED' | 'DISABLED'",
  ).describe(
    'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
  ),
  'updateTime?': type('string').describe('Output only. The time the settings were last updated.'),
})
  .describe('Resource capturing the settings for the Rapid Vulnerability Detection service.')
  .configure({ ref: 'RapidVulnerabilityDetectionSettings' })

export type RapidVulnerabilityDetectionSettings =
  typeof RapidVulnerabilityDetectionSettingsSchema.infer

export const SecurityCenterSettingsSchema = type({
  'logSinkProject?': type('string').describe(
    'The resource name of the project to send logs to. This project must be part of the organization this resource resides in. The format is `projects/{project_id}`. An empty value disables logging. This value is only referenced by services that support log sink. Please refer to the documentation for an updated list of compatible services. This may only be specified for organization level onboarding.',
  ),
  'name?': type('string').describe(
    'The resource name of the SecurityCenterSettings. Format: organizations/{organization}/securityCenterSettings Format: folders/{folder}/securityCenterSettings Format: projects/{project}/securityCenterSettings',
  ),
  'onboardingTime?': type('string').describe(
    'Output only. Timestamp of when the customer organization was onboarded to SCC.',
  ),
  'orgServiceAccount?': type('string').describe(
    'Output only. The organization level service account to be used for security center components.',
  ),
})
  .describe('Resource capturing the settings for Security Center.')
  .configure({ ref: 'SecurityCenterSettings' })

export type SecurityCenterSettings = typeof SecurityCenterSettingsSchema.infer

export const SecurityHealthAnalyticsSettingsSchema = type({
  'modules?': type({ '[string]': ConfigSchema }).describe(
    "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
  ),
  'name?': type('string').describe(
    'The resource name of the SecurityHealthAnalyticsSettings. Formats: * organizations/{organization}/securityHealthAnalyticsSettings * folders/{folder}/securityHealthAnalyticsSettings * projects/{project}/securityHealthAnalyticsSettings',
  ),
  'serviceAccount?': type('string').describe(
    'Output only. The service account used by Security Health Analytics detectors.',
  ),
  'serviceEnablementState?': type(
    "'ENABLEMENT_STATE_UNSPECIFIED' | 'INHERITED' | 'ENABLED' | 'DISABLED'",
  ).describe(
    'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
  ),
  'updateTime?': type('string').describe('Output only. The time the settings were last updated.'),
})
  .describe('Resource capturing the settings for the Security Health Analytics service.')
  .configure({ ref: 'SecurityHealthAnalyticsSettings' })

export type SecurityHealthAnalyticsSettings = typeof SecurityHealthAnalyticsSettingsSchema.infer

export const SubscriptionSchema = type({
  'details?': DetailsSchema.describe(
    'The details of the most recent active subscription. If there has never been a subscription this will be empty.',
  ),
  'name?': type('string').describe(
    'The resource name of the subscription. Format: organizations/{organization}/subscription',
  ),
  'tier?': type("'TIER_UNSPECIFIED' | 'STANDARD' | 'PREMIUM'").describe(
    'The tier of SCC features this organization currently has access to.',
  ),
})
  .describe("Resource capturing the state of an organization's subscription.")
  .configure({ ref: 'Subscription' })

export type Subscription = typeof SubscriptionSchema.infer

export const VirtualMachineThreatDetectionSettingsSchema = type({
  'modules?': type({ '[string]': ConfigSchema }).describe(
    "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
  ),
  'name?': type('string').describe(
    'The resource name of the VirtualMachineThreatDetectionSettings. Formats: * organizations/{organization}/virtualMachineThreatDetectionSettings * folders/{folder}/virtualMachineThreatDetectionSettings * projects/{project}/virtualMachineThreatDetectionSettings',
  ),
  'serviceAccount?': type('string').describe(
    'Output only. The service account used by Virtual Machine Threat Detection detectors.',
  ),
  'serviceEnablementState?': type(
    "'ENABLEMENT_STATE_UNSPECIFIED' | 'INHERITED' | 'ENABLED' | 'DISABLED'",
  ).describe(
    'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
  ),
  'updateTime?': type('string').describe('Output only. The time the settings were last updated.'),
})
  .describe('Resource capturing the settings for the Virtual Machine Threat Detection service.')
  .configure({ ref: 'VirtualMachineThreatDetectionSettings' })

export type VirtualMachineThreatDetectionSettings =
  typeof VirtualMachineThreatDetectionSettingsSchema.infer

export const WebSecurityScannerSettingsSchema = type({
  'modules?': type({ '[string]': ConfigSchema }).describe(
    "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
  ),
  'name?': type('string').describe(
    'The resource name of the WebSecurityScannerSettings. Formats: * organizations/{organization}/webSecurityScannerSettings * folders/{folder}/webSecurityScannerSettings * projects/{project}/webSecurityScannerSettings',
  ),
  'serviceEnablementState?': type(
    "'ENABLEMENT_STATE_UNSPECIFIED' | 'INHERITED' | 'ENABLED' | 'DISABLED'",
  ).describe(
    'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
  ),
  'updateTime?': type('string').describe('Output only. The time the settings were last updated.'),
})
  .describe('Resource capturing the settings for the Web Security Scanner service.')
  .configure({ ref: 'WebSecurityScannerSettings' })

export type WebSecurityScannerSettings = typeof WebSecurityScannerSettingsSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
