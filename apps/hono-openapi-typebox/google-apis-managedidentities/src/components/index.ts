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

export const TrustSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time the instance was created.' }),
    ),
    lastKnownTrustConnectedHeartbeatTime: Type.Optional(
      Type.String({
        description:
          'Output only. The last heartbeat time when the trust was known to be connected.',
      }),
    ),
    selectiveAuthentication: Type.Optional(
      Type.Boolean({
        description:
          'The trust authentication type which decides whether the trusted side has forest/domain wide access or selective access to approved set of resources.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('UPDATING'),
          Type.Literal('DELETING'),
          Type.Literal('CONNECTED'),
          Type.Literal('DISCONNECTED'),
        ],
        { description: 'Output only. The current state of this trust.' },
      ),
    ),
    stateDescription: Type.Optional(
      Type.String({
        description:
          'Output only. Additional information about the current state of this trust, if available.',
      }),
    ),
    targetDnsIpAddresses: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The target dns server ip addresses which can resolve the remote domain involved in trust.',
      }),
    ),
    targetDomainName: Type.Optional(
      Type.String({
        description:
          'The fully qualified target domain name which will be in trust with current domain.',
      }),
    ),
    trustDirection: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRUST_DIRECTION_UNSPECIFIED'),
          Type.Literal('INBOUND'),
          Type.Literal('OUTBOUND'),
          Type.Literal('BIDIRECTIONAL'),
        ],
        {
          description:
            'The trust direction decides the current domain is trusted, trusting or both.',
        },
      ),
    ),
    trustHandshakeSecret: Type.Optional(
      Type.String({
        description:
          'Input only, and will not be stored. The trust secret used for handshake with target domain.',
      }),
    ),
    trustType: Type.Optional(
      Type.Union(
        [Type.Literal('TRUST_TYPE_UNSPECIFIED'), Type.Literal('FOREST'), Type.Literal('EXTERNAL')],
        { description: 'The type of trust represented by the trust resource.' },
      ),
    ),
    updateTime: Type.Optional(Type.String({ description: 'Output only. Last update time.' })),
  },
  {
    ref: 'Trust',
    description:
      'Represents a relationship between two domains which makes it possible for users in one domain to be authenticated by a dc in another domain. Refer https://docs.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc731335(v%3dws.10) If the trust is being changed, it will be placed into the UPDATING state, which indicates that the resource is being reconciled. At this point, Get will reflect an intermediate state.',
  },
)

export type Trust = Static<typeof TrustSchema>

export const AttachTrustRequestSchema = Type.Object(
  { trust: Type.Optional(TrustSchema) },
  { ref: 'AttachTrustRequest' },
)

export type AttachTrustRequest = Static<typeof AttachTrustRequestSchema>

export const BackupSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the backups was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({ description: 'Optional. A short description of the backup.' }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. Resource labels to represent user provided metadata.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The unique name of the Backup in the form of projects/{project_id}/locations/global/domains/{domain_name}/backups/{name}',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('FAILED'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. The current state of the backup.', readOnly: true },
      ),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description:
          'Output only. Additional information about the current status of this backup, if available.',
        readOnly: true,
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('ON_DEMAND'),
          Type.Literal('SCHEDULED'),
          Type.Literal('SCHEMA_EXTENSION'),
        ],
        {
          description: 'Output only. Indicates whether it’s an on-demand backup or scheduled.',
          readOnly: true,
        },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update time.', readOnly: true }),
    ),
  },
  { ref: 'Backup', description: 'Represents a Managed Microsoft Identities backup.' },
)

export type Backup = Static<typeof BackupSchema>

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

