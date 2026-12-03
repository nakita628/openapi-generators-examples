import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GeolocationSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ regionCode: v.pipe(v.string(), v.description('A CLDR.')) })),
    v.description('Represents a geographical location for a given access.'),
  ),
  v.metadata({ ref: 'Geolocation' }),
)

export type Geolocation = v.InferOutput<typeof GeolocationSchema>

export const ServiceAccountDelegationInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        principalEmail: v.pipe(v.string(), v.description('The email address of a Google account.')),
        principalSubject: v.pipe(
          v.string(),
          v.description(
            "A string representing the principal_subject associated with the identity. As compared to `principal_email`, supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format will be `principal://iam.googleapis.com/{identity pool name}/subjects/{subject}` except for some GKE identities (GKE_WORKLOAD, FREEFORM, GKE_HUB_WORKLOAD) that are still in the legacy format `serviceAccount:{identity pool name}[{subject}]`",
          ),
        ),
      }),
    ),
    v.description('Identity delegation history of an authenticated service account.'),
  ),
  v.metadata({ ref: 'ServiceAccountDelegationInfo' }),
)

export type ServiceAccountDelegationInfo = v.InferOutput<typeof ServiceAccountDelegationInfoSchema>

export const AccessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        callerIp: v.pipe(v.string(), v.description('Caller\'s IP address, such as "1.1.1.1".')),
        callerIpGeo: v.pipe(
          GeolocationSchema,
          v.description("The caller IP's geolocation, which identifies where the call came from."),
        ),
        methodName: v.pipe(
          v.string(),
          v.description('The method that the service account called, e.g. "SetIamPolicy".'),
        ),
        principalEmail: v.pipe(
          v.string(),
          v.description(
            'Associated email, such as "foo@google.com". The email address of the authenticated user or a service account acting on behalf of a third party principal making the request. For third party identity callers, the `principal_subject` field is populated instead of this field. For privacy reasons, the principal email address is sometimes redacted. For more information, see [Caller identities in audit logs](https://cloud.google.com/logging/docs/audit#user-id).',
          ),
        ),
        principalSubject: v.pipe(
          v.string(),
          v.description(
            "A string that represents the principal_subject that is associated with the identity. Unlike `principal_email`, `principal_subject` supports principals that aren't associated with email addresses, such as third party principals. For most identities, the format is `principal://iam.googleapis.com/{identity pool name}/subject/{subject}`. Some GKE identities, such as GKE_WORKLOAD, FREEFORM, and GKE_HUB_WORKLOAD, still use the legacy format `serviceAccount:{identity pool name}[{subject}]`.",
          ),
        ),
        serviceAccountDelegationInfo: v.pipe(
          v.array(ServiceAccountDelegationInfoSchema),
          v.description(
            'The identity delegation history of an authenticated service account that made the request. The `serviceAccountDelegationInfo[]` object contains information about the real authorities that try to access Google Cloud resources by delegating on a service account. When multiple authorities are present, they are guaranteed to be sorted based on the original ordering of the identity delegation events.',
          ),
        ),
        serviceAccountKeyName: v.pipe(
          v.string(),
          v.description(
            'The name of the service account key that was used to create or exchange credentials when authenticating the service account that made the request. This is a scheme-less URI full resource name. For example: "//iam.googleapis.com/projects/{PROJECT_ID}/serviceAccounts/{ACCOUNT}/keys/{key}". ',
          ),
        ),
        serviceName: v.pipe(
          v.string(),
          v.description(
            'This is the API service that the service account made a call to, e.g. "iam.googleapis.com"',
          ),
        ),
        userAgentFamily: v.pipe(
          v.string(),
          v.description(
            'Type of user agent associated with the finding. For example, an operating system shell or an embedded or standalone application.',
          ),
        ),
        userName: v.pipe(
          v.string(),
          v.description(
            'A string that represents a username. The username provided depends on the type of the finding and is likely not an IAM principal. For example, this can be a system username if the finding is related to a virtual machine, or it can be an application login username.',
          ),
        ),
      }),
    ),
    v.description('Represents an access event.'),
  ),
  v.metadata({ ref: 'Access' }),
)

export type Access = v.InferOutput<typeof AccessSchema>

export const AccessReviewSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        group: v.pipe(
          v.string(),
          v.description('Group is the API Group of the Resource. "*" means all.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name is the name of the resource being requested. Empty means all.'),
        ),
        ns: v.pipe(
          v.string(),
          v.description(
            'Namespace of the action being requested. Currently, there is no distinction between no namespace and all namespaces. Both are represented by "" (empty).',
          ),
        ),
        resource: v.pipe(
          v.string(),
          v.description('Resource is the optional resource type requested. "*" means all.'),
        ),
        subresource: v.pipe(
          v.string(),
          v.description('Subresource is the optional subresource type.'),
        ),
        verb: v.pipe(
          v.string(),
          v.description(
            'Verb is a Kubernetes resource API verb, like: get, list, watch, create, update, delete, proxy. "*" means all.',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description('Version is the API Version of the Resource. "*" means all.'),
        ),
      }),
    ),
    v.description(
      'Conveys information about a Kubernetes access review (e.g. kubectl auth can-i ...) that was involved in a finding.',
    ),
  ),
  v.metadata({ ref: 'AccessReview' }),
)

export type AccessReview = v.InferOutput<typeof AccessReviewSchema>

export const CloudDlpDataProfileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataProfile: v.pipe(
          v.string(),
          v.description(
            'Name of the data profile, for example, `projects/123/locations/europe/tableProfiles/8383929`.',
          ),
        ),
      }),
    ),
    v.description(
      'The [data profile](https://cloud.google.com/dlp/docs/data-profiles) associated with the finding.',
    ),
  ),
  v.metadata({ ref: 'CloudDlpDataProfile' }),
)

export type CloudDlpDataProfile = v.InferOutput<typeof CloudDlpDataProfileSchema>

export const CloudDlpInspectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fullScan: v.pipe(
          v.boolean(),
          v.description('Whether Cloud DLP scanned the complete resource or a sampled subset.'),
        ),
        infoType: v.pipe(
          v.string(),
          v.description(
            'The [type of information](https://cloud.google.com/dlp/docs/infotypes-reference) found, for example, `EMAIL_ADDRESS` or `STREET_ADDRESS`.',
          ),
        ),
        infoTypeCount: v.pipe(
          v.string(),
          v.description(
            'The number of times Cloud DLP found this infoType within this job and resource.',
          ),
        ),
        inspectJob: v.pipe(
          v.string(),
          v.description(
            'Name of the inspection job, for example, `projects/123/locations/europe/dlpJobs/i-8383929`.',
          ),
        ),
      }),
    ),
    v.description(
      'Details about the Cloud Data Loss Prevention (Cloud DLP) [inspection job](https://cloud.google.com/dlp/docs/concepts-job-triggers) that produced the finding.',
    ),
  ),
  v.metadata({ ref: 'CloudDlpInspection' }),
)

export type CloudDlpInspection = v.InferOutput<typeof CloudDlpInspectionSchema>

export const ComplianceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ids: v.pipe(
          v.array(v.string()),
          v.description('Policies within the standard/benchmark e.g. A.12.4.1'),
        ),
        standard: v.pipe(
          v.string(),
          v.description(
            'Refers to industry wide standards or benchmarks e.g. "cis", "pci", "owasp", etc.',
          ),
        ),
        version: v.pipe(v.string(), v.description('Version of the standard/benchmark e.g. 1.1')),
      }),
    ),
    v.description(
      'Contains compliance information about a security standard indicating unmet recommendations.',
    ),
  ),
  v.metadata({ ref: 'Compliance' }),
)

export type Compliance = v.InferOutput<typeof ComplianceSchema>

export const ConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        moduleEnablementState: v.pipe(
          v.picklist(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']),
          v.description(
            'The state of enablement for the module at its level of the resource hierarchy.',
          ),
        ),
        value: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'The configuration value for the module. The absence of this field implies its inheritance from the parent.',
          ),
        ),
      }),
    ),
    v.description('Configuration of a module.'),
  ),
  v.metadata({ ref: 'Config' }),
)

export type Config = v.InferOutput<typeof ConfigSchema>

export const ConnectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationIp: v.pipe(
          v.string(),
          v.description(
            'Destination IP address. Not present for sockets that are listening and not connected.',
          ),
        ),
        destinationPort: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Destination port. Not present for sockets that are listening and not connected.',
          ),
        ),
        protocol: v.pipe(
          v.picklist(['PROTOCOL_UNSPECIFIED', 'ICMP', 'TCP', 'UDP', 'GRE', 'ESP']),
          v.description('IANA Internet Protocol Number such as TCP(6) and UDP(17).'),
        ),
        sourceIp: v.pipe(v.string(), v.description('Source IP address.')),
        sourcePort: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Source port.'),
        ),
      }),
    ),
    v.description('Contains information about the IP connection associated with the finding.'),
  ),
  v.metadata({ ref: 'Connection' }),
)

