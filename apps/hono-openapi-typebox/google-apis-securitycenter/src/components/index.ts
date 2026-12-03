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

export const GeolocationSchema = Type.Object(
  { regionCode: Type.Optional(Type.String({ description: 'A CLDR.' })) },
  { ref: 'Geolocation', description: 'Represents a geographical location for a given access.' },
)

export type Geolocation = Static<typeof GeolocationSchema>

export const ServiceAccountDelegationInfoSchema = Type.Object(
  {
    principalEmail: Type.Optional(
      Type.String({ description: 'The email address of a Google account.' }),
    ),
    principalSubject: Type.Optional(
      Type.String({
        description:
          "A string representing the principal_subject associated with the identity. As compared to `principal_email`, supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format will be `principal://iam.googleapis.com/{identity pool name}/subjects/{subject}` except for some GKE identities (GKE_WORKLOAD, FREEFORM, GKE_HUB_WORKLOAD) that are still in the legacy format `serviceAccount:{identity pool name}[{subject}]`",
      }),
    ),
  },
  {
    ref: 'ServiceAccountDelegationInfo',
    description: 'Identity delegation history of an authenticated service account.',
  },
)

export type ServiceAccountDelegationInfo = Static<typeof ServiceAccountDelegationInfoSchema>

export const AccessSchema = Type.Object(
  {
    callerIp: Type.Optional(
      Type.String({ description: 'Caller\'s IP address, such as "1.1.1.1".' }),
    ),
    callerIpGeo: Type.Optional(GeolocationSchema),
    methodName: Type.Optional(
      Type.String({
        description: 'The method that the service account called, e.g. "SetIamPolicy".',
      }),
    ),
    principalEmail: Type.Optional(
      Type.String({
        description:
          'Associated email, such as "foo@google.com". The email address of the authenticated user or a service account acting on behalf of a third party principal making the request. For third party identity callers, the `principal_subject` field is populated instead of this field. For privacy reasons, the principal email address is sometimes redacted. For more information, see [Caller identities in audit logs](https://cloud.google.com/logging/docs/audit#user-id).',
      }),
    ),
    principalSubject: Type.Optional(
      Type.String({
        description:
          "A string that represents the principal_subject that is associated with the identity. Unlike `principal_email`, `principal_subject` supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format is `principal://iam.googleapis.com/{identity pool name}/subject/{subject}`. Some GKE identities, such as GKE_WORKLOAD, FREEFORM, and GKE_HUB_WORKLOAD, still use the legacy format `serviceAccount:{identity pool name}[{subject}]`.",
      }),
    ),
    serviceAccountDelegationInfo: Type.Optional(
      Type.Array(ServiceAccountDelegationInfoSchema, {
        description:
          'The identity delegation history of an authenticated service account that made the request. The `serviceAccountDelegationInfo[]` object contains information about the real authorities that try to access Google Cloud resources by delegating on a service account. When multiple authorities are present, they are guaranteed to be sorted based on the original ordering of the identity delegation events.',
      }),
    ),
    serviceAccountKeyName: Type.Optional(
      Type.String({
        description:
          'The name of the service account key that was used to create or exchange credentials when authenticating the service account that made the request. This is a scheme-less URI full resource name. For example: "//iam.googleapis.com/projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}/keys/{key}". ',
      }),
    ),
    serviceName: Type.Optional(
      Type.String({
        description:
          'This is the API service that the service account made a call to, e.g. "iam.googleapis.com"',
      }),
    ),
    userAgentFamily: Type.Optional(
      Type.String({
        description:
          'Type of user agent associated with the finding. For example, an operating system shell or an embedded or standalone application.',
      }),
    ),
    userName: Type.Optional(
      Type.String({
        description:
          'A string that represents a username. The username provided depends on the type of the finding and is likely not an IAM principal. For example, this can be a system username if the finding is related to a virtual machine, or it can be an application login username.',
      }),
    ),
  },
  { ref: 'Access', description: 'Represents an access event.' },
)

export type Access = Static<typeof AccessSchema>

export const AccessReviewSchema = Type.Object(
  {
    group: Type.Optional(
      Type.String({ description: 'Group is the API Group of the Resource. "*" means all.' }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name is the name of the resource being requested. Empty means all.',
      }),
    ),
    ns: Type.Optional(
      Type.String({
        description:
          'Namespace of the action being requested. Currently, there is no distinction between no namespace and all namespaces. Both are represented by "" (empty).',
      }),
    ),
    resource: Type.Optional(
      Type.String({
        description: 'Resource is the optional resource type requested. "*" means all.',
      }),
    ),
    subresource: Type.Optional(
      Type.String({ description: 'Subresource is the optional subresource type.' }),
    ),
    verb: Type.Optional(
      Type.String({
        description:
          'Verb is a Kubernetes resource API verb, like: get, list, watch, create, update, delete, proxy. "*" means all.',
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'Version is the API Version of the Resource. "*" means all.' }),
    ),
  },
  {
    ref: 'AccessReview',
    description:
      'Conveys information about a Kubernetes access review (e.g. kubectl auth can-i ...) that was involved in a finding.',
  },
)

export type AccessReview = Static<typeof AccessReviewSchema>

export const CloudDlpDataProfileSchema = Type.Object(
  {
    dataProfile: Type.Optional(
      Type.String({
        description:
          'Name of the data profile, for example, `projects/123/locations/europe/tableProfiles/8383929`.',
      }),
    ),
  },
  {
    ref: 'CloudDlpDataProfile',
    description:
      'The [data profile](https://cloud.google.com/dlp/docs/data-profiles) associated with the finding.',
  },
)

export type CloudDlpDataProfile = Static<typeof CloudDlpDataProfileSchema>

export const CloudDlpInspectionSchema = Type.Object(
  {
    fullScan: Type.Optional(
      Type.Boolean({
        description: 'Whether Cloud DLP scanned the complete resource or a sampled subset.',
      }),
    ),
    infoType: Type.Optional(
      Type.String({
        description:
          'The [type of information](https://cloud.google.com/dlp/docs/infotypes-reference) found, for example, `EMAIL_ADDRESS` or `STREET_ADDRESS`.',
      }),
    ),
    infoTypeCount: Type.Optional(
      Type.String({
        description:
          'The number of times Cloud DLP found this infoType within this job and resource.',
      }),
    ),
    inspectJob: Type.Optional(
      Type.String({
        description:
          'Name of the inspection job, for example, `projects/123/locations/europe/dlpJobs/i-8383929`.',
      }),
    ),
  },
  {
    ref: 'CloudDlpInspection',
    description:
      'Details about the Cloud Data Loss Prevention (Cloud DLP) [inspection job](https://cloud.google.com/dlp/docs/concepts-job-triggers) that produced the finding.',
  },
)

export type CloudDlpInspection = Static<typeof CloudDlpInspectionSchema>

export const ComplianceSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Policies within the standard/benchmark e.g. A.12.4.1',
      }),
    ),
    standard: Type.Optional(
      Type.String({
        description:
          'Refers to industry wide standards or benchmarks e.g. "cis", "pci", "owasp", etc.',
      }),
    ),
    version: Type.Optional(
      Type.String({ description: 'Version of the standard/benchmark e.g. 1.1' }),
    ),
  },
  {
    ref: 'Compliance',
    description:
      'Contains compliance information about a security standard indicating unmet recommendations.',
  },
)

export type Compliance = Static<typeof ComplianceSchema>

export const ConfigSchema = Type.Object(
  {
    moduleEnablementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENABLEMENT_STATE_UNSPECIFIED'),
          Type.Literal('INHERITED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
        ],
        {
          description:
            'The state of enablement for the module at its level of the resource hierarchy.',
        },
      ),
    ),
    value: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'The configuration value for the module. The absence of this field implies its inheritance from the parent.',
      }),
    ),
  },
  { ref: 'Config', description: 'Configuration of a module.' },
)

export type Config = Static<typeof ConfigSchema>

export const ConnectionSchema = Type.Object(
  {
    destinationIp: Type.Optional(
      Type.String({
        description:
          'Destination IP address. Not present for sockets that are listening and not connected.',
      }),
    ),
    destinationPort: Type.Optional(
      Type.Integer({
        description:
          'Destination port. Not present for sockets that are listening and not connected.',
      }),
    ),
    protocol: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROTOCOL_UNSPECIFIED'),
          Type.Literal('ICMP'),
          Type.Literal('TCP'),
          Type.Literal('UDP'),
          Type.Literal('GRE'),
          Type.Literal('ESP'),
        ],
        { description: 'IANA Internet Protocol Number such as TCP(6) and UDP(17).' },
      ),
    ),
    sourceIp: Type.Optional(Type.String({ description: 'Source IP address.' })),
    sourcePort: Type.Optional(Type.Integer({ description: 'Source port.' })),
  },
  {
    ref: 'Connection',
    description: 'Contains information about the IP connection associated with the finding.',
  },
)

