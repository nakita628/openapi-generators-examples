import { t } from 'elysia'

export const DiagnosticSchema = t.Object({
  field: t.Optional(
    t.String({
      description:
        'JsonPath expression on the resource that if non empty, indicates that this field needs to be extracted as a diagnostic.',
    }),
  ),
  level: t.Optional(
    t.UnionEnum(['UNKNOWN', 'INFORMATION', 'WARNING', 'ERROR'], {
      description: 'Level to record this diagnostic.',
      default: undefined,
    }),
  ),
})

export const PollingOptionsSchema = t.Object({
  diagnostics: t.Optional(
    t.Array(DiagnosticSchema, {
      description:
        'An array of diagnostics to be collected by Deployment Manager, these diagnostics will be displayed to the user.',
    }),
  ),
  failCondition: t.Optional(
    t.String({ description: 'JsonPath expression that determines if the request failed.' }),
  ),
  finishCondition: t.Optional(
    t.String({ description: 'JsonPath expression that determines if the request is completed.' }),
  ),
  pollingLink: t.Optional(
    t.String({
      description: 'JsonPath expression that evaluates to string, it indicates where to poll.',
    }),
  ),
  targetLink: t.Optional(
    t.String({
      description:
        'JsonPath expression, after polling is completed, indicates where to fetch the resource.',
    }),
  ),
})

export const AsyncOptionsSchema = t.Object(
  {
    methodMatch: t.Optional(
      t.String({ description: 'Method regex where this policy will apply.' }),
    ),
    pollingOptions: t.Optional(PollingOptionsSchema),
  },
  { description: 'Async options that determine when a resource should finish.' },
)

