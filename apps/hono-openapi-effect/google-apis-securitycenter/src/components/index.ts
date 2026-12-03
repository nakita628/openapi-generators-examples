import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const GeolocationSchema = Schema.Struct({
  regionCode: Schema.optionalKey(Schema.String.annotate({ description: 'A CLDR.' })),
})
  .annotate({ description: 'Represents a geographical location for a given access.' })
  .annotate({ identifier: 'Geolocation' })

export type Geolocation = Schema.Schema.Type<typeof GeolocationSchema>

export const ServiceAccountDelegationInfoSchema = Schema.Struct({
  principalEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of a Google account.' }),
  ),
  principalSubject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string representing the principal_subject associated with the identity. As compared to `principal_email`, supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format will be `principal://iam.googleapis.com/{identity pool name}/subjects/{subject}` except for some GKE identities (GKE_WORKLOAD, FREEFORM, GKE_HUB_WORKLOAD) that are still in the legacy format `serviceAccount:{identity pool name}[{subject}]`",
    }),
  ),
})
  .annotate({ description: 'Identity delegation history of an authenticated service account.' })
  .annotate({ identifier: 'ServiceAccountDelegationInfo' })

export type ServiceAccountDelegationInfo = Schema.Schema.Type<
  typeof ServiceAccountDelegationInfoSchema
>

export const AccessSchema = Schema.Struct({
  callerIp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Caller\'s IP address, such as "1.1.1.1".' }),
  ),
  callerIpGeo: Schema.optionalKey(
    GeolocationSchema.annotate({
      description: "The caller IP's geolocation, which identifies where the call came from.",
    }),
  ),
  methodName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The method that the service account called, e.g. "SetIamPolicy".',
    }),
  ),
  principalEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Associated email, such as "foo@google.com". The email address of the authenticated user or a service account acting on behalf of a third party principal making the request. For third party identity callers, the `principal_subject` field is populated instead of this field. For privacy reasons, the principal email address is sometimes redacted. For more information, see [Caller identities in audit logs](https://cloud.google.com/logging/docs/audit#user-id).',
    }),
  ),
  principalSubject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string that represents the principal_subject that is associated with the identity. Unlike `principal_email`, `principal_subject` supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format is `principal://iam.googleapis.com/{identity pool name}/subject/{subject}`. Some GKE identities, such as GKE_WORKLOAD, FREEFORM, and GKE_HUB_WORKLOAD, still use the legacy format `serviceAccount:{identity pool name}[{subject}]`.",
    }),
  ),
  serviceAccountDelegationInfo: Schema.optionalKey(
    Schema.Array(ServiceAccountDelegationInfoSchema).annotate({
      description:
        'The identity delegation history of an authenticated service account that made the request. The `serviceAccountDelegationInfo[]` object contains information about the real authorities that try to access Google Cloud resources by delegating on a service account. When multiple authorities are present, they are guaranteed to be sorted based on the original ordering of the identity delegation events.',
    }),
  ),
  serviceAccountKeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the service account key that was used to create or exchange credentials when authenticating the service account that made the request. This is a scheme-less URI full resource name. For example: "//iam.googleapis.com/projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}/keys/{key}". ',
    }),
  ),
  serviceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the API service that the service account made a call to, e.g. "iam.googleapis.com"',
    }),
  ),
  userAgentFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of user agent associated with the finding. For example, an operating system shell or an embedded or standalone application.',
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that represents a username. The username provided depends on the type of the finding and is likely not an IAM principal. For example, this can be a system username if the finding is related to a virtual machine, or it can be an application login username.',
    }),
  ),
})
  .annotate({ description: 'Represents an access event.' })
  .annotate({ identifier: 'Access' })

export type Access = Schema.Schema.Type<typeof AccessSchema>

export const AccessReviewSchema = Schema.Struct({
  group: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group is the API Group of the Resource. "*" means all.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name is the name of the resource being requested. Empty means all.',
    }),
  ),
  ns: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace of the action being requested. Currently, there is no distinction between no namespace and all namespaces. Both are represented by "" (empty).',
    }),
  ),
  resource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource is the optional resource type requested. "*" means all.',
    }),
  ),
  subresource: Schema.optionalKey(
    Schema.String.annotate({ description: 'Subresource is the optional subresource type.' }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Verb is a Kubernetes resource API verb, like: get, list, watch, create, update, delete, proxy. "*" means all.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Version is the API Version of the Resource. "*" means all.',
    }),
  ),
})
  .annotate({
    description:
      'Conveys information about a Kubernetes access review (e.g. kubectl auth can-i ...) that was involved in a finding.',
  })
  .annotate({ identifier: 'AccessReview' })

export type AccessReview = Schema.Schema.Type<typeof AccessReviewSchema>

export const CloudDlpDataProfileSchema = Schema.Struct({
  dataProfile: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the data profile, for example, `projects/123/locations/europe/tableProfiles/8383929`.',
    }),
  ),
})
  .annotate({
    description:
      'The [data profile](https://cloud.google.com/dlp/docs/data-profiles) associated with the finding.',
  })
  .annotate({ identifier: 'CloudDlpDataProfile' })

export type CloudDlpDataProfile = Schema.Schema.Type<typeof CloudDlpDataProfileSchema>

export const CloudDlpInspectionSchema = Schema.Struct({
  fullScan: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Cloud DLP scanned the complete resource or a sampled subset.',
    }),
  ),
  infoType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [type of information](https://cloud.google.com/dlp/docs/infotypes-reference) found, for example, `EMAIL_ADDRESS` or `STREET_ADDRESS`.',
    }),
  ),
  infoTypeCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number of times Cloud DLP found this infoType within this job and resource.',
    }),
  ),
  inspectJob: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the inspection job, for example, `projects/123/locations/europe/dlpJobs/i-8383929`.',
    }),
  ),
})
  .annotate({
    description:
      'Details about the Cloud Data Loss Prevention (Cloud DLP) [inspection job](https://cloud.google.com/dlp/docs/concepts-job-triggers) that produced the finding.',
  })
  .annotate({ identifier: 'CloudDlpInspection' })

export type CloudDlpInspection = Schema.Schema.Type<typeof CloudDlpInspectionSchema>

export const ComplianceSchema = Schema.Struct({
  ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Policies within the standard/benchmark e.g. A.12.4.1',
    }),
  ),
  standard: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Refers to industry wide standards or benchmarks e.g. "cis", "pci", "owasp", etc.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of the standard/benchmark e.g. 1.1' }),
  ),
})
  .annotate({
    description:
      'Contains compliance information about a security standard indicating unmet recommendations.',
  })
  .annotate({ identifier: 'Compliance' })

export type Compliance = Schema.Schema.Type<typeof ComplianceSchema>

export const ConfigSchema = Schema.Struct({
  moduleEnablementState: Schema.optionalKey(
    Schema.Literals(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']).annotate({
      description: 'The state of enablement for the module at its level of the resource hierarchy.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'The configuration value for the module. The absence of this field implies its inheritance from the parent.',
    }),
  ),
})
  .annotate({ description: 'Configuration of a module.' })
  .annotate({ identifier: 'Config' })

export type Config = Schema.Schema.Type<typeof ConfigSchema>

export const ConnectionSchema = Schema.Struct({
  destinationIp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Destination IP address. Not present for sockets that are listening and not connected.',
    }),
  ),
  destinationPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Destination port. Not present for sockets that are listening and not connected.',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.Literals(['PROTOCOL_UNSPECIFIED', 'ICMP', 'TCP', 'UDP', 'GRE', 'ESP']).annotate({
      description: 'IANA Internet Protocol Number such as TCP(6) and UDP(17).',
    }),
  ),
  sourceIp: Schema.optionalKey(Schema.String.annotate({ description: 'Source IP address.' })),
  sourcePort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Source port.' }),
  ),
})
  .annotate({
    description: 'Contains information about the IP connection associated with the finding.',
  })
  .annotate({ identifier: 'Connection' })