export type Connection = Static<typeof ConnectionSchema>

export const ContactSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'An email address. For example, "`person123@company.com`".' }),
    ),
  },
  { ref: 'Contact', description: 'The email address of a contact.' },
)

export type Contact = Static<typeof ContactSchema>

export const ContactDetailsSchema = Type.Object(
  { contacts: Type.Optional(Type.Array(ContactSchema, { description: 'A list of contacts' })) },
  { ref: 'ContactDetails', description: 'The details pertaining to specific contacts' },
)

export type ContactDetails = Static<typeof ContactDetailsSchema>

export const LabelSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Label name.' })),
    value: Type.Optional(Type.String({ description: 'Label value.' })),
  },
  {
    ref: 'Label',
    description:
      'Label represents a generic name=value label. Label has separate name and value fields to support filtering with contains().',
  },
)

export type Label = Static<typeof LabelSchema>

export const ContainerSchema = Type.Object(
  {
    imageId: Type.Optional(
      Type.String({
        description:
          'Optional container image id, when provided by the container runtime. Uniquely identifies the container image launched using a container image digest.',
      }),
    ),
    labels: Type.Optional(
      Type.Array(LabelSchema, {
        description: 'Container labels, as provided by the container runtime.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Container name.' })),
    uri: Type.Optional(
      Type.String({
        description:
          'Container image URI provided when configuring a pod/container. May identify a container image version using mutable tags.',
      }),
    ),
  },
  { ref: 'Container', description: 'Container associated with the finding.' },
)

export type Container = Static<typeof ContainerSchema>

export const ContainerThreatDetectionSettingsSchema = Type.Object(
  {
    modules: Type.Optional(
      Type.Record(Type.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the ContainerThreatDetectionSettings. Formats: * organizations/{organization}/containerThreatDetectionSettings * folders/{folder}/containerThreatDetectionSettings * projects/{project}/containerThreatDetectionSettings * projects/{project}/locations/{location}/clusters/{cluster}/containerThreatDetectionSettings',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Output only. The service account used by Container Threat Detection for scanning. Service accounts are scoped at the project level meaning this field will be empty at any level above a project.',
        readOnly: true,
      }),
    ),
    serviceEnablementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENABLEMENT_STATE_UNSPECIFIED'),
          Type.Literal('INHERITED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
        ],
        {
          description:
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'ContainerThreatDetectionSettings',
    description: 'Resource capturing the settings for the Container Threat Detection service.',
  },
)

export type ContainerThreatDetectionSettings = Static<typeof ContainerThreatDetectionSettingsSchema>

export const Cvssv3Schema = Type.Object(
  {
    attackComplexity: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTACK_COMPLEXITY_UNSPECIFIED'),
          Type.Literal('ATTACK_COMPLEXITY_LOW'),
          Type.Literal('ATTACK_COMPLEXITY_HIGH'),
        ],
        {
          description:
            "This metric describes the conditions beyond the attacker's control that must exist in order to exploit the vulnerability.",
        },
      ),
    ),
    attackVector: Type.Optional(
      Type.Union(
        [
          Type.Literal('ATTACK_VECTOR_UNSPECIFIED'),
          Type.Literal('ATTACK_VECTOR_NETWORK'),
          Type.Literal('ATTACK_VECTOR_ADJACENT'),
          Type.Literal('ATTACK_VECTOR_LOCAL'),
          Type.Literal('ATTACK_VECTOR_PHYSICAL'),
        ],
        {
          description:
            'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. This metric reflects the context by which vulnerability exploitation is possible.',
        },
      ),
    ),
    availabilityImpact: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPACT_UNSPECIFIED'),
          Type.Literal('IMPACT_HIGH'),
          Type.Literal('IMPACT_LOW'),
          Type.Literal('IMPACT_NONE'),
        ],
        {
          description:
            'This metric measures the impact to the availability of the impacted component resulting from a successfully exploited vulnerability.',
        },
      ),
    ),
    baseScore: Type.Optional(
      Type.Number({ description: 'The base score is a function of the base metric scores.' }),
    ),
    confidentialityImpact: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPACT_UNSPECIFIED'),
          Type.Literal('IMPACT_HIGH'),
          Type.Literal('IMPACT_LOW'),
          Type.Literal('IMPACT_NONE'),
        ],
        {
          description:
            'This metric measures the impact to the confidentiality of the information resources managed by a software component due to a successfully exploited vulnerability.',
        },
      ),
    ),
    integrityImpact: Type.Optional(
      Type.Union(
        [
          Type.Literal('IMPACT_UNSPECIFIED'),
          Type.Literal('IMPACT_HIGH'),
          Type.Literal('IMPACT_LOW'),
          Type.Literal('IMPACT_NONE'),
        ],
        {
          description:
            'This metric measures the impact to integrity of a successfully exploited vulnerability.',
        },
      ),
    ),
    privilegesRequired: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRIVILEGES_REQUIRED_UNSPECIFIED'),
          Type.Literal('PRIVILEGES_REQUIRED_NONE'),
          Type.Literal('PRIVILEGES_REQUIRED_LOW'),
          Type.Literal('PRIVILEGES_REQUIRED_HIGH'),
        ],
        {
          description:
            'This metric describes the level of privileges an attacker must possess before successfully exploiting the vulnerability.',
        },
      ),
    ),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('SCOPE_UNSPECIFIED'),
          Type.Literal('SCOPE_UNCHANGED'),
          Type.Literal('SCOPE_CHANGED'),
        ],
        {
          description:
            'The Scope metric captures whether a vulnerability in one vulnerable component impacts resources in components beyond its security scope.',
        },
      ),
    ),
    userInteraction: Type.Optional(
      Type.Union(
        [
          Type.Literal('USER_INTERACTION_UNSPECIFIED'),
          Type.Literal('USER_INTERACTION_NONE'),
          Type.Literal('USER_INTERACTION_REQUIRED'),
        ],
        {
          description:
            'This metric captures the requirement for a human user, other than the attacker, to participate in the successful compromise of the vulnerable component.',
        },
      ),
    ),
  },
  { ref: 'Cvssv3', description: 'Common Vulnerability Scoring System version 3.' },
)

export type Cvssv3 = Static<typeof Cvssv3Schema>

export const ReferenceSchema = Type.Object(
  {
    source: Type.Optional(Type.String({ description: 'Source of the reference e.g. NVD' })),
    uri: Type.Optional(
      Type.String({
        description:
          'Uri for the mentioned source e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527.',
      }),
    ),
  },
  { ref: 'Reference', description: 'Additional Links' },
)

export type Reference = Static<typeof ReferenceSchema>

export const CveSchema = Type.Object(
  {
    cvssv3: Type.Optional(Cvssv3Schema),
    id: Type.Optional(
      Type.String({
        description: 'The unique identifier for the vulnerability. e.g. CVE-2021-34527',
      }),
    ),
    references: Type.Optional(
      Type.Array(ReferenceSchema, {
        description:
          'Additional information about the CVE. e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527',
      }),
    ),
    upstreamFixAvailable: Type.Optional(
      Type.Boolean({ description: 'Whether upstream fix is available for the CVE.' }),
    ),
  },
  {
    ref: 'Cve',
    description:
      'CVE stands for Common Vulnerabilities and Exposures. More information: https://cve.mitre.org',
  },
)

export type Cve = Static<typeof CveSchema>

export const DatabaseSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description: 'The human readable name of the database the user connected to.',
      }),
    ),
    grantees: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The target usernames/roles/groups of a SQL privilege grant (not an IAM policy change).',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The full resource name of the database the user connected to, if it is supported by CAI. (https://google.aip.dev/122#full-resource-names)',
      }),
    ),
    query: Type.Optional(
      Type.String({ description: 'The SQL statement associated with the relevant access.' }),
    ),
    userName: Type.Optional(
      Type.String({
        description:
          'The username used to connect to the DB. This may not necessarily be an IAM principal, and has no required format.',
      }),
    ),
  },
  {
    ref: 'Database',
    description:
      'Represents database access information, such as queries. A database may be a sub-resource of an instance (as in the case of CloudSQL instances or Cloud Spanner instances), or the database instance itself. Some database resources may not have the full resource name populated because these resource types are not yet supported by Cloud Asset Inventory (e.g. CloudSQL databases). In these cases only the display name will be provided.',
  },
)

export type Database = Static<typeof DatabaseSchema>

export const DetailsSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'The time the subscription has or will end.' }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The time the subscription has or will start.' }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('STANDARD'),
          Type.Literal('TRIAL'),
          Type.Literal('ALPHA'),
          Type.Literal('DEMO'),
          Type.Literal('PAY_AS_YOU_GO'),
        ],
        { description: 'The type of subscription' },
      ),
    ),
  },
  { ref: 'Details', description: 'Details of a subscription.' },
)