export const AuditLogConfigSchema = t.Object(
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

export const AuditConfigSchema = t.Object(
  {
    auditLogConfigs: t.Optional(
      t.Array(AuditLogConfigSchema, {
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

export const InputMappingSchema = t.Object(
  {
    fieldName: t.Optional(
      t.String({ description: 'The name of the field that is going to be injected.' }),
    ),
    location: t.Optional(
      t.UnionEnum(['UNKNOWN', 'PATH', 'QUERY', 'BODY', 'HEADER'], {
        description: 'The location where this mapping applies.',
        default: undefined,
      }),
    ),
    methodMatch: t.Optional(
      t.String({ description: 'Regex to evaluate on method to decide if input applies.' }),
    ),
    value: t.Optional(t.String({ description: 'A jsonPath expression to select an element.' })),
  },
  {
    description:
      "InputMapping creates a 'virtual' property that will be injected into the properties before sending the request to the underlying API.",
  },
)

export const ValidationOptionsSchema = t.Object(
  {
    schemaValidation: t.Optional(
      t.UnionEnum(['UNKNOWN', 'IGNORE', 'IGNORE_WITH_WARNINGS', 'FAIL'], {
        description:
          'Customize how deployment manager will validate the resource against schema errors.',
        default: undefined,
      }),
    ),
    undeclaredProperties: t.Optional(
      t.UnionEnum(
        ['UNKNOWN', 'INCLUDE', 'IGNORE', 'INCLUDE_WITH_WARNINGS', 'IGNORE_WITH_WARNINGS', 'FAIL'],
        {
          description: 'Specify what to do with extra properties when executing a request.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Options for how to validate and process properties on a resource.' },
)

export const OptionsSchema = t.Object(
  {
    asyncOptions: t.Optional(
      t.Array(AsyncOptionsSchema, {
        description: 'Options regarding how to thread async requests.',
      }),
    ),
    inputMappings: t.Optional(
      t.Array(InputMappingSchema, { description: 'The mappings that apply for requests.' }),
    ),
    validationOptions: t.Optional(ValidationOptionsSchema),
    virtualProperties: t.Optional(
      t.String({
        description:
          'Additional properties block described as a jsonSchema, these properties will never be part of the json payload, but they can be consumed by InputMappings, this must be a valid json schema draft-04. The properties specified here will be decouple in a different section. This schema will be merged to the schema validation, and properties here will be extracted From the payload and consumed explicitly by InputMappings. ex: field1: type: string field2: type: number',
      }),
    ),
  },
  { description: 'Options allows customized resource handling by Deployment Manager.' },
)

export const CollectionOverrideSchema = t.Object(
  {
    collection: t.Optional(
      t.String({ description: 'The collection that identifies this resource within its service.' }),
    ),
    options: t.Optional(OptionsSchema),
  },
  {
    description:
      'CollectionOverride allows resource handling overrides for specific resources within a BaseType',
  },
)

export const BasicAuthSchema = t.Object(
  { password: t.Optional(t.String()), user: t.Optional(t.String()) },
  { description: 'Basic Auth used as a credential.' },
)

export const ServiceAccountSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          'The IAM service account email address like test@myproject.iam.gserviceaccount.com',
      }),
    ),
  },
  { description: 'Service Account used as a credential.' },
)

export const CredentialSchema = t.Object(
  {
    basicAuth: t.Optional(BasicAuthSchema),
    serviceAccount: t.Optional(ServiceAccountSchema),
    useProjectDefault: t.Optional(
      t.Boolean({
        description: 'Specify to use the project default credential, only supported by Deployment.',
      }),
    ),
  },
  {
    description:
      'The credential used by Deployment Manager and TypeProvider. Only one of the options is permitted.',
  },
)

export const BaseTypeSchema = t.Object(
  {
    collectionOverrides: t.Optional(
      t.Array(CollectionOverrideSchema, {
        description: 'Allows resource handling overrides for specific collections',
      }),
    ),
    credential: t.Optional(CredentialSchema),
    descriptorUrl: t.Optional(t.String({ description: 'Descriptor Url for the this type.' })),
    options: t.Optional(OptionsSchema),
  },
  { description: 'BaseType that describes a service-backed Type.' },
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

export const BindingSchema = t.Object(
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

export const CompositeTypeLabelEntrySchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key of the label' })),
    value: t.Optional(t.String({ description: 'Value of the label' })),
  },
  { description: 'Label object for CompositeTypes' },
)

export const OperationSchema = t.Object(
  {
    clientOperationId: t.Optional(
      t.String({
        description:
          '[Output Only] The value of `requestId` if you provided it in the request. Not present otherwise.',
      }),
    ),
    creationTimestamp: t.Optional(
      t.String({ description: '[Deprecated] This field is deprecated.' }),
    ),
    description: t.Optional(
      t.String({
        description:
          '[Output Only] A textual description of the operation, which is set when the operation is created.',
      }),
    ),
    endTime: t.Optional(
      t.String({
        description:
          '[Output Only] The time that this operation was completed. This value is in RFC3339 text format.',
      }),
    ),
    error: t.Optional(
      t.Object(
        {
          errors: t.Optional(
            t.Array(
              t.Object({
                code: t.Optional(
                  t.String({
                    description: '[Output Only] The error type identifier for this error.',
                  }),
                ),
                location: t.Optional(
                  t.String({
                    description:
                      '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
                  }),
                ),
                message: t.Optional(
                  t.String({
                    description: '[Output Only] An optional, human-readable error message.',
                  }),
                ),
              }),
              {
                description:
                  '[Output Only] The array of errors encountered while processing this operation.',
              },
            ),
          ),
        },
        {
          description:
            '[Output Only] If errors are generated during processing of the operation, this field will be populated.',
        },
      ),
    ),
    httpErrorMessage: t.Optional(
      t.String({
        description:
          '[Output Only] If the operation fails, this field contains the HTTP error message that was returned, such as `NOT FOUND`.',
      }),
    ),
    httpErrorStatusCode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[Output Only] If the operation fails, this field contains the HTTP error status code that was returned. For example, a `404` means the resource was not found.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          '[Output Only] The unique identifier for the operation. This identifier is defined by the server.',
      }),
    ),
    insertTime: t.Optional(
      t.String({
        description:
          '[Output Only] The time that this operation was requested. This value is in RFC3339 text format.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          '[Output Only] Type of the resource. Always `compute#operation` for Operation resources.',
        default: 'compute#operation',
      }),
    ),
    name: t.Optional(t.String({ description: '[Output Only] Name of the operation.' })),
    operationGroupId: t.Optional(
      t.String({
        description:
          '[Output Only] An ID that represents a group of operations, such as when a group of operations results from a `bulkInsert` API request.',
      }),
    ),
    operationType: t.Optional(
      t.String({
        description:
          '[Output Only] The type of operation, such as `insert`, `update`, or `delete`, and so on.',
      }),
    ),
    progress: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          '[Output Only] An optional progress indicator that ranges from 0 to 100. There is no requirement that this be linear or support any granularity of operations. This should not be used to guess when the operation will be complete. This number should monotonically increase as the operation progresses.',
      }),
    ),
    region: t.Optional(
      t.String({
        description:
          '[Output Only] The URL of the region where the operation resides. Only applicable when performing regional operations.',
      }),
    ),
    selfLink: t.Optional(
      t.String({ description: '[Output Only] Server-defined URL for the resource.' }),
    ),
    startTime: t.Optional(
      t.String({
        description:
          '[Output Only] The time that this operation was started by the server. This value is in RFC3339 text format.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['PENDING', 'RUNNING', 'DONE'], {
        description:
          '[Output Only] The status of the operation, which can be one of the following: `PENDING`, `RUNNING`, or `DONE`.',
        default: undefined,
      }),
    ),
    statusMessage: t.Optional(
      t.String({
        description:
          '[Output Only] An optional textual description of the current status of the operation.',
      }),
    ),
    targetId: t.Optional(
      t.String({
        description:
          '[Output Only] The unique target ID, which identifies a specific incarnation of the target resource.',
      }),
    ),
    targetLink: t.Optional(
      t.String({
        description:
          '[Output Only] The URL of the resource that the operation modifies. For operations related to creating a snapshot, this points to the persistent disk that the snapshot was created from.',
      }),
    ),
    user: t.Optional(
      t.String({
        description:
          '[Output Only] User who requested the operation, for example: `user@example.com`.',
      }),
    ),
    warnings: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(
            t.UnionEnum(
              [
                'DEPRECATED_RESOURCE_USED',
                'NO_RESULTS_ON_PAGE',
                'UNREACHABLE',
                'NEXT_HOP_ADDRESS_NOT_ASSIGNED',
                'NEXT_HOP_INSTANCE_NOT_FOUND',
                'NEXT_HOP_INSTANCE_NOT_ON_NETWORK',
                'NEXT_HOP_CANNOT_IP_FORWARD',
                'NEXT_HOP_NOT_RUNNING',
                'INJECTED_KERNELS_DEPRECATED',
                'REQUIRED_TOS_AGREEMENT',
                'DISK_SIZE_LARGER_THAN_IMAGE_SIZE',
                'RESOURCE_NOT_DELETED',
                'SINGLE_INSTANCE_PROPERTY_TEMPLATE',
                'NOT_CRITICAL_ERROR',
                'CLEANUP_FAILED',
                'FIELD_VALUE_OVERRIDEN',
                'RESOURCE_IN_USE_BY_OTHER_RESOURCE_WARNING',
                'MISSING_TYPE_DEPENDENCY',
                'EXTERNAL_API_WARNING',
                'SCHEMA_VALIDATION_IGNORED',
                'UNDECLARED_PROPERTIES',
                'EXPERIMENTAL_TYPE_USED',
                'DEPRECATED_TYPE_USED',
                'PARTIAL_SUCCESS',
                'LARGE_DEPLOYMENT_WARNING',
                'NEXT_HOP_INSTANCE_HAS_NO_IPV6_INTERFACE',
                'INVALID_HEALTH_CHECK_FOR_DYNAMIC_WIEGHTED_LB',
              ],
              {
                description:
                  '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
                default: undefined,
              },
            ),
          ),
          data: t.Optional(
            t.Array(
              t.Object({
                key: t.Optional(
                  t.String({
                    description:
                      '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                  }),
                ),
                value: t.Optional(
                  t.String({
                    description: '[Output Only] A warning data value corresponding to the key.',
                  }),
                ),
              }),
              {
                description:
                  '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
              },
            ),
          ),
          message: t.Optional(
            t.String({
              description: '[Output Only] A human-readable description of the warning code.',
            }),
          ),
        }),
        {
          description:
            '[Output Only] If warning messages are generated during processing of the operation, this field will be populated.',
        },
      ),
    ),
    zone: t.Optional(
      t.String({
        description:
          '[Output Only] The URL of the zone where the operation resides. Only applicable when performing per-zone operations.',
      }),
    ),
  },
  {
    description:
      'Represents an Operation resource. Google Compute Engine has three Operation resources: * [Global](/compute/docs/reference/rest/{$api_version}/globalOperations) * [Regional](/compute/docs/reference/rest/{$api_version}/regionOperations) * [Zonal](/compute/docs/reference/rest/{$api_version}/zoneOperations) You can use an operation resource to manage asynchronous API requests. For more information, read Handling API responses. Operations can be global, regional or zonal. - For global operations, use the `globalOperations` resource. - For regional operations, use the `regionOperations` resource. - For zonal operations, use the `zonalOperations` resource. For more information, read Global, Regional, and Zonal Resources.',
  },
)

