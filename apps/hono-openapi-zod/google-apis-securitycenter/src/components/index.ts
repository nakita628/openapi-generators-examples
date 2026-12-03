import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GeolocationSchema = z
  .object({ regionCode: z.string().meta({ description: 'A CLDR.' }).exactOptional() })
  .meta({ description: 'Represents a geographical location for a given access.' })
  .meta({ ref: 'Geolocation' })

export type Geolocation = z.infer<typeof GeolocationSchema>

export const ServiceAccountDelegationInfoSchema = z
  .object({
    principalEmail: z
      .string()
      .meta({ description: 'The email address of a Google account.' })
      .exactOptional(),
    principalSubject: z
      .string()
      .meta({
        description:
          "A string representing the principal_subject associated with the identity. As compared to `principal_email`, supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format will be `principal://iam.googleapis.com/{identity pool name}/subjects/{subject}` except for some GKE identities (GKE_WORKLOAD, FREEFORM, GKE_HUB_WORKLOAD) that are still in the legacy format `serviceAccount:{identity pool name}[{subject}]`",
      })
      .exactOptional(),
  })
  .meta({ description: 'Identity delegation history of an authenticated service account.' })
  .meta({ ref: 'ServiceAccountDelegationInfo' })

export type ServiceAccountDelegationInfo = z.infer<typeof ServiceAccountDelegationInfoSchema>