export type Connection = v.InferOutput<typeof ConnectionSchema>

export const ContactSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(
          v.string(),
          v.description('An email address. For example, "`person123@company.com`".'),
        ),
      }),
    ),
    v.description('The email address of a contact.'),
  ),
  v.metadata({ ref: 'Contact' }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const ContactDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ contacts: v.pipe(v.array(ContactSchema), v.description('A list of contacts')) }),
    ),
    v.description('The details pertaining to specific contacts'),
  ),
  v.metadata({ ref: 'ContactDetails' }),
)

export type ContactDetails = v.InferOutput<typeof ContactDetailsSchema>

export const LabelSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Label name.')),
        value: v.pipe(v.string(), v.description('Label value.')),
      }),
    ),
    v.description(
      'Label represents a generic name=value label. Label has separate name and value fields to support filtering with contains().',
    ),
  ),
  v.metadata({ ref: 'Label' }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const ContainerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        imageId: v.pipe(
          v.string(),
          v.description(
            'Optional container image id, when provided by the container runtime. Uniquely identifies the container image launched using a container image digest.',
          ),
        ),
        labels: v.pipe(
          v.array(LabelSchema),
          v.description('Container labels, as provided by the container runtime.'),
        ),
        name: v.pipe(v.string(), v.description('Container name.')),
        uri: v.pipe(
          v.string(),
          v.description(
            'Container image URI provided when configuring a pod/container. May identify a container image version using mutable tags.',
          ),
        ),
      }),
    ),
    v.description('Container associated with the finding.'),
  ),
  v.metadata({ ref: 'Container' }),
)

export type Container = v.InferOutput<typeof ContainerSchema>

export const ContainerThreatDetectionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        modules: v.pipe(
          v.record(v.string(), ConfigSchema),
          v.description(
            "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the ContainerThreatDetectionSettings. Formats: * organizations/{organization}/containerThreatDetectionSettings * folders/{folder}/containerThreatDetectionSettings * projects/{project}/containerThreatDetectionSettings * projects/{project}/locations/{location}/clusters/{cluster}/containerThreatDetectionSettings',
          ),
        ),
        serviceAccount: v.pipe(
          v.string(),
          v.description(
            'Output only. The service account used by Container Threat Detection for scanning. Service accounts are scoped at the project level meaning this field will be empty at any level above a project.',
          ),
          v.metadata({ readOnly: true }),
        ),
        serviceEnablementState: v.pipe(
          v.picklist(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']),
          v.description(
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time the settings were last updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Resource capturing the settings for the Container Threat Detection service.'),
  ),
  v.metadata({ ref: 'ContainerThreatDetectionSettings' }),
)

export type ContainerThreatDetectionSettings = v.InferOutput<
  typeof ContainerThreatDetectionSettingsSchema
>

export const Cvssv3Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attackComplexity: v.pipe(
          v.picklist([
            'ATTACK_COMPLEXITY_UNSPECIFIED',
            'ATTACK_COMPLEXITY_LOW',
            'ATTACK_COMPLEXITY_HIGH',
          ]),
          v.description(
            "This metric describes the conditions beyond the attacker's control that must exist in order to exploit the vulnerability.",
          ),
        ),
        attackVector: v.pipe(
          v.picklist([
            'ATTACK_VECTOR_UNSPECIFIED',
            'ATTACK_VECTOR_NETWORK',
            'ATTACK_VECTOR_ADJACENT',
            'ATTACK_VECTOR_LOCAL',
            'ATTACK_VECTOR_PHYSICAL',
          ]),
          v.description(
            'Base Metrics Represents the intrinsic characteristics of a vulnerability that are constant over time and across user environments. This metric reflects the context by which vulnerability exploitation is possible.',
          ),
        ),
        availabilityImpact: v.pipe(
          v.picklist(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE']),
          v.description(
            'This metric measures the impact to the availability of the impacted component resulting from a successfully exploited vulnerability.',
          ),
        ),
        baseScore: v.pipe(
          v.number(),
          v.description('The base score is a function of the base metric scores.'),
        ),
        confidentialityImpact: v.pipe(
          v.picklist(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE']),
          v.description(
            'This metric measures the impact to the confidentiality of the information resources managed by a software component due to a successfully exploited vulnerability.',
          ),
        ),
        integrityImpact: v.pipe(
          v.picklist(['IMPACT_UNSPECIFIED', 'IMPACT_HIGH', 'IMPACT_LOW', 'IMPACT_NONE']),
          v.description(
            'This metric measures the impact to integrity of a successfully exploited vulnerability.',
          ),
        ),
        privilegesRequired: v.pipe(
          v.picklist([
            'PRIVILEGES_REQUIRED_UNSPECIFIED',
            'PRIVILEGES_REQUIRED_NONE',
            'PRIVILEGES_REQUIRED_LOW',
            'PRIVILEGES_REQUIRED_HIGH',
          ]),
          v.description(
            'This metric describes the level of privileges an attacker must possess before successfully exploiting the vulnerability.',
          ),
        ),
        scope: v.pipe(
          v.picklist(['SCOPE_UNSPECIFIED', 'SCOPE_UNCHANGED', 'SCOPE_CHANGED']),
          v.description(
            'The Scope metric captures whether a vulnerability in one vulnerable component impacts resources in components beyond its security scope.',
          ),
        ),
        userInteraction: v.pipe(
          v.picklist([
            'USER_INTERACTION_UNSPECIFIED',
            'USER_INTERACTION_NONE',
            'USER_INTERACTION_REQUIRED',
          ]),
          v.description(
            'This metric captures the requirement for a human user, other than the attacker, to participate in the successful compromise of the vulnerable component.',
          ),
        ),
      }),
    ),
    v.description('Common Vulnerability Scoring System version 3.'),
  ),
  v.metadata({ ref: 'Cvssv3' }),
)

export type Cvssv3 = v.InferOutput<typeof Cvssv3Schema>

export const ReferenceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        source: v.pipe(v.string(), v.description('Source of the reference e.g. NVD')),
        uri: v.pipe(
          v.string(),
          v.description(
            'Uri for the mentioned source e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527.',
          ),
        ),
      }),
    ),
    v.description('Additional Links'),
  ),
  v.metadata({ ref: 'Reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const CveSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cvssv3: v.pipe(
          Cvssv3Schema,
          v.description(
            'Describe Common Vulnerability Scoring System specified at https://www.first.org/cvss/v3.1/specification-document',
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier for the vulnerability. e.g. CVE-2021-34527'),
        ),
        references: v.pipe(
          v.array(ReferenceSchema),
          v.description(
            'Additional information about the CVE. e.g. https://cve.mitre.org/cgi-bin/cvename.cgi?name=CVE-2021-34527',
          ),
        ),
        upstreamFixAvailable: v.pipe(
          v.boolean(),
          v.description('Whether upstream fix is available for the CVE.'),
        ),
      }),
    ),
    v.description(
      'CVE stands for Common Vulnerabilities and Exposures. More information: https://cve.mitre.org',
    ),
  ),
  v.metadata({ ref: 'Cve' }),
)

export type Cve = v.InferOutput<typeof CveSchema>

export const DatabaseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(
          v.string(),
          v.description('The human readable name of the database the user connected to.'),
        ),
        grantees: v.pipe(
          v.array(v.string()),
          v.description(
            'The target usernames/roles/groups of a SQL privilege grant (not an IAM policy change).',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The full resource name of the database the user connected to, if it is supported by CAI. (https://google.aip.dev/122#full-resource-names)',
          ),
        ),
        query: v.pipe(
          v.string(),
          v.description('The SQL statement associated with the relevant access.'),
        ),
        userName: v.pipe(
          v.string(),
          v.description(
            'The username used to connect to the DB. This may not necessarily be an IAM principal, and has no required format.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents database access information, such as queries. A database may be a sub-resource of an instance (as in the case of CloudSQL instances or Cloud Spanner instances), or the database instance itself. Some database resources may not have the full resource name populated because these resource types are not yet supported by Cloud Asset Inventory (e.g. CloudSQL databases). In these cases only the display name will be provided.',
    ),
  ),
  v.metadata({ ref: 'Database' }),
)

export type Database = v.InferOutput<typeof DatabaseSchema>

export const DetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        endTime: v.pipe(v.string(), v.description('The time the subscription has or will end.')),
        startTime: v.pipe(
          v.string(),
          v.description('The time the subscription has or will start.'),
        ),
        type: v.pipe(
          v.picklist(['TYPE_UNSPECIFIED', 'STANDARD', 'TRIAL', 'ALPHA', 'DEMO', 'PAY_AS_YOU_GO']),
          v.description('The type of subscription'),
        ),
      }),
    ),
    v.description('Details of a subscription.'),
  ),
  v.metadata({ ref: 'Details' }),
)

export type Details = v.InferOutput<typeof DetailsSchema>