export const ImportFileSchema = t.Object({
  content: t.Optional(t.String({ description: 'The contents of the file.' })),
  name: t.Optional(t.String({ description: 'The name of the file.' })),
})

export const TemplateContentsSchema = t.Object(
  {
    imports: t.Optional(
      t.Array(ImportFileSchema, { description: 'Import files referenced by the main template.' }),
    ),
    interpreter: t.Optional(
      t.UnionEnum(['UNKNOWN_INTERPRETER', 'PYTHON', 'JINJA'], {
        description: 'Which interpreter (python or jinja) should be used during expansion.',
        default: undefined,
      }),
    ),
    mainTemplate: t.Optional(t.String({ description: 'The filename of the mainTemplate' })),
    schema: t.Optional(t.String({ description: 'The contents of the template schema.' })),
    template: t.Optional(t.String({ description: 'The contents of the main template file.' })),
  },
  { description: 'Files that make up the template contents of a template type.' },
)

export const CompositeTypeSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'An optional textual description of the resource; provided by the client when the resource is created.',
      }),
    ),
    id: t.Optional(t.String()),
    insertTime: t.Optional(
      t.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
    ),
    labels: t.Optional(
      t.Array(CompositeTypeLabelEntrySchema, {
        description:
          'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
      }),
    ),
    operation: t.Optional(OperationSchema),
    selfLink: t.Optional(
      t.String({ description: 'Output only. Server defined URL for the resource.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED'], {
        default: undefined,
      }),
    ),
    templateContents: t.Optional(TemplateContentsSchema),
  },
  { description: 'Holds the composite type.' },
)