export type Details = Static<typeof DetailsSchema>

export const DetectionSchema = Type.Object(
  {
    binary: Type.Optional(
      Type.String({
        description: 'The name of the binary associated with the memory hash signature detection.',
      }),
    ),
    percentPagesMatched: Type.Optional(
      Type.Number({
        description: 'The percentage of memory page hashes in the signature that were matched.',
      }),
    ),
  },
  {
    ref: 'Detection',
    description: 'Memory hash detection contributing to the binary family match.',
  },
)

export type Detection = Static<typeof DetectionSchema>

export const EnvironmentVariableSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Environment variable name as a JSON encoded string.' }),
    ),
    val: Type.Optional(
      Type.String({ description: 'Environment variable value as a JSON encoded string.' }),
    ),
  },
  {
    ref: 'EnvironmentVariable',
    description:
      'EnvironmentVariable is a name-value pair to store environment variables for Process.',
  },
)

export type EnvironmentVariable = Static<typeof EnvironmentVariableSchema>

export const EventThreatDetectionSettingsSchema = Type.Object(
  {
    modules: Type.Optional(
      Type.Record(Type.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the EventThreatDetectionSettings. Formats: * organizations/{organization}/eventThreatDetectionSettings * folders/{folder}/eventThreatDetectionSettings * projects/{project}/eventThreatDetectionSettings',
      }),
    ),
    serviceEnablementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENABLEMENT_STATE_UNSPECIFIED'),
          Type.Literal('INHERITED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
        ],
        {
          description:
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'EventThreatDetectionSettings',
    description: 'Resource capturing the settings for the Event Threat Detection service.',
  },
)

export type EventThreatDetectionSettings = Static<typeof EventThreatDetectionSettingsSchema>

export const ExfilResourceSchema = Type.Object(
  {
    components: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Subcomponents of the asset that is exfiltrated - these could be URIs used during exfiltration, table names, databases, filenames, etc. For example, multiple tables may be exfiltrated from the same CloudSQL instance, or multiple files from the same Cloud Storage bucket.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: "Resource's URI (https://google.aip.dev/122#full-resource-names)",
      }),
    ),
  },
  { ref: 'ExfilResource', description: 'Resource that has been exfiltrated or exfiltrated_to.' },
)

export type ExfilResource = Static<typeof ExfilResourceSchema>

export const ExfiltrationSchema = Type.Object(
  {
    sources: Type.Optional(
      Type.Array(ExfilResourceSchema, {
        description:
          'If there are multiple sources, then the data is considered "joined" between them. For instance, BigQuery can join multiple tables, and each table would be considered a source.',
      }),
    ),
    targets: Type.Optional(
      Type.Array(ExfilResourceSchema, {
        description:
          'If there are multiple targets, each target would get a complete copy of the "joined" source data.',
      }),
    ),
  },
  {
    ref: 'Exfiltration',
    description:
      'Exfiltration represents a data exfiltration attempt of one or more sources to one or more targets. Sources represent the source of data that is exfiltrated, and Targets represents the destination the data was copied to.',
  },
)

export type Exfiltration = Static<typeof ExfiltrationSchema>

export const ExprSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
      }),
    ),
    expression: Type.Optional(
      Type.String({
        description:
          'Textual representation of an expression in Common Expression Language syntax.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
      }),
    ),
  },
  {
    ref: 'Expr',
    description:
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
  },
)

export type Expr = Static<typeof ExprSchema>

export const FileSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.String({
        description:
          'Prefix of the file contents as a JSON encoded string. (Currently only populated for Malicious Script Executed findings.)',
      }),
    ),
    hashedSize: Type.Optional(
      Type.String({
        description:
          'The length in bytes of the file prefix that was hashed. If hashed_size == size, any hashes reported represent the entire file.',
      }),
    ),
    partiallyHashed: Type.Optional(
      Type.Boolean({ description: 'True when the hash covers only a prefix of the file.' }),
    ),
    path: Type.Optional(
      Type.String({ description: 'Absolute path of the file as a JSON encoded string.' }),
    ),
    sha256: Type.Optional(
      Type.String({
        description:
          'SHA256 hash of the first hashed_size bytes of the file encoded as a hex string. If hashed_size == size, sha256 represents the SHA256 hash of the entire file.',
      }),
    ),
    size: Type.Optional(Type.String({ description: 'Size of the file in bytes.' })),
  },
  {
    ref: 'File',
    description:
      'File information about the related binary/library used by an executable, or the script used by a script interpreter',
  },
)

export type File = Static<typeof FileSchema>

export const GoogleCloudSecuritycenterV1ExternalSystemSchema = Type.Object(
  {
    assignees: Type.Optional(
      Type.Array(Type.String(), {
        description: 'References primary/secondary etc assignees in the external system.',
      }),
    ),
    externalSystemUpdateTime: Type.Optional(
      Type.String({
        description:
          "The most recent time when the corresponding finding's ticket/tracker was updated in the external system.",
      }),
    ),
    externalUid: Type.Optional(
      Type.String({
        description: "Identifier that's used to track the given finding in the external system.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Full resource name of the external system, for example: "organizations/1234/sources/5678/findings/123456/externalSystems/jira", "folders/1234/sources/5678/findings/123456/externalSystems/jira", "projects/1234/sources/5678/findings/123456/externalSystems/jira"',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          "Most recent status of the corresponding finding's ticket/tracker in the external system.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1ExternalSystem',
    description: 'Representation of third party SIEM/SOAR fields within SCC.',
  },
)

export type GoogleCloudSecuritycenterV1ExternalSystem = Static<
  typeof GoogleCloudSecuritycenterV1ExternalSystemSchema
>

export const IamBindingSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union(
        [Type.Literal('ACTION_UNSPECIFIED'), Type.Literal('ADD'), Type.Literal('REMOVE')],
        { description: 'The action that was performed on a Binding.' },
      ),
    ),
    member: Type.Optional(
      Type.String({
        description:
          'A single identity requesting access for a Cloud Platform resource, e.g. "foo@google.com".',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to "members". For example, "roles/viewer", "roles/editor", or "roles/owner".',
      }),
    ),
  },
  {
    ref: 'IamBinding',
    description:
      "Represents a particular IAM binding, which captures a member's role addition, removal, or state.",
  },
)

export type IamBinding = Static<typeof IamBindingSchema>

export const MemoryHashSignatureSchema = Type.Object(
  {
    binaryFamily: Type.Optional(Type.String({ description: 'The binary family.' })),
    detections: Type.Optional(
      Type.Array(DetectionSchema, {
        description: 'The list of memory hash detections contributing to the binary family match.',
      }),
    ),
  },
  { ref: 'MemoryHashSignature', description: 'A signature corresponding to memory page hashes.' },
)

export type MemoryHashSignature = Static<typeof MemoryHashSignatureSchema>

export const YaraRuleSignatureSchema = Type.Object(
  { yaraRule: Type.Optional(Type.String({ description: 'The name of the YARA rule.' })) },
  { ref: 'YaraRuleSignature', description: 'A signature corresponding to a YARA rule.' },
)

export type YaraRuleSignature = Static<typeof YaraRuleSignatureSchema>

export const ProcessSignatureSchema = Type.Object(
  {
    memoryHashSignature: Type.Optional(MemoryHashSignatureSchema),
    yaraRuleSignature: Type.Optional(YaraRuleSignatureSchema),
  },
  { ref: 'ProcessSignature', description: 'Indicates what signature matched this process.' },
)

export type ProcessSignature = Static<typeof ProcessSignatureSchema>

export const IndicatorSchema = Type.Object(
  {
    domains: Type.Optional(
      Type.Array(Type.String(), { description: 'List of domains associated to the Finding.' }),
    ),
    ipAddresses: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of IP addresses that are associated with the finding.',
      }),
    ),
    signatures: Type.Optional(
      Type.Array(ProcessSignatureSchema, {
        description:
          'The list of matched signatures indicating that the given process is present in the environment.',
      }),
    ),
    uris: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of URIs associated to the Findings.' }),
    ),
  },
  {
    ref: 'Indicator',
    description:
      "Represents what's commonly known as an _indicator of compromise_ (IoC) in computer forensics. This is an artifact observed on a network or in an operating system that, with high confidence, indicates a computer intrusion. For more information, see [Indicator of compromise](https://en.wikipedia.org/wiki/Indicator_of_compromise).",
  },
)

export type Indicator = Static<typeof IndicatorSchema>