export type Connection = Schema.Schema.Type<typeof ConnectionSchema>

export const ContactSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An email address. For example, "`person123@company.com`".',
    }),
  ),
})
  .annotate({ description: 'The email address of a contact.' })
  .annotate({ identifier: 'Contact' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const ContactDetailsSchema = Schema.Struct({
  contacts: Schema.optionalKey(
    Schema.Array(ContactSchema).annotate({ description: 'A list of contacts' }),
  ),
})
  .annotate({ description: 'The details pertaining to specific contacts' })
  .annotate({ identifier: 'ContactDetails' })

export type ContactDetails = Schema.Schema.Type<typeof ContactDetailsSchema>

export const LabelSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Label name.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Label value.' })),
})
  .annotate({
    description:
      'Label represents a generic name=value label. Label has separate name and value fields to support filtering with contains().',
  })
  .annotate({ identifier: 'Label' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const ContainerSchema = Schema.Struct({
  imageId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional container image id, when provided by the container runtime. Uniquely identifies the container image launched using a container image digest.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({
      description: 'Container labels, as provided by the container runtime.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Container name.' })),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Container image URI provided when configuring a pod/container. May identify a container image version using mutable tags.',
    }),
  ),
})
  .annotate({ description: 'Container associated with the finding.' })
  .annotate({ identifier: 'Container' })

export type Container = Schema.Schema.Type<typeof ContainerSchema>

export const ContainerThreatDetectionSettingsSchema = Schema.Struct({
  modules: Schema.optionalKey(
    Schema.Record(Schema.String, ConfigSchema).annotate({
      description:
        "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the ContainerThreatDetectionSettings. Formats: * organizations/{organization}/containerThreatDetectionSettings * folders/{folder}/containerThreatDetectionSettings * projects/{project}/containerThreatDetectionSettings * projects/{project}/locations/{location}/clusters/{cluster}/containerThreatDetectionSettings',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The service account used by Container Threat Detection for scanning. Service accounts are scoped at the project level meaning this field will be empty at any level above a project.',
      readOnly: true,
    }),
  ),
  serviceEnablementState: Schema.optionalKey(
    Schema.Literals(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']).annotate({
      description:
        'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the settings were last updated.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'Resource capturing the settings for the Container Threat Detection service.',
  })
  .annotate({ identifier: 'ContainerThreatDetectionSettings' })

export type ContainerThreatDetectionSettings = Schema.Schema.Type<
  typeof ContainerThreatDetectionSettingsSchema
>

export const Cvssv3Schema = Schema.Struct({
  attackComplexity: Schema.optionalKey(
    Schema.Literals([
      'ATTACK_COMPLEXITY_UNSPECIFIED',
      'ATTACK_COMPLEXITY_LOW',
      'ATTACK_COMPLEXITY_HIGH',
    ]).annotate({
      description:
        "This metric describes the conditions beyond the attacker's control that must exist in order to exploit the vulnerability.",
    }),
  ),
  attackVector: Schema.optionalKey(
    Schema.Literals([
      'ATTACK_VECTOR_UNSPECIFIED',
      'ATTACK_VECTOR_NETWORK',
      'ATTACK_VECTOR_ADJACENT',
      'ATTACK_VECTOR_LOCAL',
      'ATTACK_VECTOR_PHYSICAL',
    ]).annotate({
      description:
        'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. This metric reflects the context by which vulnerability exploitation is possible.',
    }),
  ),
  availabilityImpact: Schema.optionalKey(
    Schema.Literals(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE']).annotate({
      description:
        'This metric measures the impact to the availability of the impacted component resulting from a successfully exploited vulnerability.',
    }),
  ),
  baseScore: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The base score is a function of the base metric scores.',
    }),
  ),
  confidentialityImpact: Schema.optionalKey(
    Schema.Literals(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE']).annotate({
      description:
        'This metric measures the impact to the confidentiality of the information resources managed by a software component due to a successfully exploited vulnerability.',
    }),
  ),
  integrityImpact: Schema.optionalKey(
    Schema.Literals(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE']).annotate({
      description:
        'This metric measures the impact to integrity of a successfully exploited vulnerability.',
    }),
  ),
  privilegesRequired: Schema.optionalKey(
    Schema.Literals([
      'PRIVILEGES_REQUIRED_UNSPECIFIED',
      'PRIVILEGES_REQUIRED_NONE',
      'PRIVILEGES_REQUIRED_LOW',
      'PRIVILEGES_REQUIRED_HIGH',
    ]).annotate({
      description:
        'This metric describes the level of privileges an attacker must possess before successfully exploiting the vulnerability.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED']).annotate({
      description:
        'The Scope metric captures whether a vulnerability in one vulnerable component impacts resources in components beyond its security scope.',
    }),
  ),
  userInteraction: Schema.optionalKey(
    Schema.Literals([
      'USER_INTERACTION_UNSPECIFIED',
      'USER_INTERACTION_NONE',
      'USER_INTERACTION_REQUIRED',
    ]).annotate({
      description:
        'This metric captures the requirement for a human user, other than the attacker, to participate in the successful compromise of the vulnerable component.',
    }),
  ),
})
  .annotate({ description: 'Common Vulnerability Scoring System version 3.' })
  .annotate({ identifier: 'Cvssv3' })

export type Cvssv3 = Schema.Schema.Type<typeof Cvssv3Schema>

export const ReferenceSchema = Schema.Struct({
  source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source of the reference e.g. NVD' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Uri for the mentioned source e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527.',
    }),
  ),
})
  .annotate({ description: 'Additional Links' })
  .annotate({ identifier: 'Reference' })

export type Reference = Schema.Schema.Type<typeof ReferenceSchema>

export const CveSchema = Schema.Struct({
  cvssv3: Schema.optionalKey(
    Cvssv3Schema.annotate({
      description:
        'Describe Common Vulnerability Scoring System specified at https://www.first.org/cvss/v3.1/specification-document',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the vulnerability. e.g. CVE-2021-34527',
    }),
  ),
  references: Schema.optionalKey(
    Schema.Array(ReferenceSchema).annotate({
      description:
        'Additional information about the CVE. e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527',
    }),
  ),
  upstreamFixAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether upstream fix is available for the CVE.' }),
  ),
})
  .annotate({
    description:
      'CVE stands for Common Vulnerabilities and Exposures. More information: https://cve.mitre.org',
  })
  .annotate({ identifier: 'Cve' })

export type Cve = Schema.Schema.Type<typeof CveSchema>

export const DatabaseSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The human readable name of the database the user connected to.',
    }),
  ),
  grantees: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The target usernames/roles/groups of a SQL privilege grant (not an IAM policy change).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full resource name of the database the user connected to, if it is supported by CAI. (https://google.aip.dev/122#full-resource-names)',
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The SQL statement associated with the relevant access.',
    }),
  ),
  userName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The username used to connect to the DB. This may not necessarily be an IAM principal, and has no required format.',
    }),
  ),
})
  .annotate({
    description:
      'Represents database access information, such as queries. A database may be a sub-resource of an instance (as in the case of CloudSQL instances or Cloud Spanner instances), or the database instance itself. Some database resources may not have the full resource name populated because these resource types are not yet supported by Cloud Asset Inventory (e.g. CloudSQL databases). In these cases only the display name will be provided.',
  })
  .annotate({ identifier: 'Database' })

export type Database = Schema.Schema.Type<typeof DatabaseSchema>