export const CompositeTypesListResponseSchema = t.Object(
  {
    compositeTypes: t.Optional(
      t.Array(CompositeTypeSchema, {
        description:
          'Output only. A list of resource composite types supported by Deployment Manager.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token used to continue a truncated list request.' }),
    ),
  },
  { description: 'A response that returns all Composite Types supported by Deployment Manager' },
)

export const ConfigFileSchema = t.Object({
  content: t.Optional(t.String({ description: 'The contents of the file.' })),
})

export const DeploymentLabelEntrySchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key of the label' })),
    value: t.Optional(t.String({ description: 'Value of the label' })),
  },
  { description: 'Label object for Deployments' },
)

export const TargetConfigurationSchema = t.Object({
  config: t.Optional(ConfigFileSchema),
  imports: t.Optional(
    t.Array(ImportFileSchema, {
      description:
        'Specifies any files to import for this configuration. This can be used to import templates or other files. For example, you might import a text file in order to use the file in a template.',
    }),
  ),
})

export const DeploymentUpdateLabelEntrySchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key of the label' })),
    value: t.Optional(t.String({ description: 'Value of the label' })),
  },
  { description: 'Label object for DeploymentUpdate' },
)

export const DeploymentUpdateSchema = t.Object({
  description: t.Optional(
    t.String({
      description:
        'Output only. An optional user-provided description of the deployment after the current update has been applied.',
    }),
  ),
  labels: t.Optional(
    t.Array(DeploymentUpdateLabelEntrySchema, {
      description:
        'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    }),
  ),
  manifest: t.Optional(
    t.String({
      description:
        'Output only. URL of the manifest representing the update configuration of this deployment.',
    }),
  ),
})

export const DeploymentSchema = t.Object({
  description: t.Optional(
    t.String({ description: 'An optional user-provided description of the deployment.' }),
  ),
  fingerprint: t.Optional(
    t.String({
      format: 'byte',
      description:
        'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
    }),
  ),
  id: t.Optional(t.String()),
  insertTime: t.Optional(
    t.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
  ),
  labels: t.Optional(
    t.Array(DeploymentLabelEntrySchema, {
      description:
        'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    }),
  ),
  manifest: t.Optional(
    t.String({
      description:
        'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
    }),
  ),
  name: t.Optional(
    t.String({
      description:
        'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
    }),
  ),
  operation: t.Optional(OperationSchema),
  selfLink: t.Optional(
    t.String({ description: 'Output only. Server defined URL for the resource.' }),
  ),
  target: t.Optional(TargetConfigurationSchema),
  update: t.Optional(DeploymentUpdateSchema),
  updateTime: t.Optional(
    t.String({ description: 'Output only. Update timestamp in RFC3339 text format.' }),
  ),
})

export const DeploymentsCancelPreviewRequestSchema = t.Object({
  fingerprint: t.Optional(
    t.String({
      format: 'byte',
      description:
        'Specifies a fingerprint for `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided in `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to cancel a preview, this would prevent one of the requests). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
    }),
  ),
})

export const DeploymentsListResponseSchema = t.Object(
  {
    deployments: t.Optional(
      t.Array(DeploymentSchema, {
        description: 'Output only. The deployments contained in this response.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Output only. A token used to continue a truncated list request.' }),
    ),
  },
  {
    description:
      'A response containing a partial list of deployments and a page token used to build the next request if the request has been truncated.',
  },
)

export const DeploymentsStopRequestSchema = t.Object({
  fingerprint: t.Optional(
    t.String({
      format: 'byte',
      description:
        'Specifies a fingerprint for `stop()` requests. A fingerprint is a randomly generated value that must be provided in `stop()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to stop an ongoing update request, this would prevent a collision). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
    }),
  ),
})

export const PolicySchema = t.Object(
  {
    auditConfigs: t.Optional(
      t.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
    bindings: t.Optional(
      t.Array(BindingSchema, {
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

export const GlobalSetPolicyRequestSchema = t.Object({
  bindings: t.Optional(
    t.Array(BindingSchema, {
      description:
        "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
    }),
  ),
  etag: t.Optional(
    t.String({
      format: 'byte',
      description:
        "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
    }),
  ),
  policy: t.Optional(PolicySchema),
})

export const ManifestSchema = t.Object({
  config: t.Optional(ConfigFileSchema),
  expandedConfig: t.Optional(
    t.String({
      description:
        'Output only. The fully-expanded configuration file, including any templates and references.',
    }),
  ),
  id: t.Optional(t.String()),
  imports: t.Optional(
    t.Array(ImportFileSchema, {
      description: 'Output only. The imported files for this manifest.',
    }),
  ),
  insertTime: t.Optional(
    t.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
  ),
  layout: t.Optional(t.String({ description: 'Output only. The YAML layout for this manifest.' })),
  manifestSizeBytes: t.Optional(
    t.String({ description: 'Output only. The computed size of the fully expanded manifest.' }),
  ),
  manifestSizeLimitBytes: t.Optional(
    t.String({ description: 'Output only. The size limit for expanded manifests in the project.' }),
  ),
  name: t.Optional(t.String({ description: 'Output only. The name of the manifest.' })),
  selfLink: t.Optional(t.String({ description: 'Output only. Self link for the manifest.' })),
})

export const ManifestsListResponseSchema = t.Object(
  {
    manifests: t.Optional(
      t.Array(ManifestSchema, {
        description: 'Output only. Manifests contained in this list response.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Output only. A token used to continue a truncated list request.' }),
    ),
  },
  {
    description:
      'A response containing a partial list of manifests and a page token used to build the next request if the request has been truncated.',
  },
)

export const OperationsListResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Output only. A token used to continue a truncated list request.' }),
    ),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'Output only. Operations contained in this list response.',
      }),
    ),
  },
  {
    description:
      'A response containing a partial list of operations and a page token used to build the next request if the request has been truncated.',
  },
)

export const ResourceAccessControlSchema = t.Object(
  {
    gcpIamPolicy: t.Optional(
      t.String({ description: 'The GCP IAM Policy to set on the resource.' }),
    ),
  },
  { description: 'The access controls set on the resource.' },
)

export const ResourceUpdateSchema = t.Object({
  accessControl: t.Optional(ResourceAccessControlSchema),
  error: t.Optional(
    t.Object(
      {
        errors: t.Optional(
          t.Array(
            t.Object({
              code: t.Optional(
                t.String({
                  description: '[Output Only] The error type identifier for this error.',
                }),
              ),
              location: t.Optional(
                t.String({
                  description:
                    '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
                }),
              ),
              message: t.Optional(
                t.String({
                  description: '[Output Only] An optional, human-readable error message.',
                }),
              ),
            }),
            {
              description:
                '[Output Only] The array of errors encountered while processing this operation.',
            },
          ),
        ),
      },
      {
        description:
          'Output only. If errors are generated during update of the resource, this field will be populated.',
      },
    ),
  ),
  finalProperties: t.Optional(
    t.String({
      description:
        'Output only. The expanded properties of the resource with reference values expanded. Returned as serialized YAML.',
    }),
  ),
  intent: t.Optional(
    t.UnionEnum(['CREATE_OR_ACQUIRE', 'DELETE', 'ACQUIRE', 'UPDATE', 'ABANDON', 'CREATE'], {
      description: 'Output only. The intent of the resource: `PREVIEW`, `UPDATE`, or `CANCEL`.',
      default: undefined,
    }),
  ),
  manifest: t.Optional(
    t.String({
      description:
        'Output only. URL of the manifest representing the update configuration of this resource.',
    }),
  ),
  properties: t.Optional(
    t.String({
      description:
        'Output only. The set of updated properties for this resource, before references are expanded. Returned as serialized YAML.',
    }),
  ),
  state: t.Optional(
    t.UnionEnum(['PENDING', 'IN_PROGRESS', 'IN_PREVIEW', 'FAILED', 'ABORTED'], {
      description: 'Output only. The state of the resource.',
      default: undefined,
    }),
  ),
  warnings: t.Optional(
    t.Array(
      t.Object({
        code: t.Optional(
          t.UnionEnum(
            [
              'DEPRECATED_RESOURCE_USED',
              'NO_RESULTS_ON_PAGE',
              'UNREACHABLE',
              'NEXT_HOP_ADDRESS_NOT_ASSIGNED',
              'NEXT_HOP_INSTANCE_NOT_FOUND',
              'NEXT_HOP_INSTANCE_NOT_ON_NETWORK',
              'NEXT_HOP_CANNOT_IP_FORWARD',
              'NEXT_HOP_NOT_RUNNING',
              'INJECTED_KERNELS_DEPRECATED',
              'REQUIRED_TOS_AGREEMENT',
              'DISK_SIZE_LARGER_THAN_IMAGE_SIZE',
              'RESOURCE_NOT_DELETED',
              'SINGLE_INSTANCE_PROPERTY_TEMPLATE',
              'NOT_CRITICAL_ERROR',
              'CLEANUP_FAILED',
              'FIELD_VALUE_OVERRIDEN',
              'RESOURCE_IN_USE_BY_OTHER_RESOURCE_WARNING',
              'MISSING_TYPE_DEPENDENCY',
              'EXTERNAL_API_WARNING',
              'SCHEMA_VALIDATION_IGNORED',
              'UNDECLARED_PROPERTIES',
              'EXPERIMENTAL_TYPE_USED',
              'DEPRECATED_TYPE_USED',
              'PARTIAL_SUCCESS',
              'LARGE_DEPLOYMENT_WARNING',
              'NEXT_HOP_INSTANCE_HAS_NO_IPV6_INTERFACE',
              'INVALID_HEALTH_CHECK_FOR_DYNAMIC_WIEGHTED_LB',
            ],
            {
              description:
                '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
              default: undefined,
            },
          ),
        ),
        data: t.Optional(
          t.Array(
            t.Object({
              key: t.Optional(
                t.String({
                  description:
                    '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                }),
              ),
              value: t.Optional(
                t.String({
                  description: '[Output Only] A warning data value corresponding to the key.',
                }),
              ),
            }),
            {
              description:
                '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
            },
          ),
        ),
        message: t.Optional(
          t.String({
            description: '[Output Only] A human-readable description of the warning code.',
          }),
        ),
      }),
      {
        description:
          'Output only. If warning messages are generated during processing of this resource, this field will be populated.',
      },
    ),
  ),
})

export const ResourceSchema = t.Object({
  accessControl: t.Optional(ResourceAccessControlSchema),
  finalProperties: t.Optional(
    t.String({
      description:
        'Output only. The evaluated properties of the resource with references expanded. Returned as serialized YAML.',
    }),
  ),
  id: t.Optional(t.String()),
  insertTime: t.Optional(
    t.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
  ),
  manifest: t.Optional(
    t.String({
      description:
        'Output only. URL of the manifest representing the current configuration of this resource.',
    }),
  ),
  name: t.Optional(
    t.String({
      description: 'Output only. The name of the resource as it appears in the YAML config.',
    }),
  ),
  properties: t.Optional(
    t.String({
      description:
        'Output only. The current properties of the resource before any references have been filled in. Returned as serialized YAML.',
    }),
  ),
  type: t.Optional(
    t.String({
      description:
        'Output only. The type of the resource, for example `compute.v1.instance`, or `cloudfunctions.v1beta1.function`.',
    }),
  ),
  update: t.Optional(ResourceUpdateSchema),
  updateTime: t.Optional(
    t.String({ description: 'Output only. Update timestamp in RFC3339 text format.' }),
  ),
  url: t.Optional(t.String({ description: 'Output only. The URL of the actual resource.' })),
  warnings: t.Optional(
    t.Array(
      t.Object({
        code: t.Optional(
          t.UnionEnum(
            [
              'DEPRECATED_RESOURCE_USED',
              'NO_RESULTS_ON_PAGE',
              'UNREACHABLE',
              'NEXT_HOP_ADDRESS_NOT_ASSIGNED',
              'NEXT_HOP_INSTANCE_NOT_FOUND',
              'NEXT_HOP_INSTANCE_NOT_ON_NETWORK',
              'NEXT_HOP_CANNOT_IP_FORWARD',
              'NEXT_HOP_NOT_RUNNING',
              'INJECTED_KERNELS_DEPRECATED',
              'REQUIRED_TOS_AGREEMENT',
              'DISK_SIZE_LARGER_THAN_IMAGE_SIZE',
              'RESOURCE_NOT_DELETED',
              'SINGLE_INSTANCE_PROPERTY_TEMPLATE',
              'NOT_CRITICAL_ERROR',
              'CLEANUP_FAILED',
              'FIELD_VALUE_OVERRIDEN',
              'RESOURCE_IN_USE_BY_OTHER_RESOURCE_WARNING',
              'MISSING_TYPE_DEPENDENCY',
              'EXTERNAL_API_WARNING',
              'SCHEMA_VALIDATION_IGNORED',
              'UNDECLARED_PROPERTIES',
              'EXPERIMENTAL_TYPE_USED',
              'DEPRECATED_TYPE_USED',
              'PARTIAL_SUCCESS',
              'LARGE_DEPLOYMENT_WARNING',
              'NEXT_HOP_INSTANCE_HAS_NO_IPV6_INTERFACE',
              'INVALID_HEALTH_CHECK_FOR_DYNAMIC_WIEGHTED_LB',
            ],
            {
              description:
                '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
              default: undefined,
            },
          ),
        ),
        data: t.Optional(
          t.Array(
            t.Object({
              key: t.Optional(
                t.String({
                  description:
                    '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                }),
              ),
              value: t.Optional(
                t.String({
                  description: '[Output Only] A warning data value corresponding to the key.',
                }),
              ),
            }),
            {
              description:
                '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
            },
          ),
        ),
        message: t.Optional(
          t.String({
            description: '[Output Only] A human-readable description of the warning code.',
          }),
        ),
      }),
      {
        description:
          'Output only. If warning messages are generated during processing of this resource, this field will be populated.',
      },
    ),
  ),
})

export const ResourcesListResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token used to continue a truncated list request.' }),
    ),
    resources: t.Optional(
      t.Array(ResourceSchema, { description: 'Resources contained in this list response.' }),
    ),
  },
  {
    description:
      'A response containing a partial list of resources and a page token used to build the next request if the request has been truncated.',
  },
)

export const TestPermissionsRequestSchema = t.Object({
  permissions: t.Optional(
    t.Array(t.String(), {
      description:
        "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
    }),
  ),
})

export const TestPermissionsResponseSchema = t.Object({
  permissions: t.Optional(
    t.Array(t.String(), {
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
})

export const TypeLabelEntrySchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key of the label' })),
    value: t.Optional(t.String({ description: 'Value of the label' })),
  },
  { description: 'Label object for Types' },
)

export const TypeSchema = t.Object(
  {
    base: t.Optional(BaseTypeSchema),
    description: t.Optional(
      t.String({
        description:
          'An optional textual description of the resource; provided by the client when the resource is created.',
      }),
    ),
    id: t.Optional(t.String()),
    insertTime: t.Optional(
      t.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
    ),
    labels: t.Optional(
      t.Array(TypeLabelEntrySchema, {
        description:
          'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the type.' })),
    operation: t.Optional(OperationSchema),
    selfLink: t.Optional(
      t.String({ description: 'Output only. Server defined URL for the resource.' }),
    ),
  },
  { description: 'A resource type supported by Deployment Manager.' },
)

export const TypeInfoSchemaInfoSchema = t.Object({
  input: t.Optional(
    t.String({
      description:
        'The properties that this composite type or base type collection accept as input, represented as a json blob, format is: JSON Schema Draft V4',
    }),
  ),
  output: t.Optional(
    t.String({
      description:
        'The properties that this composite type or base type collection exposes as output, these properties can be used for references, represented as json blob, format is: JSON Schema Draft V4',
    }),
  ),
})

export const TypeInfoSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'The description of the type.' })),
    documentationLink: t.Optional(
      t.String({
        description:
          'For swagger 2.0 externalDocs field will be used. For swagger 1.2 this field will be empty.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Output only. Type of the output. Always `deploymentManager#TypeInfo` for TypeInfo.',
      }),
    ),
    name: t.Optional(t.String({ description: 'The base type or composite type name.' })),
    schema: t.Optional(TypeInfoSchemaInfoSchema),
    selfLink: t.Optional(
      t.String({ description: 'Output only. Self link for the type provider.' }),
    ),
    title: t.Optional(t.String({ description: 'The title on the API descriptor URL provided.' })),
  },
  {
    description:
      'Type Information. Contains detailed information about a composite type, base type, or base type with specific collection.',
  },
)

export const TypeProviderLabelEntrySchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key of the label' })),
    value: t.Optional(t.String({ description: 'Value of the label' })),
  },
  { description: 'Label object for TypeProviders' },
)

