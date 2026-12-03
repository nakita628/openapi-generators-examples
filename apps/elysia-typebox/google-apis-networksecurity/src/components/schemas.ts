import { t } from 'elysia'

export const AddAddressGroupItemsRequestSchema = t.Object(
  {
    items: t.Optional(t.Array(t.String(), { description: 'Required. List of items to add.' })),
    requestId: t.Optional(
      t.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { description: 'Request used by the AddAddressGroupItems method.' },
)

export const AddressGroupSchema = t.Object(
  {
    capacity: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. Capacity of the Address Group',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. Free-text description of the resource.' }),
    ),
    items: t.Optional(t.Array(t.String(), { description: 'Optional. List of items.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Set of label tags associated with the AddressGroup resource.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the AddressGroup resource. It matches pattern `projects/*/locations/{location}/addressGroups/`.',
      }),
    ),
    selfLink: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined fully-qualified URL for this resource.',
        readOnly: true,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'IPV4', 'IPV6'], {
        description:
          'Required. The type of the Address Group. Possible values are "IPv4" or "IPV6".',
        default: undefined,
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'AddressGroup is a resource that specifies how a collection of IP/DNS used in Firewall Policy.',
  },
)

export const HttpHeaderMatchSchema = t.Object(
  {
    headerName: t.Optional(
      t.String({
        description:
          'Required. The name of the HTTP header to match. For matching against the HTTP request\'s authority, use a headerMatch with the header name ":authority". For matching a request\'s method, use the headerName ":method".',
      }),
    ),
    regexMatch: t.Optional(
      t.String({
        description:
          "Required. The value of the header must match the regular expression specified in regexMatch. For regular expression grammar, please see: en.cppreference.com/w/cpp/regex/ecmascript For matching against a port specified in the HTTP request, use a headerMatch with headerName set to Host and a regular expression that satisfies the RFC2616 Host header's port specifier.",
      }),
    ),
  },
  { description: 'Specification of HTTP header match attributes.' },
)

export const DestinationSchema = t.Object(
  {
    hosts: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. List of host names to match. Matched against the ":authority" header in http requests. At least one host should match. Each host can be an exact match, or a prefix match (example "mydomain.*") or a suffix match (example "*.myorg.com") or a presence (any) match "*".',
      }),
    ),
    httpHeaderMatch: t.Optional(HttpHeaderMatchSchema),
    methods: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. A list of HTTP methods to match. At least one method should match. Should not be set for gRPC services.',
      }),
    ),
    ports: t.Optional(
      t.Array(t.Integer({ format: 'uint32', maximum: 9007199254740991 }), {
        description:
          'Required. List of destination ports to match. At least one port should match.',
      }),
    ),
  },
  { description: 'Specification of traffic destination attributes.' },
)

export const SourceSchema = t.Object(
  {
    ipBlocks: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. List of CIDR ranges to match based on source IP address. At least one IP block should match. Single IP (e.g., "1.2.3.4") and CIDR (e.g., "1.2.3.0/24") are supported. Authorization based on source IP alone should be avoided. The IP addresses of any load balancers or proxies should be considered untrusted.',
      }),
    ),
    principals: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. List of peer identities to match for authorization. At least one principal should match. Each peer can be an exact match, or a prefix match (example, "namespace/*") or a suffix match (example, "*/service-account") or a presence match "*". Authorization based on the principal name without certificate validation (configured by ServerTlsPolicy resource) is considered insecure.',
      }),
    ),
  },
  { description: 'Specification of traffic source attributes.' },
)

export const RuleSchema = t.Object(
  {
    destinations: t.Optional(
      t.Array(DestinationSchema, {
        description:
          "Optional. List of attributes for the traffic destination. All of the destinations must match. A destination is a match if a request matches all the specified hosts, ports, methods and headers. If not set, the action specified in the 'action' field will be applied without any rule checks for the destination.",
      }),
    ),
    sources: t.Optional(
      t.Array(SourceSchema, {
        description:
          "Optional. List of attributes for the traffic source. All of the sources must match. A source is a match if both principals and ip_blocks match. If not set, the action specified in the 'action' field will be applied without any rule checks for the source.",
      }),
    ),
  },
  { description: 'Specification of rules.' },
)