export const BindingSchema = Type.Object(
  {
    condition: Type.Optional(ExprSchema),
    members: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { ref: 'Binding', description: 'Associates `members`, or principals, with a `role`.' },
)

export type Binding = Static<typeof BindingSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const CertificateSchema = Type.Cyclic(
  {
    CertificateSchema: Type.Object(
      {
        expireTime: Type.Optional(Type.String({ description: 'The certificate expire time.' })),
        issuingCertificate: Type.Optional(
          Type.Ref('CertificateSchema', { description: 'The issuer of this certificate.' }),
        ),
        subject: Type.Optional(Type.String({ description: 'The certificate subject.' })),
        subjectAlternativeName: Type.Optional(
          Type.Array(Type.String(), { description: 'The additional hostnames for the domain.' }),
        ),
        thumbprint: Type.Optional(
          Type.String({
            description: 'The certificate thumbprint which uniquely identifies the certificate.',
          }),
        ),
      },
      { description: 'Certificate used to configure LDAPS.' },
    ),
  },
  'CertificateSchema',
  { ref: 'Certificate' },
)

export type Certificate = Static<typeof CertificateSchema>

export const CheckMigrationPermissionRequestSchema = Type.Object(
  {},
  {
    ref: 'CheckMigrationPermissionRequest',
    description:
      'CheckMigrationPermissionRequest is the request message for CheckMigrationPermission method.',
  },
)

export type CheckMigrationPermissionRequest = Static<typeof CheckMigrationPermissionRequestSchema>

export const OnPremDomainSIDDetailsSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'FQDN of the on-prem domain being migrated.' })),
    sidFilteringState: Type.Optional(
      Type.Union(
        [
          Type.Literal('SID_FILTERING_STATE_UNSPECIFIED'),
          Type.Literal('ENABLED'),
          Type.Literal('DISABLED'),
        ],
        { description: 'Current SID filtering state.' },
      ),
    ),
  },
  {
    ref: 'OnPremDomainSIDDetails',
    description:
      'OnPremDomainDetails is the message which contains details of on-prem domain which is trusted and needs to be migrated.',
  },
)

export type OnPremDomainSIDDetails = Static<typeof OnPremDomainSIDDetailsSchema>

export const CheckMigrationPermissionResponseSchema = Type.Object(
  {
    onpremDomains: Type.Optional(
      Type.Array(OnPremDomainSIDDetailsSchema, {
        description: 'The state of SID filtering of all the domains which has trust established.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('ENABLED'),
          Type.Literal('NEEDS_MAINTENANCE'),
        ],
        { description: 'The state of DomainMigration.' },
      ),
    ),
  },
  {
    ref: 'CheckMigrationPermissionResponse',
    description:
      'CheckMigrationPermissionResponse is the response message for CheckMigrationPermission method.',
  },
)

export type CheckMigrationPermissionResponse = Static<typeof CheckMigrationPermissionResponseSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const DailyCycleSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.String({
        description: 'Output only. Duration of the time window, set by service producer.',
      }),
    ),
    startTime: Type.Optional(TimeOfDaySchema),
  },
  { ref: 'DailyCycle', description: 'Time window specified for daily operations.' },
)

export type DailyCycle = Static<typeof DailyCycleSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const DenyMaintenancePeriodSchema = Type.Object(
  {
    endDate: Type.Optional(DateSchema),
    startDate: Type.Optional(DateSchema),
    time: Type.Optional(TimeOfDaySchema),
  },
  {
    ref: 'DenyMaintenancePeriod',
    description:
      'DenyMaintenancePeriod definition. Maintenance is forbidden within the deny period. The start_date must be less than the end_date.',
  },
)

export type DenyMaintenancePeriod = Static<typeof DenyMaintenancePeriodSchema>

export const DetachTrustRequestSchema = Type.Object(
  { trust: Type.Optional(TrustSchema) },
  { ref: 'DetachTrustRequest' },
)

export type DetachTrustRequest = Static<typeof DetachTrustRequestSchema>

export const DisableMigrationRequestSchema = Type.Object(
  {},
  {
    ref: 'DisableMigrationRequest',
    description: 'DisableMigrationRequest is the request message for DisableMigration method.',
  },
)

export type DisableMigrationRequest = Static<typeof DisableMigrationRequestSchema>

export const DomainSchema = Type.Object(
  {
    auditLogsEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Configuration for audit logs. True if audit logs are enabled, else false. Default is audit logs disabled.',
      }),
    ),
    authorizedNetworks: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The full names of the Google Compute Engine [networks](/compute/docs/networks-and-firewalls#networks) to which the instance is connected. Network can be added using UpdateDomain later. Domain is only available on network part of authorized_networks. Caller needs to make sure that CIDR subnets do not overlap between networks, else domain creation will fail.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time the instance was created. Synthetic field is populated automatically by CCFE. go/ccfe-synthetic-field-user-guide',
      }),
    ),
    fqdn: Type.Optional(
      Type.String({
        description:
          'Output only. Fully-qualified domain name of the exposed domain used by clients to connect to the service. Similar to what would be chosen for an Active Directory that is set up on an internal network.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. Resource labels to represent user provided metadata',
      }),
    ),
    locations: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Required. Locations where domain needs to be provisioned. regions e.g. us-west1 or us-east4 Service supports up to 4 locations at once. Each location will use a /26 block.',
      }),
    ),
    managedIdentitiesAdminName: Type.Optional(
      Type.String({
        description:
          'Optional. Name of customer-visible admin used to perform Active Directory operations. If not specified `setupadmin` would be used.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Unique name of the domain in this scope including projects and location using the form: `projects/{project_id}/locations/global/domains/{domain_name}`.',
      }),
    ),
    reservedIpRange: Type.Optional(
      Type.String({
        description:
          'Required. The CIDR range of internal addresses that are reserved for this domain. Reserved networks must be /24 or larger. Ranges must be unique and non-overlapping with existing subnets in [Domain].[authorized_networks].',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('UPDATING'),
          Type.Literal('DELETING'),
          Type.Literal('REPAIRING'),
          Type.Literal('PERFORMING_MAINTENANCE'),
          Type.Literal('DOWN'),
        ],
        { description: 'Output only. The current state of this domain.' },
      ),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description:
          'Output only. Additional information about the current status of this domain, if available.',
      }),
    ),
    trusts: Type.Optional(
      Type.Array(TrustSchema, {
        description: 'Output only. The current trusts associated with the domain.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Last update time. Synthetic field is populated automatically by CCFE.',
      }),
    ),
  },
  {
    ref: 'Domain',
    description:
      'If the domain is being changed, it will be placed into the UPDATING state, which indicates that the resource is being reconciled. At this point, Get will reflect an intermediate state.',
  },
)