export const TypeProviderSchema = t.Object(
  {
    collectionOverrides: t.Optional(
      t.Array(CollectionOverrideSchema, {
        description: 'Allows resource handling overrides for specific collections',
      }),
    ),
    credential: t.Optional(CredentialSchema),
    customCertificateAuthorityRoots: t.Optional(
      t.Array(t.String(), {
        description:
          'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'An optional textual description of the resource; provided by the client when the resource is created.',
      }),
    ),
    descriptorUrl: t.Optional(
      t.String({ description: 'Descriptor Url for the this type provider.' }),
    ),
    id: t.Optional(
      t.String({
        description: 'Output only. Unique identifier for the resource defined by the server.',
      }),
    ),
    insertTime: t.Optional(
      t.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
    ),
    labels: t.Optional(
      t.Array(TypeProviderLabelEntrySchema, {
        description:
          'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
      }),
    ),
    operation: t.Optional(OperationSchema),
    options: t.Optional(OptionsSchema),
    selfLink: t.Optional(
      t.String({ description: 'Output only. Self link for the type provider.' }),
    ),
  },
  { description: 'A type provider that describes a service-backed Type.' },
)

export const TypeProvidersListResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token used to continue a truncated list request.' }),
    ),
    typeProviders: t.Optional(
      t.Array(TypeProviderSchema, {
        description:
          'Output only. A list of resource type providers supported by Deployment Manager.',
      }),
    ),
  },
  { description: 'A response that returns all Type Providers supported by Deployment Manager' },
)

export const TypeProvidersListTypesResponseSchema = t.Object({
  nextPageToken: t.Optional(
    t.String({ description: 'A token used to continue a truncated list request.' }),
  ),
  types: t.Optional(
    t.Array(TypeInfoSchema, { description: 'Output only. A list of resource type info.' }),
  ),
})

export const TypesListResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token used to continue a truncated list request.' }),
    ),
    types: t.Optional(
      t.Array(TypeSchema, {
        description: 'Output only. A list of resource types supported by Deployment Manager.',
      }),
    ),
  },
  { description: 'A response that returns all Types supported by Deployment Manager' },
)