export const AuthorizationPolicySchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['ACTION_UNSPECIFIED', 'ALLOW', 'DENY'], {
        description:
          'Required. The action to take when a rule match is found. Possible values are "ALLOW" or "DENY".',
        default: undefined,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. Free-text description of the resource.' }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Set of label tags associated with the AuthorizationPolicy resource.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the AuthorizationPolicy resource. It matches pattern `projects/{project}/locations/{location}/authorizationPolicies/`.',
      }),
    ),
    rules: t.Optional(
      t.Array(RuleSchema, {
        description:
          "Optional. List of rules to match. Note that at least one of the rules must match in order for the action specified in the 'action' field to be taken. A rule is a match if there is a matching source and destination. If left blank, the action specified in the `action` field will be applied on every request.",
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      "AuthorizationPolicy is a resource that specifies how a server should authorize incoming connections. This resource in itself does not change the configuration unless it's attached to a target https proxy or endpoint config selector resource.",
  },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const CertificateProviderInstanceSchema = t.Object(
  {
    pluginInstance: t.Optional(
      t.String({
        description:
          'Required. Plugin instance name, used to locate and load CertificateProvider instance configuration. Set to "google_cloud_private_spiffe" to use Certificate Authority Service certificate provider instance.',
      }),
    ),
  },
  {
    description:
      'Specification of a TLS certificate provider instance. Workloads may have one or more CertificateProvider instances (plugins) and one of them is enabled and configured by specifying this message. Workloads use the values from this message to locate and load the CertificateProvider instance configuration.',
  },
)

export const GoogleCloudNetworksecurityV1beta1GrpcEndpointSchema = t.Object(
  {
    targetUri: t.Optional(
      t.String({
        description:
          'Required. The target URI of the gRPC endpoint. Only UDS path is supported, and should start with "unix:".',
      }),
    ),
  },
  { description: 'Specification of the GRPC Endpoint.' },
)

export const GoogleCloudNetworksecurityV1beta1CertificateProviderSchema = t.Object(
  {
    certificateProviderInstance: t.Optional(CertificateProviderInstanceSchema),
    grpcEndpoint: t.Optional(GoogleCloudNetworksecurityV1beta1GrpcEndpointSchema),
  },
  {
    description:
      'Specification of certificate provider. Defines the mechanism to obtain the certificate and private key for peer to peer authentication.',
  },
)

export const ValidationCASchema = t.Object(
  {
    certificateProviderInstance: t.Optional(CertificateProviderInstanceSchema),
    grpcEndpoint: t.Optional(GoogleCloudNetworksecurityV1beta1GrpcEndpointSchema),
  },
  {
    description:
      'Specification of ValidationCA. Defines the mechanism to obtain the Certificate Authority certificate to validate the peer certificate.',
  },
)

export const ClientTlsPolicySchema = t.Object(
  {
    clientCertificate: t.Optional(GoogleCloudNetworksecurityV1beta1CertificateProviderSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. Free-text description of the resource.' }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional. Set of label tags associated with the resource.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the ClientTlsPolicy resource. It matches the pattern `projects/*/locations/{location}/clientTlsPolicies/{client_tls_policy}`',
      }),
    ),
    serverValidationCa: t.Optional(
      t.Array(ValidationCASchema, {
        description:
          'Optional. Defines the mechanism to obtain the Certificate Authority certificate to validate the server certificate. If empty, client does not validate the server certificate.',
      }),
    ),
    sni: t.Optional(
      t.String({
        description:
          'Optional. Server Name Indication string to present to the server during TLS handshake. E.g: "secure.example.com".',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'ClientTlsPolicy is a resource that specifies how a client should authenticate connections to backends of a service. This resource itself does not affect configuration unless it is attached to a backend service resource.',
  },
)

export const CloneAddressGroupItemsRequestSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
    sourceAddressGroup: t.Optional(
      t.String({ description: 'Required. Source address group to clone items from.' }),
    ),
  },
  { description: 'Request used by the CloneAddressGroupItems method.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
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

export const GatewaySecurityPolicySchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. Free-text description of the resource.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the resource. Name is of the form projects/{project}/locations/{location}/gatewaySecurityPolicies/{gateway_security_policy} gateway_security_policy should match the pattern:(^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$).',
      }),
    ),
    tlsInspectionPolicy: t.Optional(
      t.String({
        description:
          'Optional. Name of a TLS Inspection Policy resource that defines how TLS inspection will be performed for any rule(s) which enables it.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'The GatewaySecurityPolicy resource contains a collection of GatewaySecurityPolicyRules and associated metadata.',
  },
)

export const GatewaySecurityPolicyRuleSchema = t.Object(
  {
    applicationMatcher: t.Optional(
      t.String({
        description: 'Optional. CEL expression for matching on L7/application level criteria.',
      }),
    ),
    basicProfile: t.Optional(
      t.UnionEnum(['BASIC_PROFILE_UNSPECIFIED', 'ALLOW', 'DENY'], {
        description: 'Required. Profile which tells what the primitive action should be.',
        default: undefined,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the rule was created.', readOnly: true }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. Free-text description of the resource.' }),
    ),
    enabled: t.Optional(t.Boolean({ description: 'Required. Whether the rule is enforced.' })),
    name: t.Optional(
      t.String({
        description:
          'Required. Immutable. Name of the resource. ame is the full resource name so projects/{project}/locations/{location}/gatewaySecurityPolicies/{gateway_security_policy}/rules/{rule} rule should match the pattern: (^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$).',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Required. Priority of the rule. Lower number corresponds to higher precedence.',
      }),
    ),
    sessionMatcher: t.Optional(
      t.String({ description: 'Required. CEL expression for matching on session criteria.' }),
    ),
    tlsInspectionEnabled: t.Optional(
      t.Boolean({
        description:
          'Optional. Flag to enable TLS inspection of traffic matching on , can only be true if the parent GatewaySecurityPolicy references a TLSInspectionConfig.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the rule was updated.', readOnly: true }),
    ),
  },
  {
    description:
      'The GatewaySecurityPolicyRule resource is in a nested collection within a GatewaySecurityPolicy and represents a traffic matching condition and associated action to perform.',
  },
)

export const GoogleIamV1AuditLogConfigSchema = t.Object(
  {
    exemptedMembers: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: t.Optional(
      t.UnionEnum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'], {
        description: 'The log type that this config enables.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export const GoogleIamV1AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(GoogleIamV1AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export const GoogleIamV1BindingSchema = t.Object(
  {
    condition: t.Optional(ExprSchema),
    members: t.Optional(
      t.Array(t.String(), {
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      }),
    ),
    role: t.Optional(
      t.String({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      }),
    ),
  },
  { description: 'Associates `members`, or principals, with a `role`.' },
)

export const GoogleIamV1PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(GoogleIamV1AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(GoogleIamV1BindingSchema, {
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      }),
    ),
    etag: t.Optional(
      t.String({
        format: 'byte',
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      }),
    ),
  },
  {
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  },
)

export const GoogleIamV1SetIamPolicyRequestSchema = t.Object(
  {
    policy: t.Optional(GoogleIamV1PolicySchema),
    updateMask: t.Optional(
      t.String({
        description:
          'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
      }),
    ),
  },
  { description: 'Request message for `SetIamPolicy` method.' },
)

export const GoogleIamV1TestIamPermissionsRequestSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description:
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
      }),
    ),
  },
  { description: 'Request message for `TestIamPermissions` method.' },
)