export type Domain = Static<typeof DomainSchema>

export const DomainJoinMachineRequestSchema = Type.Object(
  {
    force: Type.Optional(
      Type.Boolean({
        description:
          'Optional. force if True, forces domain join even if the computer account already exists.',
      }),
    ),
    ouName: Type.Optional(
      Type.String({ description: 'Optional. OU name where the VM needs to be domain joined' }),
    ),
    vmIdToken: Type.Optional(
      Type.String({
        description:
          'Required. Full instance id token of compute engine VM to verify instance identity. More about this: https://cloud.google.com/compute/docs/instances/verifying-instance-identity#request_signature',
      }),
    ),
  },
  {
    ref: 'DomainJoinMachineRequest',
    description: 'DomainJoinMachineRequest is the request message for DomainJoinMachine method',
  },
)

export type DomainJoinMachineRequest = Static<typeof DomainJoinMachineRequestSchema>

export const DomainJoinMachineResponseSchema = Type.Object(
  {
    domainJoinBlob: Type.Optional(
      Type.String({ description: 'Offline domain join blob as the response' }),
    ),
  },
  {
    ref: 'DomainJoinMachineResponse',
    description: 'DomainJoinMachineResponse is the response message for DomainJoinMachine method',
  },
)

export type DomainJoinMachineResponse = Static<typeof DomainJoinMachineResponseSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const OnPremDomainDetailsSchema = Type.Object(
  {
    disableSidFiltering: Type.Optional(
      Type.Boolean({ description: 'Optional. Option to disable SID filtering.' }),
    ),
    domainName: Type.Optional(
      Type.String({ description: 'Required. FQDN of the on-prem domain being migrated.' }),
    ),
  },
  {
    ref: 'OnPremDomainDetails',
    description:
      'OnPremDomainDetails is the message which contains details of on-prem domain which is trusted and needs to be migrated.',
  },
)

export type OnPremDomainDetails = Static<typeof OnPremDomainDetailsSchema>

export const EnableMigrationRequestSchema = Type.Object(
  {
    migratingDomains: Type.Optional(
      Type.Array(OnPremDomainDetailsSchema, {
        description: 'Required. List of the on-prem domains to be migrated.',
      }),
    ),
  },
  {
    ref: 'EnableMigrationRequest',
    description: 'EnableMigrationRequest is the request message for EnableMigration method.',
  },
)

export type EnableMigrationRequest = Static<typeof EnableMigrationRequestSchema>

export const ExtendSchemaRequestSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Required. Description for Schema Change.' }),
    ),
    fileContents: Type.Optional(
      Type.String({ description: 'File uploaded as a byte stream input.' }),
    ),
    gcsPath: Type.Optional(
      Type.String({
        description:
          'File stored in Cloud Storage bucket and represented in the form projects/{project_id}/buckets/{bucket_name}/objects/{object_name} File should be in the same project as the domain.',
      }),
    ),
  },
  {
    ref: 'ExtendSchemaRequest',
    description: 'ExtendSchemaRequest is the request message for ExtendSchema method.',
  },
)

export type ExtendSchemaRequest = Static<typeof ExtendSchemaRequestSchema>

export const GoogleCloudManagedidentitiesV1OpMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudManagedidentitiesV1OpMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type GoogleCloudManagedidentitiesV1OpMetadata = Static<
  typeof GoogleCloudManagedidentitiesV1OpMetadataSchema
>