export const KernelRootkitSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Rootkit name when available.' })),
    unexpectedCodeModification: Type.Optional(
      Type.Boolean({
        description: 'True when unexpected modifications of kernel code memory are present.',
      }),
    ),
    unexpectedFtraceHandler: Type.Optional(
      Type.Boolean({
        description:
          'True when `ftrace` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
      }),
    ),
    unexpectedInterruptHandler: Type.Optional(
      Type.Boolean({
        description:
          'True when interrupt handlers that are are not in the expected kernel or module code regions are present.',
      }),
    ),
    unexpectedKernelCodePages: Type.Optional(
      Type.Boolean({
        description:
          'True when kernel code pages that are not in the expected kernel or module code regions are present.',
      }),
    ),
    unexpectedKprobeHandler: Type.Optional(
      Type.Boolean({
        description:
          'True when `kprobe` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
      }),
    ),
    unexpectedProcessesInRunqueue: Type.Optional(
      Type.Boolean({
        description:
          'True when unexpected processes in the scheduler run queue are present. Such processes are in the run queue, but not in the process task list.',
      }),
    ),
    unexpectedReadOnlyDataModification: Type.Optional(
      Type.Boolean({
        description:
          'True when unexpected modifications of kernel read-only data memory are present.',
      }),
    ),
    unexpectedSystemCallHandler: Type.Optional(
      Type.Boolean({
        description:
          'True when system call handlers that are are not in the expected kernel or module code regions are present.',
      }),
    ),
  },
  { ref: 'KernelRootkit', description: 'Kernel mode rootkit signatures.' },
)

export type KernelRootkit = Static<typeof KernelRootkitSchema>

export const RoleSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.Union(
        [Type.Literal('KIND_UNSPECIFIED'), Type.Literal('ROLE'), Type.Literal('CLUSTER_ROLE')],
        { description: 'Role type.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'Role name.' })),
    ns: Type.Optional(Type.String({ description: 'Role namespace.' })),
  },
  { ref: 'Role', description: 'Kubernetes Role or ClusterRole.' },
)

export type Role = Static<typeof RoleSchema>

export const SubjectSchema = Type.Object(
  {
    kind: Type.Optional(
      Type.Union(
        [
          Type.Literal('AUTH_TYPE_UNSPECIFIED'),
          Type.Literal('USER'),
          Type.Literal('SERVICEACCOUNT'),
          Type.Literal('GROUP'),
        ],
        { description: 'Authentication type for subject.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'Name for subject.' })),
    ns: Type.Optional(Type.String({ description: 'Namespace for subject.' })),
  },
  { ref: 'Subject', description: 'Represents a Kubernetes Subject.' },
)

export type Subject = Static<typeof SubjectSchema>

export const GoogleCloudSecuritycenterV1BindingSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name for binding.' })),
    ns: Type.Optional(Type.String({ description: 'Namespace for binding.' })),
    role: Type.Optional(RoleSchema),
    subjects: Type.Optional(
      Type.Array(SubjectSchema, {
        description:
          'Represents one or more subjects that are bound to the role. Not always available for PATCH requests.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1Binding',
    description: 'Represents a Kubernetes RoleBinding or ClusterRoleBinding.',
  },
)

export type GoogleCloudSecuritycenterV1Binding = Static<
  typeof GoogleCloudSecuritycenterV1BindingSchema
>

export const NodeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Full Resource name of the Compute Engine VM running the cluster node.',
      }),
    ),
  },
  { ref: 'Node', description: 'Kubernetes Nodes associated with the finding.' },
)

export type Node = Static<typeof NodeSchema>

export const NodePoolSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Kubernetes Node pool name.' })),
    nodes: Type.Optional(
      Type.Array(NodeSchema, { description: 'Nodes associated with the finding.' }),
    ),
  },
  { ref: 'NodePool', description: 'Provides GKE Node Pool information.' },
)

export type NodePool = Static<typeof NodePoolSchema>

export const PodSchema = Type.Object(
  {
    containers: Type.Optional(
      Type.Array(ContainerSchema, {
        description: 'Pod containers associated with this finding, if any.',
      }),
    ),
    labels: Type.Optional(
      Type.Array(LabelSchema, {
        description: 'Pod labels. For Kubernetes containers, these are applied to the container.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Kubernetes Pod name.' })),
    ns: Type.Optional(Type.String({ description: 'Kubernetes Pod namespace.' })),
  },
  { ref: 'Pod', description: 'Kubernetes Pod.' },
)

export type Pod = Static<typeof PodSchema>

export const KubernetesSchema = Type.Object(
  {
    accessReviews: Type.Optional(
      Type.Array(AccessReviewSchema, {
        description:
          'Provides information on any Kubernetes access reviews (i.e. privilege checks) relevant to the finding.',
      }),
    ),
    bindings: Type.Optional(
      Type.Array(GoogleCloudSecuritycenterV1BindingSchema, {
        description:
          'Provides Kubernetes role binding information for findings that involve RoleBindings or ClusterRoleBindings.',
      }),
    ),
    nodePools: Type.Optional(
      Type.Array(NodePoolSchema, {
        description:
          'GKE Node Pools associated with the finding. This field will contain NodePool information for each Node, when it is available.',
      }),
    ),
    nodes: Type.Optional(
      Type.Array(NodeSchema, { description: 'Provides Kubernetes Node information.' }),
    ),
    pods: Type.Optional(
      Type.Array(PodSchema, {
        description:
          'Kubernetes Pods associated with the finding. This field will contain Pod records for each container that is owned by a Pod.',
      }),
    ),
    roles: Type.Optional(
      Type.Array(RoleSchema, {
        description:
          'Provides Kubernetes role information for findings that involve Roles or ClusterRoles.',
      }),
    ),
  },
  { ref: 'Kubernetes', description: 'Kubernetes-related attributes.' },
)

export type Kubernetes = Static<typeof KubernetesSchema>