export const DetailsSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the subscription has or will end.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the subscription has or will start.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'STANDARD',
      'TRIAL',
      'ALPHA',
      'DEMO',
      'PAY_AS_YOU_GO',
    ]).annotate({ description: 'The type of subscription' }),
  ),
})
  .annotate({ description: 'Details of a subscription.' })
  .annotate({ identifier: 'Details' })

export type Details = Schema.Schema.Type<typeof DetailsSchema>

export const DetectionSchema = Schema.Struct({
  binary: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the binary associated with the memory hash signature detection.',
    }),
  ),
  percentPagesMatched: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The percentage of memory page hashes in the signature that were matched.',
    }),
  ),
})
  .annotate({ description: 'Memory hash detection contributing to the binary family match.' })
  .annotate({ identifier: 'Detection' })

export type Detection = Schema.Schema.Type<typeof DetectionSchema>

export const EnvironmentVariableSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Environment variable name as a JSON encoded string.' }),
  ),
  val: Schema.optionalKey(
    Schema.String.annotate({ description: 'Environment variable value as a JSON encoded string.' }),
  ),
})
  .annotate({
    description:
      'EnvironmentVariable is a name-value pair to store environment variables for Process.',
  })
  .annotate({ identifier: 'EnvironmentVariable' })

export type EnvironmentVariable = Schema.Schema.Type<typeof EnvironmentVariableSchema>

export const EventThreatDetectionSettingsSchema = Schema.Struct({
  modules: Schema.optionalKey(
    Schema.Record(Schema.String, ConfigSchema).annotate({
      description:
        "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the EventThreatDetectionSettings. Formats: * organizations/{organization}/eventThreatDetectionSettings * folders/{folder}/eventThreatDetectionSettings * projects/{project}/eventThreatDetectionSettings',
    }),
  ),
  serviceEnablementState: Schema.optionalKey(
    Schema.Literals(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']).annotate({
      description:
        'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the settings were last updated.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'Resource capturing the settings for the Event Threat Detection service.',
  })
  .annotate({ identifier: 'EventThreatDetectionSettings' })

export type EventThreatDetectionSettings = Schema.Schema.Type<
  typeof EventThreatDetectionSettingsSchema
>

export const ExfilResourceSchema = Schema.Struct({
  components: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Subcomponents of the asset that is exfiltrated - these could be URIs used during exfiltration, table names, databases, filenames, etc. For example, multiple tables may be exfiltrated from the same CloudSQL instance, or multiple files from the same Cloud Storage bucket.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "Resource's URI (https://google.aip.dev/122#full-resource-names)",
    }),
  ),
})
  .annotate({ description: 'Resource that has been exfiltrated or exfiltrated_to.' })
  .annotate({ identifier: 'ExfilResource' })

export type ExfilResource = Schema.Schema.Type<typeof ExfilResourceSchema>

export const ExfiltrationSchema = Schema.Struct({
  sources: Schema.optionalKey(
    Schema.Array(ExfilResourceSchema).annotate({
      description:
        'If there are multiple sources, then the data is considered "joined" between them. For instance, BigQuery can join multiple tables, and each table would be considered a source.',
    }),
  ),
  targets: Schema.optionalKey(
    Schema.Array(ExfilResourceSchema).annotate({
      description:
        'If there are multiple targets, each target would get a complete copy of the "joined" source data.',
    }),
  ),
})
  .annotate({
    description:
      'Exfiltration represents a data exfiltration attempt of one or more sources to one or more targets. Sources represent the source of data that is exfiltrated, and Targets represents the destination the data was copied to.',
  })
  .annotate({ identifier: 'Exfiltration' })

export type Exfiltration = Schema.Schema.Type<typeof ExfiltrationSchema>

export const ExprSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
    }),
  ),
  expression: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Textual representation of an expression in Common Expression Language syntax.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
    }),
  ),
})
  .annotate({
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  })
  .annotate({ identifier: 'Expr' })

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const FileSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix of the file contents as a JSON encoded string. (Currently only populated for Malicious Script Executed findings.)',
    }),
  ),
  hashedSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The length in bytes of the file prefix that was hashed. If hashed_size == size, any hashes reported represent the entire file.',
    }),
  ),
  partiallyHashed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when the hash covers only a prefix of the file.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'Absolute path of the file as a JSON encoded string.' }),
  ),
  sha256: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SHA256 hash of the first hashed_size bytes of the file encoded as a hex string. If hashed_size == size, sha256 represents the SHA256 hash of the entire file.',
    }),
  ),
  size: Schema.optionalKey(Schema.String.annotate({ description: 'Size of the file in bytes.' })),
})
  .annotate({
    description:
      'File information about the related binary/library used by an executable, or the script used by a script interpreter',
  })
  .annotate({ identifier: 'File' })

export type File = Schema.Schema.Type<typeof FileSchema>

export const GoogleCloudSecuritycenterV1ExternalSystemSchema = Schema.Struct({
  assignees: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'References primary/secondary etc assignees in the external system.',
    }),
  ),
  externalSystemUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The most recent time when the corresponding finding's ticket/tracker was updated in the external system.",
    }),
  ),
  externalUid: Schema.optionalKey(
    Schema.String.annotate({
      description: "Identifier that's used to track the given finding in the external system.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full resource name of the external system, for example: "organizations/1234/sources/5678/findings/123456/externalSystems/jira", "folders/1234/sources/5678/findings/123456/externalSystems/jira", "projects/1234/sources/5678/findings/123456/externalSystems/jira"',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Most recent status of the corresponding finding's ticket/tracker in the external system.",
    }),
  ),
})
  .annotate({ description: 'Representation of third party SIEM/SOAR fields within SCC.' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1ExternalSystem' })

export type GoogleCloudSecuritycenterV1ExternalSystem = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1ExternalSystemSchema
>

export const IamBindingSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['ACTION_UNSPECIFIED', 'ADD', 'REMOVE']).annotate({
      description: 'The action that was performed on a Binding.',
    }),
  ),
  member: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A single identity requesting access for a Cloud Platform resource, e.g. "foo@google.com".',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to "members". For example, "roles/viewer", "roles/editor", or "roles/owner".',
    }),
  ),
})
  .annotate({
    description:
      "Represents a particular IAM binding, which captures a member's role addition, removal, or state.",
  })
  .annotate({ identifier: 'IamBinding' })

export type IamBinding = Schema.Schema.Type<typeof IamBindingSchema>

export const MemoryHashSignatureSchema = Schema.Struct({
  binaryFamily: Schema.optionalKey(Schema.String.annotate({ description: 'The binary family.' })),
  detections: Schema.optionalKey(
    Schema.Array(DetectionSchema).annotate({
      description: 'The list of memory hash detections contributing to the binary family match.',
    }),
  ),
})
  .annotate({ description: 'A signature corresponding to memory page hashes.' })
  .annotate({ identifier: 'MemoryHashSignature' })

export type MemoryHashSignature = Schema.Schema.Type<typeof MemoryHashSignatureSchema>

export const YaraRuleSignatureSchema = Schema.Struct({
  yaraRule: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the YARA rule.' }),
  ),
})
  .annotate({ description: 'A signature corresponding to a YARA rule.' })
  .annotate({ identifier: 'YaraRuleSignature' })

export type YaraRuleSignature = Schema.Schema.Type<typeof YaraRuleSignatureSchema>

export const ProcessSignatureSchema = Schema.Struct({
  memoryHashSignature: Schema.optionalKey(
    MemoryHashSignatureSchema.annotate({
      description: 'Signature indicating that a binary family was matched.',
    }),
  ),
  yaraRuleSignature: Schema.optionalKey(
    YaraRuleSignatureSchema.annotate({
      description: 'Signature indicating that a YARA rule was matched.',
    }),
  ),
})
  .annotate({ description: 'Indicates what signature matched this process.' })
  .annotate({ identifier: 'ProcessSignature' })