export const DetectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        binary: v.pipe(
          v.string(),
          v.description(
            'The name of the binary associated with the memory hash signature detection.',
          ),
        ),
        percentPagesMatched: v.pipe(
          v.number(),
          v.description('The percentage of memory page hashes in the signature that were matched.'),
        ),
      }),
    ),
    v.description('Memory hash detection contributing to the binary family match.'),
  ),
  v.metadata({ ref: 'Detection' }),
)

export type Detection = v.InferOutput<typeof DetectionSchema>

export const EnvironmentVariableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Environment variable name as a JSON encoded string.'),
        ),
        val: v.pipe(
          v.string(),
          v.description('Environment variable value as a JSON encoded string.'),
        ),
      }),
    ),
    v.description(
      'EnvironmentVariable is a name-value pair to store environment variables for Process.',
    ),
  ),
  v.metadata({ ref: 'EnvironmentVariable' }),
)

export type EnvironmentVariable = v.InferOutput<typeof EnvironmentVariableSchema>

export const EventThreatDetectionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        modules: v.pipe(
          v.record(v.string(), ConfigSchema),
          v.description(
            "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the EventThreatDetectionSettings. Formats: * organizations/{organization}/eventThreatDetectionSettings * folders/{folder}/eventThreatDetectionSettings * projects/{project}/eventThreatDetectionSettings',
          ),
        ),
        serviceEnablementState: v.pipe(
          v.picklist(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']),
          v.description(
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time the settings were last updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Resource capturing the settings for the Event Threat Detection service.'),
  ),
  v.metadata({ ref: 'EventThreatDetectionSettings' }),
)

export type EventThreatDetectionSettings = v.InferOutput<typeof EventThreatDetectionSettingsSchema>

export const ExfilResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        components: v.pipe(
          v.array(v.string()),
          v.description(
            'Subcomponents of the asset that is exfiltrated - these could be URIs used during exfiltration, table names, databases, filenames, etc. For example, multiple tables may be exfiltrated from the same CloudSQL instance, or multiple files from the same Cloud Storage bucket.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description("Resource's URI (https://google.aip.dev/122#full-resource-names)"),
        ),
      }),
    ),
    v.description('Resource that has been exfiltrated or exfiltrated_to.'),
  ),
  v.metadata({ ref: 'ExfilResource' }),
)

export type ExfilResource = v.InferOutput<typeof ExfilResourceSchema>

export const ExfiltrationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sources: v.pipe(
          v.array(ExfilResourceSchema),
          v.description(
            'If there are multiple sources, then the data is considered "joined" between them. For instance, BigQuery can join multiple tables, and each table would be considered a source.',
          ),
        ),
        targets: v.pipe(
          v.array(ExfilResourceSchema),
          v.description(
            'If there are multiple targets, each target would get a complete copy of the "joined" source data.',
          ),
        ),
      }),
    ),
    v.description(
      'Exfiltration represents a data exfiltration attempt of one or more sources to one or more targets. Sources represent the source of data that is exfiltrated, and Targets represents the destination the data was copied to.',
    ),
  ),
  v.metadata({ ref: 'Exfiltration' }),
)

export type Exfiltration = v.InferOutput<typeof ExfiltrationSchema>

export const ExprSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(
            'Optional. Description of the expression. This is a longer text which describes the expression, e.g. when hovered over it in a UI.',
          ),
        ),
        expression: v.pipe(
          v.string(),
          v.description(
            'Textual representation of an expression in Common Expression Language syntax.',
          ),
        ),
        location: v.pipe(
          v.string(),
          v.description(
            'Optional. String indicating the location of the expression for error reporting, e.g. a file name and a position in the file.',
          ),
        ),
        title: v.pipe(
          v.string(),
          v.description(
            'Optional. Title for the expression, i.e. a short string describing its purpose. This can be used e.g. in UIs which allow to enter the expression.',
          ),
        ),
      }),
    ),
    v.description(
      'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
    ),
  ),
  v.metadata({ ref: 'Expr' }),
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const FileSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        contents: v.pipe(
          v.string(),
          v.description(
            'Prefix of the file contents as a JSON encoded string. (Currently only populated for Malicious Script Executed findings.)',
          ),
        ),
        hashedSize: v.pipe(
          v.string(),
          v.description(
            'The length in bytes of the file prefix that was hashed. If hashed_size == size, any hashes reported represent the entire file.',
          ),
        ),
        partiallyHashed: v.pipe(
          v.boolean(),
          v.description('True when the hash covers only a prefix of the file.'),
        ),
        path: v.pipe(
          v.string(),
          v.description('Absolute path of the file as a JSON encoded string.'),
        ),
        sha256: v.pipe(
          v.string(),
          v.description(
            'SHA256 hash of the first hashed_size bytes of the file encoded as a hex string. If hashed_size == size, sha256 represents the SHA256 hash of the entire file.',
          ),
        ),
        size: v.pipe(v.string(), v.description('Size of the file in bytes.')),
      }),
    ),
    v.description(
      'File information about the related binary/library used by an executable, or the script used by a script interpreter',
    ),
  ),
  v.metadata({ ref: 'File' }),
)

export type File = v.InferOutput<typeof FileSchema>

export const GoogleCloudSecuritycenterV1ExternalSystemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        assignees: v.pipe(
          v.array(v.string()),
          v.description('References primary/secondary etc assignees in the external system.'),
        ),
        externalSystemUpdateTime: v.pipe(
          v.string(),
          v.description(
            "The most recent time when the corresponding finding's ticket/tracker was updated in the external system.",
          ),
        ),
        externalUid: v.pipe(
          v.string(),
          v.description(
            "Identifier that's used to track the given finding in the external system.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Full resource name of the external system, for example: "organizations/1234/sources/5678/findings/123456/externalSystems/jira", "folders/1234/sources/5678/findings/123456/externalSystems/jira", "projects/1234/sources/5678/findings/123456/externalSystems/jira"',
          ),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            "Most recent status of the corresponding finding's ticket/tracker in the external system.",
          ),
        ),
      }),
    ),
    v.description('Representation of third party SIEM/SOAR fields within SCC.'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1ExternalSystem' }),
)

export type GoogleCloudSecuritycenterV1ExternalSystem = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1ExternalSystemSchema
>

export const IamBindingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          v.picklist(['ACTION_UNSPECIFIED', 'ADD', 'REMOVE']),
          v.description('The action that was performed on a Binding.'),
        ),
        member: v.pipe(
          v.string(),
          v.description(
            'A single identity requesting access for a Cloud Platform resource, e.g. "foo@google.com".',
          ),
        ),
        role: v.pipe(
          v.string(),
          v.description(
            'Role that is assigned to "members". For example, "roles/viewer", "roles/editor", or "roles/owner".',
          ),
        ),
      }),
    ),
    v.description(
      "Represents a particular IAM binding, which captures a member's role addition, removal, or state.",
    ),
  ),
  v.metadata({ ref: 'IamBinding' }),
)

export type IamBinding = v.InferOutput<typeof IamBindingSchema>

export const MemoryHashSignatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        binaryFamily: v.pipe(v.string(), v.description('The binary family.')),
        detections: v.pipe(
          v.array(DetectionSchema),
          v.description(
            'The list of memory hash detections contributing to the binary family match.',
          ),
        ),
      }),
    ),
    v.description('A signature corresponding to memory page hashes.'),
  ),
  v.metadata({ ref: 'MemoryHashSignature' }),
)

export type MemoryHashSignature = v.InferOutput<typeof MemoryHashSignatureSchema>

export const YaraRuleSignatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ yaraRule: v.pipe(v.string(), v.description('The name of the YARA rule.')) }),
    ),
    v.description('A signature corresponding to a YARA rule.'),
  ),
  v.metadata({ ref: 'YaraRuleSignature' }),
)

export type YaraRuleSignature = v.InferOutput<typeof YaraRuleSignatureSchema>

export const ProcessSignatureSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        memoryHashSignature: v.pipe(
          MemoryHashSignatureSchema,
          v.description('Signature indicating that a binary family was matched.'),
        ),
        yaraRuleSignature: v.pipe(
          YaraRuleSignatureSchema,
          v.description('Signature indicating that a YARA rule was matched.'),
        ),
      }),
    ),
    v.description('Indicates what signature matched this process.'),
  ),
  v.metadata({ ref: 'ProcessSignature' }),
)

export type ProcessSignature = v.InferOutput<typeof ProcessSignatureSchema>

export const IndicatorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        domains: v.pipe(
          v.array(v.string()),
          v.description('List of domains associated to the Finding.'),
        ),
        ipAddresses: v.pipe(
          v.array(v.string()),
          v.description('The list of IP addresses that are associated with the finding.'),
        ),
        signatures: v.pipe(
          v.array(ProcessSignatureSchema),
          v.description(
            'The list of matched signatures indicating that the given process is present in the environment.',
          ),
        ),
        uris: v.pipe(
          v.array(v.string()),
          v.description('The list of URIs associated to the Findings.'),
        ),
      }),
    ),
    v.description(
      "Represents what's commonly known as an _indicator of compromise_ (IoC) in computer forensics. This is an artifact observed on a network or in an operating system that, with high confidence, indicates a computer intrusion. For more information, see [Indicator of compromise](https://en.wikipedia.org/wiki/Indicator_of_compromise).",
    ),
  ),
  v.metadata({ ref: 'Indicator' }),
)