export const MitreAttackSchema = Type.Object(
  {
    additionalTactics: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('TACTIC_UNSPECIFIED'),
          Type.Literal('RECONNAISSANCE'),
          Type.Literal('RESOURCE_DEVELOPMENT'),
          Type.Literal('INITIAL_ACCESS'),
          Type.Literal('EXECUTION'),
          Type.Literal('PERSISTENCE'),
          Type.Literal('PRIVILEGE_ESCALATION'),
          Type.Literal('DEFENSE_EVASION'),
          Type.Literal('CREDENTIAL_ACCESS'),
          Type.Literal('DISCOVERY'),
          Type.Literal('LATERAL_MOVEMENT'),
          Type.Literal('COLLECTION'),
          Type.Literal('COMMAND_AND_CONTROL'),
          Type.Literal('EXFILTRATION'),
          Type.Literal('IMPACT'),
        ]),
        { description: 'Additional MITRE ATT&CK tactics related to this finding, if any.' },
      ),
    ),
    additionalTechniques: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('TECHNIQUE_UNSPECIFIED'),
          Type.Literal('ACTIVE_SCANNING'),
          Type.Literal('SCANNING_IP_BLOCKS'),
          Type.Literal('INGRESS_TOOL_TRANSFER'),
          Type.Literal('NATIVE_API'),
          Type.Literal('SHARED_MODULES'),
          Type.Literal('COMMAND_AND_SCRIPTING_INTERPRETER'),
          Type.Literal('UNIX_SHELL'),
          Type.Literal('RESOURCE_HIJACKING'),
          Type.Literal('PROXY'),
          Type.Literal('EXTERNAL_PROXY'),
          Type.Literal('MULTI_HOP_PROXY'),
          Type.Literal('DYNAMIC_RESOLUTION'),
          Type.Literal('UNSECURED_CREDENTIALS'),
          Type.Literal('VALID_ACCOUNTS'),
          Type.Literal('LOCAL_ACCOUNTS'),
          Type.Literal('CLOUD_ACCOUNTS'),
          Type.Literal('NETWORK_DENIAL_OF_SERVICE'),
          Type.Literal('PERMISSION_GROUPS_DISCOVERY'),
          Type.Literal('CLOUD_GROUPS'),
          Type.Literal('EXFILTRATION_OVER_WEB_SERVICE'),
          Type.Literal('EXFILTRATION_TO_CLOUD_STORAGE'),
          Type.Literal('ACCOUNT_MANIPULATION'),
          Type.Literal('SSH_AUTHORIZED_KEYS'),
          Type.Literal('CREATE_OR_MODIFY_SYSTEM_PROCESS'),
          Type.Literal('STEAL_WEB_SESSION_COOKIE'),
          Type.Literal('MODIFY_CLOUD_COMPUTE_INFRASTRUCTURE'),
          Type.Literal('EXPLOIT_PUBLIC_FACING_APPLICATION'),
          Type.Literal('MODIFY_AUTHENTICATION_PROCESS'),
          Type.Literal('DATA_DESTRUCTION'),
          Type.Literal('DOMAIN_POLICY_MODIFICATION'),
          Type.Literal('IMPAIR_DEFENSES'),
          Type.Literal('NETWORK_SERVICE_DISCOVERY'),
          Type.Literal('ACCESS_TOKEN_MANIPULATION'),
          Type.Literal('ABUSE_ELEVATION_CONTROL_MECHANISM'),
          Type.Literal('DEFAULT_ACCOUNTS'),
        ]),
        {
          description:
            'Additional MITRE ATT&CK techniques related to this finding, if any, along with any of their respective parent techniques.',
        },
      ),
    ),
    primaryTactic: Type.Optional(
      Type.Union(
        [
          Type.Literal('TACTIC_UNSPECIFIED'),
          Type.Literal('RECONNAISSANCE'),
          Type.Literal('RESOURCE_DEVELOPMENT'),
          Type.Literal('INITIAL_ACCESS'),
          Type.Literal('EXECUTION'),
          Type.Literal('PERSISTENCE'),
          Type.Literal('PRIVILEGE_ESCALATION'),
          Type.Literal('DEFENSE_EVASION'),
          Type.Literal('CREDENTIAL_ACCESS'),
          Type.Literal('DISCOVERY'),
          Type.Literal('LATERAL_MOVEMENT'),
          Type.Literal('COLLECTION'),
          Type.Literal('COMMAND_AND_CONTROL'),
          Type.Literal('EXFILTRATION'),
          Type.Literal('IMPACT'),
        ],
        {
          description: 'The MITRE ATT&CK tactic most closely represented by this finding, if any.',
        },
      ),
    ),
    primaryTechniques: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('TECHNIQUE_UNSPECIFIED'),
          Type.Literal('ACTIVE_SCANNING'),
          Type.Literal('SCANNING_IP_BLOCKS'),
          Type.Literal('INGRESS_TOOL_TRANSFER'),
          Type.Literal('NATIVE_API'),
          Type.Literal('SHARED_MODULES'),
          Type.Literal('COMMAND_AND_SCRIPTING_INTERPRETER'),
          Type.Literal('UNIX_SHELL'),
          Type.Literal('RESOURCE_HIJACKING'),
          Type.Literal('PROXY'),
          Type.Literal('EXTERNAL_PROXY'),
          Type.Literal('MULTI_HOP_PROXY'),
          Type.Literal('DYNAMIC_RESOLUTION'),
          Type.Literal('UNSECURED_CREDENTIALS'),
          Type.Literal('VALID_ACCOUNTS'),
          Type.Literal('LOCAL_ACCOUNTS'),
          Type.Literal('CLOUD_ACCOUNTS'),
          Type.Literal('NETWORK_DENIAL_OF_SERVICE'),
          Type.Literal('PERMISSION_GROUPS_DISCOVERY'),
          Type.Literal('CLOUD_GROUPS'),
          Type.Literal('EXFILTRATION_OVER_WEB_SERVICE'),
          Type.Literal('EXFILTRATION_TO_CLOUD_STORAGE'),
          Type.Literal('ACCOUNT_MANIPULATION'),
          Type.Literal('SSH_AUTHORIZED_KEYS'),
          Type.Literal('CREATE_OR_MODIFY_SYSTEM_PROCESS'),
          Type.Literal('STEAL_WEB_SESSION_COOKIE'),
          Type.Literal('MODIFY_CLOUD_COMPUTE_INFRASTRUCTURE'),
          Type.Literal('EXPLOIT_PUBLIC_FACING_APPLICATION'),
          Type.Literal('MODIFY_AUTHENTICATION_PROCESS'),
          Type.Literal('DATA_DESTRUCTION'),
          Type.Literal('DOMAIN_POLICY_MODIFICATION'),
          Type.Literal('IMPAIR_DEFENSES'),
          Type.Literal('NETWORK_SERVICE_DISCOVERY'),
          Type.Literal('ACCESS_TOKEN_MANIPULATION'),
          Type.Literal('ABUSE_ELEVATION_CONTROL_MECHANISM'),
          Type.Literal('DEFAULT_ACCOUNTS'),
        ]),
        {
          description:
            'The MITRE ATT&CK technique most closely represented by this finding, if any. primary_techniques is a repeated field because there are multiple levels of MITRE ATT&CK techniques. If the technique most closely represented by this finding is a sub-technique (e.g. `SCANNING_IP_BLOCKS`), both the sub-technique and its parent technique(s) will be listed (e.g. `SCANNING_IP_BLOCKS`, `ACTIVE_SCANNING`).',
        },
      ),
    ),
    version: Type.Optional(
      Type.String({
        description: 'The MITRE ATT&CK version referenced by the above fields. E.g. "8".',
      }),
    ),
  },
  {
    ref: 'MitreAttack',
    description:
      'MITRE ATT&CK tactics and techniques related to this finding. See: https://attack.mitre.org',
  },
)

export type MitreAttack = Static<typeof MitreAttackSchema>

export const ProcessSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(Type.String(), { description: 'Process arguments as JSON encoded strings.' }),
    ),
    argumentsTruncated: Type.Optional(
      Type.Boolean({ description: 'True if `args` is incomplete.' }),
    ),
    binary: Type.Optional(FileSchema),
    envVariables: Type.Optional(
      Type.Array(EnvironmentVariableSchema, { description: 'Process environment variables.' }),
    ),
    envVariablesTruncated: Type.Optional(
      Type.Boolean({ description: 'True if `env_variables` is incomplete.' }),
    ),
    libraries: Type.Optional(
      Type.Array(FileSchema, {
        description: 'File information for libraries loaded by the process.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The process name visible in utilities like `top` and `ps`; it can be accessed via `/proc/[pid]/comm` and changed with `prctl(PR_SET_NAME)`.',
      }),
    ),
    parentPid: Type.Optional(Type.String({ description: 'The parent process id.' })),
    pid: Type.Optional(Type.String({ description: 'The process id.' })),
    script: Type.Optional(FileSchema),
  },
  { ref: 'Process', description: 'Represents an operating system process.' },
)

export type Process = Static<typeof ProcessSchema>

export const SecurityMarksSchema = Type.Object(
  {
    canonicalName: Type.Optional(
      Type.String({
        description:
          'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
      }),
    ),
    marks: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
      }),
    ),
  },
  {
    ref: 'SecurityMarks',
    description:
      'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
  },
)

export type SecurityMarks = Static<typeof SecurityMarksSchema>

export const VulnerabilitySchema = Type.Object(
  { cve: Type.Optional(CveSchema) },
  {
    ref: 'Vulnerability',
    description: 'Refers to common vulnerability fields e.g. cve, cvss, cwe etc.',
  },
)

export type Vulnerability = Static<typeof VulnerabilitySchema>