export type ProcessSignature = Schema.Schema.Type<typeof ProcessSignatureSchema>

export const IndicatorSchema = Schema.Struct({
  domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of domains associated to the Finding.',
    }),
  ),
  ipAddresses: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of IP addresses that are associated with the finding.',
    }),
  ),
  signatures: Schema.optionalKey(
    Schema.Array(ProcessSignatureSchema).annotate({
      description:
        'The list of matched signatures indicating that the given process is present in the environment.',
    }),
  ),
  uris: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of URIs associated to the Findings.',
    }),
  ),
})
  .annotate({
    description:
      "Represents what's commonly known as an _indicator of compromise_ (IoC) in computer forensics. This is an artifact observed on a network or in an operating system that, with high confidence, indicates a computer intrusion. For more information, see [Indicator of compromise](https://en.wikipedia.org/wiki/Indicator_of_compromise).",
  })
  .annotate({ identifier: 'Indicator' })

export type Indicator = Schema.Schema.Type<typeof IndicatorSchema>

export const KernelRootkitSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Rootkit name when available.' })),
  unexpectedCodeModification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True when unexpected modifications of kernel code memory are present.',
    }),
  ),
  unexpectedFtraceHandler: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when `ftrace` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
    }),
  ),
  unexpectedInterruptHandler: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when interrupt handlers that are are not in the expected kernel or module code regions are present.',
    }),
  ),
  unexpectedKernelCodePages: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when kernel code pages that are not in the expected kernel or module code regions are present.',
    }),
  ),
  unexpectedKprobeHandler: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when `kprobe` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
    }),
  ),
  unexpectedProcessesInRunqueue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when unexpected processes in the scheduler run queue are present. Such processes are in the run queue, but not in the process task list.',
    }),
  ),
  unexpectedReadOnlyDataModification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when unexpected modifications of kernel read-only data memory are present.',
    }),
  ),
  unexpectedSystemCallHandler: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when system call handlers that are are not in the expected kernel or module code regions are present.',
    }),
  ),
})
  .annotate({ description: 'Kernel mode rootkit signatures.' })
  .annotate({ identifier: 'KernelRootkit' })

export type KernelRootkit = Schema.Schema.Type<typeof KernelRootkitSchema>

export const RoleSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.Literals(['KIND_UNSPECIFIED', 'ROLE', 'CLUSTER_ROLE']).annotate({
      description: 'Role type.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Role name.' })),
  ns: Schema.optionalKey(Schema.String.annotate({ description: 'Role namespace.' })),
})
  .annotate({ description: 'Kubernetes Role or ClusterRole.' })
  .annotate({ identifier: 'Role' })

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const SubjectSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.Literals(['AUTH_TYPE_UNSPECIFIED', 'USER', 'SERVICEACCOUNT', 'GROUP']).annotate({
      description: 'Authentication type for subject.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name for subject.' })),
  ns: Schema.optionalKey(Schema.String.annotate({ description: 'Namespace for subject.' })),
})
  .annotate({ description: 'Represents a Kubernetes Subject.' })
  .annotate({ identifier: 'Subject' })

export type Subject = Schema.Schema.Type<typeof SubjectSchema>

export const GoogleCloudSecuritycenterV1BindingSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name for binding.' })),
  ns: Schema.optionalKey(Schema.String.annotate({ description: 'Namespace for binding.' })),
  role: Schema.optionalKey(
    RoleSchema.annotate({ description: 'The Role or ClusterRole referenced by the binding.' }),
  ),
  subjects: Schema.optionalKey(
    Schema.Array(SubjectSchema).annotate({
      description:
        'Represents one or more subjects that are bound to the role. Not always available for PATCH requests.',
    }),
  ),
})
  .annotate({ description: 'Represents a Kubernetes RoleBinding or ClusterRoleBinding.' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1Binding' })

export type GoogleCloudSecuritycenterV1Binding = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1BindingSchema
>

export const NodeSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full Resource name of the Compute Engine VM running the cluster node.',
    }),
  ),
})
  .annotate({ description: 'Kubernetes Nodes associated with the finding.' })
  .annotate({ identifier: 'Node' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodePoolSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Kubernetes Node pool name.' })),
  nodes: Schema.optionalKey(
    Schema.Array(NodeSchema).annotate({ description: 'Nodes associated with the finding.' }),
  ),
})
  .annotate({ description: 'Provides GKE Node Pool information.' })
  .annotate({ identifier: 'NodePool' })

export type NodePool = Schema.Schema.Type<typeof NodePoolSchema>

export const PodSchema = Schema.Struct({
  containers: Schema.optionalKey(
    Schema.Array(ContainerSchema).annotate({
      description: 'Pod containers associated with this finding, if any.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(LabelSchema).annotate({
      description: 'Pod labels. For Kubernetes containers, these are applied to the container.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Kubernetes Pod name.' })),
  ns: Schema.optionalKey(Schema.String.annotate({ description: 'Kubernetes Pod namespace.' })),
})
  .annotate({ description: 'Kubernetes Pod.' })
  .annotate({ identifier: 'Pod' })

export type Pod = Schema.Schema.Type<typeof PodSchema>

export const KubernetesSchema = Schema.Struct({
  accessReviews: Schema.optionalKey(
    Schema.Array(AccessReviewSchema).annotate({
      description:
        'Provides information on any Kubernetes access reviews (i.e. privilege checks) relevant to the finding.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(GoogleCloudSecuritycenterV1BindingSchema).annotate({
      description:
        'Provides Kubernetes role binding information for findings that involve RoleBindings or ClusterRoleBindings.',
    }),
  ),
  nodePools: Schema.optionalKey(
    Schema.Array(NodePoolSchema).annotate({
      description:
        'GKE Node Pools associated with the finding. This field will contain NodePool information for each Node, when it is available.',
    }),
  ),
  nodes: Schema.optionalKey(
    Schema.Array(NodeSchema).annotate({ description: 'Provides Kubernetes Node information.' }),
  ),
  pods: Schema.optionalKey(
    Schema.Array(PodSchema).annotate({
      description:
        'Kubernetes Pods associated with the finding. This field will contain Pod records for each container that is owned by a Pod.',
    }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(RoleSchema).annotate({
      description:
        'Provides Kubernetes role information for findings that involve Roles or ClusterRoles.',
    }),
  ),
})
  .annotate({ description: 'Kubernetes-related attributes.' })
  .annotate({ identifier: 'Kubernetes' })

export type Kubernetes = Schema.Schema.Type<typeof KubernetesSchema>

export const MitreAttackSchema = Schema.Struct({
  additionalTactics: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({ description: 'Additional MITRE ATT&CK tactics related to this finding, if any.' }),
  ),
  additionalTechniques: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'Additional MITRE ATT&CK techniques related to this finding, if any, along with any of their respective parent techniques.',
    }),
  ),
  primaryTactic: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'The MITRE ATT&CK tactic most closely represented by this finding, if any.',
    }),
  ),
  primaryTechniques: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
    ).annotate({
      description:
        'The MITRE ATT&CK technique most closely represented by this finding, if any. primary_techniques is a repeated field because there are multiple levels of MITRE ATT&CK techniques. If the technique most closely represented by this finding is a sub-technique (e.g. `SCANNING_IP_BLOCKS`), both the sub-technique and its parent technique(s) will be listed (e.g. `SCANNING_IP_BLOCKS`, `ACTIVE_SCANNING`).',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The MITRE ATT&CK version referenced by the above fields. E.g. "8".',
    }),
  ),
})
  .annotate({
    description:
      'MITRE ATT&CK tactics and techniques related to this finding. See: https://attack.mitre.org',
  })
  .annotate({ identifier: 'MitreAttack' })