export type Indicator = v.InferOutput<typeof IndicatorSchema>

export const KernelRootkitSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Rootkit name when available.')),
        unexpectedCodeModification: v.pipe(
          v.boolean(),
          v.description('True when unexpected modifications of kernel code memory are present.'),
        ),
        unexpectedFtraceHandler: v.pipe(
          v.boolean(),
          v.description(
            'True when `ftrace` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
          ),
        ),
        unexpectedInterruptHandler: v.pipe(
          v.boolean(),
          v.description(
            'True when interrupt handlers that are are not in the expected kernel or module code regions are present.',
          ),
        ),
        unexpectedKernelCodePages: v.pipe(
          v.boolean(),
          v.description(
            'True when kernel code pages that are not in the expected kernel or module code regions are present.',
          ),
        ),
        unexpectedKprobeHandler: v.pipe(
          v.boolean(),
          v.description(
            'True when `kprobe` points are present with callbacks pointing to regions that are not in the expected kernel or module code range.',
          ),
        ),
        unexpectedProcessesInRunqueue: v.pipe(
          v.boolean(),
          v.description(
            'True when unexpected processes in the scheduler run queue are present. Such processes are in the run queue, but not in the process task list.',
          ),
        ),
        unexpectedReadOnlyDataModification: v.pipe(
          v.boolean(),
          v.description(
            'True when unexpected modifications of kernel read-only data memory are present.',
          ),
        ),
        unexpectedSystemCallHandler: v.pipe(
          v.boolean(),
          v.description(
            'True when system call handlers that are are not in the expected kernel or module code regions are present.',
          ),
        ),
      }),
    ),
    v.description('Kernel mode rootkit signatures.'),
  ),
  v.metadata({ ref: 'KernelRootkit' }),
)

export type KernelRootkit = v.InferOutput<typeof KernelRootkitSchema>

export const RoleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kind: v.pipe(
          v.picklist(['KIND_UNSPECIFIED', 'ROLE', 'CLUSTER_ROLE']),
          v.description('Role type.'),
        ),
        name: v.pipe(v.string(), v.description('Role name.')),
        ns: v.pipe(v.string(), v.description('Role namespace.')),
      }),
    ),
    v.description('Kubernetes Role or ClusterRole.'),
  ),
  v.metadata({ ref: 'Role' }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const SubjectSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        kind: v.pipe(
          v.picklist(['AUTH_TYPE_UNSPECIFIED', 'USER', 'SERVICEACCOUNT', 'GROUP']),
          v.description('Authentication type for subject.'),
        ),
        name: v.pipe(v.string(), v.description('Name for subject.')),
        ns: v.pipe(v.string(), v.description('Namespace for subject.')),
      }),
    ),
    v.description('Represents a Kubernetes Subject.'),
  ),
  v.metadata({ ref: 'Subject' }),
)

export type Subject = v.InferOutput<typeof SubjectSchema>

export const GoogleCloudSecuritycenterV1BindingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name for binding.')),
        ns: v.pipe(v.string(), v.description('Namespace for binding.')),
        role: v.pipe(
          RoleSchema,
          v.description('The Role or ClusterRole referenced by the binding.'),
        ),
        subjects: v.pipe(
          v.array(SubjectSchema),
          v.description(
            'Represents one or more subjects that are bound to the role. Not always available for PATCH requests.',
          ),
        ),
      }),
    ),
    v.description('Represents a Kubernetes RoleBinding or ClusterRoleBinding.'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1Binding' }),
)

export type GoogleCloudSecuritycenterV1Binding = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1BindingSchema
>

export const NodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Full Resource name of the Compute Engine VM running the cluster node.'),
        ),
      }),
    ),
    v.description('Kubernetes Nodes associated with the finding.'),
  ),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodePoolSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Kubernetes Node pool name.')),
        nodes: v.pipe(v.array(NodeSchema), v.description('Nodes associated with the finding.')),
      }),
    ),
    v.description('Provides GKE Node Pool information.'),
  ),
  v.metadata({ ref: 'NodePool' }),
)

export type NodePool = v.InferOutput<typeof NodePoolSchema>

export const PodSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        containers: v.pipe(
          v.array(ContainerSchema),
          v.description('Pod containers associated with this finding, if any.'),
        ),
        labels: v.pipe(
          v.array(LabelSchema),
          v.description(
            'Pod labels. For Kubernetes containers, these are applied to the container.',
          ),
        ),
        name: v.pipe(v.string(), v.description('Kubernetes Pod name.')),
        ns: v.pipe(v.string(), v.description('Kubernetes Pod namespace.')),
      }),
    ),
    v.description('Kubernetes Pod.'),
  ),
  v.metadata({ ref: 'Pod' }),
)

export type Pod = v.InferOutput<typeof PodSchema>

export const KubernetesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accessReviews: v.pipe(
          v.array(AccessReviewSchema),
          v.description(
            'Provides information on any Kubernetes access reviews (i.e. privilege checks) relevant to the finding.',
          ),
        ),
        bindings: v.pipe(
          v.array(GoogleCloudSecuritycenterV1BindingSchema),
          v.description(
            'Provides Kubernetes role binding information for findings that involve RoleBindings or ClusterRoleBindings.',
          ),
        ),
        nodePools: v.pipe(
          v.array(NodePoolSchema),
          v.description(
            'GKE Node Pools associated with the finding. This field will contain NodePool information for each Node, when it is available.',
          ),
        ),
        nodes: v.pipe(v.array(NodeSchema), v.description('Provides Kubernetes Node information.')),
        pods: v.pipe(
          v.array(PodSchema),
          v.description(
            'Kubernetes Pods associated with the finding. This field will contain Pod records for each container that is owned by a Pod.',
          ),
        ),
        roles: v.pipe(
          v.array(RoleSchema),
          v.description(
            'Provides Kubernetes role information for findings that involve Roles or ClusterRoles.',
          ),
        ),
      }),
    ),
    v.description('Kubernetes-related attributes.'),
  ),
  v.metadata({ ref: 'Kubernetes' }),
)

export type Kubernetes = v.InferOutput<typeof KubernetesSchema>

export const MitreAttackSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalTactics: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description('Additional MITRE ATT&CK tactics related to this finding, if any.'),
        ),
        additionalTechniques: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description(
            'Additional MITRE ATT&CK techniques related to this finding, if any, along with any of their respective parent techniques.',
          ),
        ),
        primaryTactic: v.pipe(
          v.picklist([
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
          v.description(
            'The MITRE ATT&CK tactic most closely represented by this finding, if any.',
          ),
        ),
        primaryTechniques: v.pipe(
          v.array(
            v.picklist([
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
          ),
          v.description(
            'The MITRE ATT&CK technique most closely represented by this finding, if any. primary_techniques is a repeated field because there are multiple levels of MITRE ATT&CK techniques. If the technique most closely represented by this finding is a sub-technique (e.g. `SCANNING_IP_BLOCKS`), both the sub-technique and its parent technique(s) will be listed (e.g. `SCANNING_IP_BLOCKS`, `ACTIVE_SCANNING`).',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description('The MITRE ATT&CK version referenced by the above fields. E.g. "8".'),
        ),
      }),
    ),
    v.description(
      'MITRE ATT&CK tactics and techniques related to this finding. See: https://attack.mitre.org',
    ),
  ),
  v.metadata({ ref: 'MitreAttack' }),
)

export type MitreAttack = v.InferOutput<typeof MitreAttackSchema>

export const ProcessSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        args: v.pipe(
          v.array(v.string()),
          v.description('Process arguments as JSON encoded strings.'),
        ),
        argumentsTruncated: v.pipe(v.boolean(), v.description('True if `args` is incomplete.')),
        binary: v.pipe(FileSchema, v.description('File information for the process executable.')),
        envVariables: v.pipe(
          v.array(EnvironmentVariableSchema),
          v.description('Process environment variables.'),
        ),
        envVariablesTruncated: v.pipe(
          v.boolean(),
          v.description('True if `env_variables` is incomplete.'),
        ),
        libraries: v.pipe(
          v.array(FileSchema),
          v.description('File information for libraries loaded by the process.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The process name visible in utilities like `top` and `ps`; it can be accessed via `/proc/[pid]/comm` and changed with `prctl(PR_SET_NAME)`.',
          ),
        ),
        parentPid: v.pipe(v.string(), v.description('The parent process id.')),
        pid: v.pipe(v.string(), v.description('The process id.')),
        script: v.pipe(
          FileSchema,
          v.description(
            'When the process represents the invocation of a script, `binary` provides information about the interpreter while `script` provides information about the script file provided to the interpreter.',
          ),
        ),
      }),
    ),
    v.description('Represents an operating system process.'),
  ),
  v.metadata({ ref: 'Process' }),
)