export const FindingSchema = Type.Object(
  {
    access: Type.Optional(AccessSchema),
    canonicalName: Type.Optional(
      Type.String({
        description:
          'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
      }),
    ),
    cloudDlpDataProfile: Type.Optional(CloudDlpDataProfileSchema),
    cloudDlpInspection: Type.Optional(CloudDlpInspectionSchema),
    compliances: Type.Optional(
      Type.Array(ComplianceSchema, {
        description:
          'Contains compliance information for security standards associated to the finding.',
      }),
    ),
    connections: Type.Optional(
      Type.Array(ConnectionSchema, {
        description: 'Contains information about the IP connection associated with the finding.',
      }),
    ),
    contacts: Type.Optional(
      Type.Record(Type.String(), ContactDetailsSchema, {
        description:
          'Output only. Map containing the points of contact for the given finding. The key represents the type of contact, while the value contains a list of all the contacts that pertain. Please refer to: https://cloud.google.com/resource-manager/docs/managing-notification-contacts#notification-categories { "security": { "contacts": [ { "email": "person1@company.com" }, { "email": "person2@company.com" } ] } }',
        readOnly: true,
      }),
    ),
    containers: Type.Optional(
      Type.Array(ContainerSchema, {
        description:
          'Containers associated with the finding. This field provides information for both Kubernetes and non-Kubernetes containers.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'The time at which the finding was created in Security Command Center.',
      }),
    ),
    database: Type.Optional(DatabaseSchema),
    description: Type.Optional(
      Type.String({ description: 'Contains more details about the finding.' }),
    ),
    eventTime: Type.Optional(
      Type.String({
        description:
          'The time the finding was first detected. If an existing finding is updated, then this is the time the update occurred. For example, if the finding represents an open firewall, this property captures the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding is later resolved, then this time reflects when the finding was resolved. This must not be set to a value greater than the current timestamp.',
      }),
    ),
    exfiltration: Type.Optional(ExfiltrationSchema),
    externalSystems: Type.Optional(
      Type.Record(Type.String(), GoogleCloudSecuritycenterV1ExternalSystemSchema, {
        description:
          'Output only. Third party SIEM/SOAR fields within SCC, contains external system information and external system finding fields.',
        readOnly: true,
      }),
    ),
    externalUri: Type.Optional(
      Type.String({
        description:
          'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
      }),
    ),
    files: Type.Optional(
      Type.Array(FileSchema, { description: 'File associated with the finding.' }),
    ),
    findingClass: Type.Optional(
      Type.Union(
        [
          Type.Literal('FINDING_CLASS_UNSPECIFIED'),
          Type.Literal('THREAT'),
          Type.Literal('VULNERABILITY'),
          Type.Literal('MISCONFIGURATION'),
          Type.Literal('OBSERVATION'),
          Type.Literal('SCC_ERROR'),
        ],
        { description: 'The class of the finding.' },
      ),
    ),
    iamBindings: Type.Optional(
      Type.Array(IamBindingSchema, {
        description: 'Represents IAM bindings associated with the finding.',
      }),
    ),
    indicator: Type.Optional(IndicatorSchema),
    kernelRootkit: Type.Optional(KernelRootkitSchema),
    kubernetes: Type.Optional(KubernetesSchema),
    mitreAttack: Type.Optional(MitreAttackSchema),
    moduleName: Type.Optional(
      Type.String({
        description:
          'Unique identifier of the module which generated the finding. Example: folders/598186756061/securityHealthAnalyticsSettings/customModules/56799441161885',
      }),
    ),
    mute: Type.Optional(
      Type.Union(
        [
          Type.Literal('MUTE_UNSPECIFIED'),
          Type.Literal('MUTED'),
          Type.Literal('UNMUTED'),
          Type.Literal('UNDEFINED'),
        ],
        {
          description:
            "Indicates the mute state of a finding (either muted, unmuted or undefined). Unlike other attributes of a finding, a finding provider shouldn't set the value of mute.",
        },
      ),
    ),
    muteInitiator: Type.Optional(
      Type.String({
        description:
          'Records additional information about the mute operation, for example, the [mute configuration](/security-command-center/docs/how-to-mute-findings) that muted the finding and the user who muted the finding.',
      }),
    ),
    muteUpdateTime: Type.Optional(
      Type.String({
        description: 'Output only. The most recent time this finding was muted or unmuted.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The [relative resource name](https://cloud.google.com/apis/design/resource_names#relative_resource_name) of the finding. Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}", "projects/{project_id}/sources/{source_id}/findings/{finding_id}".',
      }),
    ),
    nextSteps: Type.Optional(Type.String({ description: 'Steps to address the finding.' })),
    parent: Type.Optional(
      Type.String({
        description:
          'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
      }),
    ),
    parentDisplayName: Type.Optional(
      Type.String({
        description:
          'Output only. The human readable display name of the finding source such as "Event Threat Detection" or "Security Health Analytics".',
        readOnly: true,
      }),
    ),
    processes: Type.Optional(
      Type.Array(ProcessSchema, {
        description: 'Represents operating system processes associated with the Finding.',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
      }),
    ),
    securityMarks: Type.Optional(SecurityMarksSchema),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('CRITICAL'),
          Type.Literal('HIGH'),
          Type.Literal('MEDIUM'),
          Type.Literal('LOW'),
        ],
        {
          description:
            'The severity of the finding. This field is managed by the source that writes the finding.',
        },
      ),
    ),
    sourceProperties: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
        { description: 'The state of the finding.' },
      ),
    ),
    vulnerability: Type.Optional(VulnerabilitySchema),
  },
  {
    ref: 'Finding',
    description:
      'Security Command Center finding. A finding is a record of assessment data like security, risk, health, or privacy, that is ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, a cross-site scripting (XSS) vulnerability in an App Engine application is a finding.',
  },
)

export type Finding = Static<typeof FindingSchema>

export const FolderSchema = Type.Object(
  {
    resourceFolder: Type.Optional(
      Type.String({
        description:
          'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      }),
    ),
    resourceFolderDisplayName: Type.Optional(
      Type.String({ description: 'The user defined display name for this folder.' }),
    ),
  },
  {
    ref: 'Folder',
    description: 'Message that contains the resource name and display name of a folder resource.',
  },
)

export type Folder = Static<typeof FolderSchema>

export const GoogleCloudSecuritycenterV1BigQueryExportSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the BigQuery export was created. This field is set by the server and will be ignored if provided on export on creation.',
        readOnly: true,
      }),
    ),
    dataset: Type.Optional(
      Type.String({
        description:
          'The dataset to write findings\' updates to. Its format is "projects/[project_id]/datasets/[bigquery_dataset_id]". BigQuery Dataset unique ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_).',
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'The description of the export (max of 1024 characters).' }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'Expression that defines the filter to apply across create/update events of findings. The expression is a list of zero or more restrictions combined via logical operators `AND` and `OR`. Parentheses are supported, and `OR` has higher precedence than `AND`. Restrictions have the form ` ` and may have a `-` character in front of them to indicate negation. The fields map to those defined in the corresponding resource. The supported operators are: * `=` for all value types. * `>`, `<`, `>=`, `<=` for integer values. * `:`, meaning substring matching, for strings. The supported value types are: * string literals in quotes. * integer literals without quotes. * boolean literals `true` and `false` without quotes.',
      }),
    ),
    mostRecentEditor: Type.Optional(
      Type.String({
        description:
          'Output only. Email address of the user who last edited the BigQuery export. This field is set by the server and will be ignored if provided on export creation or update.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The relative resource name of this export. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name. Example format: "organizations/{organization_id}/bigQueryExports/{export_id}" Example format: "folders/{folder_id}/bigQueryExports/{export_id}" Example format: "projects/{project_id}/bigQueryExports/{export_id}" This field is provided in responses, and is ignored when provided in create requests.',
      }),
    ),
    principal: Type.Optional(
      Type.String({
        description:
          'Output only. The service account that needs permission to create table and upload data to the BigQuery dataset.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The most recent time at which the BigQuery export was updated. This field is set by the server and will be ignored if provided on export creation or update.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1BigQueryExport',
    description: 'Configures how to deliver Findings to BigQuery Instance.',
  },
)

export type GoogleCloudSecuritycenterV1BigQueryExport = Static<
  typeof GoogleCloudSecuritycenterV1BigQueryExportSchema
>

export const GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudSecuritycenterV1BulkMuteFindingsResponse',
    description: 'The response to a BulkMute request. Contains the LRO information.',
  },
)

export type GoogleCloudSecuritycenterV1BulkMuteFindingsResponse = Static<
  typeof GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema
>

export const GoogleCloudSecuritycenterV1PropertySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the property for the custom output.' }),
    ),
    valueExpression: Type.Optional(ExprSchema),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1Property',
    description: 'An individual name-value pair that defines a custom source property.',
  },
)

export type GoogleCloudSecuritycenterV1Property = Static<
  typeof GoogleCloudSecuritycenterV1PropertySchema
>