export type MitreAttack = Schema.Schema.Type<typeof MitreAttackSchema>

export const ProcessSchema = Schema.Struct({
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Process arguments as JSON encoded strings.',
    }),
  ),
  argumentsTruncated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if `args` is incomplete.' }),
  ),
  binary: Schema.optionalKey(
    FileSchema.annotate({ description: 'File information for the process executable.' }),
  ),
  envVariables: Schema.optionalKey(
    Schema.Array(EnvironmentVariableSchema).annotate({
      description: 'Process environment variables.',
    }),
  ),
  envVariablesTruncated: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if `env_variables` is incomplete.' }),
  ),
  libraries: Schema.optionalKey(
    Schema.Array(FileSchema).annotate({
      description: 'File information for libraries loaded by the process.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The process name visible in utilities like `top` and `ps`; it can be accessed via `/proc/[pid]/comm` and changed with `prctl(PR_SET_NAME)`.',
    }),
  ),
  parentPid: Schema.optionalKey(Schema.String.annotate({ description: 'The parent process id.' })),
  pid: Schema.optionalKey(Schema.String.annotate({ description: 'The process id.' })),
  script: Schema.optionalKey(
    FileSchema.annotate({
      description:
        'When the process represents the invocation of a script, `binary` provides information about the interpreter while `script` provides information about the script file provided to the interpreter.',
    }),
  ),
})
  .annotate({ description: 'Represents an operating system process.' })
  .annotate({ identifier: 'Process' })

export type Process = Schema.Schema.Type<typeof ProcessSchema>

export const SecurityMarksSchema = Schema.Struct({
  canonicalName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
    }),
  ),
  marks: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
    }),
  ),
})
  .annotate({
    description:
      'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
  })
  .annotate({ identifier: 'SecurityMarks' })

export type SecurityMarks = Schema.Schema.Type<typeof SecurityMarksSchema>

export const VulnerabilitySchema = Schema.Struct({
  cve: Schema.optionalKey(
    CveSchema.annotate({
      description:
        'CVE stands for Common Vulnerabilities and Exposures (https://cve.mitre.org/about/)',
    }),
  ),
})
  .annotate({ description: 'Refers to common vulnerability fields e.g. cve, cvss, cwe etc.' })
  .annotate({ identifier: 'Vulnerability' })

export type Vulnerability = Schema.Schema.Type<typeof VulnerabilitySchema>

export const FindingSchema = Schema.Struct({
  access: Schema.optionalKey(
    AccessSchema.annotate({
      description:
        'Access details associated with the finding, such as more information on the caller, which method was accessed, and from where.',
    }),
  ),
  canonicalName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
    }),
  ),
  cloudDlpDataProfile: Schema.optionalKey(
    CloudDlpDataProfileSchema.annotate({
      description: 'Cloud DLP data profile that is associated with the finding.',
    }),
  ),
  cloudDlpInspection: Schema.optionalKey(
    CloudDlpInspectionSchema.annotate({
      description:
        'Cloud Data Loss Prevention (Cloud DLP) inspection results that are associated with the finding.',
    }),
  ),
  compliances: Schema.optionalKey(
    Schema.Array(ComplianceSchema).annotate({
      description:
        'Contains compliance information for security standards associated to the finding.',
    }),
  ),
  connections: Schema.optionalKey(
    Schema.Array(ConnectionSchema).annotate({
      description: 'Contains information about the IP connection associated with the finding.',
    }),
  ),
  contacts: Schema.optionalKey(
    Schema.Record(Schema.String, ContactDetailsSchema).annotate({
      description:
        'Output only. Map containing the points of contact for the given finding. The key represents the type of contact, while the value contains a list of all the contacts that pertain. Please refer to: https://cloud.google.com/resource-manager/docs/managing-notification-contacts#notification-categories { "security": { "contacts": [ { "email": "person1@company.com" }, { "email": "person2@company.com" } ] } }',
      readOnly: true,
    }),
  ),
  containers: Schema.optionalKey(
    Schema.Array(ContainerSchema).annotate({
      description:
        'Containers associated with the finding. This field provides information for both Kubernetes and non-Kubernetes containers.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the finding was created in Security Command Center.',
    }),
  ),
  database: Schema.optionalKey(
    DatabaseSchema.annotate({ description: 'Database associated with the finding.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Contains more details about the finding.' }),
  ),
  eventTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time the finding was first detected. If an existing finding is updated, then this is the time the update occurred. For example, if the finding represents an open firewall, this property captures the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding is later resolved, then this time reflects when the finding was resolved. This must not be set to a value greater than the current timestamp.',
    }),
  ),
  exfiltration: Schema.optionalKey(
    ExfiltrationSchema.annotate({
      description: 'Represents exfiltrations associated with the finding.',
    }),
  ),
  externalSystems: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudSecuritycenterV1ExternalSystemSchema).annotate({
      description:
        'Output only. Third party SIEM/SOAR fields within SCC, contains external system information and external system finding fields.',
      readOnly: true,
    }),
  ),
  externalUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
    }),
  ),
  files: Schema.optionalKey(
    Schema.Array(FileSchema).annotate({ description: 'File associated with the finding.' }),
  ),
  findingClass: Schema.optionalKey(
    Schema.Literals([
      'FINDING_CLASS_UNSPECIFIED',
      'THREAT',
      'VULNERABILITY',
      'MISCONFIGURATION',
      'OBSERVATION',
      'SCC_ERROR',
    ]).annotate({ description: 'The class of the finding.' }),
  ),
  iamBindings: Schema.optionalKey(
    Schema.Array(IamBindingSchema).annotate({
      description: 'Represents IAM bindings associated with the finding.',
    }),
  ),
  indicator: Schema.optionalKey(
    IndicatorSchema.annotate({
      description:
        "Represents what's commonly known as an *indicator of compromise* (IoC) in computer forensics. This is an artifact observed on a network or in an operating system that, with high confidence, indicates a computer intrusion. For more information, see [Indicator of compromise](https://en.wikipedia.org/wiki/Indicator_of_compromise).",
    }),
  ),
  kernelRootkit: Schema.optionalKey(
    KernelRootkitSchema.annotate({ description: 'Signature of the kernel rootkit.' }),
  ),
  kubernetes: Schema.optionalKey(
    KubernetesSchema.annotate({ description: 'Kubernetes resources associated with the finding.' }),
  ),
  mitreAttack: Schema.optionalKey(
    MitreAttackSchema.annotate({
      description:
        'MITRE ATT&CK tactics and techniques related to this finding. See: https://attack.mitre.org',
    }),
  ),
  moduleName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of the module which generated the finding. Example: folders/598186756061/securityHealthAnalyticsSettings/customModules/56799441161885',
    }),
  ),
  mute: Schema.optionalKey(
    Schema.Literals(['MUTE_UNSPECIFIED', 'MUTED', 'UNMUTED', 'UNDEFINED']).annotate({
      description:
        "Indicates the mute state of a finding (either muted, unmuted or undefined). Unlike other attributes of a finding, a finding provider shouldn't set the value of mute.",
    }),
  ),
  muteInitiator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Records additional information about the mute operation, for example, the [mute configuration](/security-command-center/docs/how-to-mute-findings) that muted the finding and the user who muted the finding.',
    }),
  ),
  muteUpdateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The most recent time this finding was muted or unmuted.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The [relative resource name](https://cloud.google.com/apis/design/resource_names#relative_resource_name) of the finding. Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}", "projects/{project_id}/sources/{source_id}/findings/{finding_id}".',
    }),
  ),
  nextSteps: Schema.optionalKey(
    Schema.String.annotate({ description: 'Steps to address the finding.' }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
    }),
  ),
  parentDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The human readable display name of the finding source such as "Event Threat Detection" or "Security Health Analytics".',
      readOnly: true,
    }),
  ),
  processes: Schema.optionalKey(
    Schema.Array(ProcessSchema).annotate({
      description: 'Represents operating system processes associated with the Finding.',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
    }),
  ),
  securityMarks: Schema.optionalKey(
    SecurityMarksSchema.annotate({
      description:
        'Output only. User specified security marks. These marks are entirely managed by the user and come from the SecurityMarks resource that belongs to the finding.',
      readOnly: true,
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']).annotate({
      description:
        'The severity of the finding. This field is managed by the source that writes the finding.',
    }),
  ),
  sourceProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE']).annotate({
      description: 'The state of the finding.',
    }),
  ),
  vulnerability: Schema.optionalKey(
    VulnerabilitySchema.annotate({
      description:
        'Represents vulnerability-specific fields like CVE and CVSS scores. CVE stands for Common Vulnerabilities and Exposures (https://cve.mitre.org/about/)',
    }),
  ),
})
  .annotate({
    description:
      'Security Command Center finding. A finding is a record of assessment data like security, risk, health, or privacy, that is ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, a cross-site scripting (XSS) vulnerability in an App Engine application is a finding.',
  })
  .annotate({ identifier: 'Finding' })