export const GoogleCloudManagedidentitiesV1alpha1OpMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudManagedidentitiesV1alpha1OpMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type GoogleCloudManagedidentitiesV1alpha1OpMetadata = Static<
  typeof GoogleCloudManagedidentitiesV1alpha1OpMetadataSchema
>

export const GoogleCloudManagedidentitiesV1beta1OpMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudManagedidentitiesV1beta1OpMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type GoogleCloudManagedidentitiesV1beta1OpMetadata = Static<
  typeof GoogleCloudManagedidentitiesV1beta1OpMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema = Type.Object(
  {
    canReschedule: Type.Optional(
      Type.Boolean({
        description:
          'This field is deprecated, and will be always set to true since reschedule can happen multiple times now. This field should not be removed until all service producers remove this for their customers.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'The scheduled end time for the maintenance.' }),
    ),
    rolloutManagementPolicy: Type.Optional(
      Type.String({
        description:
          'The rollout management policy this maintenance schedule is associated with. When doing reschedule update request, the reschedule should be against this given policy.',
      }),
    ),
    scheduleDeadlineTime: Type.Optional(
      Type.String({
        description:
          "schedule_deadline_time is the time deadline any schedule start time cannot go beyond, including reschedule. It's normally the initial schedule start time plus maintenance window length (1 day or 1 week). Maintenance cannot be scheduled to start beyond this deadline.",
      }),
    ),
    startTime: Type.Optional(
      Type.String({ description: 'The scheduled start time for the maintenance.' }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSchedule',
    description:
      'Maintenance schedule which is exposed to customer and potentially end user, indicating published upcoming future maintenance schedule',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSchedule = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema
>

export const ScheduleSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Allows to define schedule that runs specified day of the week.' },
      ),
    ),
    duration: Type.Optional(
      Type.String({
        description: 'Output only. Duration of the time window, set by service producer.',
      }),
    ),
    startTime: Type.Optional(TimeOfDaySchema),
  },
  { ref: 'Schedule', description: 'Configure the schedule.' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const WeeklyCycleSchema = Type.Object(
  {
    schedule: Type.Optional(
      Type.Array(ScheduleSchema, {
        description: 'User can specify multiple windows in a week. Minimum of 1 window.',
      }),
    ),
  },
  { ref: 'WeeklyCycle', description: 'Time window specified for weekly operations.' },
)

export type WeeklyCycle = Static<typeof WeeklyCycleSchema>

export const MaintenanceWindowSchema = Type.Object(
  { dailyCycle: Type.Optional(DailyCycleSchema), weeklyCycle: Type.Optional(WeeklyCycleSchema) },
  { ref: 'MaintenanceWindow', description: 'MaintenanceWindow definition.' },
)

export type MaintenanceWindow = Static<typeof MaintenanceWindowSchema>

export const UpdatePolicySchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Union(
        [
          Type.Literal('UPDATE_CHANNEL_UNSPECIFIED'),
          Type.Literal('EARLIER'),
          Type.Literal('LATER'),
          Type.Literal('WEEK1'),
          Type.Literal('WEEK2'),
          Type.Literal('WEEK5'),
        ],
        { description: 'Optional. Relative scheduling channel applied to resource.' },
      ),
    ),
    denyMaintenancePeriods: Type.Optional(
      Type.Array(DenyMaintenancePeriodSchema, {
        description:
          'Deny Maintenance Period that is applied to resource to indicate when maintenance is forbidden. User can specify zero or more non-overlapping deny periods. Maximum number of deny_maintenance_periods expected is one.',
      }),
    ),
    window: Type.Optional(MaintenanceWindowSchema),
  },
  { ref: 'UpdatePolicy', description: 'Maintenance policy applicable to instance updates.' },
)

export type UpdatePolicy = Static<typeof UpdatePolicySchema>

export const MaintenancePolicySchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the resource was created.' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. MaintenancePolicy name using the form: `projects/{project_id}/locations/{location_id}/maintenancePolicies/{maintenance_policy_id}` where {project_id} refers to a GCP consumer project ID, {location_id} refers to a GCP region/zone, {maintenance_policy_id} must be 1-63 characters long and match the regular expression `[a-z0-9]([-a-z0-9]*[a-z0-9])?`.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [Type.Literal('STATE_UNSPECIFIED'), Type.Literal('READY'), Type.Literal('DELETING')],
        { description: 'Optional. The state of the policy.' },
      ),
    ),
    updatePolicy: Type.Optional(UpdatePolicySchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. The time when the resource was updated.' }),
    ),
  },
  {
    ref: 'MaintenancePolicy',
    description: 'LINT.IfChange Defines policies to service maintenance events.',
  },
)