export const GoogleCloudSecuritycenterV1CustomOutputSpecSchema = Type.Object(
  {
    properties: Type.Optional(
      Type.Array(GoogleCloudSecuritycenterV1PropertySchema, {
        description: 'A list of custom output properties to add to the finding.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1CustomOutputSpec',
    description:
      'A set of optional name-value pairs that define custom source properties to return with each finding that is generated by the custom module. The custom source properties that are defined here are included in the finding JSON under `sourceProperties`.',
  },
)

export type GoogleCloudSecuritycenterV1CustomOutputSpec = Static<
  typeof GoogleCloudSecuritycenterV1CustomOutputSpecSchema
>

export const GoogleCloudSecuritycenterV1ResourceSelectorSchema = Type.Object(
  {
    resourceTypes: Type.Optional(
      Type.Array(Type.String(), { description: 'The resource types to run the detector on.' }),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1ResourceSelector',
    description: 'Resource for selecting resource type.',
  },
)

export type GoogleCloudSecuritycenterV1ResourceSelector = Static<
  typeof GoogleCloudSecuritycenterV1ResourceSelectorSchema
>

export const GoogleCloudSecuritycenterV1CustomConfigSchema = Type.Object(
  {
    customOutput: Type.Optional(GoogleCloudSecuritycenterV1CustomOutputSpecSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Text that describes the vulnerability or misconfiguration that the custom module detects. This explanation is returned with each finding instance to help investigators understand the detected issue. The text must be enclosed in quotation marks.',
      }),
    ),
    predicate: Type.Optional(ExprSchema),
    recommendation: Type.Optional(
      Type.String({
        description:
          'An explanation of the recommended steps that security teams can take to resolve the detected issue. This explanation is returned with each finding generated by this module in the `nextSteps` property of the finding JSON.',
      }),
    ),
    resourceSelector: Type.Optional(GoogleCloudSecuritycenterV1ResourceSelectorSchema),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('CRITICAL'),
          Type.Literal('HIGH'),
          Type.Literal('MEDIUM'),
          Type.Literal('LOW'),
        ],
        { description: 'The severity to assign to findings generated by the module.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1CustomConfig',
    description:
      'Defines the properties in a custom module configuration for Security Health Analytics. Use the custom module configuration to create custom detectors that generate custom findings for resources that you specify.',
  },
)

export type GoogleCloudSecuritycenterV1CustomConfig = Static<
  typeof GoogleCloudSecuritycenterV1CustomConfigSchema
>

export const GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema =
  Type.Object(
    {
      customConfig: Type.Optional(GoogleCloudSecuritycenterV1CustomConfigSchema),
      displayName: Type.Optional(
        Type.String({
          description:
            'Output only. The display name for the custom module. The name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
          readOnly: true,
        }),
      ),
      enablementState: Type.Optional(
        Type.Union(
          [
            Type.Literal('ENABLEMENT_STATE_UNSPECIFIED'),
            Type.Literal('ENABLED'),
            Type.Literal('DISABLED'),
          ],
          {
            description:
              'Output only. The effective state of enablement for the module at the given level of the hierarchy.',
            readOnly: true,
          },
        ),
      ),
      name: Type.Optional(
        Type.String({
          description:
            'Output only. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}"',
          readOnly: true,
        }),
      ),
    },
    {
      ref: 'GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModule',
      description:
        'An EffectiveSecurityHealthAnalyticsCustomModule is the representation of a Security Health Analytics custom module at a specified level of the resource hierarchy: organization, folder, or project. If a custom module is inherited from a parent organization or folder, the value of the `enablementState` property in EffectiveSecurityHealthAnalyticsCustomModule is set to the value that is effective in the parent, instead of `INHERITED`. For example, if the module is enabled in a parent organization or folder, the effective enablement_state for the module in all child folders or projects is also `enabled`. EffectiveSecurityHealthAnalyticsCustomModule is read-only.',
    },
  )

export type GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModule = Static<
  typeof GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema
>

export const GoogleCloudSecuritycenterV1MuteConfigSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time at which the mute config was created. This field is set by the server and will be ignored if provided on config creation.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(Type.String({ description: 'A description of the mute config.' })),
    displayName: Type.Optional(
      Type.String({ description: 'The human readable name to be displayed for the mute config.' }),
    ),
    filter: Type.Optional(
      Type.String({
        description:
          'Required. An expression that defines the filter to apply across create/update events of findings. While creating a filter string, be mindful of the scope in which the mute configuration is being created. E.g., If a filter contains project = X but is created under the project = Y scope, it might not match any findings. The following field and operator combinations are supported: * severity: `=`, `:` * category: `=`, `:` * resource.name: `=`, `:` * resource.project_name: `=`, `:` * resource.project_display_name: `=`, `:` * resource.folders.resource_folder: `=`, `:` * resource.parent_name: `=`, `:` * resource.parent_display_name: `=`, `:` * resource.type: `=`, `:` * finding_class: `=`, `:` * indicator.ip_addresses: `=`, `:` * indicator.domains: `=`, `:`',
      }),
    ),
    mostRecentEditor: Type.Optional(
      Type.String({
        description:
          'Output only. Email address of the user who last edited the mute config. This field is set by the server and will be ignored if provided on config creation or update.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This field will be ignored if provided on config creation. Format "organizations/{organization}/muteConfigs/{mute_config}" "folders/{folder}/muteConfigs/{mute_config}" "projects/{project}/muteConfigs/{mute_config}"',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. The most recent time at which the mute config was updated. This field is set by the server and will be ignored if provided on config creation or update.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1MuteConfig',
    description:
      'A mute config is a Cloud SCC resource that contains the configuration to mute create/update events of findings.',
  },
)

export type GoogleCloudSecuritycenterV1MuteConfig = Static<
  typeof GoogleCloudSecuritycenterV1MuteConfigSchema
>

export const GoogleCloudSecuritycenterV1ResourceSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The human readable name of the resource.' }),
    ),
    folders: Type.Optional(
      Type.Array(FolderSchema, {
        description:
          'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      }),
    ),
    parent: Type.Optional(
      Type.String({ description: "The full resource name of resource's parent." }),
    ),
    parentDisplayName: Type.Optional(
      Type.String({ description: "The human readable name of resource's parent." }),
    ),
    project: Type.Optional(
      Type.String({
        description: 'The full resource name of project that the resource belongs to.',
      }),
    ),
    projectDisplayName: Type.Optional(
      Type.String({ description: 'The project ID that the resource belongs to.' }),
    ),
    type: Type.Optional(Type.String({ description: 'The full resource type of the resource.' })),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1Resource',
    description: 'Information related to the Google Cloud resource.',
  },
)

export type GoogleCloudSecuritycenterV1Resource = Static<
  typeof GoogleCloudSecuritycenterV1ResourceSchema
>

export const GoogleCloudSecuritycenterV1NotificationMessageSchema = Type.Object(
  {
    finding: Type.Optional(FindingSchema),
    notificationConfigName: Type.Optional(
      Type.String({
        description: 'Name of the notification config that generated current notification.',
      }),
    ),
    resource: Type.Optional(GoogleCloudSecuritycenterV1ResourceSchema),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1NotificationMessage',
    description: "Cloud SCC's Notification",
  },
)

export type GoogleCloudSecuritycenterV1NotificationMessage = Static<
  typeof GoogleCloudSecuritycenterV1NotificationMessageSchema
>

export const GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({ description: 'The duration between asset discovery run start and end' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('COMPLETED'),
          Type.Literal('SUPERSEDED'),
          Type.Literal('TERMINATED'),
        ],
        { description: 'The state of an asset discovery run.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1RunAssetDiscoveryResponse',
    description: 'Response of asset discovery run',
  },
)

export type GoogleCloudSecuritycenterV1RunAssetDiscoveryResponse = Static<
  typeof GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema
>

export const GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema = Type.Object(
  {
    ancestorModule: Type.Optional(
      Type.String({
        description:
          'Output only. If empty, indicates that the custom module was created in the organization, folder, or project in which you are viewing the custom module. Otherwise, `ancestor_module` specifies the organization or folder from which the custom module is inherited.',
        readOnly: true,
      }),
    ),
    customConfig: Type.Optional(GoogleCloudSecuritycenterV1CustomConfigSchema),
    displayName: Type.Optional(
      Type.String({
        description:
          'The display name of the Security Health Analytics custom module. This display name becomes the finding category for all findings that are returned by this custom module. The display name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
      }),
    ),
    enablementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENABLEMENT_STATE_UNSPECIFIED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
          Type.Literal('INHERITED'),
        ],
        { description: 'The enablement state of the custom module.' },
      ),
    ),
    lastEditor: Type.Optional(
      Type.String({
        description: 'Output only. The editor that last updated the custom module.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/customModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/customModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/customModules/{customModule}" The id {customModule} is server-generated and is not user settable. It will be a numeric id containing 1-20 digits.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the custom module was last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModule',
    description:
      'Represents an instance of a Security Health Analytics custom module, including its full module name, display name, enablement state, and last updated time. You can create a custom module at the organization, folder, or project level. Custom modules that you create at the organization or folder level are inherited by the child folders and projects.',
  },
)

export type GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModule = Static<
  typeof GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema
>

export const GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({ description: 'The duration between asset discovery run start and end' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('COMPLETED'),
          Type.Literal('SUPERSEDED'),
          Type.Literal('TERMINATED'),
        ],
        { description: 'The state of an asset discovery run.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponse',
    description: 'Response of asset discovery run',
  },
)

export type GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponse = Static<
  typeof GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema
>

export const GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema = Type.Object(
  {
    canonicalName: Type.Optional(
      Type.String({
        description:
          'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
      }),
    ),
    marks: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1p1beta1SecurityMarks',
    description:
      'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
  },
)

export type GoogleCloudSecuritycenterV1p1beta1SecurityMarks = Static<
  typeof GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema
>

export const GoogleCloudSecuritycenterV1p1beta1FindingSchema = Type.Object(
  {
    canonicalName: Type.Optional(
      Type.String({
        description:
          'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'The time at which the finding was created in Security Command Center.',
      }),
    ),
    eventTime: Type.Optional(
      Type.String({
        description:
          'The time at which the event took place, or when an update to the finding occurred. For example, if the finding represents an open firewall it would capture the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding were to be resolved afterward, this time would reflect when the finding was resolved. Must not be set to a value greater than the current timestamp.',
      }),
    ),
    externalUri: Type.Optional(
      Type.String({
        description:
          'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The relative resource name of this finding. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}"',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description:
          'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
      }),
    ),
    resourceName: Type.Optional(
      Type.String({
        description:
          'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
      }),
    ),
    securityMarks: Type.Optional(GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema),
    severity: Type.Optional(
      Type.Union(
        [
          Type.Literal('SEVERITY_UNSPECIFIED'),
          Type.Literal('CRITICAL'),
          Type.Literal('HIGH'),
          Type.Literal('MEDIUM'),
          Type.Literal('LOW'),
        ],
        {
          description:
            'The severity of the finding. This field is managed by the source that writes the finding.',
        },
      ),
    ),
    sourceProperties: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
        { description: 'The state of the finding.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1p1beta1Finding',
    description:
      'Security Command Center finding. A finding is a record of assessment data (security, risk, health or privacy) ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, an XSS vulnerability in an App Engine application is a finding.',
  },
)

export type GoogleCloudSecuritycenterV1p1beta1Finding = Static<
  typeof GoogleCloudSecuritycenterV1p1beta1FindingSchema
>

export const GoogleCloudSecuritycenterV1p1beta1FolderSchema = Type.Object(
  {
    resourceFolder: Type.Optional(
      Type.String({
        description:
          'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      }),
    ),
    resourceFolderDisplayName: Type.Optional(
      Type.String({ description: 'The user defined display name for this folder.' }),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1p1beta1Folder',
    description: 'Message that contains the resource name and display name of a folder resource.',
  },
)

export type GoogleCloudSecuritycenterV1p1beta1Folder = Static<
  typeof GoogleCloudSecuritycenterV1p1beta1FolderSchema
>

export const GoogleCloudSecuritycenterV1p1beta1ResourceSchema = Type.Object(
  {
    folders: Type.Optional(
      Type.Array(GoogleCloudSecuritycenterV1p1beta1FolderSchema, {
        description:
          'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
      }),
    ),
    parent: Type.Optional(
      Type.String({ description: "The full resource name of resource's parent." }),
    ),
    parentDisplayName: Type.Optional(
      Type.String({ description: "The human readable name of resource's parent." }),
    ),
    project: Type.Optional(
      Type.String({
        description: 'The full resource name of project that the resource belongs to.',
      }),
    ),
    projectDisplayName: Type.Optional(
      Type.String({ description: 'The project id that the resource belongs to.' }),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1p1beta1Resource',
    description: 'Information related to the Google Cloud resource.',
  },
)

export type GoogleCloudSecuritycenterV1p1beta1Resource = Static<
  typeof GoogleCloudSecuritycenterV1p1beta1ResourceSchema
>

export const GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema = Type.Object(
  {
    finding: Type.Optional(GoogleCloudSecuritycenterV1p1beta1FindingSchema),
    notificationConfigName: Type.Optional(
      Type.String({
        description: 'Name of the notification config that generated current notification.',
      }),
    ),
    resource: Type.Optional(GoogleCloudSecuritycenterV1p1beta1ResourceSchema),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1p1beta1NotificationMessage',
    description: "Security Command Center's Notification",
  },
)

export type GoogleCloudSecuritycenterV1p1beta1NotificationMessage = Static<
  typeof GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema
>

export const GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({ description: 'The duration between asset discovery run start and end' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('COMPLETED'),
          Type.Literal('SUPERSEDED'),
          Type.Literal('TERMINATED'),
        ],
        { description: 'The state of an asset discovery run.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponse',
    description: 'Response of asset discovery run',
  },
)

export type GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponse = Static<
  typeof GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema
>

export const OnboardingStateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the OnboardingState. Format: organizations/{organization}/onboardingState Format: folders/{folder}/onboardingState Format: projects/{project}/onboardingState',
      }),
    ),
    onboardingLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('ONBOARDING_LEVEL_UNSPECIFIED'),
          Type.Literal('ONBOARDING_LEVEL_PROJECT'),
          Type.Literal('ONBOARDING_LEVEL_ORGANIZATION'),
        ],
        {
          description:
            "Describes the level a given organization, folder, or project is onboarded with SCC. If the resource wasn't onboarded, NOT_FOUND would have been thrown.",
        },
      ),
    ),
  },
  {
    ref: 'OnboardingState',
    description: 'Resource capturing onboarding information for a given CRM resource.',
  },
)