export type Process = v.InferOutput<typeof ProcessSchema>

export const SecurityMarksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        canonicalName: v.pipe(
          v.string(),
          v.description(
            'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
          ),
        ),
        marks: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
          ),
        ),
      }),
    ),
    v.description(
      'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
    ),
  ),
  v.metadata({ ref: 'SecurityMarks' }),
)

export type SecurityMarks = v.InferOutput<typeof SecurityMarksSchema>

export const VulnerabilitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cve: v.pipe(
          CveSchema,
          v.description(
            'CVE stands for Common Vulnerabilities and Exposures (https://cve.mitre.org/about/)',
          ),
        ),
      }),
    ),
    v.description('Refers to common vulnerability fields e.g. cve, cvss, cwe etc.'),
  ),
  v.metadata({ ref: 'Vulnerability' }),
)

export type Vulnerability = v.InferOutput<typeof VulnerabilitySchema>

export const FindingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        access: v.pipe(
          AccessSchema,
          v.description(
            'Access details associated with the finding, such as more information on the caller, which method was accessed, and from where.',
          ),
        ),
        canonicalName: v.pipe(
          v.string(),
          v.description(
            'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
          ),
        ),
        category: v.pipe(
          v.string(),
          v.description(
            'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
          ),
        ),
        cloudDlpDataProfile: v.pipe(
          CloudDlpDataProfileSchema,
          v.description('Cloud DLP data profile that is associated with the finding.'),
        ),
        cloudDlpInspection: v.pipe(
          CloudDlpInspectionSchema,
          v.description(
            'Cloud Data Loss Prevention (Cloud DLP) inspection results that are associated with the finding.',
          ),
        ),
        compliances: v.pipe(
          v.array(ComplianceSchema),
          v.description(
            'Contains compliance information for security standards associated to the finding.',
          ),
        ),
        connections: v.pipe(
          v.array(ConnectionSchema),
          v.description(
            'Contains information about the IP connection associated with the finding.',
          ),
        ),
        contacts: v.pipe(
          v.record(v.string(), ContactDetailsSchema),
          v.description(
            'Output only. Map containing the points of contact for the given finding. The key represents the type of contact, while the value contains a list of all the contacts that pertain. Please refer to: https://cloud.google.com/resource-manager/docs/managing-notification-contacts#notification-categories { "security": { "contacts": [ { "email": "person1@company.com" }, { "email": "person2@company.com" } ] } }',
          ),
          v.metadata({ readOnly: true }),
        ),
        containers: v.pipe(
          v.array(ContainerSchema),
          v.description(
            'Containers associated with the finding. This field provides information for both Kubernetes and non-Kubernetes containers.',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('The time at which the finding was created in Security Command Center.'),
        ),
        database: v.pipe(DatabaseSchema, v.description('Database associated with the finding.')),
        description: v.pipe(v.string(), v.description('Contains more details about the finding.')),
        eventTime: v.pipe(
          v.string(),
          v.description(
            'The time the finding was first detected. If an existing finding is updated, then this is the time the update occurred. For example, if the finding represents an open firewall, this property captures the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding is later resolved, then this time reflects when the finding was resolved. This must not be set to a value greater than the current timestamp.',
          ),
        ),
        exfiltration: v.pipe(
          ExfiltrationSchema,
          v.description('Represents exfiltrations associated with the finding.'),
        ),
        externalSystems: v.pipe(
          v.record(v.string(), GoogleCloudSecuritycenterV1ExternalSystemSchema),
          v.description(
            'Output only. Third party SIEM/SOAR fields within SCC, contains external system information and external system finding fields.',
          ),
          v.metadata({ readOnly: true }),
        ),
        externalUri: v.pipe(
          v.string(),
          v.description(
            'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
          ),
        ),
        files: v.pipe(v.array(FileSchema), v.description('File associated with the finding.')),
        findingClass: v.pipe(
          v.picklist([
            'FINDING_CLASS_UNSPECIFIED',
            'THREAT',
            'VULNERABILITY',
            'MISCONFIGURATION',
            'OBSERVATION',
            'SCC_ERROR',
          ]),
          v.description('The class of the finding.'),
        ),
        iamBindings: v.pipe(
          v.array(IamBindingSchema),
          v.description('Represents IAM bindings associated with the finding.'),
        ),
        indicator: v.pipe(
          IndicatorSchema,
          v.description(
            "Represents what's commonly known as an *indicator of compromise* (IoC) in computer forensics. This is an artifact observed on a network or in an operating system that, with high confidence, indicates a computer intrusion. For more information, see [Indicator of compromise](https://en.wikipedia.org/wiki/Indicator_of_compromise).",
          ),
        ),
        kernelRootkit: v.pipe(
          KernelRootkitSchema,
          v.description('Signature of the kernel rootkit.'),
        ),
        kubernetes: v.pipe(
          KubernetesSchema,
          v.description('Kubernetes resources associated with the finding.'),
        ),
        mitreAttack: v.pipe(
          MitreAttackSchema,
          v.description(
            'MITRE ATT&CK tactics and techniques related to this finding. See: https://attack.mitre.org',
          ),
        ),
        moduleName: v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the module which generated the finding. Example: folders/598186756061/securityHealthAnalyticsSettings/customModules/56799441161885',
          ),
        ),
        mute: v.pipe(
          v.picklist(['MUTE_UNSPECIFIED', 'MUTED', 'UNMUTED', 'UNDEFINED']),
          v.description(
            "Indicates the mute state of a finding (either muted, unmuted or undefined). Unlike other attributes of a finding, a finding provider shouldn't set the value of mute.",
          ),
        ),
        muteInitiator: v.pipe(
          v.string(),
          v.description(
            'Records additional information about the mute operation, for example, the [mute configuration](/security-command-center/docs/how-to-mute-findings) that muted the finding and the user who muted the finding.',
          ),
        ),
        muteUpdateTime: v.pipe(
          v.string(),
          v.description('Output only. The most recent time this finding was muted or unmuted.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The [relative resource name](https://cloud.google.com/apis/design/resource_names#relative_resource_name) of the finding. Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}", "projects/{project_id}/sources/{source_id}/findings/{finding_id}".',
          ),
        ),
        nextSteps: v.pipe(v.string(), v.description('Steps to address the finding.')),
        parent: v.pipe(
          v.string(),
          v.description(
            'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
          ),
        ),
        parentDisplayName: v.pipe(
          v.string(),
          v.description(
            'Output only. The human readable display name of the finding source such as "Event Threat Detection" or "Security Health Analytics".',
          ),
          v.metadata({ readOnly: true }),
        ),
        processes: v.pipe(
          v.array(ProcessSchema),
          v.description('Represents operating system processes associated with the Finding.'),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
          ),
        ),
        securityMarks: v.pipe(
          SecurityMarksSchema,
          v.description(
            'Output only. User specified security marks. These marks are entirely managed by the user and come from the SecurityMarks resource that belongs to the finding.',
          ),
          v.metadata({ readOnly: true }),
        ),
        severity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']),
          v.description(
            'The severity of the finding. This field is managed by the source that writes the finding.',
          ),
        ),
        sourceProperties: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE']),
          v.description('The state of the finding.'),
        ),
        vulnerability: v.pipe(
          VulnerabilitySchema,
          v.description(
            'Represents vulnerability-specific fields like CVE and CVSS scores. CVE stands for Common Vulnerabilities and Exposures (https://cve.mitre.org/about/)',
          ),
        ),
      }),
    ),
    v.description(
      'Security Command Center finding. A finding is a record of assessment data like security, risk, health, or privacy, that is ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, a cross-site scripting (XSS) vulnerability in an App Engine application is a finding.',
    ),
  ),
  v.metadata({ ref: 'Finding' }),
)

export type Finding = v.InferOutput<typeof FindingSchema>