export const GoogleIamV1TestIamPermissionsResponseSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(t.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { description: 'Response message for `TestIamPermissions` method.' },
)

export const ListAddressGroupReferencesResponseAddressGroupReferenceSchema = t.Object(
  {
    firewallPolicy: t.Optional(
      t.String({ description: 'FirewallPolicy that is using the Address Group.' }),
    ),
    rulePriority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Rule priority of the FirewallPolicy that is using the Address Group.',
      }),
    ),
  },
  { description: 'The Reference of AddressGroup.' },
)

export const ListAddressGroupReferencesResponseSchema = t.Object(
  {
    addressGroupReferences: t.Optional(
      t.Array(ListAddressGroupReferencesResponseAddressGroupReferenceSchema, {
        description: 'A list of references that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
  },
  { description: 'Response of the ListAddressGroupReferences method.' },
)

export const ListAddressGroupsResponseSchema = t.Object(
  {
    addressGroups: t.Optional(
      t.Array(AddressGroupSchema, { description: 'List of AddressGroups resources.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
  },
  { description: 'Response returned by the ListAddressGroups method.' },
)

export const ListAuthorizationPoliciesResponseSchema = t.Object(
  {
    authorizationPolicies: t.Optional(
      t.Array(AuthorizationPolicySchema, {
        description: 'List of AuthorizationPolicies resources.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
  },
  { description: 'Response returned by the ListAuthorizationPolicies method.' },
)

export const ListClientTlsPoliciesResponseSchema = t.Object(
  {
    clientTlsPolicies: t.Optional(
      t.Array(ClientTlsPolicySchema, { description: 'List of ClientTlsPolicy resources.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
  },
  { description: 'Response returned by the ListClientTlsPolicies method.' },
)

export const ListGatewaySecurityPoliciesResponseSchema = t.Object(
  {
    gatewaySecurityPolicies: t.Optional(
      t.Array(GatewaySecurityPolicySchema, {
        description: 'List of GatewaySecurityPolicies resources.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          "If there might be more results than those appearing in this response, then 'next_page_token' is included. To get the next set of results, call this method again using the value of 'next_page_token' as 'page_token'.",
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response returned by the ListGatewaySecurityPolicies method.' },
)

export const ListGatewaySecurityPolicyRulesResponseSchema = t.Object(
  {
    gatewaySecurityPolicyRules: t.Optional(
      t.Array(GatewaySecurityPolicyRuleSchema, {
        description: 'List of GatewaySecurityPolicyRule resources.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          "If there might be more results than those appearing in this response, then 'next_page_token' is included. To get the next set of results, call this method again using the value of 'next_page_token' as 'page_token'.",
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response returned by the ListGatewaySecurityPolicyRules method.' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud Platform location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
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

export const MTLSPolicySchema = t.Object(
  {
    clientValidationCa: t.Optional(
      t.Array(ValidationCASchema, {
        description:
          'Required if the policy is to be used with Traffic Director. For External HTTPS LB it must be empty. Defines the mechanism to obtain the Certificate Authority certificate to validate the client certificate.',
      }),
    ),
    clientValidationMode: t.Optional(
      t.UnionEnum(
        [
          'CLIENT_VALIDATION_MODE_UNSPECIFIED',
          'ALLOW_INVALID_OR_MISSING_CLIENT_CERT',
          'REJECT_INVALID',
        ],
        {
          description:
            'Specifies whether client connections proceed when a client presents an invalid certificate or no certificate. Required if the policy is to be used with the External HTTPS LB. For Traffic Director it must be empty.',
          default: undefined,
        },
      ),
    ),
    clientValidationTrustConfig: t.Optional(
      t.String({
        description:
          'Reference to the TrustConfig from certificatemanager.googleapis.com namespace. If specified, the chain validation will be performed against certificates configured in the given TrustConfig. Allowed only if the policy is to be used with External HTTPS LB.',
      }),
    ),
  },
  { description: 'Specification of the MTLSPolicy.' },
)

export const ServerTlsPolicySchema = t.Object(
  {
    allowOpen: t.Optional(
      t.Boolean({
        description:
          'Can be enabled only for Traffic Director policies, must be false for External HTTPS LB policies. Determines if server allows plaintext connections. If set to true, server allows plain text connections. By default, it is set to false. This setting is not exclusive of other encryption modes. For example, if `allow_open` and `mtls_policy` are set, server allows both plain text and mTLS connections. See documentation of other encryption modes to confirm compatibility. Consider using it if you wish to upgrade in place your deployment to TLS while having mixed TLS and non-TLS traffic reaching port :80.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(t.String({ description: 'Free-text description of the resource.' })),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Set of label tags associated with the resource.',
      }),
    ),
    mtlsPolicy: t.Optional(MTLSPolicySchema),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the ServerTlsPolicy resource. It matches the pattern `projects/*/locations/{location}/serverTlsPolicies/{server_tls_policy}`',
      }),
    ),
    serverCertificate: t.Optional(GoogleCloudNetworksecurityV1beta1CertificateProviderSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'ServerTlsPolicy is a resource that specifies how a server should authenticate incoming requests. This resource itself does not affect configuration unless it is attached to a target HTTPS proxy or endpoint config selector resource. ServerTlsPolicy in the form accepted by External HTTPS Load Balancer can be attached only to TargetHttpsProxy with an `EXTERNAL` or `EXTERNAL_MANAGED` load balancing scheme. Traffic Director compatible ServerTlsPolicies can be attached to EndpointPolicy and TargetHttpsProxy with Traffic Director `INTERNAL_SELF_MANAGED` load balancing scheme.',
  },
)

export const ListServerTlsPoliciesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    serverTlsPolicies: t.Optional(
      t.Array(ServerTlsPolicySchema, { description: 'List of ServerTlsPolicy resources.' }),
    ),
  },
  { description: 'Response returned by the ListServerTlsPolicies method.' },
)

export const TlsInspectionPolicySchema = t.Object(
  {
    caPool: t.Optional(
      t.String({
        description:
          'Required. A CA pool resource used to issue interception certificates. The CA pool string has a relative resource path following the form "projects/{project}/locations/{location}/caPools/{ca_pool}".',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. Free-text description of the resource.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the resource. Name is of the form projects/{project}/locations/{location}/tlsInspectionPolicies/{tls_inspection_policy} tls_inspection_policy should match the pattern:(^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$).',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The timestamp when the resource was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'The TlsInspectionPolicy resource contains references to CA pools in Certificate Authority Service and associated metadata.',
  },
)

export const ListTlsInspectionPoliciesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          "If there might be more results than those appearing in this response, then 'next_page_token' is included. To get the next set of results, call this method again using the value of 'next_page_token' as 'page_token'.",
      }),
    ),
    tlsInspectionPolicies: t.Optional(
      t.Array(TlsInspectionPolicySchema, {
        description: 'List of TlsInspectionPolicies resources.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response returned by the ListTlsInspectionPolicies method.' },
)

export const UrlListSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the security policy was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({ description: 'Optional. Free-text description of the resource.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Name of the resource provided by the user. Name is of the form projects/{project}/locations/{location}/urlLists/{url_list} url_list should match the pattern:(^[a-z]([a-z0-9-]{0,61}[a-z0-9])?$).',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the security policy was updated.',
        readOnly: true,
      }),
    ),
    values: t.Optional(t.Array(t.String(), { description: 'Required. FQDNs and URLs.' })),
  },
  {
    description:
      'UrlList proto helps users to set reusable, independently manageable lists of hosts, host patterns, URLs, URL patterns.',
  },
)

export const ListUrlListsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'If there might be more results than those appearing in this response, then `next_page_token` is included. To get the next set of results, call this method again using the value of `next_page_token` as `page_token`.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
    urlLists: t.Optional(t.Array(UrlListSchema, { description: 'List of UrlList resources.' })),
  },
  { description: 'Response returned by the ListUrlLists method.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)

export const RemoveAddressGroupItemsRequestSchema = t.Object(
  {
    items: t.Optional(t.Array(t.String(), { description: 'Required. List of items to remove.' })),
    requestId: t.Optional(
      t.String({
        description:
          'Optional. An optional request ID to identify requests. Specify a unique request ID so that if you must retry your request, the server will know to ignore the request if it has already been completed. The server will guarantee that for at least 60 minutes since the first request. For example, consider a situation where you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if original operation with the same request ID was received, and if so, will ignore the second request. This prevents clients from accidentally creating duplicate commitments. The request ID must be a valid UUID with the exception that zero UUID is not supported (00000000-0000-0000-0000-000000000000).',
      }),
    ),
  },
  { description: 'Request used by the RemoveAddressGroupItems method.' },
)