export type Finding = Schema.Schema.Type<typeof FindingSchema>

export const FolderSchema = Schema.Struct({
  resourceFolder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
    }),
  ),
  resourceFolderDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user defined display name for this folder.' }),
  ),
})
  .annotate({
    description: 'Message that contains the resource name and display name of a folder resource.',
  })
  .annotate({ identifier: 'Folder' })

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const GoogleCloudSecuritycenterV1BigQueryExportSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the BigQuery export was created. This field is set by the server and will be ignored if provided on export on creation.',
      readOnly: true,
    }),
  ),
  dataset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The dataset to write findings\' updates to. Its format is "projects/[project_id]/datasets/[bigquery_dataset_id]". BigQuery Dataset unique ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_).',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the export (max of 1024 characters).',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Expression that defines the filter to apply across create/update events of findings. The expression is a list of zero or more restrictions combined via logical operators `AND` and `OR`. Parentheses are supported, and `OR` has higher precedence than `AND`. Restrictions have the form ` ` and may have a `-` character in front of them to indicate negation. The fields map to those defined in the corresponding resource. The supported operators are: * `=` for all value types. * `>`, `<`, `>=`, `<=` for integer values. * `:`, meaning substring matching, for strings. The supported value types are: * string literals in quotes. * integer literals without quotes. * boolean literals `true` and `false` without quotes.',
    }),
  ),
  mostRecentEditor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Email address of the user who last edited the BigQuery export. This field is set by the server and will be ignored if provided on export creation or update.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative resource name of this export. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name. Example format: "organizations/{organization_id}/bigQueryExports/{export_id}" Example format: "folders/{folder_id}/bigQueryExports/{export_id}" Example format: "projects/{project_id}/bigQueryExports/{export_id}" This field is provided in responses, and is ignored when provided in create requests.',
    }),
  ),
  principal: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The service account that needs permission to create table and upload data to the BigQuery dataset.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The most recent time at which the BigQuery export was updated. This field is set by the server and will be ignored if provided on export creation or update.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Configures how to deliver Findings to BigQuery Instance.' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1BigQueryExport' })

export type GoogleCloudSecuritycenterV1BigQueryExport = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1BigQueryExportSchema
>

export const GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema = Schema.Struct({})
  .annotate({ description: 'The response to a BulkMute request. Contains the LRO information.' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1BulkMuteFindingsResponse' })

export type GoogleCloudSecuritycenterV1BulkMuteFindingsResponse = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema
>

export const GoogleCloudSecuritycenterV1PropertySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the property for the custom output.' }),
  ),
  valueExpression: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The CEL expression for the custom output. A resource property can be specified to return the value of the property or a text string enclosed in quotation marks.',
    }),
  ),
})
  .annotate({ description: 'An individual name-value pair that defines a custom source property.' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1Property' })

export type GoogleCloudSecuritycenterV1Property = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1PropertySchema
>

export const GoogleCloudSecuritycenterV1CustomOutputSpecSchema = Schema.Struct({
  properties: Schema.optionalKey(
    Schema.Array(GoogleCloudSecuritycenterV1PropertySchema).annotate({
      description: 'A list of custom output properties to add to the finding.',
    }),
  ),
})
  .annotate({
    description:
      'A set of optional name-value pairs that define custom source properties to return with each finding that is generated by the custom module. The custom source properties that are defined here are included in the finding JSON under `sourceProperties`.',
  })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1CustomOutputSpec' })

export type GoogleCloudSecuritycenterV1CustomOutputSpec = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1CustomOutputSpecSchema
>

export const GoogleCloudSecuritycenterV1ResourceSelectorSchema = Schema.Struct({
  resourceTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The resource types to run the detector on.',
    }),
  ),
})
  .annotate({ description: 'Resource for selecting resource type.' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1ResourceSelector' })

export type GoogleCloudSecuritycenterV1ResourceSelector = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1ResourceSelectorSchema
>

export const GoogleCloudSecuritycenterV1CustomConfigSchema = Schema.Struct({
  customOutput: Schema.optionalKey(
    GoogleCloudSecuritycenterV1CustomOutputSpecSchema.annotate({
      description: 'Custom output properties.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text that describes the vulnerability or misconfiguration that the custom module detects. This explanation is returned with each finding instance to help investigators understand the detected issue. The text must be enclosed in quotation marks.',
    }),
  ),
  predicate: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The CEL expression to evaluate to produce findings. When the expression evaluates to true against a resource, a finding is generated.',
    }),
  ),
  recommendation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An explanation of the recommended steps that security teams can take to resolve the detected issue. This explanation is returned with each finding generated by this module in the `nextSteps` property of the finding JSON.',
    }),
  ),
  resourceSelector: Schema.optionalKey(
    GoogleCloudSecuritycenterV1ResourceSelectorSchema.annotate({
      description:
        'The resource types that the custom module operates on. Each custom module can specify up to 5 resource types.',
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']).annotate({
      description: 'The severity to assign to findings generated by the module.',
    }),
  ),
})
  .annotate({
    description:
      'Defines the properties in a custom module configuration for Security Health Analytics. Use the custom module configuration to create custom detectors that generate custom findings for resources that you specify.',
  })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1CustomConfig' })

export type GoogleCloudSecuritycenterV1CustomConfig = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1CustomConfigSchema
>

export const GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema =
  Schema.Struct({
    customConfig: Schema.optionalKey(
      GoogleCloudSecuritycenterV1CustomConfigSchema.annotate({
        description: 'Output only. The user-specified configuration for the module.',
        readOnly: true,
      }),
    ),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. The display name for the custom module. The name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
        readOnly: true,
      }),
    ),
    enablementState: Schema.optionalKey(
      Schema.Literals(['ENABLEMENT_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED']).annotate({
        description:
          'Output only. The effective state of enablement for the module at the given level of the hierarchy.',
        readOnly: true,
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Output only. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}"',
        readOnly: true,
      }),
    ),
  })
    .annotate({
      description:
        'An EffectiveSecurityHealthAnalyticsCustomModule is the representation of a Security Health Analytics custom module at a specified level of the resource hierarchy: organization, folder, or project. If a custom module is inherited from a parent organization or folder, the value of the `enablementState` property in EffectiveSecurityHealthAnalyticsCustomModule is set to the value that is effective in the parent, instead of `INHERITED`. For example, if the module is enabled in a parent organization or folder, the effective enablement_state for the module in all child folders or projects is also `enabled`. EffectiveSecurityHealthAnalyticsCustomModule is read-only.',
    })
    .annotate({
      identifier: 'GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModule',
    })