export const FolderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceFolder: v.pipe(
          v.string(),
          v.description(
            'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
          ),
        ),
        resourceFolderDisplayName: v.pipe(
          v.string(),
          v.description('The user defined display name for this folder.'),
        ),
      }),
    ),
    v.description('Message that contains the resource name and display name of a folder resource.'),
  ),
  v.metadata({ ref: 'Folder' }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const GoogleCloudSecuritycenterV1BigQueryExportSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The time at which the BigQuery export was created. This field is set by the server and will be ignored if provided on export on creation.',
          ),
          v.metadata({ readOnly: true }),
        ),
        dataset: v.pipe(
          v.string(),
          v.description(
            'The dataset to write findings\' updates to. Its format is "projects/[project_id]/datasets/[bigquery_dataset_id]". BigQuery Dataset unique ID must contain only letters (a-z, A-Z), numbers (0-9), or underscores (_).',
          ),
        ),
        description: v.pipe(
          v.string(),
          v.description('The description of the export (max of 1024 characters).'),
        ),
        filter: v.pipe(
          v.string(),
          v.description(
            'Expression that defines the filter to apply across create/update events of findings. The expression is a list of zero or more restrictions combined via logical operators `AND` and `OR`. Parentheses are supported, and `OR` has higher precedence than `AND`. Restrictions have the form ` ` and may have a `-` character in front of them to indicate negation. The fields map to those defined in the corresponding resource. The supported operators are: * `=` for all value types. * `>`, `<`, `>=`, `<=` for integer values. * `:`, meaning substring matching, for strings. The supported value types are: * string literals in quotes. * integer literals without quotes. * boolean literals `true` and `false` without quotes.',
          ),
        ),
        mostRecentEditor: v.pipe(
          v.string(),
          v.description(
            'Output only. Email address of the user who last edited the BigQuery export. This field is set by the server and will be ignored if provided on export creation or update.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The relative resource name of this export. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name. Example format: "organizations/{organization_id}/bigQueryExports/{export_id}" Example format: "folders/{folder_id}/bigQueryExports/{export_id}" Example format: "projects/{project_id}/bigQueryExports/{export_id}" This field is provided in responses, and is ignored when provided in create requests.',
          ),
        ),
        principal: v.pipe(
          v.string(),
          v.description(
            'Output only. The service account that needs permission to create table and upload data to the BigQuery dataset.',
          ),
          v.metadata({ readOnly: true }),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The most recent time at which the BigQuery export was updated. This field is set by the server and will be ignored if provided on export creation or update.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Configures how to deliver Findings to BigQuery Instance.'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1BigQueryExport' }),
)

export type GoogleCloudSecuritycenterV1BigQueryExport = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1BigQueryExportSchema
>

export const GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The response to a BulkMute request. Contains the LRO information.'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1BulkMuteFindingsResponse' }),
)

export type GoogleCloudSecuritycenterV1BulkMuteFindingsResponse = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1BulkMuteFindingsResponseSchema
>

export const GoogleCloudSecuritycenterV1PropertySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Name of the property for the custom output.')),
        valueExpression: v.pipe(
          ExprSchema,
          v.description(
            'The CEL expression for the custom output. A resource property can be specified to return the value of the property or a text string enclosed in quotation marks.',
          ),
        ),
      }),
    ),
    v.description('An individual name-value pair that defines a custom source property.'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1Property' }),
)

export type GoogleCloudSecuritycenterV1Property = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1PropertySchema
>

export const GoogleCloudSecuritycenterV1CustomOutputSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        properties: v.pipe(
          v.array(GoogleCloudSecuritycenterV1PropertySchema),
          v.description('A list of custom output properties to add to the finding.'),
        ),
      }),
    ),
    v.description(
      'A set of optional name-value pairs that define custom source properties to return with each finding that is generated by the custom module. The custom source properties that are defined here are included in the finding JSON under `sourceProperties`.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1CustomOutputSpec' }),
)

export type GoogleCloudSecuritycenterV1CustomOutputSpec = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1CustomOutputSpecSchema
>

export const GoogleCloudSecuritycenterV1ResourceSelectorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceTypes: v.pipe(
          v.array(v.string()),
          v.description('The resource types to run the detector on.'),
        ),
      }),
    ),
    v.description('Resource for selecting resource type.'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1ResourceSelector' }),
)

export type GoogleCloudSecuritycenterV1ResourceSelector = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1ResourceSelectorSchema
>

export const GoogleCloudSecuritycenterV1CustomConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customOutput: v.pipe(
          GoogleCloudSecuritycenterV1CustomOutputSpecSchema,
          v.description('Custom output properties.'),
        ),
        description: v.pipe(
          v.string(),
          v.description(
            'Text that describes the vulnerability or misconfiguration that the custom module detects. This explanation is returned with each finding instance to help investigators understand the detected issue. The text must be enclosed in quotation marks.',
          ),
        ),
        predicate: v.pipe(
          ExprSchema,
          v.description(
            'The CEL expression to evaluate to produce findings. When the expression evaluates to true against a resource, a finding is generated.',
          ),
        ),
        recommendation: v.pipe(
          v.string(),
          v.description(
            'An explanation of the recommended steps that security teams can take to resolve the detected issue. This explanation is returned with each finding generated by this module in the `nextSteps` property of the finding JSON.',
          ),
        ),
        resourceSelector: v.pipe(
          GoogleCloudSecuritycenterV1ResourceSelectorSchema,
          v.description(
            'The resource types that the custom module operates on. Each custom module can specify up to 5 resource types.',
          ),
        ),
        severity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']),
          v.description('The severity to assign to findings generated by the module.'),
        ),
      }),
    ),
    v.description(
      'Defines the properties in a custom module configuration for Security Health Analytics. Use the custom module configuration to create custom detectors that generate custom findings for resources that you specify.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1CustomConfig' }),
)

export type GoogleCloudSecuritycenterV1CustomConfig = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1CustomConfigSchema
>

export const GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        customConfig: v.pipe(
          GoogleCloudSecuritycenterV1CustomConfigSchema,
          v.description('Output only. The user-specified configuration for the module.'),
          v.metadata({ readOnly: true }),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'Output only. The display name for the custom module. The name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
          ),
          v.metadata({ readOnly: true }),
        ),
        enablementState: v.pipe(
          v.picklist(['ENABLEMENT_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED']),
          v.description(
            'Output only. The effective state of enablement for the module at the given level of the hierarchy.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Output only. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/effectiveCustomModules/{customModule}"',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'An EffectiveSecurityHealthAnalyticsCustomModule is the representation of a Security Health Analytics custom module at a specified level of the resource hierarchy: organization, folder, or project. If a custom module is inherited from a parent organization or folder, the value of the `enablementState` property in EffectiveSecurityHealthAnalyticsCustomModule is set to the value that is effective in the parent, instead of `INHERITED`. For example, if the module is enabled in a parent organization or folder, the effective enablement_state for the module in all child folders or projects is also `enabled`. EffectiveSecurityHealthAnalyticsCustomModule is read-only.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModule' }),
)

export type GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModule = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1EffectiveSecurityHealthAnalyticsCustomModuleSchema
>

export const GoogleCloudSecuritycenterV1MuteConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        createTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The time at which the mute config was created. This field is set by the server and will be ignored if provided on config creation.',
          ),
          v.metadata({ readOnly: true }),
        ),
        description: v.pipe(v.string(), v.description('A description of the mute config.')),
        displayName: v.pipe(
          v.string(),
          v.description('The human readable name to be displayed for the mute config.'),
        ),
        filter: v.pipe(
          v.string(),
          v.description(
            'Required. An expression that defines the filter to apply across create/update events of findings. While creating a filter string, be mindful of the scope in which the mute configuration is being created. E.g., If a filter contains project = X but is created under the project = Y scope, it might not match any findings. The following field and operator combinations are supported: * severity: `=`, `:` * category: `=`, `:` * resource.name: `=`, `:` * resource.project_name: `=`, `:` * resource.project_display_name: `=`, `:` * resource.folders.resource_folder: `=`, `:` * resource.parent_name: `=`, `:` * resource.parent_display_name: `=`, `:` * resource.type: `=`, `:` * finding_class: `=`, `:` * indicator.ip_addresses: `=`, `:` * indicator.domains: `=`, `:`',
          ),
        ),
        mostRecentEditor: v.pipe(
          v.string(),
          v.description(
            'Output only. Email address of the user who last edited the mute config. This field is set by the server and will be ignored if provided on config creation or update.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'This field will be ignored if provided on config creation. Format "organizations/{organization}/muteConfigs/{mute_config}" "folders/{folder}/muteConfigs/{mute_config}" "projects/{project}/muteConfigs/{mute_config}"',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description(
            'Output only. The most recent time at which the mute config was updated. This field is set by the server and will be ignored if provided on config creation or update.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'A mute config is a Cloud SCC resource that contains the configuration to mute create/update events of findings.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1MuteConfig' }),
)

export type GoogleCloudSecuritycenterV1MuteConfig = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1MuteConfigSchema
>

export const GoogleCloudSecuritycenterV1ResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        displayName: v.pipe(v.string(), v.description('The human readable name of the resource.')),
        folders: v.pipe(
          v.array(FolderSchema),
          v.description(
            'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
          ),
        ),
        parent: v.pipe(v.string(), v.description("The full resource name of resource's parent.")),
        parentDisplayName: v.pipe(
          v.string(),
          v.description("The human readable name of resource's parent."),
        ),
        project: v.pipe(
          v.string(),
          v.description('The full resource name of project that the resource belongs to.'),
        ),
        projectDisplayName: v.pipe(
          v.string(),
          v.description('The project ID that the resource belongs to.'),
        ),
        type: v.pipe(v.string(), v.description('The full resource type of the resource.')),
      }),
    ),
    v.description('Information related to the Google Cloud resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1Resource' }),
)