export type MaintenancePolicy = Static<typeof MaintenancePolicySchema>

export const GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema = Type.Object(
  {
    exclude: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Exclude instance from maintenance. When true, rollout service will not attempt maintenance on the instance. Rollout service will include the instance in reported rollout progress as not attempted.',
      }),
    ),
    isRollback: Type.Optional(
      Type.Boolean({
        description:
          'Optional. If the update call is triggered from rollback, set the value as true.',
      }),
    ),
    maintenancePolicies: Type.Optional(
      Type.Record(Type.String(), MaintenancePolicySchema, {
        description:
          'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the embedded policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_policy_names is set. If only the name is needed, then only populate MaintenancePolicy.name.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettings',
    description:
      'Maintenance settings associated with instance. Allows service producers and end users to assign settings that controls maintenance on this instance.',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettings = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema =
  Type.Object(
    {
      values: Type.Optional(
        Type.Array(Type.String(), {
          description: "Optional. Array of string values. e.g. instance's replica information.",
        }),
      ),
    },
    {
      ref: 'GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameter',
      description: 'Contains notification related data.',
    },
  )

export type GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameter = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema = Type.Object(
  {
    resourceType: Type.Optional(
      Type.String({
        description:
          "Type of the resource. This can be either a GCP resource or a custom one (e.g. another cloud provider's VM). For GCP compute resources use singular form of the names listed in GCP compute API documentation (https://cloud.google.com/compute/docs/reference/rest/v1/), prefixed with 'compute-', for example: 'compute-instance', 'compute-disk', 'compute-autoscaler'.",
      }),
    ),
    resourceUrl: Type.Optional(
      Type.String({
        description:
          'URL identifying the resource, e.g. "https://www.googleapis.com/compute/v1/projects/...)".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResource',
    description: 'Describes provisioned dataplane resources.',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResource = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema = Type.Object(
  {
    eligible: Type.Optional(
      Type.Boolean({ description: 'Whether an instance is eligible or ineligible.' }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'User-defined reason for the current value of instance eligibility. Usually, this can be directly mapped to the internal state. An empty reason is allowed.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1SloEligibility',
    description:
      'SloEligibility is a tuple containing eligibility value: true if an instance is eligible for SLO calculation or false if it should be excluded from all SLO-related calculations along with a user-defined reason.',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1SloEligibility = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema =
  Type.Object(
    {
      eligibilities: Type.Optional(
        Type.Record(
          Type.String(),
          GoogleCloudSaasacceleratorManagementProvidersV1SloEligibilitySchema,
          {
            description:
              'An entry in the eligibilities map specifies an eligibility for a particular SLI for the given instance. The SLI key in the name must be a valid SLI name specified in the Eligibility Exporter binary flags otherwise an error will be emitted by Eligibility Exporter and the oncaller will be alerted. If an SLI has been defined in the binary flags but the eligibilities map does not contain it, the corresponding SLI time series will not be emitted by the Eligibility Exporter. This ensures a smooth rollout and compatibility between the data produced by different versions of the Eligibility Exporters. If eligibilities map contains a key for an SLI which has not been declared in the binary flags, there will be an error message emitted in the Eligibility Exporter log and the metric for the SLI in question will not be emitted.',
          },
        ),
      ),
    },
    {
      ref: 'GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibility',
      description: 'PerSliSloEligibility is a mapping from an SLI name to eligibility.',
    },
  )

export type GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibility = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema = Type.Object(
  {
    location: Type.Optional(
      Type.String({
        description: 'The location of the node, if different from instance location.',
      }),
    ),
    nodeId: Type.Optional(
      Type.String({
        description: 'The id of the node. This should be equal to SaasInstanceNode.node_id.',
      }),
    ),
    perSliEligibility: Type.Optional(
      GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema,
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadata',
    description:
      'Node information for custom per-node SLO implementations. SSA does not support per-node SLO, but producers can populate per-node information in SloMetadata for custom precomputations. SSA Eligibility Exporter will emit per-node metric based on this information.',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadata = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema = Type.Object(
  {
    nodes: Type.Optional(
      Type.Array(GoogleCloudSaasacceleratorManagementProvidersV1NodeSloMetadataSchema, {
        description:
          'Optional. List of nodes. Some producers need to use per-node metadata to calculate SLO. This field allows such producers to publish per-node SLO meta data, which will be consumed by SSA Eligibility Exporter and published in the form of per node metric to Monarch.',
      }),
    ),
    perSliEligibility: Type.Optional(
      GoogleCloudSaasacceleratorManagementProvidersV1PerSliSloEligibilitySchema,
    ),
    tier: Type.Optional(
      Type.String({
        description:
          'Name of the SLO tier the Instance belongs to. This name will be expected to match the tiers specified in the service SLO configuration. Field is mandatory and must not be empty.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1SloMetadata',
    description:
      'SloMetadata contains resources required for proper SLO classification of the instance.',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1SloMetadata = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema
>

export const GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema = Type.Object(
  {
    consumerDefinedName: Type.Optional(
      Type.String({
        description:
          'consumer_defined_name is the name of the instance set by the service consumers. Generally this is different from the `name` field which reperesents the system-assigned id of the instance which the service consumers do not recognize. This is a required field for tenants onboarding to Maintenance Window notifications (go/slm-rollout-maintenance-policies#prerequisites).',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    instanceType: Type.Optional(
      Type.String({
        description:
          "Optional. The instance_type of this instance of format: projects/{project_number}/locations/{location_id}/instanceTypes/{instance_type_id}. Instance Type represents a high-level tier or SKU of the service that this instance belong to. When enabled(eg: Maintenance Rollout), Rollout uses 'instance_type' along with 'software_versions' to determine whether instance needs an update or not.",
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Resource labels to represent user provided metadata. Each label is a key-value pair, where both the key and the value are arbitrary strings provided by the user.',
      }),
    ),
    maintenancePolicyNames: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. The MaintenancePolicies that have been attached to the instance. The key must be of the type name of the oneof policy name defined in MaintenancePolicy, and the referenced policy must define the same policy type. For details, please refer to go/cloud-saas-mw-ug. Should not be set if maintenance_settings.maintenance_policies is set.',
      }),
    ),
    maintenanceSchedules: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceScheduleSchema,
        {
          description:
            'The MaintenanceSchedule contains the scheduling information of published maintenance schedule with same key as software_versions.',
        },
      ),
    ),
    maintenanceSettings: Type.Optional(
      GoogleCloudSaasacceleratorManagementProvidersV1MaintenanceSettingsSchema,
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Unique name of the resource. It uses the form: `projects/{project_number}/locations/{location_id}/instances/{instance_id}` Note: This name is passed, stored and logged across the rollout system. So use of consumer project_id or any other consumer PII in the name is strongly discouraged for wipeout (go/wipeout) compliance. See go/elysium/project_ids#storage-guidance for more details.',
      }),
    ),
    notificationParameters: Type.Optional(
      Type.Record(
        Type.String(),
        GoogleCloudSaasacceleratorManagementProvidersV1NotificationParameterSchema,
        {
          description:
            'Optional. notification_parameter are information that service producers may like to include that is not relevant to Rollout. This parameter will only be passed to Gamma and Cloud Logging for notification/logging purpose.',
        },
      ),
    ),
    producerMetadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Output only. Custom string attributes used primarily to expose producer-specific information in monitoring dashboards. See go/get-instance-metadata.',
        readOnly: true,
      }),
    ),
    provisionedResources: Type.Optional(
      Type.Array(GoogleCloudSaasacceleratorManagementProvidersV1ProvisionedResourceSchema, {
        description:
          'Output only. The list of data plane resources provisioned for this instance, e.g. compute VMs. See go/get-instance-metadata.',
        readOnly: true,
      }),
    ),
    slmInstanceTemplate: Type.Optional(
      Type.String({
        description:
          "Link to the SLM instance template. Only populated when updating SLM instances via SSA's Actuation service adaptor. Service producers with custom control plane (e.g. Cloud SQL) doesn't need to populate this field. Instead they should use software_versions.",
      }),
    ),
    sloMetadata: Type.Optional(GoogleCloudSaasacceleratorManagementProvidersV1SloMetadataSchema),
    softwareVersions: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Software versions that are used to deploy this instance. This can be mutated by rollout services.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('UPDATING'),
          Type.Literal('REPAIRING'),
          Type.Literal('DELETING'),
          Type.Literal('ERROR'),
        ],
        {
          description:
            "Output only. Current lifecycle state of the resource (e.g. if it's being created or ready to use).",
          readOnly: true,
        },
      ),
    ),
    tenantProjectId: Type.Optional(
      Type.String({
        description:
          'Output only. ID of the associated GCP tenant project. See go/get-instance-metadata.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp when the resource was last modified.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudSaasacceleratorManagementProvidersV1Instance',
    description:
      'Instance represents the interface for SLM services to actuate the state of control plane resources. Example Instance in JSON, where consumer-project-number=123456, producer-project-id=cloud-sql: ```json Instance: { "name": "projects/123456/locations/us-east1/instances/prod-instance", "create_time": { "seconds": 1526406431, }, "labels": { "env": "prod", "foo": "bar" }, "state": READY, "software_versions": { "software_update": "cloud-sql-09-28-2018", }, "maintenance_policy_names": { "UpdatePolicy": "projects/123456/locations/us-east1/maintenancePolicies/prod-update-policy", } "tenant_project_id": "cloud-sql-test-tenant", "producer_metadata": { "cloud-sql-tier": "basic", "cloud-sql-instance-size": "1G", }, "provisioned_resources": [ { "resource-type": "compute-instance", "resource-url": "https://www.googleapis.com/compute/v1/projects/cloud-sql/zones/us-east1-b/instances/vm-1", } ], "maintenance_schedules": { "csa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, }, "ncsa_rollout": { "start_time": { "seconds": 1526406431, }, "end_time": { "seconds": 1535406431, }, } }, "consumer_defined_name": "my-sql-instance1", } ``` LINT.IfChange',
  },
)

export type GoogleCloudSaasacceleratorManagementProvidersV1Instance = Static<
  typeof GoogleCloudSaasacceleratorManagementProvidersV1InstanceSchema
>

export const LDAPSSettingsSchema = Type.Object(
  {
    certificate: Type.Optional(CertificateSchema),
    certificatePassword: Type.Optional(
      Type.String({
        description: 'Input only. The password used to encrypt the uploaded pfx certificate.',
      }),
    ),
    certificatePfx: Type.Optional(
      Type.String({
        description:
          'Input only. The uploaded PKCS12-formatted certificate to configure LDAPS with. It will enable the domain controllers in this domain to accept LDAPS connections (either LDAP over SSL/TLS or the StartTLS operation). A valid certificate chain must form a valid x.509 certificate chain (or be comprised of a single self-signed certificate. It must be encrypted with either: 1) PBES2 + PBKDF2 + AES256 encryption and SHA256 PRF; or 2) pbeWithSHA1And3-KeyTripleDES-CBC Private key must be included for the leaf / single self-signed certificate. Note: For a fqdn your-example-domain.com, the wildcard fqdn is *.your-example-domain.com. Specifically the leaf certificate must have: - Either a blank subject or a subject with CN matching the wildcard fqdn. - Exactly two SANs - the fqdn and wildcard fqdn. - Encipherment and digital key signature key usages. - Server authentication extended key usage (OID=1.3.6.1.5.5.7.3.1) - Private key must be in one of the following formats: RSA, ECDSA, ED25519. - Private key must have appropriate key length: 2048 for RSA, 256 for ECDSA - Signature algorithm of the leaf certificate cannot be MD2, MD5 or SHA1.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the LDAPS settings. Uses the form: `projects/{project}/locations/{location}/domains/{domain}`.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('UPDATING'),
          Type.Literal('ACTIVE'),
          Type.Literal('FAILED'),
        ],
        { description: 'Output only. The current state of this LDAPS settings.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update time.', readOnly: true }),
    ),
  },
  {
    ref: 'LDAPSSettings',
    description:
      'LDAPSSettings represents the ldaps settings for domain resource. LDAP is the Lightweight Directory Access Protocol, defined in https://tools.ietf.org/html/rfc4511. The settings object configures LDAP over SSL/TLS, whether it is over port 636 or the StartTLS operation. If LDAPSSettings is being changed, it will be placed into the UPDATING state, which indicates that the resource is being reconciled. At this point, Get will reflect an intermediate state.',
  },
)

export type LDAPSSettings = Static<typeof LDAPSSettingsSchema>

export const ListBackupsResponseSchema = Type.Object(
  {
    backups: Type.Optional(
      Type.Array(BackupSchema, { description: 'A list of Cloud AD backups in the domain.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListBackupsResponse',
    description: 'ListBackupsResponse is the response message for ListBackups method.',
  },
)

export type ListBackupsResponse = Static<typeof ListBackupsResponseSchema>

export const ListDomainsResponseSchema = Type.Object(
  {
    domains: Type.Optional(
      Type.Array(DomainSchema, {
        description: 'A list of Managed Identities Service domains in the project.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListDomainsResponse' },
)

export type ListDomainsResponse = Static<typeof ListDomainsResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const StatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const PeeringSchema = Type.Object(
  {
    authorizedNetwork: Type.Optional(
      Type.String({
        description:
          'Required. The full names of the Google Compute Engine [networks](/compute/docs/networks-and-firewalls#networks) to which the instance is connected. Caller needs to make sure that CIDR subnets do not overlap between networks, else peering creation will fail.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the instance was created.',
        readOnly: true,
      }),
    ),
    domainResource: Type.Optional(
      Type.String({
        description:
          'Required. Full domain resource path for the Managed AD Domain involved in peering. The resource path should be in the form: `projects/{project_id}/locations/global/domains/{domain_name}`',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional. Resource labels to represent user provided metadata.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Unique name of the peering in this scope including projects and location using the form: `projects/{project_id}/locations/global/peerings/{peering_id}`.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('CONNECTED'),
          Type.Literal('DISCONNECTED'),
          Type.Literal('DELETING'),
        ],
        { description: 'Output only. The current state of this Peering.', readOnly: true },
      ),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description:
          'Output only. Additional information about the current status of this peering, if available.',
        readOnly: true,
      }),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Last update time.', readOnly: true }),
    ),
  },
  { ref: 'Peering', description: 'Represents a Managed Microsoft Identities Peering.' },
)

export type Peering = Static<typeof PeeringSchema>

export const ListPeeringsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    peerings: Type.Optional(
      Type.Array(PeeringSchema, {
        description: 'A list of Managed Identities Service Peerings in the project.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListPeeringsResponse',
    description: 'ListPeeringsResponse is the response message for ListPeerings method.',
  },
)

export type ListPeeringsResponse = Static<typeof ListPeeringsResponseSchema>

export const SQLIntegrationSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the instance was created.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The unique name of the sql integration in the form of `projects/{project_id}/locations/global/domains/{domain_name}/sqlIntegrations/{sql_integration}`',
      }),
    ),
    sqlInstance: Type.Optional(
      Type.String({ description: 'The full resource name of an integrated sql instance' }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('READY'),
        ],
        { description: 'Output only. The current state of the managed OU.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Last update time for this SQL instance.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'SQLIntegration', description: 'Represents the SQL instance integrated with AD.' },
)

export type SQLIntegration = Static<typeof SQLIntegrationSchema>

export const ListSQLIntegrationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    sqlIntegrations: Type.Optional(
      Type.Array(SQLIntegrationSchema, { description: 'A list of SQLIntegrations of a domain.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'A list of locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListSQLIntegrationsResponse',
    description:
      'ListSQLIntegrationsResponse is the response message for ListSQLIntegrations method.',
  },
)

export type ListSQLIntegrationsResponse = Static<typeof ListSQLIntegrationsResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    cancelRequested: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    statusDetail: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const PolicySchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    ref: 'Policy',
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export type Policy = Static<typeof PolicySchema>

export const ReconfigureTrustRequestSchema = Type.Object(
  { trust: Type.Optional(TrustSchema) },
  { ref: 'ReconfigureTrustRequest' },
)

export type ReconfigureTrustRequest = Static<typeof ReconfigureTrustRequestSchema>

export const ResetAdminPasswordRequestSchema = Type.Object({}, { ref: 'ResetAdminPasswordRequest' })

export type ResetAdminPasswordRequest = Static<typeof ResetAdminPasswordRequestSchema>

export const ResetAdminPasswordResponseSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({ description: 'A random password. See admin for more information.' }),
    ),
  },
  { ref: 'ResetAdminPasswordResponse' },
)

export type ResetAdminPasswordResponse = Static<typeof ResetAdminPasswordResponseSchema>

export const RestoreDomainRequestSchema = Type.Object(
  {
    backupId: Type.Optional(
      Type.String({ description: 'Required. ID of the backup to be restored' }),
    ),
  },
  {
    ref: 'RestoreDomainRequest',
    description: 'RestoreDomainRequest is the request received by RestoreDomain rpc',
  },
)

export type RestoreDomainRequest = Static<typeof RestoreDomainRequestSchema>

export const SetIamPolicyRequestSchema = Type.Object(
  { policy: Type.Optional(PolicySchema) },
  { ref: 'SetIamPolicyRequest', description: 'Request message for `SetIamPolicy` method.' },
)

export type SetIamPolicyRequest = Static<typeof SetIamPolicyRequestSchema>

export const TestIamPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsRequest',
    description: 'Request message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsRequest = Static<typeof TestIamPermissionsRequestSchema>

export const TestIamPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  {
    ref: 'TestIamPermissionsResponse',
    description: 'Response message for `TestIamPermissions` method.',
  },
)

export type TestIamPermissionsResponse = Static<typeof TestIamPermissionsResponseSchema>

export const ValidateTrustRequestSchema = Type.Object(
  { trust: Type.Optional(TrustSchema) },
  { ref: 'ValidateTrustRequest' },
)

export type ValidateTrustRequest = Static<typeof ValidateTrustRequestSchema>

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