export type GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModule =
  Schema.Schema.Type<
    typeof GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema
  >

export const GoogleCloudSecuritycenterV1MuteConfigSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time at which the mute config was created. This field is set by the server and will be ignored if provided on config creation.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A description of the mute config.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The human readable name to be displayed for the mute config.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. An expression that defines the filter to apply across create/update events of findings. While creating a filter string, be mindful of the scope in which the mute configuration is being created. E.g., If a filter contains project = X but is created under the project = Y scope, it might not match any findings. The following field and operator combinations are supported: * severity: `=`, `:` * category: `=`, `:` * resource.name: `=`, `:` * resource.project_name: `=`, `:` * resource.project_display_name: `=`, `:` * resource.folders.resource_folder: `=`, `:` * resource.parent_name: `=`, `:` * resource.parent_display_name: `=`, `:` * resource.type: `=`, `:` * finding_class: `=`, `:` * indicator.ip_addresses: `=`, `:` * indicator.domains: `=`, `:`',
    }),
  ),
  mostRecentEditor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Email address of the user who last edited the mute config. This field is set by the server and will be ignored if provided on config creation or update.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field will be ignored if provided on config creation. Format "organizations/{organization}/muteConfigs/{mute_config}" "folders/{folder}/muteConfigs/{mute_config}" "projects/{project}/muteConfigs/{mute_config}"',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The most recent time at which the mute config was updated. This field is set by the server and will be ignored if provided on config creation or update.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A mute config is a Cloud SCC resource that contains the configuration to mute create/update events of findings.',
  })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1MuteConfig' })

export type GoogleCloudSecuritycenterV1MuteConfig = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1MuteConfigSchema
>

export const GoogleCloudSecuritycenterV1ResourceSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The human readable name of the resource.' }),
  ),
  folders: Schema.optionalKey(
    Schema.Array(FolderSchema).annotate({
      description:
        'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({ description: "The full resource name of resource's parent." }),
  ),
  parentDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The human readable name of resource's parent." }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full resource name of project that the resource belongs to.',
    }),
  ),
  projectDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The project ID that the resource belongs to.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The full resource type of the resource.' }),
  ),
})
  .annotate({ description: 'Information related to the Google Cloud resource.' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1Resource' })

export type GoogleCloudSecuritycenterV1Resource = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1ResourceSchema
>

export const GoogleCloudSecuritycenterV1NotificationMessageSchema = Schema.Struct({
  finding: Schema.optionalKey(
    FindingSchema.annotate({
      description: "If it's a Finding based notification config, this field will be populated.",
    }),
  ),
  notificationConfigName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the notification config that generated current notification.',
    }),
  ),
  resource: Schema.optionalKey(
    GoogleCloudSecuritycenterV1ResourceSchema.annotate({
      description: "The Cloud resource tied to this notification's Finding.",
    }),
  ),
})
  .annotate({ description: "Cloud SCC's Notification" })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1NotificationMessage' })

export type GoogleCloudSecuritycenterV1NotificationMessage = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1NotificationMessageSchema
>

export const GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The duration between asset discovery run start and end',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED']).annotate({
      description: 'The state of an asset discovery run.',
    }),
  ),
})
  .annotate({ description: 'Response of asset discovery run' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1RunAssetDiscoveryResponse' })

export type GoogleCloudSecuritycenterV1RunAssetDiscoveryResponse = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema
>

export const GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema = Schema.Struct({
  ancestorModule: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If empty, indicates that the custom module was created in the organization, folder, or project in which you are viewing the custom module. Otherwise, `ancestor_module` specifies the organization or folder from which the custom module is inherited.',
      readOnly: true,
    }),
  ),
  customConfig: Schema.optionalKey(
    GoogleCloudSecuritycenterV1CustomConfigSchema.annotate({
      description: 'The user specified custom configuration for the module.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The display name of the Security Health Analytics custom module. This display name becomes the finding category for all findings that are returned by this custom module. The display name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
    }),
  ),
  enablementState: Schema.optionalKey(
    Schema.Literals(['ENABLEMENT_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED', 'INHERITED']).annotate({
      description: 'The enablement state of the custom module.',
    }),
  ),
  lastEditor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The editor that last updated the custom module.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/customModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/customModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/customModules/{customModule}" The id {customModule} is server-generated and is not user settable. It will be a numeric id containing 1-20 digits.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the custom module was last updated.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'Represents an instance of a Security Health Analytics custom module, including its full module name, display name, enablement state, and last updated time. You can create a custom module at the organization, folder, or project level. Custom modules that you create at the organization or folder level are inherited by the child folders and projects.',
  })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModule' })

export type GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModule = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema
>

export const GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The duration between asset discovery run start and end',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED']).annotate({
      description: 'The state of an asset discovery run.',
    }),
  ),
})
  .annotate({ description: 'Response of asset discovery run' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponse' })

export type GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponse = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema
>

export const GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema = Schema.Struct({
  canonicalName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
    }),
  ),
  marks: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
    }),
  ),
})
  .annotate({
    description:
      'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
  })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1p1beta1SecurityMarks' })

export type GoogleCloudSecuritycenterV1p1beta1SecurityMarks = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema
>

export const GoogleCloudSecuritycenterV1p1beta1FindingSchema = Schema.Struct({
  canonicalName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The time at which the finding was created in Security Command Center.',
    }),
  ),
  eventTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time at which the event took place, or when an update to the finding occurred. For example, if the finding represents an open firewall it would capture the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding were to be resolved afterward, this time would reflect when the finding was resolved. Must not be set to a value greater than the current timestamp.',
    }),
  ),
  externalUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative resource name of this finding. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}"',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
    }),
  ),
  resourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
    }),
  ),
  securityMarks: Schema.optionalKey(
    GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema.annotate({
      description:
        'Output only. User specified security marks. These marks are entirely managed by the user and come from the SecurityMarks resource that belongs to the finding.',
      readOnly: true,
    }),
  ),
  severity: Schema.optionalKey(
    Schema.Literals(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']).annotate({
      description:
        'The severity of the finding. This field is managed by the source that writes the finding.',
    }),
  ),
  sourceProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE']).annotate({
      description: 'The state of the finding.',
    }),
  ),
})
  .annotate({
    description:
      'Security Command Center finding. A finding is a record of assessment data (security, risk, health or privacy) ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, an XSS vulnerability in an App Engine application is a finding.',
  })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1p1beta1Finding' })

export type GoogleCloudSecuritycenterV1p1beta1Finding = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1p1beta1FindingSchema
>

export const GoogleCloudSecuritycenterV1p1beta1FolderSchema = Schema.Struct({
  resourceFolder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
    }),
  ),
  resourceFolderDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user defined display name for this folder.' }),
  ),
})
  .annotate({
    description: 'Message that contains the resource name and display name of a folder resource.',
  })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1p1beta1Folder' })

export type GoogleCloudSecuritycenterV1p1beta1Folder = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1p1beta1FolderSchema
>