export type OnboardingState = Static<typeof OnboardingStateSchema>

export const RapidVulnerabilityDetectionSettingsSchema = Type.Object(
  {
    modules: Type.Optional(
      Type.Record(Type.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the RapidVulnerabilityDetectionSettings. Formats: * organizations/{organization}/rapidVulnerabilityDetectionSettings * folders/{folder}/rapidVulnerabilityDetectionSettings * projects/{project}/rapidVulnerabilityDetectionSettings',
      }),
    ),
    serviceEnablementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENABLEMENT_STATE_UNSPECIFIED'),
          Type.Literal('INHERITED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
        ],
        {
          description:
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'RapidVulnerabilityDetectionSettings',
    description: 'Resource capturing the settings for the Rapid Vulnerability Detection service.',
  },
)

export type RapidVulnerabilityDetectionSettings = Static<
  typeof RapidVulnerabilityDetectionSettingsSchema
>

export const SecurityCenterSettingsSchema = Type.Object(
  {
    logSinkProject: Type.Optional(
      Type.String({
        description:
          'The resource name of the project to send logs to. This project must be part of the organization this resource resides in. The format is `projects/{project_id}`. An empty value disables logging. This value is only referenced by services that support log sink. Please refer to the documentation for an updated list of compatible services. This may only be specified for organization level onboarding.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the SecurityCenterSettings. Format: organizations/{organization}/securityCenterSettings Format: folders/{folder}/securityCenterSettings Format: projects/{project}/securityCenterSettings',
      }),
    ),
    onboardingTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp of when the customer organization was onboarded to SCC.',
        readOnly: true,
      }),
    ),
    orgServiceAccount: Type.Optional(
      Type.String({
        description:
          'Output only. The organization level service account to be used for security center components.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SecurityCenterSettings',
    description: 'Resource capturing the settings for Security Center.',
  },
)

export type SecurityCenterSettings = Static<typeof SecurityCenterSettingsSchema>

export const SecurityHealthAnalyticsSettingsSchema = Type.Object(
  {
    modules: Type.Optional(
      Type.Record(Type.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the SecurityHealthAnalyticsSettings. Formats: * organizations/{organization}/securityHealthAnalyticsSettings * folders/{folder}/securityHealthAnalyticsSettings * projects/{project}/securityHealthAnalyticsSettings',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Output only. The service account used by Security Health Analytics detectors.',
        readOnly: true,
      }),
    ),
    serviceEnablementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENABLEMENT_STATE_UNSPECIFIED'),
          Type.Literal('INHERITED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
        ],
        {
          description:
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'SecurityHealthAnalyticsSettings',
    description: 'Resource capturing the settings for the Security Health Analytics service.',
  },
)

export type SecurityHealthAnalyticsSettings = Static<typeof SecurityHealthAnalyticsSettingsSchema>

export const SubscriptionSchema = Type.Object(
  {
    details: Type.Optional(DetailsSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the subscription. Format: organizations/{organization}/subscription',
      }),
    ),
    tier: Type.Optional(
      Type.Union(
        [Type.Literal('TIER_UNSPECIFIED'), Type.Literal('STANDARD'), Type.Literal('PREMIUM')],
        { description: 'The tier of SCC features this organization currently has access to.' },
      ),
    ),
  },
  {
    ref: 'Subscription',
    description: "Resource capturing the state of an organization's subscription.",
  },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const VirtualMachineThreatDetectionSettingsSchema = Type.Object(
  {
    modules: Type.Optional(
      Type.Record(Type.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the VirtualMachineThreatDetectionSettings. Formats: * organizations/{organization}/virtualMachineThreatDetectionSettings * folders/{folder}/virtualMachineThreatDetectionSettings * projects/{project}/virtualMachineThreatDetectionSettings',
      }),
    ),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Output only. The service account used by Virtual Machine Threat Detection detectors.',
        readOnly: true,
      }),
    ),
    serviceEnablementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENABLEMENT_STATE_UNSPECIFIED'),
          Type.Literal('INHERITED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
        ],
        {
          description:
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'VirtualMachineThreatDetectionSettings',
    description:
      'Resource capturing the settings for the Virtual Machine Threat Detection service.',
  },
)

export type VirtualMachineThreatDetectionSettings = Static<
  typeof VirtualMachineThreatDetectionSettingsSchema
>

export const WebSecurityScannerSettingsSchema = Type.Object(
  {
    modules: Type.Optional(
      Type.Record(Type.String(), ConfigSchema, {
        description:
          "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the WebSecurityScannerSettings. Formats: * organizations/{organization}/webSecurityScannerSettings * folders/{folder}/webSecurityScannerSettings * projects/{project}/webSecurityScannerSettings',
      }),
    ),
    serviceEnablementState: Type.Optional(
      Type.Union(
        [
          Type.Literal('ENABLEMENT_STATE_UNSPECIFIED'),
          Type.Literal('INHERITED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
        ],
        {
          description:
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the settings were last updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'WebSecurityScannerSettings',
    description: 'Resource capturing the settings for the Web Security Scanner service.',
  },
)

export type WebSecurityScannerSettings = Static<typeof WebSecurityScannerSettingsSchema>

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