export type GoogleCloudSecuritycenterV1Resource = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1ResourceSchema
>

export const GoogleCloudSecuritycenterV1NotificationMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        finding: v.pipe(
          FindingSchema,
          v.description(
            "If it's a Finding based notification config, this field will be populated.",
          ),
        ),
        notificationConfigName: v.pipe(
          v.string(),
          v.description('Name of the notification config that generated current notification.'),
        ),
        resource: v.pipe(
          GoogleCloudSecuritycenterV1ResourceSchema,
          v.description("The Cloud resource tied to this notification's Finding."),
        ),
      }),
    ),
    v.description("Cloud SCC's Notification"),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1NotificationMessage' }),
)

export type GoogleCloudSecuritycenterV1NotificationMessage = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1NotificationMessageSchema
>

export const GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        duration: v.pipe(
          v.string(),
          v.description('The duration between asset discovery run start and end'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED']),
          v.description('The state of an asset discovery run.'),
        ),
      }),
    ),
    v.description('Response of asset discovery run'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1RunAssetDiscoveryResponse' }),
)

export type GoogleCloudSecuritycenterV1RunAssetDiscoveryResponse = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1RunAssetDiscoveryResponseSchema
>

export const GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ancestorModule: v.pipe(
          v.string(),
          v.description(
            'Output only. If empty, indicates that the custom module was created in the organization, folder, or project in which you are viewing the custom module. Otherwise, `ancestor_module` specifies the organization or folder from which the custom module is inherited.',
          ),
          v.metadata({ readOnly: true }),
        ),
        customConfig: v.pipe(
          GoogleCloudSecuritycenterV1CustomConfigSchema,
          v.description('The user specified custom configuration for the module.'),
        ),
        displayName: v.pipe(
          v.string(),
          v.description(
            'The display name of the Security Health Analytics custom module. This display name becomes the finding category for all findings that are returned by this custom module. The display name must be between 1 and 128 characters, start with a lowercase letter, and contain alphanumeric characters or underscores only.',
          ),
        ),
        enablementState: v.pipe(
          v.picklist(['ENABLEMENT_STATE_UNSPECIFIED', 'ENABLED', 'DISABLED', 'INHERITED']),
          v.description('The enablement state of the custom module.'),
        ),
        lastEditor: v.pipe(
          v.string(),
          v.description('Output only. The editor that last updated the custom module.'),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Immutable. The resource name of the custom module. Its format is "organizations/{organization}/securityHealthAnalyticsSettings/customModules/{customModule}", or "folders/{folder}/securityHealthAnalyticsSettings/customModules/{customModule}", or "projects/{project}/securityHealthAnalyticsSettings/customModules/{customModule}" The id {customModule} is server-generated and is not user settable. It will be a numeric id containing 1-20 digits.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time at which the custom module was last updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Represents an instance of a Security Health Analytics custom module, including its full module name, display name, enablement state, and last updated time. You can create a custom module at the organization, folder, or project level. Custom modules that you create at the organization or folder level are inherited by the child folders and projects.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModule' }),
)

export type GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModule = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1SecurityHealthAnalyticsCustomModuleSchema
>

export const GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        duration: v.pipe(
          v.string(),
          v.description('The duration between asset discovery run start and end'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED']),
          v.description('The state of an asset discovery run.'),
        ),
      }),
    ),
    v.description('Response of asset discovery run'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponse' }),
)

export type GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponse = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1beta1RunAssetDiscoveryResponseSchema
>

export const GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        canonicalName: v.pipe(
          v.string(),
          v.description(
            'The canonical name of the marks. Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "folders/{folder_id}/assets/{asset_id}/securityMarks" "projects/{project_number}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "folders/{folder_id}/sources/{source_id}/findings/{finding_id}/securityMarks" "projects/{project_number}/sources/{source_id}/findings/{finding_id}/securityMarks"',
          ),
        ),
        marks: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Mutable user specified security marks belonging to the parent resource. Constraints are as follows: * Keys and values are treated as case insensitive * Keys must be between 1 - 256 characters (inclusive) * Keys must be letters, numbers, underscores, or dashes * Values have leading and trailing whitespace trimmed, remaining characters must be between 1 - 4096 characters (inclusive)',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The relative resource name of the SecurityMarks. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Examples: "organizations/{organization_id}/assets/{asset_id}/securityMarks" "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}/securityMarks".',
          ),
        ),
      }),
    ),
    v.description(
      'User specified security marks that are attached to the parent Security Command Center resource. Security marks are scoped within a Security Command Center organization -- they can be modified and viewed by all users who have proper permissions on the organization.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1p1beta1SecurityMarks' }),
)

export type GoogleCloudSecuritycenterV1p1beta1SecurityMarks = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema
>

export const GoogleCloudSecuritycenterV1p1beta1FindingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        canonicalName: v.pipe(
          v.string(),
          v.description(
            'The canonical name of the finding. It\'s either "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}", "folders/{folder_id}/sources/{source_id}/findings/{finding_id}" or "projects/{project_number}/sources/{source_id}/findings/{finding_id}", depending on the closest CRM ancestor of the resource associated with the finding.',
          ),
        ),
        category: v.pipe(
          v.string(),
          v.description(
            'The additional taxonomy group within findings from a given source. This field is immutable after creation time. Example: "XSS_FLASH_INJECTION"',
          ),
        ),
        createTime: v.pipe(
          v.string(),
          v.description('The time at which the finding was created in Security Command Center.'),
        ),
        eventTime: v.pipe(
          v.string(),
          v.description(
            'The time at which the event took place, or when an update to the finding occurred. For example, if the finding represents an open firewall it would capture the time the detector believes the firewall became open. The accuracy is determined by the detector. If the finding were to be resolved afterward, this time would reflect when the finding was resolved. Must not be set to a value greater than the current timestamp.',
          ),
        ),
        externalUri: v.pipe(
          v.string(),
          v.description(
            'The URI that, if available, points to a web page outside of Security Command Center where additional information about the finding can be found. This field is guaranteed to be either empty or a well formed URL.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The relative resource name of this finding. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name Example: "organizations/{organization_id}/sources/{source_id}/findings/{finding_id}"',
          ),
        ),
        parent: v.pipe(
          v.string(),
          v.description(
            'The relative resource name of the source the finding belongs to. See: https://cloud.google.com/apis/design/resource_names#relative_resource_name This field is immutable after creation time. For example: "organizations/{organization_id}/sources/{source_id}"',
          ),
        ),
        resourceName: v.pipe(
          v.string(),
          v.description(
            'For findings on Google Cloud resources, the full resource name of the Google Cloud resource this finding is for. See: https://cloud.google.com/apis/design/resource_names#full_resource_name When the finding is for a non-Google Cloud resource, the resourceName can be a customer or partner defined string. This field is immutable after creation time.',
          ),
        ),
        securityMarks: v.pipe(
          GoogleCloudSecuritycenterV1p1beta1SecurityMarksSchema,
          v.description(
            'Output only. User specified security marks. These marks are entirely managed by the user and come from the SecurityMarks resource that belongs to the finding.',
          ),
          v.metadata({ readOnly: true }),
        ),
        severity: v.pipe(
          v.picklist(['SEVERITY_UNSPECIFIED', 'CRITICAL', 'HIGH', 'MEDIUM', 'LOW']),
          v.description(
            'The severity of the finding. This field is managed by the source that writes the finding.',
          ),
        ),
        sourceProperties: v.pipe(
          v.record(v.string(), v.any()),
          v.description(
            'Source specific properties. These properties are managed by the source that writes the finding. The key names in the source_properties map must be between 1 and 255 characters, and must start with a letter and contain alphanumeric characters or underscores only.',
          ),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE']),
          v.description('The state of the finding.'),
        ),
      }),
    ),
    v.description(
      'Security Command Center finding. A finding is a record of assessment data (security, risk, health or privacy) ingested into Security Command Center for presentation, notification, analysis, policy testing, and enforcement. For example, an XSS vulnerability in an App Engine application is a finding.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1p1beta1Finding' }),
)

export type GoogleCloudSecuritycenterV1p1beta1Finding = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1p1beta1FindingSchema
>

export const GoogleCloudSecuritycenterV1p1beta1FolderSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        resourceFolder: v.pipe(
          v.string(),
          v.description(
            'Full resource name of this folder. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
          ),
        ),
        resourceFolderDisplayName: v.pipe(
          v.string(),
          v.description('The user defined display name for this folder.'),
        ),
      }),
    ),
    v.description('Message that contains the resource name and display name of a folder resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1p1beta1Folder' }),
)

export type GoogleCloudSecuritycenterV1p1beta1Folder = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1p1beta1FolderSchema
>