export const AccessSchema = z
  .object({
    callerIp: z
      .string()
      .meta({ description: 'Caller\'s IP address, such as "1.1.1.1".' })
      .exactOptional(),
    callerIpGeo: GeolocationSchema.meta({
      description: "The caller IP's geolocation, which identifies where the call came from.",
    }).exactOptional(),
    methodName: z
      .string()
      .meta({ description: 'The method that the service account called, e.g. "SetIamPolicy".' })
      .exactOptional(),
    principalEmail: z
      .string()
      .meta({
        description:
          'Associated email, such as "foo@google.com". The email address of the authenticated user or a service account acting on behalf of a third party principal making the request. For third party identity callers, the `principal_subject` field is populated instead of this field. For privacy reasons, the principal email address is sometimes redacted. For more information, see [Caller identities in audit logs](https://cloud.google.com/logging/docs/audit#user-id).',
      })
      .exactOptional(),
    principalSubject: z
      .string()
      .meta({
        description:
          "A string that represents the principal_subject that is associated with the identity. Unlike `principal_email`, `principal_subject` supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format is `principal://iam.googleapis.com/{identity pool name}/subject/{subject}`. Some GKE identities, such as GKE_WORKLOAD, FREEFORM, and GKE_HUB_WORKLOAD, still use the legacy format `serviceAccount:{identity pool name}[{subject}]`.",
      })
      .exactOptional(),
    serviceAccountDelegationInfo: z
      .array(ServiceAccountDelegationInfoSchema)
      .meta({
        description:
          'The identity delegation history of an authenticated service account that made the request. The `serviceAccountDelegationInfo[]` object contains information about the real authorities that try to access Google Cloud resources by delegating on a service account. When multiple authorities are present, they are guaranteed to be sorted based on the original ordering of the identity delegation events.',
      })
      .exactOptional(),
    serviceAccountKeyName: z
      .string()
      .meta({
        description:
          'The name of the service account key that was used to create or exchange credentials when authenticating the service account that made the request. This is a scheme-less URI full resource name. For example: "//iam.googleapis.com/projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}/keys/{key}". ',
      })
      .exactOptional(),
    serviceName: z
      .string()
      .meta({
        description:
          'This is the API service that the service account made a call to, e.g. "iam.googleapis.com"',
      })
      .exactOptional(),
    userAgentFamily: z
      .string()
      .meta({
        description:
          'Type of user agent associated with the finding. For example, an operating system shell or an embedded or standalone application.',
      })
      .exactOptional(),
    userName: z
      .string()
      .meta({
        description:
          'A string that represents a username. The username provided depends on the type of the finding and is likely not an IAM principal. For example, this can be a system username if the finding is related to a virtual machine, or it can be an application login username.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an access event.' })
  .meta({ ref: 'Access' })

export type Access = z.infer<typeof AccessSchema>

export const AccessReviewSchema = z
  .object({
    group: z
      .string()
      .meta({ description: 'Group is the API Group of the Resource. "*" means all.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name is the name of the resource being requested. Empty means all.' })
      .exactOptional(),
    ns: z
      .string()
      .meta({
        description:
          'Namespace of the action being requested. Currently, there is no distinction between no namespace and all namespaces. Both are represented by "" (empty).',
      })
      .exactOptional(),
    resource: z
      .string()
      .meta({ description: 'Resource is the optional resource type requested. "*" means all.' })
      .exactOptional(),
    subresource: z
      .string()
      .meta({ description: 'Subresource is the optional subresource type.' })
      .exactOptional(),
    verb: z
      .string()
      .meta({
        description:
          'Verb is a Kubernetes resource API verb, like: get, list, watch, create, update, delete, proxy. "*" means all.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Version is the API Version of the Resource. "*" means all.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Conveys information about a Kubernetes access review (e.g. kubectl auth can-i ...) that was involved in a finding.',
  })
  .meta({ ref: 'AccessReview' })

export type AccessReview = z.infer<typeof AccessReviewSchema>

export const CloudDlpDataProfileSchema = z
  .object({
    dataProfile: z
      .string()
      .meta({
        description:
          'Name of the data profile, for example, `projects/123/locations/europe/tableProfiles/8383929`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The [data profile](https://cloud.google.com/dlp/docs/data-profiles) associated with the finding.',
  })
  .meta({ ref: 'CloudDlpDataProfile' })

export type CloudDlpDataProfile = z.infer<typeof CloudDlpDataProfileSchema>

export const CloudDlpInspectionSchema = z
  .object({
    fullScan: z
      .boolean()
      .meta({ description: 'Whether Cloud DLP scanned the complete resource or a sampled subset.' })
      .exactOptional(),
    infoType: z
      .string()
      .meta({
        description:
          'The [type of information](https://cloud.google.com/dlp/docs/infotypes-reference) found, for example, `EMAIL_ADDRESS` or `STREET_ADDRESS`.',
      })
      .exactOptional(),
    infoTypeCount: z
      .string()
      .meta({
        description:
          'The number of times Cloud DLP found this infoType within this job and resource.',
      })
      .exactOptional(),
    inspectJob: z
      .string()
      .meta({
        description:
          'Name of the inspection job, for example, `projects/123/locations/europe/dlpJobs/i-8383929`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the Cloud Data Loss Prevention (Cloud DLP) [inspection job](https://cloud.google.com/dlp/docs/concepts-job-triggers) that produced the finding.',
  })
  .meta({ ref: 'CloudDlpInspection' })

export type CloudDlpInspection = z.infer<typeof CloudDlpInspectionSchema>

export const ComplianceSchema = z
  .object({
    ids: z
      .array(z.string())
      .meta({ description: 'Policies within the standard/benchmark e.g. A.12.4.1' })
      .exactOptional(),
    standard: z
      .string()
      .meta({
        description:
          'Refers to industry wide standards or benchmarks e.g. "cis", "pci", "owasp", etc.',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Version of the standard/benchmark e.g. 1.1' })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains compliance information about a security standard indicating unmet recommendations.',
  })
  .meta({ ref: 'Compliance' })

export type Compliance = z.infer<typeof ComplianceSchema>

export const ConfigSchema = z
  .object({
    moduleEnablementState: z
      .enum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'])
      .meta({
        description:
          'The state of enablement for the module at its level of the resource hierarchy.',
      })
      .exactOptional(),
    value: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'The configuration value for the module. The absence of this field implies its inheritance from the parent.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration of a module.' })
  .meta({ ref: 'Config' })

export type Config = z.infer<typeof ConfigSchema>

export const ConnectionSchema = z
  .object({
    destinationIp: z
      .string()
      .meta({
        description:
          'Destination IP address. Not present for sockets that are listening and not connected.',
      })
      .exactOptional(),
    destinationPort: z
      .int32()
      .meta({
        description:
          'Destination port. Not present for sockets that are listening and not connected.',
      })
      .exactOptional(),
    protocol: z
      .enum(['PROTOCOL_UNSPECIFIED', 'ICMP', 'TCP', 'UDP', 'GRE', 'ESP'])
      .meta({ description: 'IANA Internet Protocol Number such as TCP(6) and UDP(17).' })
      .exactOptional(),
    sourceIp: z.string().meta({ description: 'Source IP address.' }).exactOptional(),
    sourcePort: z.int32().meta({ description: 'Source port.' }).exactOptional(),
  })
  .meta({
    description: 'Contains information about the IP connection associated with the finding.',
  })
  .meta({ ref: 'Connection' })

export type Connection = z.infer<typeof ConnectionSchema>

export const ContactSchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'An email address. For example, "`person123@company.com`".' })
      .exactOptional(),
  })
  .meta({ description: 'The email address of a contact.' })
  .meta({ ref: 'Contact' })

export type Contact = z.infer<typeof ContactSchema>

export const ContactDetailsSchema = z
  .object({
    contacts: z.array(ContactSchema).meta({ description: 'A list of contacts' }).exactOptional(),
  })
  .meta({ description: 'The details pertaining to specific contacts' })
  .meta({ ref: 'ContactDetails' })

export type ContactDetails = z.infer<typeof ContactDetailsSchema>

export const LabelSchema = z
  .object({
    name: z.string().meta({ description: 'Label name.' }).exactOptional(),
    value: z.string().meta({ description: 'Label value.' }).exactOptional(),
  })
  .meta({
    description:
      'Label represents a generic name=value label. Label has separate name and value fields to support filtering with contains().',
  })
  .meta({ ref: 'Label' })

export type Label = z.infer<typeof LabelSchema>

export const ContainerSchema = z
  .object({
    imageId: z
      .string()
      .meta({
        description:
          'Optional container image id, when provided by the container runtime. Uniquely identifies the container image launched using a container image digest.',
      })
      .exactOptional(),
    labels: z
      .array(LabelSchema)
      .meta({ description: 'Container labels, as provided by the container runtime.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Container name.' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Container image URI provided when configuring a pod/container. May identify a container image version using mutable tags.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Container associated with the finding.' })
  .meta({ ref: 'Container' })

export type Container = z.infer<typeof ContainerSchema>

export const ContainerThreatDetectionSettingsSchema = z
  .object({
    modules: z
      .record(z.string(), ConfigSchema)
      .meta({
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the ContainerThreatDetectionSettings. Formats: * organizations/{organization}/containerThreatDetectionSettings * folders/{folder}/containerThreatDetectionSettings * projects/{project}/containerThreatDetectionSettings * projects/{project}/locations/{location}/clusters/{cluster}/containerThreatDetectionSettings',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Output only. The service account used by Container Threat Detection for scanning. Service accounts are scoped at the project level meaning this field will be empty at any level above a project.',
        readOnly: true,
      })
      .exactOptional(),
    serviceEnablementState: z
      .enum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'])
      .meta({
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'Resource capturing the settings for the Container Threat Detection service.',
  })
  .meta({ ref: 'ContainerThreatDetectionSettings' })

export type ContainerThreatDetectionSettings = z.infer<
  typeof ContainerThreatDetectionSettingsSchema
>

export const Cvssv3Schema = z
  .object({
    attackComplexity: z
      .enum(['ATTACK_COMPLEXITY_UNSPECIFIED', 'ATTACK_COMPLEXITY_LOW', 'ATTACK_COMPLEXITY_HIGH'])
      .meta({
        description:
          "This metric describes the conditions beyond the attacker's control that must exist in order to exploit the vulnerability.",
      })
      .exactOptional(),
    attackVector: z
      .enum([
        'ATTACK_VECTOR_UNSPECIFIED',
        'ATTACK_VECTOR_NETWORK',
        'ATTACK_VECTOR_ADJACENT',
        'ATTACK_VECTOR_LOCAL',
        'ATTACK_VECTOR_PHYSICAL',
      ])
      .meta({
        description:
          'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. This metric reflects the context by which vulnerability exploitation is possible.',
      })
      .exactOptional(),
    availabilityImpact: z
      .enum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'])
      .meta({
        description:
          'This metric measures the impact to the availability of the impacted component resulting from a successfully exploited vulnerability.',
      })
      .exactOptional(),
    baseScore: z
      .number()
      .meta({ description: 'The base score is a function of the base metric scores.' })
      .exactOptional(),
    confidentialityImpact: z
      .enum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'])
      .meta({
        description:
          'This metric measures the impact to the confidentiality of the information resources managed by a software component due to a successfully exploited vulnerability.',
      })
      .exactOptional(),
    integrityImpact: z
      .enum(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE'])
      .meta({
        description:
          'This metric measures the impact to integrity of a successfully exploited vulnerability.',
      })
      .exactOptional(),
    privilegesRequired: z
      .enum([
        'PRIVILEGES_REQUIRED_UNSPECIFIED',
        'PRIVILEGES_REQUIRED_NONE',
        'PRIVILEGES_REQUIRED_LOW',
        'PRIVILEGES_REQUIRED_HIGH',
      ])
      .meta({
        description:
          'This metric describes the level of privileges an attacker must possess before successfully exploiting the vulnerability.',
      })
      .exactOptional(),
    scope: z
      .enum(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED'])
      .meta({
        description:
          'The Scope metric captures whether a vulnerability in one vulnerable component impacts resources in components beyond its security scope.',
      })
      .exactOptional(),
    userInteraction: z
      .enum(['USER_INTERACTION_UNSPECIFIED', 'USER_INTERACTION_NONE', 'USER_INTERACTION_REQUIRED'])
      .meta({
        description:
          'This metric captures the requirement for a human user, other than the attacker, to participate in the successful compromise of the vulnerable component.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Common Vulnerability Scoring System version 3.' })
  .meta({ ref: 'Cvssv3' })

export type Cvssv3 = z.infer<typeof Cvssv3Schema>

export const ReferenceSchema = z
  .object({
    source: z.string().meta({ description: 'Source of the reference e.g. NVD' }).exactOptional(),
    uri: z
      .string()
      .meta({
        description:
          'Uri for the mentioned source e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Additional Links' })
  .meta({ ref: 'Reference' })

export type Reference = z.infer<typeof ReferenceSchema>

export const CveSchema = z
  .object({
    cvssv3: Cvssv3Schema.meta({
      description:
        'Describe Common Vulnerability Scoring System specified at https://www.first.org/cvss/v3.1/specification-document',
    }).exactOptional(),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the vulnerability. e.g. CVE-2021-34527' })
      .exactOptional(),
    references: z
      .array(ReferenceSchema)
      .meta({
        description:
          'Additional information about the CVE. e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527',
      })
      .exactOptional(),
    upstreamFixAvailable: z
      .boolean()
      .meta({ description: 'Whether upstream fix is available for the CVE.' })
      .exactOptional(),
  })
  .meta({
    description:
      'CVE stands for Common Vulnerabilities and Exposures. More information: https://cve.mitre.org',
  })
  .meta({ ref: 'Cve' })

export type Cve = z.infer<typeof CveSchema>

export const DatabaseSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human readable name of the database the user connected to.' })
      .exactOptional(),
    grantees: z
      .array(z.string())
      .meta({
        description:
          'The target usernames/roles/groups of a SQL privilege grant (not an IAM policy change).',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The full resource name of the database the user connected to, if it is supported by CAI. (https://google.aip.dev/122#full-resource-names)',
      })
      .exactOptional(),
    query: z
      .string()
      .meta({ description: 'The SQL statement associated with the relevant access.' })
      .exactOptional(),
    userName: z
      .string()
      .meta({
        description:
          'The username used to connect to the DB. This may not necessarily be an IAM principal, and has no required format.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents database access information, such as queries. A database may be a sub-resource of an instance (as in the case of CloudSQL instances or Cloud Spanner instances), or the database instance itself. Some database resources may not have the full resource name populated because these resource types are not yet supported by Cloud Asset Inventory (e.g. CloudSQL databases). In these cases only the display name will be provided.',
  })
  .meta({ ref: 'Database' })

export type Database = z.infer<typeof DatabaseSchema>

export const DetailsSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'The time the subscription has or will end.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'The time the subscription has or will start.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'STANDARD', 'TRIAL', 'ALPHA', 'DEMO', 'PAY_AS_YOU_GO'])
      .meta({ description: 'The type of subscription' })
      .exactOptional(),
  })
  .meta({ description: 'Details of a subscription.' })
  .meta({ ref: 'Details' })

export type Details = z.infer<typeof DetailsSchema>

export const DetectionSchema = z
  .object({
    binary: z
      .string()
      .meta({
        description: 'The name of the binary associated with the memory hash signature detection.',
      })
      .exactOptional(),
    percentPagesMatched: z
      .number()
      .meta({
        description: 'The percentage of memory page hashes in the signature that were matched.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Memory hash detection contributing to the binary family match.' })
  .meta({ ref: 'Detection' })

export type Detection = z.infer<typeof DetectionSchema>

export const EnvironmentVariableSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Environment variable name as a JSON encoded string.' })
      .exactOptional(),
    val: z
      .string()
      .meta({ description: 'Environment variable value as a JSON encoded string.' })
      .exactOptional(),
  })
  .meta({
    description:
      'EnvironmentVariable is a name-value pair to store environment variables for Process.',
  })
  .meta({ ref: 'EnvironmentVariable' })

export type EnvironmentVariable = z.infer<typeof EnvironmentVariableSchema>

export const EventThreatDetectionSettingsSchema = z
  .object({
    modules: z
      .record(z.string(), ConfigSchema)
      .meta({
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the EventThreatDetectionSettings. Formats: * organizations/{organization}/eventThreatDetectionSettings * folders/{folder}/eventThreatDetectionSettings * projects/{project}/eventThreatDetectionSettings',
      })
      .exactOptional(),
    serviceEnablementState: z
      .enum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'])
      .meta({
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource capturing the settings for the Event Threat Detection service.' })
  .meta({ ref: 'EventThreatDetectionSettings' })

export type EventThreatDetectionSettings = z.infer<typeof EventThreatDetectionSettingsSchema>

export const ExfilResourceSchema = z
  .object({
    components: z
      .array(z.string())
      .meta({
        description:
          'Subcomponents of the asset that is exfiltrated - these could be URIs used during exfiltration, table names, databases, filenames, etc. For example, multiple tables may be exfiltrated from the same CloudSQL instance, or multiple files from the same Cloud Storage bucket.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: "Resource's URI (https://google.aip.dev/122#full-resource-names)" })
      .exactOptional(),
  })
  .meta({ description: 'Resource that has been exfiltrated or exfiltrated_to.' })
  .meta({ ref: 'ExfilResource' })

export type ExfilResource = z.infer<typeof ExfilResourceSchema>

export const ExfiltrationSchema = z
  .object({
    sources: z
      .array(ExfilResourceSchema)
      .meta({
        description:
          'If there are multiple sources, then the data is considered "joined" between them. For instance, BigQuery can join multiple tables, and each table would be considered a source.',
      })
      .exactOptional(),
    targets: z
      .array(ExfilResourceSchema)
      .meta({
        description:
          'If there are multiple targets, each target would get a complete copy of the "joined" source data.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Exfiltration represents a data exfiltration attempt of one or more sources to one or more targets. Sources represent the source of data that is exfiltrated, and Targets represents the destination the data was copied to.',
  })
  .meta({ ref: 'Exfiltration' })

export type Exfiltration = z.infer<typeof ExfiltrationSchema>

export const ExprSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      })
      .exactOptional(),
    expression: z
      .string()
      .meta({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })
  .meta({ ref: 'Expr' })

export type Expr = z.infer<typeof ExprSchema>

export const FileSchema = z
  .object({
    contents: z
      .string()
      .meta({
        description:
          'Prefix of the file contents as a JSON encoded string. (Currently only populated for Malicious Script Executed findings.)',
      })
      .exactOptional(),
    hashedSize: z
      .string()
      .meta({
        description:
          'The length in bytes of the file prefix that was hashed. If hashed_size == size, any hashes reported represent the entire file.',
      })
      .exactOptional(),
    partiallyHashed: z
      .boolean()
      .meta({ description: 'True when the hash covers only a prefix of the file.' })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'Absolute path of the file as a JSON encoded string.' })
      .exactOptional(),
    sha256: z
      .string()
      .meta({
        description:
          'SHA256 hash of the first hashed_size bytes of the file encoded as a hex string. If hashed_size == size, sha256 represents the SHA256 hash of the entire file.',
      })
      .exactOptional(),
    size: z.string().meta({ description: 'Size of the file in bytes.' }).exactOptional(),
  })
  .meta({
    description:
      'File information about the related binary/library used by an executable, or the script used by a script interpreter',
  })
  .meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

export const GoogleCloudSecuritycenterV1ExternalSystemSchema = z
  .object({
    assignees: z
      .array(z.string())
      .meta({ description: 'References primary/secondary etc assignees in the external system.' })
      .exactOptional(),
    externalSystemUpdateTime: z
      .string()
      .meta({
        description:
          "The most recent time when the corresponding finding's ticket/tracker was updated in the external system.",
      })
      .exactOptional(),
    externalUid: z
      .string()
      .meta({
        description: "Identifier that's used to track the given finding in the external system.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Full resource name of the external system, for example: "organizations/1234/sources/5678/findings/123456/externalSystems/jira", "folders/1234/sources/5678/findings/123456/externalSystems/jira", "projects/1234/sources/5678/findings/123456/externalSystems/jira"',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          "Most recent status of the corresponding finding's ticket/tracker in the external system.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Representation of third party SIEM/SOAR fields within SCC.' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1ExternalSystem' })

export type GoogleCloudSecuritycenterV1ExternalSystem = z.infer<
  typeof GoogleCloudSecuritycenterV1ExternalSystemSchema
>

export const IamBindingSchema = z
  .object({
    action: z
      .enum(['ACTION_UNSPECIFIED', 'ADD', 'REMOVE'])
      .meta({ description: 'The action that was performed on a Binding.' })
      .exactOptional(),
    member: z
      .string()
      .meta({
        description:
          'A single identity requesting access for a Cloud Platform resource, e.g. "foo@google.com".',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to "members". For example, "roles/viewer", "roles/editor", or "roles/owner".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a particular IAM binding, which captures a member's role addition, removal, or state.",
  })
  .meta({ ref: 'IamBinding' })

export type IamBinding = z.infer<typeof IamBindingSchema>

export const MemoryHashSignatureSchema = z
  .object({
    binaryFamily: z.string().meta({ description: 'The binary family.' }).exactOptional(),
    detections: z
      .array(DetectionSchema)
      .meta({
        description: 'The list of memory hash detections contributing to the binary family match.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A signature corresponding to memory page hashes.' })
  .meta({ ref: 'MemoryHashSignature' })

export type MemoryHashSignature = z.infer<typeof MemoryHashSignatureSchema>

export const YaraRuleSignatureSchema = z
  .object({
    yaraRule: z.string().meta({ description: 'The name of the YARA rule.' }).exactOptional(),
  })
  .meta({ description: 'A signature corresponding to a YARA rule.' })
  .meta({ ref: 'YaraRuleSignature' })

export type YaraRuleSignature = z.infer<typeof YaraRuleSignatureSchema>

export const ProcessSignatureSchema = z
  .object({
    memoryHashSignature: MemoryHashSignatureSchema.meta({
      description: 'Signature indicating that a binary family was matched.',
    }).exactOptional(),
    yaraRuleSignature: YaraRuleSignatureSchema.meta({
      description: 'Signature indicating that a YARA rule was matched.',
    }).exactOptional(),
  })
  .meta({ description: 'Indicates what signature matched this process.' })
  .meta({ ref: 'ProcessSignature' })

export type ProcessSignature = z.infer<typeof ProcessSignatureSchema>

export const IndicatorSchema = z
  .object({
    domains: z
      .array(z.string())
      .meta({ description: 'List of domains associated to the Finding.' })
      .exactOptional(),
    ipAddresses: z
      .array(z.string())
      .meta({ description: 'The list of IP addresses that are associated with the finding.' })
      .exactOptional(),
    signatures: z
      .array(ProcessSignatureSchema)
      .meta({
        description:
          'The list of matched signatures indicating that the given process is present in the environment.',
      })
      .exactOptional(),
    uris: z
      .array(z.string())
      .meta({ description: 'The list of URIs associated to the Findings.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents what's commonly known as an _indicator of compromise_ (IoC) in computer forensics. This is an artifact observed on a network or in an operating system that, with high confidence, indicates a computer intrusion. For more information, see [Indicator of compromise](https://en.wikipedia.org/wiki/Indicator_of_compromise).",
  })
  .meta({ ref: 'Indicator' })

export type Indicator = z.infer<typeof IndicatorSchema>

export const KernelRootkitSchema = z
  .object({
    name: z.string().meta({ description: 'Rootkit name when available.' }).exactOptional(),
    unexpectedCodeModification: z
      .boolean()
      .meta({
        description: 'True when unexpected modifications of kernel code memory are present.',
      })
      .exactOptional(),
    unexpectedFtraceHandler: z
      .boolean()
      .meta({
        description:
          'True when `ftrace` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
      })
      .exactOptional(),
    unexpectedInterruptHandler: z
      .boolean()
      .meta({
        description:
          'True when interrupt handlers that are are not in the expected kernel or module code regions are present.',
      })
      .exactOptional(),
    unexpectedKernelCodePages: z
      .boolean()
      .meta({
        description:
          'True when kernel code pages that are not in the expected kernel or module code regions are present.',
      })
      .exactOptional(),
    unexpectedKprobeHandler: z
      .boolean()
      .meta({
        description:
          'True when `kprobe` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
      })
      .exactOptional(),
    unexpectedProcessesInRunqueue: z
      .boolean()
      .meta({
        description:
          'True when unexpected processes in the scheduler run queue are present. Such processes are in the run queue, but not in the process task list.',
      })
      .exactOptional(),
    unexpectedReadOnlyDataModification: z
      .boolean()
      .meta({
        description:
          'True when unexpected modifications of kernel read-only data memory are present.',
      })
      .exactOptional(),
    unexpectedSystemCallHandler: z
      .boolean()
      .meta({
        description:
          'True when system call handlers that are are not in the expected kernel or module code regions are present.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Kernel mode rootkit signatures.' })
  .meta({ ref: 'KernelRootkit' })

export type KernelRootkit = z.infer<typeof KernelRootkitSchema>

export const RoleSchema = z
  .object({
    kind: z
      .enum(['KIND_UNSPECIFIED', 'ROLE', 'CLUSTER_ROLE'])
      .meta({ description: 'Role type.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Role name.' }).exactOptional(),
    ns: z.string().meta({ description: 'Role namespace.' }).exactOptional(),
  })
  .meta({ description: 'Kubernetes Role or ClusterRole.' })
  .meta({ ref: 'Role' })

export type Role = z.infer<typeof RoleSchema>

export const SubjectSchema = z
  .object({
    kind: z
      .enum(['AUTH_TYPE_UNSPECIFIED', 'USER', 'SERVICEACCOUNT', 'GROUP'])
      .meta({ description: 'Authentication type for subject.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name for subject.' }).exactOptional(),
    ns: z.string().meta({ description: 'Namespace for subject.' }).exactOptional(),
  })
  .meta({ description: 'Represents a Kubernetes Subject.' })
  .meta({ ref: 'Subject' })

export type Subject = z.infer<typeof SubjectSchema>

export const GoogleCloudSecuritycenterV1BindingSchema = z
  .object({
    name: z.string().meta({ description: 'Name for binding.' }).exactOptional(),
    ns: z.string().meta({ description: 'Namespace for binding.' }).exactOptional(),
    role: RoleSchema.meta({
      description: 'The Role or ClusterRole referenced by the binding.',
    }).exactOptional(),
    subjects: z
      .array(SubjectSchema)
      .meta({
        description:
          'Represents one or more subjects that are bound to the role. Not always available for PATCH requests.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a Kubernetes RoleBinding or ClusterRoleBinding.' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1Binding' })

export type GoogleCloudSecuritycenterV1Binding = z.infer<
  typeof GoogleCloudSecuritycenterV1BindingSchema
>

export const NodeSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'Full Resource name of the Compute Engine VM running the cluster node.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Kubernetes Nodes associated with the finding.' })
  .meta({ ref: 'Node' })

export type Node = z.infer<typeof NodeSchema>

export const NodePoolSchema = z
  .object({
    name: z.string().meta({ description: 'Kubernetes Node pool name.' }).exactOptional(),
    nodes: z
      .array(NodeSchema)
      .meta({ description: 'Nodes associated with the finding.' })
      .exactOptional(),
  })
  .meta({ description: 'Provides GKE Node Pool information.' })
  .meta({ ref: 'NodePool' })

export type NodePool = z.infer<typeof NodePoolSchema>

export const PodSchema = z
  .object({
    containers: z
      .array(ContainerSchema)
      .meta({ description: 'Pod containers associated with this finding, if any.' })
      .exactOptional(),
    labels: z
      .array(LabelSchema)
      .meta({
        description: 'Pod labels. For Kubernetes containers, these are applied to the container.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Kubernetes Pod name.' }).exactOptional(),
    ns: z.string().meta({ description: 'Kubernetes Pod namespace.' }).exactOptional(),
  })
  .meta({ description: 'Kubernetes Pod.' })
  .meta({ ref: 'Pod' })

export type Pod = z.infer<typeof PodSchema>

export const KubernetesSchema = z
  .object({
    accessReviews: z
      .array(AccessReviewSchema)
      .meta({
        description:
          'Provides information on any Kubernetes access reviews (i.e. privilege checks) relevant to the finding.',
      })
      .exactOptional(),
    bindings: z
      .array(GoogleCloudSecuritycenterV1BindingSchema)
      .meta({
        description:
          'Provides Kubernetes role binding information for findings that involve RoleBindings or ClusterRoleBindings.',
      })
      .exactOptional(),
    nodePools: z
      .array(NodePoolSchema)
      .meta({
        description:
          'GKE Node Pools associated with the finding. This field will contain NodePool information for each Node, when it is available.',
      })
      .exactOptional(),
    nodes: z
      .array(NodeSchema)
      .meta({ description: 'Provides Kubernetes Node information.' })
      .exactOptional(),
    pods: z
      .array(PodSchema)
      .meta({
        description:
          'Kubernetes Pods associated with the finding. This field will contain Pod records for each container that is owned by a Pod.',
      })
      .exactOptional(),
    roles: z
      .array(RoleSchema)
      .meta({
        description:
          'Provides Kubernetes role information for findings that involve Roles or ClusterRoles.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Kubernetes-related attributes.' })
  .meta({ ref: 'Kubernetes' })

export type Kubernetes = z.infer<typeof KubernetesSchema>

export const MitreAttackSchema = z
  .object({
    additionalTactics: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({ description: 'Additional MITRE ATT&CK tactics related to this finding, if any.' })
      .exactOptional(),
    additionalTechniques: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({
        description:
          'Additional MITRE ATT&CK techniques related to this finding, if any, along with any of their respective parent techniques.',
      })
      .exactOptional(),
    primaryTactic: z
      .enum([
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
      ])
      .meta({
        description: 'The MITRE ATT&CK tactic most closely represented by this finding, if any.',
      })
      .exactOptional(),
    primaryTechniques: z
      .array(
        z.enum([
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
        ]),
      )
      .meta({
        description:
          'The MITRE ATT&CK technique most closely represented by this finding, if any. primary_techniques is a repeated field because there are multiple levels of MITRE ATT&CK techniques. If the technique most closely represented by this finding is a sub-technique (e.g. `SCANNING_IP_BLOCKS`), both the sub-technique and its parent technique(s) will be listed (e.g. `SCANNING_IP_BLOCKS`, `ACTIVE_SCANNING`).',
      })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'The MITRE ATT&CK version referenced by the above fields. E.g. "8".' })
      .exactOptional(),
  })
  .meta({
    description:
      'MITRE ATT&CK tactics and techniques related to this finding. See: https://attack.mitre.org',
  })
  .meta({ ref: 'MitreAttack' })

export type MitreAttack = z.infer<typeof MitreAttackSchema>

export const ProcessSchema = z
  .object({
    args: z
      .array(z.string())
      .meta({ description: 'Process arguments as JSON encoded strings.' })
      .exactOptional(),
    argumentsTruncated: z
      .boolean()
      .meta({ description: 'True if `args` is incomplete.' })
      .exactOptional(),
    binary: FileSchema.meta({
      description: 'File information for the process executable.',
    }).exactOptional(),
    envVariables: z
      .array(EnvironmentVariableSchema)
      .meta({ description: 'Process environment variables.' })
      .exactOptional(),
    envVariablesTruncated: z
      .boolean()
      .meta({ description: 'True if `env_variables` is incomplete.' })
      .exactOptional(),
    libraries: z
      .array(FileSchema)
      .meta({ description: 'File information for libraries loaded by the process.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The process name visible in utilities like `top` and `ps`; it can be accessed via `/proc/[pid]/comm` and changed with `prctl(PR_SET_NAME)`.',
      })
      .exactOptional(),
    parentPid: z.string().meta({ description: 'The parent process id.' }).exactOptional(),
    pid: z.string().meta({ description: 'The process id.' }).exactOptional(),
    script: FileSchema.meta({
      description:
        'When the process represents the invocation of a script, `binary` provides information about the interpreter while `script` provides information about the script file provided to the interpreter.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents an operating system process.' })
  .meta({ ref: 'Process' })

export type Process = z.infer<typeof ProcessSchema>

export const SecurityMarksSchema = z
  .object({
    canonicalName: z
      .string()
      .meta({
        description:
          'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
      })
      .exactOptional(),
    marks: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
  })
  .meta({ ref: 'SecurityMarks' })

export type SecurityMarks = z.infer<typeof SecurityMarksSchema>

export const VulnerabilitySchema = z
  .object({
    cve: CveSchema.meta({
      description:
        'CVE stands for Common Vulnerabilities and Exposures (https://cve.mitre.org/about/)',
    }).exactOptional(),
  })
  .meta({ description: 'Refers to common vulnerability fields e.g. cve, cvss, cwe etc.' })
  .meta({ ref: 'Vulnerability' })

export type Vulnerability = z.infer<typeof VulnerabilitySchema>

export const FindingSchema = z
  .object({
    access: AccessSchema.meta({
      description:
        'Access details associated with the finding, such as more information on the caller, which method was accessed, and from where.',
    }).exactOptional(),
    canonicalName: z
      .string()
      .meta({
        description:
          'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
      })
      .exactOptional(),
    cloudDlpDataProfile: CloudDlpDataProfileSchema.meta({
      description: 'Cloud DLP data profile that is associated with the finding.',
    }).exactOptional(),
    cloudDlpInspection: CloudDlpInspectionSchema.meta({
      description:
        'Cloud Data Loss Prevention (Cloud DLP) inspection results that are associated with the finding.',
    }).exactOptional(),
    compliances: z
      .array(ComplianceSchema)
      .meta({
        description:
          'Contains compliance information for security standards associated to the finding.',
      })
      .exactOptional(),
    connections: z
      .array(ConnectionSchema)
      .meta({
        description: 'Contains information about the IP connection associated with the finding.',
      })
      .exactOptional(),
    contacts: z
      .record(z.string(), ContactDetailsSchema)
      .meta({
        description:
          'Output only. Map containing the points of contact for the given finding. The key represents the type of contact, while the value contains a list of all the contacts that pertain. Please refer to: https://cloud.google.com/resource-manager/docs/managing-notification-contacts#notification-categories { "security": { "contacts": [ { "email": "person1@company.com" }, { "email": "person2@company.com" } ] } }',
        readOnly: true,
      })
      .exactOptional(),
    containers: z
      .array(ContainerSchema)
      .meta({
        description:
          'Containers associated with the finding. This field provides information for both Kubernetes and non-Kubernetes containers.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'The time at which the finding was created in Security Command Center.',
      })
      .exactOptional(),
    database: DatabaseSchema.meta({
      description: 'Database associated with the finding.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Contains more details about the finding.' })
      .exactOptional(),
    eventTime: z
      .string()
      .meta({
        description:
          'The time the finding was first detected. If an existing finding is updated, then this is the time the update occurred. For example, if the finding represents an open firewall, this property captures the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding is later resolved, then this time reflects when the finding was resolved. This must not be set to a value greater than the current timestamp.',
      })
      .exactOptional(),
    exfiltration: ExfiltrationSchema.meta({
      description: 'Represents exfiltrations associated with the finding.',
    }).exactOptional(),
    externalSystems: z
      .record(z.string(), GoogleCloudSecuritycenterV1ExternalSystemSchema)
      .meta({
        description:
          'Output only. Third party SIEM/SOAR fields within SCC, contains external system information and external system finding fields.',
        readOnly: true,
      })
      .exactOptional(),
    externalUri: z
      .string()
      .meta({
        description:
          'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
      })
      .exactOptional(),
    files: z
      .array(FileSchema)
      .meta({ description: 'File associated with the finding.' })
      .exactOptional(),
    findingClass: z
      .enum([
        'FINDING_CLASS_UNSPECIFIED',
        'THREAT',
        'VULNERABILITY',
        'MISCONFIGURATION',
        'OBSERVATION',
        'SCC_ERROR',
      ])
      .meta({ description: 'The class of the finding.' })
      .exactOptional(),
    iamBindings: z
      .array(IamBindingSchema)
      .meta({ description: 'Represents IAM bindings associated with the finding.' })
      .exactOptional(),
    indicator: IndicatorSchema.meta({
      description:
        "Represents what's commonly known as an *indicator of compromise* (IoC) in computer forensics. This is an artifact observed on a network or in an operating system that, with high confidence, indicates a computer intrusion. For more information, see [Indicator of compromise](https://en.wikipedia.org/wiki/Indicator_of_compromise).",
    }).exactOptional(),
    kernelRootkit: KernelRootkitSchema.meta({
      description: 'Signature of the kernel rootkit.',
    }).exactOptional(),
    kubernetes: KubernetesSchema.meta({
      description: 'Kubernetes resources associated with the finding.',
    }).exactOptional(),
    mitreAttack: MitreAttackSchema.meta({
      description:
        'MITRE ATT&CK tactics and techniques related to this finding. See: https://attack.mitre.org',
    }).exactOptional(),
    moduleName: z
      .string()
      .meta({
        description:
          'Unique identifier of the module which generated the finding. Example: folders/598186756061/securityHealthAnalyticsSettings/customModules/56799441161885',
      })
      .exactOptional(),
    mute: z
      .enum(['MUTE_UNSPECIFIED', 'MUTED', 'UNMUTED', 'UNDEFINED'])
      .meta({
        description:
          "Indicates the mute state of a finding (either muted, unmuted or undefined). Unlike other attributes of a finding, a finding provider shouldn't set the value of mute.",
      })
      .exactOptional(),
    muteInitiator: z
      .string()
      .meta({
        description:
          'Records additional information about the mute operation, for example, the [mute configuration](/security-command-center/docs/how-to-mute-findings) that muted the finding and the user who muted the finding.',
      })
      .exactOptional(),
    muteUpdateTime: z
      .string()
      .meta({
        description: 'Output only. The most recent time this finding was muted or unmuted.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The [relative resource name](https://cloud.google.com/apis/design/resource_names#relative_resource_name) of the finding. Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}", "projects/{project_id}/sources/{source_id}/findings/{finding_id}".',
      })
      .exactOptional(),
    nextSteps: z.string().meta({ description: 'Steps to address the finding.' }).exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
      })
      .exactOptional(),
    parentDisplayName: z
      .string()
      .meta({
        description:
          'Output only. The human readable display name of the finding source such as "Event Threat Detection" or "Security Health Analytics".',
        readOnly: true,
      })
      .exactOptional(),
    processes: z
      .array(ProcessSchema)
      .meta({ description: 'Represents operating system processes associated with the Finding.' })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
      })
      .exactOptional(),
    securityMarks: SecurityMarksSchema.meta({
      description:
        'Output only. User specified security marks. These marks are entirely managed by the user and come from the SecurityMarks resource that belongs to the finding.',
      readOnly: true,
    }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])
      .meta({
        description:
          'The severity of the finding. This field is managed by the source that writes the finding.',
      })
      .exactOptional(),
    sourceProperties: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE'])
      .meta({ description: 'The state of the finding.' })
      .exactOptional(),
    vulnerability: VulnerabilitySchema.meta({
      description:
        'Represents vulnerability-specific fields like CVE and CVSS scores. CVE stands for Common Vulnerabilities and Exposures (https://cve.mitre.org/about/)',
    }).exactOptional(),
  })
  .meta({
    description:
      'Security Command Center finding. A finding is a record of assessment data like security, risk, health, or privacy, that is ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, a cross-site scripting (XSS) vulnerability in an App Engine application is a finding.',
  })
  .meta({ ref: 'Finding' })

export type Finding = z.infer<typeof FindingSchema>

export const FolderSchema = z
  .object({
    resourceFolder: z
      .string()
      .meta({
        description:
          'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      })
      .exactOptional(),
    resourceFolderDisplayName: z
      .string()
      .meta({ description: 'The user defined display name for this folder.' })
      .exactOptional(),
  })
  .meta({
    description: 'Message that contains the resource name and display name of a folder resource.',
  })
  .meta({ ref: 'Folder' })

export type Folder = z.infer<typeof FolderSchema>

export const GoogleCloudSecuritycenterV1BigQueryExportSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which the BigQuery export was created. This field is set by the server and will be ignored if provided on export on creation.',
        readOnly: true,
      })
      .exactOptional(),
    dataset: z
      .string()
      .meta({
        description:
          'The dataset to write findings\' updates to. Its format is "projects/[project_id]/datasets/[bigquery_dataset_id]". BigQuery Dataset unique ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_).',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The description of the export (max of 1024 characters).' })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'Expression that defines the filter to apply across create/update events of findings. The expression is a list of zero or more restrictions combined via logical operators `AND` and `OR`. Parentheses are supported, and `OR` has higher precedence than `AND`. Restrictions have the form ` ` and may have a `-` character in front of them to indicate negation. The fields map to those defined in the corresponding resource. The supported operators are: * `=` for all value types. * `>`, `<`, `>=`, `<=` for integer values. * `:`, meaning substring matching, for strings. The supported value types are: * string literals in quotes. * integer literals without quotes. * boolean literals `true` and `false` without quotes.',
      })
      .exactOptional(),
    mostRecentEditor: z
      .string()
      .meta({
        description:
          'Output only. Email address of the user who last edited the BigQuery export. This field is set by the server and will be ignored if provided on export creation or update.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The relative resource name of this export. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name. Example format: "organizations/{organization_id}/bigQueryExports/{export_id}" Example format: "folders/{folder_id}/bigQueryExports/{export_id}" Example format: "projects/{project_id}/bigQueryExports/{export_id}" This field is provided in responses, and is ignored when provided in create requests.',
      })
      .exactOptional(),
    principal: z
      .string()
      .meta({
        description:
          'Output only. The service account that needs permission to create table and upload data to the BigQuery dataset.',
        readOnly: true,
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The most recent time at which the BigQuery export was updated. This field is set by the server and will be ignored if provided on export creation or update.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Configures how to deliver Findings to BigQuery Instance.' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1BigQueryExport' })

export type GoogleCloudSecuritycenterV1BigQueryExport = z.infer<
  typeof GoogleCloudSecuritycenterV1BigQueryExportSchema
>

export const GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema = z
  .object({})
  .meta({ description: 'The response to a BulkMute request. Contains the LRO information.' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1BulkMuteFindingsResponse' })

export type GoogleCloudSecuritycenterV1BulkMuteFindingsResponse = z.infer<
  typeof GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema
>

export const GoogleCloudSecuritycenterV1PropertySchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Name of the property for the custom output.' })
      .exactOptional(),
    valueExpression: ExprSchema.meta({
      description:
        'The CEL expression for the custom output. A resource property can be specified to return the value of the property or a text string enclosed in quotation marks.',
    }).exactOptional(),
  })
  .meta({ description: 'An individual name-value pair that defines a custom source property.' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1Property' })

export type GoogleCloudSecuritycenterV1Property = z.infer<
  typeof GoogleCloudSecuritycenterV1PropertySchema
>

export const GoogleCloudSecuritycenterV1CustomOutputSpecSchema = z
  .object({
    properties: z
      .array(GoogleCloudSecuritycenterV1PropertySchema)
      .meta({ description: 'A list of custom output properties to add to the finding.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A set of optional name-value pairs that define custom source properties to return with each finding that is generated by the custom module. The custom source properties that are defined here are included in the finding JSON under `sourceProperties`.',
  })
  .meta({ ref: 'GoogleCloudSecuritycenterV1CustomOutputSpec' })

export type GoogleCloudSecuritycenterV1CustomOutputSpec = z.infer<
  typeof GoogleCloudSecuritycenterV1CustomOutputSpecSchema
>

export const GoogleCloudSecuritycenterV1ResourceSelectorSchema = z
  .object({
    resourceTypes: z
      .array(z.string())
      .meta({ description: 'The resource types to run the detector on.' })
      .exactOptional(),
  })
  .meta({ description: 'Resource for selecting resource type.' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1ResourceSelector' })

export type GoogleCloudSecuritycenterV1ResourceSelector = z.infer<
  typeof GoogleCloudSecuritycenterV1ResourceSelectorSchema
>

export const GoogleCloudSecuritycenterV1CustomConfigSchema = z
  .object({
    customOutput: GoogleCloudSecuritycenterV1CustomOutputSpecSchema.meta({
      description: 'Custom output properties.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Text that describes the vulnerability or misconfiguration that the custom module detects. This explanation is returned with each finding instance to help investigators understand the detected issue. The text must be enclosed in quotation marks.',
      })
      .exactOptional(),
    predicate: ExprSchema.meta({
      description:
        'The CEL expression to evaluate to produce findings. When the expression evaluates to true against a resource, a finding is generated.',
    }).exactOptional(),
    recommendation: z
      .string()
      .meta({
        description:
          'An explanation of the recommended steps that security teams can take to resolve the detected issue. This explanation is returned with each finding generated by this module in the `nextSteps` property of the finding JSON.',
      })
      .exactOptional(),
    resourceSelector: GoogleCloudSecuritycenterV1ResourceSelectorSchema.meta({
      description:
        'The resource types that the custom module operates on. Each custom module can specify up to 5 resource types.',
    }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])
      .meta({ description: 'The severity to assign to findings generated by the module.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Defines the properties in a custom module configuration for Security Health Analytics. Use the custom module configuration to create custom detectors that generate custom findings for resources that you specify.',
  })
  .meta({ ref: 'GoogleCloudSecuritycenterV1CustomConfig' })

export type GoogleCloudSecuritycenterV1CustomConfig = z.infer<
  typeof GoogleCloudSecuritycenterV1CustomConfigSchema
>

export const GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema = z
  .object({
    customConfig: GoogleCloudSecuritycenterV1CustomConfigSchema.meta({
      description: 'Output only. The user-specified configuration for the module.',
      readOnly: true,
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Output only. The display name for the custom module. The name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
        readOnly: true,
      })
      .exactOptional(),
    enablementState: z
      .enum(['ENABLEMENT_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED'])
      .meta({
        description:
          'Output only. The effective state of enablement for the module at the given level of the hierarchy.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}"',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An EffectiveSecurityHealthAnalyticsCustomModule is the representation of a Security Health Analytics custom module at a specified level of the resource hierarchy: organization, folder, or project. If a custom module is inherited from a parent organization or folder, the value of the `enablementState` property in EffectiveSecurityHealthAnalyticsCustomModule is set to the value that is effective in the parent, instead of `INHERITED`. For example, if the module is enabled in a parent organization or folder, the effective enablement_state for the module in all child folders or projects is also `enabled`. EffectiveSecurityHealthAnalyticsCustomModule is read-only.',
  })
  .meta({ ref: 'GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModule' })

export type GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModule = z.infer<
  typeof GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema
>

export const GoogleCloudSecuritycenterV1MuteConfigSchema = z
  .object({
    createTime: z
      .string()
      .meta({
        description:
          'Output only. The time at which the mute config was created. This field is set by the server and will be ignored if provided on config creation.',
        readOnly: true,
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the mute config.' })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'The human readable name to be displayed for the mute config.' })
      .exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'Required. An expression that defines the filter to apply across create/update events of findings. While creating a filter string, be mindful of the scope in which the mute configuration is being created. E.g., If a filter contains project = X but is created under the project = Y scope, it might not match any findings. The following field and operator combinations are supported: * severity: `=`, `:` * category: `=`, `:` * resource.name: `=`, `:` * resource.project_name: `=`, `:` * resource.project_display_name: `=`, `:` * resource.folders.resource_folder: `=`, `:` * resource.parent_name: `=`, `:` * resource.parent_display_name: `=`, `:` * resource.type: `=`, `:` * finding_class: `=`, `:` * indicator.ip_addresses: `=`, `:` * indicator.domains: `=`, `:`',
      })
      .exactOptional(),
    mostRecentEditor: z
      .string()
      .meta({
        description:
          'Output only. Email address of the user who last edited the mute config. This field is set by the server and will be ignored if provided on config creation or update.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This field will be ignored if provided on config creation. Format "organizations/{organization}/muteConfigs/{mute_config}" "folders/{folder}/muteConfigs/{mute_config}" "projects/{project}/muteConfigs/{mute_config}"',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. The most recent time at which the mute config was updated. This field is set by the server and will be ignored if provided on config creation or update.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A mute config is a Cloud SCC resource that contains the configuration to mute create/update events of findings.',
  })
  .meta({ ref: 'GoogleCloudSecuritycenterV1MuteConfig' })

export type GoogleCloudSecuritycenterV1MuteConfig = z.infer<
  typeof GoogleCloudSecuritycenterV1MuteConfigSchema
>

export const GoogleCloudSecuritycenterV1ResourceSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The human readable name of the resource.' })
      .exactOptional(),
    folders: z
      .array(FolderSchema)
      .meta({
        description:
          'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({ description: "The full resource name of resource's parent." })
      .exactOptional(),
    parentDisplayName: z
      .string()
      .meta({ description: "The human readable name of resource's parent." })
      .exactOptional(),
    project: z
      .string()
      .meta({ description: 'The full resource name of project that the resource belongs to.' })
      .exactOptional(),
    projectDisplayName: z
      .string()
      .meta({ description: 'The project ID that the resource belongs to.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The full resource type of the resource.' })
      .exactOptional(),
  })
  .meta({ description: 'Information related to the Google Cloud resource.' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1Resource' })

export type GoogleCloudSecuritycenterV1Resource = z.infer<
  typeof GoogleCloudSecuritycenterV1ResourceSchema
>

export const GoogleCloudSecuritycenterV1NotificationMessageSchema = z
  .object({
    finding: FindingSchema.meta({
      description: "If it's a Finding based notification config, this field will be populated.",
    }).exactOptional(),
    notificationConfigName: z
      .string()
      .meta({ description: 'Name of the notification config that generated current notification.' })
      .exactOptional(),
    resource: GoogleCloudSecuritycenterV1ResourceSchema.meta({
      description: "The Cloud resource tied to this notification's Finding.",
    }).exactOptional(),
  })
  .meta({ description: "Cloud SCC's Notification" })
  .meta({ ref: 'GoogleCloudSecuritycenterV1NotificationMessage' })

export type GoogleCloudSecuritycenterV1NotificationMessage = z.infer<
  typeof GoogleCloudSecuritycenterV1NotificationMessageSchema
>

export const GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema = z
  .object({
    duration: z
      .string()
      .meta({ description: 'The duration between asset discovery run start and end' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED'])
      .meta({ description: 'The state of an asset discovery run.' })
      .exactOptional(),
  })
  .meta({ description: 'Response of asset discovery run' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1RunAssetDiscoveryResponse' })

export type GoogleCloudSecuritycenterV1RunAssetDiscoveryResponse = z.infer<
  typeof GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema
>

export const GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema = z
  .object({
    ancestorModule: z
      .string()
      .meta({
        description:
          'Output only. If empty, indicates that the custom module was created in the organization, folder, or project in which you are viewing the custom module. Otherwise, `ancestor_module` specifies the organization or folder from which the custom module is inherited.',
        readOnly: true,
      })
      .exactOptional(),
    customConfig: GoogleCloudSecuritycenterV1CustomConfigSchema.meta({
      description: 'The user specified custom configuration for the module.',
    }).exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The display name of the Security Health Analytics custom module. This display name becomes the finding category for all findings that are returned by this custom module. The display name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
      })
      .exactOptional(),
    enablementState: z
      .enum(['ENABLEMENT_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED', 'INHERITED'])
      .meta({ description: 'The enablement state of the custom module.' })
      .exactOptional(),
    lastEditor: z
      .string()
      .meta({
        description: 'Output only. The editor that last updated the custom module.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/customModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/customModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/customModules/{customModule}" The id {customModule} is server-generated and is not user settable. It will be a numeric id containing 1-20 digits.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the custom module was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an instance of a Security Health Analytics custom module, including its full module name, display name, enablement state, and last updated time. You can create a custom module at the organization, folder, or project level. Custom modules that you create at the organization or folder level are inherited by the child folders and projects.',
  })
  .meta({ ref: 'GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModule' })

export type GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModule = z.infer<
  typeof GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema
>

export const GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema = z
  .object({
    duration: z
      .string()
      .meta({ description: 'The duration between asset discovery run start and end' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED'])
      .meta({ description: 'The state of an asset discovery run.' })
      .exactOptional(),
  })
  .meta({ description: 'Response of asset discovery run' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponse' })

export type GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponse = z.infer<
  typeof GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema
>

export const GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema = z
  .object({
    canonicalName: z
      .string()
      .meta({
        description:
          'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
      })
      .exactOptional(),
    marks: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
  })
  .meta({ ref: 'GoogleCloudSecuritycenterV1p1beta1SecurityMarks' })

export type GoogleCloudSecuritycenterV1p1beta1SecurityMarks = z.infer<
  typeof GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema
>

export const GoogleCloudSecuritycenterV1p1beta1FindingSchema = z
  .object({
    canonicalName: z
      .string()
      .meta({
        description:
          'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'The time at which the finding was created in Security Command Center.',
      })
      .exactOptional(),
    eventTime: z
      .string()
      .meta({
        description:
          'The time at which the event took place, or when an update to the finding occurred. For example, if the finding represents an open firewall it would capture the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding were to be resolved afterward, this time would reflect when the finding was resolved. Must not be set to a value greater than the current timestamp.',
      })
      .exactOptional(),
    externalUri: z
      .string()
      .meta({
        description:
          'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The relative resource name of this finding. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}"',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description:
          'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
      })
      .exactOptional(),
    resourceName: z
      .string()
      .meta({
        description:
          'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
      })
      .exactOptional(),
    securityMarks: GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema.meta({
      description:
        'Output only. User specified security marks. These marks are entirely managed by the user and come from the SecurityMarks resource that belongs to the finding.',
      readOnly: true,
    }).exactOptional(),
    severity: z
      .enum(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW'])
      .meta({
        description:
          'The severity of the finding. This field is managed by the source that writes the finding.',
      })
      .exactOptional(),
    sourceProperties: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE'])
      .meta({ description: 'The state of the finding.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Security Command Center finding. A finding is a record of assessment data (security, risk, health or privacy) ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, an XSS vulnerability in an App Engine application is a finding.',
  })
  .meta({ ref: 'GoogleCloudSecuritycenterV1p1beta1Finding' })

export type GoogleCloudSecuritycenterV1p1beta1Finding = z.infer<
  typeof GoogleCloudSecuritycenterV1p1beta1FindingSchema
>

export const GoogleCloudSecuritycenterV1p1beta1FolderSchema = z
  .object({
    resourceFolder: z
      .string()
      .meta({
        description:
          'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      })
      .exactOptional(),
    resourceFolderDisplayName: z
      .string()
      .meta({ description: 'The user defined display name for this folder.' })
      .exactOptional(),
  })
  .meta({
    description: 'Message that contains the resource name and display name of a folder resource.',
  })
  .meta({ ref: 'GoogleCloudSecuritycenterV1p1beta1Folder' })

export type GoogleCloudSecuritycenterV1p1beta1Folder = z.infer<
  typeof GoogleCloudSecuritycenterV1p1beta1FolderSchema
>

export const GoogleCloudSecuritycenterV1p1beta1ResourceSchema = z
  .object({
    folders: z
      .array(GoogleCloudSecuritycenterV1p1beta1FolderSchema)
      .meta({
        description:
          'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({ description: "The full resource name of resource's parent." })
      .exactOptional(),
    parentDisplayName: z
      .string()
      .meta({ description: "The human readable name of resource's parent." })
      .exactOptional(),
    project: z
      .string()
      .meta({ description: 'The full resource name of project that the resource belongs to.' })
      .exactOptional(),
    projectDisplayName: z
      .string()
      .meta({ description: 'The project id that the resource belongs to.' })
      .exactOptional(),
  })
  .meta({ description: 'Information related to the Google Cloud resource.' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1p1beta1Resource' })

export type GoogleCloudSecuritycenterV1p1beta1Resource = z.infer<
  typeof GoogleCloudSecuritycenterV1p1beta1ResourceSchema
>

export const GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema = z
  .object({
    finding: GoogleCloudSecuritycenterV1p1beta1FindingSchema.meta({
      description: "If it's a Finding based notification config, this field will be populated.",
    }).exactOptional(),
    notificationConfigName: z
      .string()
      .meta({ description: 'Name of the notification config that generated current notification.' })
      .exactOptional(),
    resource: GoogleCloudSecuritycenterV1p1beta1ResourceSchema.meta({
      description: 'The Cloud resource tied to the notification.',
    }).exactOptional(),
  })
  .meta({ description: "Security Command Center's Notification" })
  .meta({ ref: 'GoogleCloudSecuritycenterV1p1beta1NotificationMessage' })

export type GoogleCloudSecuritycenterV1p1beta1NotificationMessage = z.infer<
  typeof GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema
>

export const GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema = z
  .object({
    duration: z
      .string()
      .meta({ description: 'The duration between asset discovery run start and end' })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED'])
      .meta({ description: 'The state of an asset discovery run.' })
      .exactOptional(),
  })
  .meta({ description: 'Response of asset discovery run' })
  .meta({ ref: 'GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponse' })

export type GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponse = z.infer<
  typeof GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema
>

export const OnboardingStateSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The resource name of the OnboardingState. Format: organizations/{organization}/onboardingState Format: folders/{folder}/onboardingState Format: projects/{project}/onboardingState',
      })
      .exactOptional(),
    onboardingLevel: z
      .enum([
        'ONBOARDING_LEVEL_UNSPECIFIED',
        'ONBOARDING_LEVEL_PROJECT',
        'ONBOARDING_LEVEL_ORGANIZATION',
      ])
      .meta({
        description:
          "Describes the level a given organization, folder, or project is onboarded with SCC. If the resource wasn't onboarded, NOT_FOUND would have been thrown.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource capturing onboarding information for a given CRM resource.' })
  .meta({ ref: 'OnboardingState' })

export type OnboardingState = z.infer<typeof OnboardingStateSchema>

export const RapidVulnerabilityDetectionSettingsSchema = z
  .object({
    modules: z
      .record(z.string(), ConfigSchema)
      .meta({
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the RapidVulnerabilityDetectionSettings. Formats: * organizations/{organization}/rapidVulnerabilityDetectionSettings * folders/{folder}/rapidVulnerabilityDetectionSettings * projects/{project}/rapidVulnerabilityDetectionSettings',
      })
      .exactOptional(),
    serviceEnablementState: z
      .enum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'])
      .meta({
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'Resource capturing the settings for the Rapid Vulnerability Detection service.',
  })
  .meta({ ref: 'RapidVulnerabilityDetectionSettings' })

export type RapidVulnerabilityDetectionSettings = z.infer<
  typeof RapidVulnerabilityDetectionSettingsSchema
>

export const SecurityCenterSettingsSchema = z
  .object({
    logSinkProject: z
      .string()
      .meta({
        description:
          'The resource name of the project to send logs to. This project must be part of the organization this resource resides in. The format is `projects/{project_id}`. An empty value disables logging. This value is only referenced by services that support log sink. Please refer to the documentation for an updated list of compatible services. This may only be specified for organization level onboarding.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the SecurityCenterSettings. Format: organizations/{organization}/securityCenterSettings Format: folders/{folder}/securityCenterSettings Format: projects/{project}/securityCenterSettings',
      })
      .exactOptional(),
    onboardingTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp of when the customer organization was onboarded to SCC.',
        readOnly: true,
      })
      .exactOptional(),
    orgServiceAccount: z
      .string()
      .meta({
        description:
          'Output only. The organization level service account to be used for security center components.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource capturing the settings for Security Center.' })
  .meta({ ref: 'SecurityCenterSettings' })

export type SecurityCenterSettings = z.infer<typeof SecurityCenterSettingsSchema>

export const SecurityHealthAnalyticsSettingsSchema = z
  .object({
    modules: z
      .record(z.string(), ConfigSchema)
      .meta({
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the SecurityHealthAnalyticsSettings. Formats: * organizations/{organization}/securityHealthAnalyticsSettings * folders/{folder}/securityHealthAnalyticsSettings * projects/{project}/securityHealthAnalyticsSettings',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Output only. The service account used by Security Health Analytics detectors.',
        readOnly: true,
      })
      .exactOptional(),
    serviceEnablementState: z
      .enum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'])
      .meta({
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: 'Resource capturing the settings for the Security Health Analytics service.',
  })
  .meta({ ref: 'SecurityHealthAnalyticsSettings' })

export type SecurityHealthAnalyticsSettings = z.infer<typeof SecurityHealthAnalyticsSettingsSchema>

export const SubscriptionSchema = z
  .object({
    details: DetailsSchema.meta({
      description:
        'The details of the most recent active subscription. If there has never been a subscription this will be empty.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the subscription. Format: organizations/{organization}/subscription',
      })
      .exactOptional(),
    tier: z
      .enum(['TIER_UNSPECIFIED', 'STANDARD', 'PREMIUM'])
      .meta({ description: 'The tier of SCC features this organization currently has access to.' })
      .exactOptional(),
  })
  .meta({ description: "Resource capturing the state of an organization's subscription." })
  .meta({ ref: 'Subscription' })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const VirtualMachineThreatDetectionSettingsSchema = z
  .object({
    modules: z
      .record(z.string(), ConfigSchema)
      .meta({
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the VirtualMachineThreatDetectionSettings. Formats: * organizations/{organization}/virtualMachineThreatDetectionSettings * folders/{folder}/virtualMachineThreatDetectionSettings * projects/{project}/virtualMachineThreatDetectionSettings',
      })
      .exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'Output only. The service account used by Virtual Machine Threat Detection detectors.',
        readOnly: true,
      })
      .exactOptional(),
    serviceEnablementState: z
      .enum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'])
      .meta({
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Resource capturing the settings for the Virtual Machine Threat Detection service.',
  })
  .meta({ ref: 'VirtualMachineThreatDetectionSettings' })

export type VirtualMachineThreatDetectionSettings = z.infer<
  typeof VirtualMachineThreatDetectionSettingsSchema
>

export const WebSecurityScannerSettingsSchema = z
  .object({
    modules: z
      .record(z.string(), ConfigSchema)
      .meta({
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name of the WebSecurityScannerSettings. Formats: * organizations/{organization}/webSecurityScannerSettings * folders/{folder}/webSecurityScannerSettings * projects/{project}/webSecurityScannerSettings',
      })
      .exactOptional(),
    serviceEnablementState: z
      .enum(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED'])
      .meta({
        description:
          'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
      })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Resource capturing the settings for the Web Security Scanner service.' })
  .meta({ ref: 'WebSecurityScannerSettings' })

export type WebSecurityScannerSettings = z.infer<typeof WebSecurityScannerSettingsSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