export const GoogleCloudSecuritycenterV1p1beta1ResourceSchema = Schema.Struct({
  folders: Schema.optionalKey(
    Schema.Array(GoogleCloudSecuritycenterV1p1beta1FolderSchema).annotate({
      description:
        'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
    }),
  ),
  parent: Schema.optionalKey(
    Schema.String.annotate({ description: "The full resource name of resource's parent." }),
  ),
  parentDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The human readable name of resource's parent." }),
  ),
  project: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full resource name of project that the resource belongs to.',
    }),
  ),
  projectDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The project id that the resource belongs to.' }),
  ),
})
  .annotate({ description: 'Information related to the Google Cloud resource.' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1p1beta1Resource' })

export type GoogleCloudSecuritycenterV1p1beta1Resource = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1p1beta1ResourceSchema
>

export const GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema = Schema.Struct({
  finding: Schema.optionalKey(
    GoogleCloudSecuritycenterV1p1beta1FindingSchema.annotate({
      description: "If it's a Finding based notification config, this field will be populated.",
    }),
  ),
  notificationConfigName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the notification config that generated current notification.',
    }),
  ),
  resource: Schema.optionalKey(
    GoogleCloudSecuritycenterV1p1beta1ResourceSchema.annotate({
      description: 'The Cloud resource tied to the notification.',
    }),
  ),
})
  .annotate({ description: "Security Command Center's Notification" })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1p1beta1NotificationMessage' })

export type GoogleCloudSecuritycenterV1p1beta1NotificationMessage = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema
>

export const GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The duration between asset discovery run start and end',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED']).annotate({
      description: 'The state of an asset discovery run.',
    }),
  ),
})
  .annotate({ description: 'Response of asset discovery run' })
  .annotate({ identifier: 'GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponse' })

export type GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponse = Schema.Schema.Type<
  typeof GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema
>

export const OnboardingStateSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the OnboardingState. Format: organizations/{organization}/onboardingState Format: folders/{folder}/onboardingState Format: projects/{project}/onboardingState',
    }),
  ),
  onboardingLevel: Schema.optionalKey(
    Schema.Literals([
      'ONBOARDING_LEVEL_UNSPECIFIED',
      'ONBOARDING_LEVEL_PROJECT',
      'ONBOARDING_LEVEL_ORGANIZATION',
    ]).annotate({
      description:
        "Describes the level a given organization, folder, or project is onboarded with SCC. If the resource wasn't onboarded, NOT_FOUND would have been thrown.",
    }),
  ),
})
  .annotate({ description: 'Resource capturing onboarding information for a given CRM resource.' })
  .annotate({ identifier: 'OnboardingState' })

export type OnboardingState = Schema.Schema.Type<typeof OnboardingStateSchema>

export const RapidVulnerabilityDetectionSettingsSchema = Schema.Struct({
  modules: Schema.optionalKey(
    Schema.Record(Schema.String, ConfigSchema).annotate({
      description:
        "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the RapidVulnerabilityDetectionSettings. Formats: * organizations/{organization}/rapidVulnerabilityDetectionSettings * folders/{folder}/rapidVulnerabilityDetectionSettings * projects/{project}/rapidVulnerabilityDetectionSettings',
    }),
  ),
  serviceEnablementState: Schema.optionalKey(
    Schema.Literals(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']).annotate({
      description:
        'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the settings were last updated.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'Resource capturing the settings for the Rapid Vulnerability Detection service.',
  })
  .annotate({ identifier: 'RapidVulnerabilityDetectionSettings' })

export type RapidVulnerabilityDetectionSettings = Schema.Schema.Type<
  typeof RapidVulnerabilityDetectionSettingsSchema
>

export const SecurityCenterSettingsSchema = Schema.Struct({
  logSinkProject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the project to send logs to. This project must be part of the organization this resource resides in. The format is `projects/{project_id}`. An empty value disables logging. This value is only referenced by services that support log sink. Please refer to the documentation for an updated list of compatible services. This may only be specified for organization level onboarding.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the SecurityCenterSettings. Format: organizations/{organization}/securityCenterSettings Format: folders/{folder}/securityCenterSettings Format: projects/{project}/securityCenterSettings',
    }),
  ),
  onboardingTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when the customer organization was onboarded to SCC.',
      readOnly: true,
    }),
  ),
  orgServiceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The organization level service account to be used for security center components.',
      readOnly: true,
    }),
  ),
})
  .annotate({ description: 'Resource capturing the settings for Security Center.' })
  .annotate({ identifier: 'SecurityCenterSettings' })

export type SecurityCenterSettings = Schema.Schema.Type<typeof SecurityCenterSettingsSchema>

export const SecurityHealthAnalyticsSettingsSchema = Schema.Struct({
  modules: Schema.optionalKey(
    Schema.Record(Schema.String, ConfigSchema).annotate({
      description:
        "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the SecurityHealthAnalyticsSettings. Formats: * organizations/{organization}/securityHealthAnalyticsSettings * folders/{folder}/securityHealthAnalyticsSettings * projects/{project}/securityHealthAnalyticsSettings',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The service account used by Security Health Analytics detectors.',
      readOnly: true,
    }),
  ),
  serviceEnablementState: Schema.optionalKey(
    Schema.Literals(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']).annotate({
      description:
        'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the settings were last updated.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'Resource capturing the settings for the Security Health Analytics service.',
  })
  .annotate({ identifier: 'SecurityHealthAnalyticsSettings' })

export type SecurityHealthAnalyticsSettings = Schema.Schema.Type<
  typeof SecurityHealthAnalyticsSettingsSchema
>

export const SubscriptionSchema = Schema.Struct({
  details: Schema.optionalKey(
    DetailsSchema.annotate({
      description:
        'The details of the most recent active subscription. If there has never been a subscription this will be empty.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the subscription. Format: organizations/{organization}/subscription',
    }),
  ),
  tier: Schema.optionalKey(
    Schema.Literals(['TIER_UNSPECIFIED', 'STANDARD', 'PREMIUM']).annotate({
      description: 'The tier of SCC features this organization currently has access to.',
    }),
  ),
})
  .annotate({ description: "Resource capturing the state of an organization's subscription." })
  .annotate({ identifier: 'Subscription' })

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const VirtualMachineThreatDetectionSettingsSchema = Schema.Struct({
  modules: Schema.optionalKey(
    Schema.Record(Schema.String, ConfigSchema).annotate({
      description:
        "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the VirtualMachineThreatDetectionSettings. Formats: * organizations/{organization}/virtualMachineThreatDetectionSettings * folders/{folder}/virtualMachineThreatDetectionSettings * projects/{project}/virtualMachineThreatDetectionSettings',
    }),
  ),
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The service account used by Virtual Machine Threat Detection detectors.',
      readOnly: true,
    }),
  ),
  serviceEnablementState: Schema.optionalKey(
    Schema.Literals(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']).annotate({
      description:
        'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the settings were last updated.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'Resource capturing the settings for the Virtual Machine Threat Detection service.',
  })
  .annotate({ identifier: 'VirtualMachineThreatDetectionSettings' })

export type VirtualMachineThreatDetectionSettings = Schema.Schema.Type<
  typeof VirtualMachineThreatDetectionSettingsSchema
>

export const WebSecurityScannerSettingsSchema = Schema.Struct({
  modules: Schema.optionalKey(
    Schema.Record(Schema.String, ConfigSchema).annotate({
      description:
        "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name of the WebSecurityScannerSettings. Formats: * organizations/{organization}/webSecurityScannerSettings * folders/{folder}/webSecurityScannerSettings * projects/{project}/webSecurityScannerSettings',
    }),
  ),
  serviceEnablementState: Schema.optionalKey(
    Schema.Literals(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']).annotate({
      description:
        'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the settings were last updated.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'Resource capturing the settings for the Web Security Scanner service.',
  })
  .annotate({ identifier: 'WebSecurityScannerSettings' })

export type WebSecurityScannerSettings = Schema.Schema.Type<typeof WebSecurityScannerSettingsSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