export const GoogleCloudSecuritycenterV1p1beta1ResourceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        folders: v.pipe(
          v.array(GoogleCloudSecuritycenterV1p1beta1FolderSchema),
          v.description(
            'Output only. Contains a Folder message for each folder in the assets ancestry. The first folder is the deepest nested folder, and the last folder is the folder directly under the Organization.',
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The full resource name of the resource. See: https://cloud.google.com/apis/design/resource_names#full_resource_name',
          ),
        ),
        parent: v.pipe(v.string(), v.description("The full resource name of resource's parent.")),
        parentDisplayName: v.pipe(
          v.string(),
          v.description("The human readable name of resource's parent."),
        ),
        project: v.pipe(
          v.string(),
          v.description('The full resource name of project that the resource belongs to.'),
        ),
        projectDisplayName: v.pipe(
          v.string(),
          v.description('The project id that the resource belongs to.'),
        ),
      }),
    ),
    v.description('Information related to the Google Cloud resource.'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1p1beta1Resource' }),
)

export type GoogleCloudSecuritycenterV1p1beta1Resource = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1p1beta1ResourceSchema
>

export const GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        finding: v.pipe(
          GoogleCloudSecuritycenterV1p1beta1FindingSchema,
          v.description(
            "If it's a Finding based notification config, this field will be populated.",
          ),
        ),
        notificationConfigName: v.pipe(
          v.string(),
          v.description('Name of the notification config that generated current notification.'),
        ),
        resource: v.pipe(
          GoogleCloudSecuritycenterV1p1beta1ResourceSchema,
          v.description('The Cloud resource tied to the notification.'),
        ),
      }),
    ),
    v.description("Security Command Center's Notification"),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1p1beta1NotificationMessage' }),
)

export type GoogleCloudSecuritycenterV1p1beta1NotificationMessage = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1p1beta1NotificationMessageSchema
>

export const GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        duration: v.pipe(
          v.string(),
          v.description('The duration between asset discovery run start and end'),
        ),
        state: v.pipe(
          v.picklist(['STATE_UNSPECIFIED', 'COMPLETED', 'SUPERSEDED', 'TERMINATED']),
          v.description('The state of an asset discovery run.'),
        ),
      }),
    ),
    v.description('Response of asset discovery run'),
  ),
  v.metadata({ ref: 'GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponse' }),
)

export type GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponse = v.InferOutput<
  typeof GoogleCloudSecuritycenterV1p1beta1RunAssetDiscoveryResponseSchema
>

export const OnboardingStateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the OnboardingState. Format: organizations/{organization}/onboardingState Format: folders/{folder}/onboardingState Format: projects/{project}/onboardingState',
          ),
        ),
        onboardingLevel: v.pipe(
          v.picklist([
            'ONBOARDING_LEVEL_UNSPECIFIED',
            'ONBOARDING_LEVEL_PROJECT',
            'ONBOARDING_LEVEL_ORGANIZATION',
          ]),
          v.description(
            "Describes the level a given organization, folder, or project is onboarded with SCC. If the resource wasn't onboarded, NOT_FOUND would have been thrown.",
          ),
        ),
      }),
    ),
    v.description('Resource capturing onboarding information for a given CRM resource.'),
  ),
  v.metadata({ ref: 'OnboardingState' }),
)

export type OnboardingState = v.InferOutput<typeof OnboardingStateSchema>

export const RapidVulnerabilityDetectionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        modules: v.pipe(
          v.record(v.string(), ConfigSchema),
          v.description(
            "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the RapidVulnerabilityDetectionSettings. Formats: * organizations/{organization}/rapidVulnerabilityDetectionSettings * folders/{folder}/rapidVulnerabilityDetectionSettings * projects/{project}/rapidVulnerabilityDetectionSettings',
          ),
        ),
        serviceEnablementState: v.pipe(
          v.picklist(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']),
          v.description(
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time the settings were last updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Resource capturing the settings for the Rapid Vulnerability Detection service.'),
  ),
  v.metadata({ ref: 'RapidVulnerabilityDetectionSettings' }),
)

export type RapidVulnerabilityDetectionSettings = v.InferOutput<
  typeof RapidVulnerabilityDetectionSettingsSchema
>

export const SecurityCenterSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        logSinkProject: v.pipe(
          v.string(),
          v.description(
            'The resource name of the project to send logs to. This project must be part of the organization this resource resides in. The format is `projects/{project_id}`. An empty value disables logging. This value is only referenced by services that support log sink. Please refer to the documentation for an updated list of compatible services. This may only be specified for organization level onboarding.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the SecurityCenterSettings. Format: organizations/{organization}/securityCenterSettings Format: folders/{folder}/securityCenterSettings Format: projects/{project}/securityCenterSettings',
          ),
        ),
        onboardingTime: v.pipe(
          v.string(),
          v.description(
            'Output only. Timestamp of when the customer organization was onboarded to SCC.',
          ),
          v.metadata({ readOnly: true }),
        ),
        orgServiceAccount: v.pipe(
          v.string(),
          v.description(
            'Output only. The organization level service account to be used for security center components.',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Resource capturing the settings for Security Center.'),
  ),
  v.metadata({ ref: 'SecurityCenterSettings' }),
)

export type SecurityCenterSettings = v.InferOutput<typeof SecurityCenterSettingsSchema>

export const SecurityHealthAnalyticsSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        modules: v.pipe(
          v.record(v.string(), ConfigSchema),
          v.description(
            "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the SecurityHealthAnalyticsSettings. Formats: * organizations/{organization}/securityHealthAnalyticsSettings * folders/{folder}/securityHealthAnalyticsSettings * projects/{project}/securityHealthAnalyticsSettings',
          ),
        ),
        serviceAccount: v.pipe(
          v.string(),
          v.description(
            'Output only. The service account used by Security Health Analytics detectors.',
          ),
          v.metadata({ readOnly: true }),
        ),
        serviceEnablementState: v.pipe(
          v.picklist(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']),
          v.description(
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time the settings were last updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Resource capturing the settings for the Security Health Analytics service.'),
  ),
  v.metadata({ ref: 'SecurityHealthAnalyticsSettings' }),
)

export type SecurityHealthAnalyticsSettings = v.InferOutput<
  typeof SecurityHealthAnalyticsSettingsSchema
>

export const SubscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        details: v.pipe(
          DetailsSchema,
          v.description(
            'The details of the most recent active subscription. If there has never been a subscription this will be empty.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the subscription. Format: organizations/{organization}/subscription',
          ),
        ),
        tier: v.pipe(
          v.picklist(['TIER_UNSPECIFIED', 'STANDARD', 'PREMIUM']),
          v.description('The tier of SCC features this organization currently has access to.'),
        ),
      }),
    ),
    v.description("Resource capturing the state of an organization's subscription."),
  ),
  v.metadata({ ref: 'Subscription' }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const VirtualMachineThreatDetectionSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        modules: v.pipe(
          v.record(v.string(), ConfigSchema),
          v.description(
            "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the VirtualMachineThreatDetectionSettings. Formats: * organizations/{organization}/virtualMachineThreatDetectionSettings * folders/{folder}/virtualMachineThreatDetectionSettings * projects/{project}/virtualMachineThreatDetectionSettings',
          ),
        ),
        serviceAccount: v.pipe(
          v.string(),
          v.description(
            'Output only. The service account used by Virtual Machine Threat Detection detectors.',
          ),
          v.metadata({ readOnly: true }),
        ),
        serviceEnablementState: v.pipe(
          v.picklist(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']),
          v.description(
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time the settings were last updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Resource capturing the settings for the Virtual Machine Threat Detection service.',
    ),
  ),
  v.metadata({ ref: 'VirtualMachineThreatDetectionSettings' }),
)

export type VirtualMachineThreatDetectionSettings = v.InferOutput<
  typeof VirtualMachineThreatDetectionSettingsSchema
>

export const WebSecurityScannerSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        modules: v.pipe(
          v.record(v.string(), ConfigSchema),
          v.description(
            "The configurations including the state of enablement for the service's different modules. The absence of a module in the map implies its configuration is inherited from its parent's.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The resource name of the WebSecurityScannerSettings. Formats: * organizations/{organization}/webSecurityScannerSettings * folders/{folder}/webSecurityScannerSettings * projects/{project}/webSecurityScannerSettings',
          ),
        ),
        serviceEnablementState: v.pipe(
          v.picklist(['ENABLEMENT_STATE_UNSPECIFIED', 'INHERITED', 'ENABLED', 'DISABLED']),
          v.description(
            'The state of enablement for the service at its level of the resource hierarchy. A DISABLED state will override all module enablement_states to DISABLED.',
          ),
        ),
        updateTime: v.pipe(
          v.string(),
          v.description('Output only. The time the settings were last updated.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description('Resource capturing the settings for the Web Security Scanner service.'),
  ),
  v.metadata({ ref: 'WebSecurityScannerSettings' }),
)

export type WebSecurityScannerSettings = v.InferOutput<typeof WebSecurityScannerSettingsSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
