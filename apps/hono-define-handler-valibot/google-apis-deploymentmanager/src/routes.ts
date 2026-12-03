import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DiagnosticSchema = v.partial(
  v.object({
    field: v.pipe(
      v.string(),
      v.description(
        'JsonPath expression on the resource that if non empty, indicates that this field needs to be extracted as a diagnostic.',
      ),
    ),
    level: v.pipe(
      v.picklist(['UNKNOWN', 'INFORMATION', 'WARNING', 'ERROR']),
      v.description('Level to record this diagnostic.'),
    ),
  }),
)

export type Diagnostic = v.InferOutput<typeof DiagnosticSchema>

export const PollingOptionsSchema = v.partial(
  v.object({
    diagnostics: v.pipe(
      v.array(DiagnosticSchema),
      v.description(
        'An array of diagnostics to be collected by Deployment Manager, these diagnostics will be displayed to the user.',
      ),
    ),
    failCondition: v.pipe(
      v.string(),
      v.description('JsonPath expression that determines if the request failed.'),
    ),
    finishCondition: v.pipe(
      v.string(),
      v.description('JsonPath expression that determines if the request is completed.'),
    ),
    pollingLink: v.pipe(
      v.string(),
      v.description('JsonPath expression that evaluates to string, it indicates where to poll.'),
    ),
    targetLink: v.pipe(
      v.string(),
      v.description(
        'JsonPath expression, after polling is completed, indicates where to fetch the resource.',
      ),
    ),
  }),
)

export type PollingOptions = v.InferOutput<typeof PollingOptionsSchema>

export const AsyncOptionsSchema = v.pipe(
  v.partial(
    v.object({
      methodMatch: v.pipe(v.string(), v.description('Method regex where this policy will apply.')),
      pollingOptions: v.pipe(
        PollingOptionsSchema,
        v.description(
          'Deployment manager will poll instances for this API resource setting a RUNNING state, and blocking until polling conditions tell whether the resource is completed or failed.',
        ),
      ),
    }),
  ),
  v.description('Async options that determine when a resource should finish.'),
)

export type AsyncOptions = v.InferOutput<typeof AsyncOptionsSchema>

export const AuditLogConfigSchema = v.pipe(
  v.partial(
    v.object({
      exemptedMembers: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
        ),
      ),
      logType: v.pipe(
        v.picklist(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']),
        v.description('The log type that this config enables.'),
      ),
    }),
  ),
  v.description(
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  ),
)

export type AuditLogConfig = v.InferOutput<typeof AuditLogConfigSchema>

export const AuditConfigSchema = v.pipe(
  v.partial(
    v.object({
      auditLogConfigs: v.pipe(
        v.array(AuditLogConfigSchema),
        v.description('The configuration for logging of each type of permission.'),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
        ),
      ),
    }),
  ),
  v.description(
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  ),
)

export type AuditConfig = v.InferOutput<typeof AuditConfigSchema>

export const InputMappingSchema = v.pipe(
  v.partial(
    v.object({
      fieldName: v.pipe(
        v.string(),
        v.description('The name of the field that is going to be injected.'),
      ),
      location: v.pipe(
        v.picklist(['UNKNOWN', 'PATH', 'QUERY', 'BODY', 'HEADER']),
        v.description('The location where this mapping applies.'),
      ),
      methodMatch: v.pipe(
        v.string(),
        v.description('Regex to evaluate on method to decide if input applies.'),
      ),
      value: v.pipe(v.string(), v.description('A jsonPath expression to select an element.')),
    }),
  ),
  v.description(
    "InputMapping creates a 'virtual' property that will be injected into the properties before sending the request to the underlying API.",
  ),
)

export type InputMapping = v.InferOutput<typeof InputMappingSchema>

export const ValidationOptionsSchema = v.pipe(
  v.partial(
    v.object({
      schemaValidation: v.pipe(
        v.picklist(['UNKNOWN', 'IGNORE', 'IGNORE_WITH_WARNINGS', 'FAIL']),
        v.description(
          'Customize how deployment manager will validate the resource against schema errors.',
        ),
      ),
      undeclaredProperties: v.pipe(
        v.picklist([
          'UNKNOWN',
          'INCLUDE',
          'IGNORE',
          'INCLUDE_WITH_WARNINGS',
          'IGNORE_WITH_WARNINGS',
          'FAIL',
        ]),
        v.description('Specify what to do with extra properties when executing a request.'),
      ),
    }),
  ),
  v.description('Options for how to validate and process properties on a resource.'),
)

export type ValidationOptions = v.InferOutput<typeof ValidationOptionsSchema>

export const OptionsSchema = v.pipe(
  v.partial(
    v.object({
      asyncOptions: v.pipe(
        v.array(AsyncOptionsSchema),
        v.description('Options regarding how to thread async requests.'),
      ),
      inputMappings: v.pipe(
        v.array(InputMappingSchema),
        v.description('The mappings that apply for requests.'),
      ),
      validationOptions: v.pipe(
        ValidationOptionsSchema,
        v.description('Options for how to validate and process properties on a resource.'),
      ),
      virtualProperties: v.pipe(
        v.string(),
        v.description(
          'Additional properties block described as a jsonSchema, these properties will never be part of the json payload, but they can be consumed by InputMappings, this must be a valid json schema draft-04. The properties specified here will be decouple in a different section. This schema will be merged to the schema validation, and properties here will be extracted From the payload and consumed explicitly by InputMappings. ex: field1: type: string field2: type: number',
        ),
      ),
    }),
  ),
  v.description('Options allows customized resource handling by Deployment Manager.'),
)

export type Options = v.InferOutput<typeof OptionsSchema>

export const CollectionOverrideSchema = v.pipe(
  v.partial(
    v.object({
      collection: v.pipe(
        v.string(),
        v.description('The collection that identifies this resource within its service.'),
      ),
      options: v.pipe(
        OptionsSchema,
        v.description('The options to apply to this resource-level override'),
      ),
    }),
  ),
  v.description(
    'CollectionOverride allows resource handling overrides for specific resources within a BaseType',
  ),
)

export type CollectionOverride = v.InferOutput<typeof CollectionOverrideSchema>

export const BasicAuthSchema = v.pipe(
  v.partial(v.object({ password: v.string(), user: v.string() })),
  v.description('Basic Auth used as a credential.'),
)

export type BasicAuth = v.InferOutput<typeof BasicAuthSchema>

export const ServiceAccountSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          'The IAM service account email address like test@myproject.iam.gserviceaccount.com',
        ),
      ),
    }),
  ),
  v.description('Service Account used as a credential.'),
)

export type ServiceAccount = v.InferOutput<typeof ServiceAccountSchema>

export const CredentialSchema = v.pipe(
  v.partial(
    v.object({
      basicAuth: v.pipe(
        BasicAuthSchema,
        v.description('Basic Auth Credential, only used by TypeProvider.'),
      ),
      serviceAccount: v.pipe(
        ServiceAccountSchema,
        v.description('Service Account Credential, only used by Deployment.'),
      ),
      useProjectDefault: v.pipe(
        v.boolean(),
        v.description(
          'Specify to use the project default credential, only supported by Deployment.',
        ),
      ),
    }),
  ),
  v.description(
    'The credential used by Deployment Manager and TypeProvider. Only one of the options is permitted.',
  ),
)

export type Credential = v.InferOutput<typeof CredentialSchema>

export const BaseTypeSchema = v.pipe(
  v.partial(
    v.object({
      collectionOverrides: v.pipe(
        v.array(CollectionOverrideSchema),
        v.description('Allows resource handling overrides for specific collections'),
      ),
      credential: v.pipe(
        CredentialSchema,
        v.description('Credential used when interacting with this type.'),
      ),
      descriptorUrl: v.pipe(v.string(), v.description('Descriptor Url for the this type.')),
      options: v.pipe(
        OptionsSchema,
        v.description('Options to apply when handling any resources in this service.'),
      ),
    }),
  ),
  v.description('BaseType that describes a service-backed Type.'),
)

export type BaseType = v.InferOutput<typeof BaseTypeSchema>

export const ExprSchema = v.pipe(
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
)

export type Expr = v.InferOutput<typeof ExprSchema>

export const BindingSchema = v.pipe(
  v.partial(
    v.object({
      condition: v.pipe(
        ExprSchema,
        v.description(
          'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
      members: v.pipe(
        v.array(v.string()),
        v.description(
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
        ),
      ),
      role: v.pipe(
        v.string(),
        v.description(
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
        ),
      ),
    }),
  ),
  v.description('Associates `members`, or principals, with a `role`.'),
)

export type Binding = v.InferOutput<typeof BindingSchema>

export const CompositeTypeLabelEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key of the label')),
      value: v.pipe(v.string(), v.description('Value of the label')),
    }),
  ),
  v.description('Label object for CompositeTypes'),
)

export type CompositeTypeLabelEntry = v.InferOutput<typeof CompositeTypeLabelEntrySchema>

export const OperationSchema = v.pipe(
  v.object({
    clientOperationId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] The value of `requestId` if you provided it in the request. Not present otherwise.',
        ),
      ),
    ),
    creationTimestamp: v.optional(
      v.pipe(v.string(), v.description('[Deprecated] This field is deprecated.')),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] A textual description of the operation, which is set when the operation is created.',
        ),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] The time that this operation was completed. This value is in RFC3339 text format.',
        ),
      ),
    ),
    error: v.optional(
      v.pipe(
        v.partial(
          v.object({
            errors: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    code: v.pipe(
                      v.string(),
                      v.description('[Output Only] The error type identifier for this error.'),
                    ),
                    location: v.pipe(
                      v.string(),
                      v.description(
                        '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
                      ),
                    ),
                    message: v.pipe(
                      v.string(),
                      v.description('[Output Only] An optional, human-readable error message.'),
                    ),
                  }),
                ),
              ),
              v.description(
                '[Output Only] The array of errors encountered while processing this operation.',
              ),
            ),
          }),
        ),
        v.description(
          '[Output Only] If errors are generated during processing of the operation, this field will be populated.',
        ),
      ),
    ),
    httpErrorMessage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] If the operation fails, this field contains the HTTP error message that was returned, such as `NOT FOUND`.',
        ),
      ),
    ),
    httpErrorStatusCode: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '[Output Only] If the operation fails, this field contains the HTTP error status code that was returned. For example, a `404` means the resource was not found.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] The unique identifier for the operation. This identifier is defined by the server.',
        ),
      ),
    ),
    insertTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] The time that this operation was requested. This value is in RFC3339 text format.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'compute#operation'),
      v.description(
        '[Output Only] Type of the resource. Always `compute#operation` for Operation resources.',
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('[Output Only] Name of the operation.'))),
    operationGroupId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] An ID that represents a group of operations, such as when a group of operations results from a `bulkInsert` API request.',
        ),
      ),
    ),
    operationType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] The type of operation, such as `insert`, `update`, or `delete`, and so on.',
        ),
      ),
    ),
    progress: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          '[Output Only] An optional progress indicator that ranges from 0 to 100. There is no requirement that this be linear or support any granularity of operations. This should not be used to guess when the operation will be complete. This number should monotonically increase as the operation progresses.',
        ),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] The URL of the region where the operation resides. Only applicable when performing regional operations.',
        ),
      ),
    ),
    selfLink: v.optional(
      v.pipe(v.string(), v.description('[Output Only] Server-defined URL for the resource.')),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] The time that this operation was started by the server. This value is in RFC3339 text format.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['PENDING', 'RUNNING', 'DONE']),
        v.description(
          '[Output Only] The status of the operation, which can be one of the following: `PENDING`, `RUNNING`, or `DONE`.',
        ),
      ),
    ),
    statusMessage: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] An optional textual description of the current status of the operation.',
        ),
      ),
    ),
    targetId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] The unique target ID, which identifies a specific incarnation of the target resource.',
        ),
      ),
    ),
    targetLink: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] The URL of the resource that the operation modifies. For operations related to creating a snapshot, this points to the persistent disk that the snapshot was created from.',
        ),
      ),
    ),
    user: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] User who requested the operation, for example: `user@example.com`.',
        ),
      ),
    ),
    warnings: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              code: v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
                ),
              ),
              data: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      key: v.pipe(
                        v.string(),
                        v.description(
                          '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                        ),
                      ),
                      value: v.pipe(
                        v.string(),
                        v.description(
                          '[Output Only] A warning data value corresponding to the key.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
                ),
              ),
              message: v.pipe(
                v.string(),
                v.description('[Output Only] A human-readable description of the warning code.'),
              ),
            }),
          ),
        ),
        v.description(
          '[Output Only] If warning messages are generated during processing of the operation, this field will be populated.',
        ),
      ),
    ),
    zone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[Output Only] The URL of the zone where the operation resides. Only applicable when performing per-zone operations.',
        ),
      ),
    ),
  }),
  v.description(
    'Represents an Operation resource. Google Compute Engine has three Operation resources: * [Global](/compute/docs/reference/rest/{$api_version}/globalOperations) * [Regional](/compute/docs/reference/rest/{$api_version}/regionOperations) * [Zonal](/compute/docs/reference/rest/{$api_version}/zoneOperations) You can use an operation resource to manage asynchronous API requests. For more information, read Handling API responses. Operations can be global, regional or zonal. - For global operations, use the `globalOperations` resource. - For regional operations, use the `regionOperations` resource. - For zonal operations, use the `zonalOperations` resource. For more information, read Global, Regional, and Zonal Resources.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ImportFileSchema = v.partial(
  v.object({
    content: v.pipe(v.string(), v.description('The contents of the file.')),
    name: v.pipe(v.string(), v.description('The name of the file.')),
  }),
)

export type ImportFile = v.InferOutput<typeof ImportFileSchema>

export const TemplateContentsSchema = v.pipe(
  v.partial(
    v.object({
      imports: v.pipe(
        v.array(ImportFileSchema),
        v.description('Import files referenced by the main template.'),
      ),
      interpreter: v.pipe(
        v.picklist(['UNKNOWN_INTERPRETER', 'PYTHON', 'JINJA']),
        v.description('Which interpreter (python or jinja) should be used during expansion.'),
      ),
      mainTemplate: v.pipe(v.string(), v.description('The filename of the mainTemplate')),
      schema: v.pipe(v.string(), v.description('The contents of the template schema.')),
      template: v.pipe(v.string(), v.description('The contents of the main template file.')),
    }),
  ),
  v.description('Files that make up the template contents of a template type.'),
)

export type TemplateContents = v.InferOutput<typeof TemplateContentsSchema>

export const CompositeTypeSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
      ),
      id: v.string(),
      insertTime: v.pipe(
        v.string(),
        v.description('Output only. Creation timestamp in RFC3339 text format.'),
      ),
      labels: v.pipe(
        v.array(CompositeTypeLabelEntrySchema),
        v.description(
          'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
        ),
      ),
      operation: v.pipe(
        OperationSchema,
        v.description(
          'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
        ),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description('Output only. Server defined URL for the resource.'),
      ),
      status: v.picklist(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED']),
      templateContents: v.pipe(
        TemplateContentsSchema,
        v.description('Files for the template type.'),
      ),
    }),
  ),
  v.description('Holds the composite type.'),
)

export type CompositeType = v.InferOutput<typeof CompositeTypeSchema>

export const CompositeTypesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      compositeTypes: v.pipe(
        v.array(CompositeTypeSchema),
        v.description(
          'Output only. A list of resource composite types supported by Deployment Manager.',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token used to continue a truncated list request.'),
      ),
    }),
  ),
  v.description('A response that returns all Composite Types supported by Deployment Manager'),
)

export type CompositeTypesListResponse = v.InferOutput<typeof CompositeTypesListResponseSchema>

export const ConfigFileSchema = v.partial(
  v.object({ content: v.pipe(v.string(), v.description('The contents of the file.')) }),
)

export type ConfigFile = v.InferOutput<typeof ConfigFileSchema>

export const DeploymentLabelEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key of the label')),
      value: v.pipe(v.string(), v.description('Value of the label')),
    }),
  ),
  v.description('Label object for Deployments'),
)

export type DeploymentLabelEntry = v.InferOutput<typeof DeploymentLabelEntrySchema>

export const TargetConfigurationSchema = v.partial(
  v.object({
    config: v.pipe(
      ConfigFileSchema,
      v.description('The configuration to use for this deployment.'),
    ),
    imports: v.pipe(
      v.array(ImportFileSchema),
      v.description(
        'Specifies any files to import for this configuration. This can be used to import templates or other files. For example, you might import a text file in order to use the file in a template.',
      ),
    ),
  }),
)

export type TargetConfiguration = v.InferOutput<typeof TargetConfigurationSchema>

export const DeploymentUpdateLabelEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key of the label')),
      value: v.pipe(v.string(), v.description('Value of the label')),
    }),
  ),
  v.description('Label object for DeploymentUpdate'),
)

export type DeploymentUpdateLabelEntry = v.InferOutput<typeof DeploymentUpdateLabelEntrySchema>

export const DeploymentUpdateSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description(
        'Output only. An optional user-provided description of the deployment after the current update has been applied.',
      ),
    ),
    labels: v.pipe(
      v.array(DeploymentUpdateLabelEntrySchema),
      v.description(
        'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
      ),
    ),
    manifest: v.pipe(
      v.string(),
      v.description(
        'Output only. URL of the manifest representing the update configuration of this deployment.',
      ),
    ),
  }),
)

export type DeploymentUpdate = v.InferOutput<typeof DeploymentUpdateSchema>

export const DeploymentSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('An optional user-provided description of the deployment.'),
    ),
    fingerprint: v.pipe(
      v.string(),
      v.description(
        'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
      ),
    ),
    id: v.string(),
    insertTime: v.pipe(
      v.string(),
      v.description('Output only. Creation timestamp in RFC3339 text format.'),
    ),
    labels: v.pipe(
      v.array(DeploymentLabelEntrySchema),
      v.description(
        'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
      ),
    ),
    manifest: v.pipe(
      v.string(),
      v.description(
        'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
      ),
    ),
    operation: v.pipe(
      OperationSchema,
      v.description(
        'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
      ),
    ),
    selfLink: v.pipe(
      v.string(),
      v.description('Output only. Server defined URL for the resource.'),
    ),
    target: v.pipe(
      TargetConfigurationSchema,
      v.description(
        '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
      ),
    ),
    update: v.pipe(
      DeploymentUpdateSchema,
      v.description(
        'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
      ),
    ),
    updateTime: v.pipe(
      v.string(),
      v.description('Output only. Update timestamp in RFC3339 text format.'),
    ),
  }),
)

export type Deployment = v.InferOutput<typeof DeploymentSchema>

export const DeploymentsCancelPreviewRequestSchema = v.partial(
  v.object({
    fingerprint: v.pipe(
      v.string(),
      v.description(
        'Specifies a fingerprint for `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided in `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to cancel a preview, this would prevent one of the requests). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
      ),
    ),
  }),
)

export type DeploymentsCancelPreviewRequest = v.InferOutput<
  typeof DeploymentsCancelPreviewRequestSchema
>

export const DeploymentsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      deployments: v.pipe(
        v.array(DeploymentSchema),
        v.description('Output only. The deployments contained in this response.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Output only. A token used to continue a truncated list request.'),
      ),
    }),
  ),
  v.description(
    'A response containing a partial list of deployments and a page token used to build the next request if the request has been truncated.',
  ),
)

export type DeploymentsListResponse = v.InferOutput<typeof DeploymentsListResponseSchema>

export const DeploymentsStopRequestSchema = v.partial(
  v.object({
    fingerprint: v.pipe(
      v.string(),
      v.description(
        'Specifies a fingerprint for `stop()` requests. A fingerprint is a randomly generated value that must be provided in `stop()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to stop an ongoing update request, this would prevent a collision). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
      ),
    ),
  }),
)

export type DeploymentsStopRequest = v.InferOutput<typeof DeploymentsStopRequestSchema>

export const PolicySchema = v.pipe(
  v.partial(
    v.object({
      auditConfigs: v.pipe(
        v.array(AuditConfigSchema),
        v.description('Specifies cloud audit logging configuration for this policy.'),
      ),
      bindings: v.pipe(
        v.array(BindingSchema),
        v.description(
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
        ),
      ),
      version: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
        ),
      ),
    }),
  ),
  v.description(
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  ),
)

export type Policy = v.InferOutput<typeof PolicySchema>

export const GlobalSetPolicyRequestSchema = v.partial(
  v.object({
    bindings: v.pipe(
      v.array(BindingSchema),
      v.description(
        "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
      ),
    ),
    etag: v.pipe(
      v.string(),
      v.description(
        "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
      ),
    ),
    policy: v.pipe(
      PolicySchema,
      v.description(
        "REQUIRED: The complete policy to be applied to the 'resource'. The size of the policy is limited to a few 10s of KB. An empty policy is in general a valid policy but certain services (like Projects) might reject them.",
      ),
    ),
  }),
)

export type GlobalSetPolicyRequest = v.InferOutput<typeof GlobalSetPolicyRequestSchema>

export const ManifestSchema = v.partial(
  v.object({
    config: v.pipe(
      ConfigFileSchema,
      v.description('Output only. The YAML configuration for this manifest.'),
    ),
    expandedConfig: v.pipe(
      v.string(),
      v.description(
        'Output only. The fully-expanded configuration file, including any templates and references.',
      ),
    ),
    id: v.string(),
    imports: v.pipe(
      v.array(ImportFileSchema),
      v.description('Output only. The imported files for this manifest.'),
    ),
    insertTime: v.pipe(
      v.string(),
      v.description('Output only. Creation timestamp in RFC3339 text format.'),
    ),
    layout: v.pipe(v.string(), v.description('Output only. The YAML layout for this manifest.')),
    manifestSizeBytes: v.pipe(
      v.string(),
      v.description('Output only. The computed size of the fully expanded manifest.'),
    ),
    manifestSizeLimitBytes: v.pipe(
      v.string(),
      v.description('Output only. The size limit for expanded manifests in the project.'),
    ),
    name: v.pipe(v.string(), v.description('Output only. The name of the manifest.')),
    selfLink: v.pipe(v.string(), v.description('Output only. Self link for the manifest.')),
  }),
)

export type Manifest = v.InferOutput<typeof ManifestSchema>

export const ManifestsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      manifests: v.pipe(
        v.array(ManifestSchema),
        v.description('Output only. Manifests contained in this list response.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Output only. A token used to continue a truncated list request.'),
      ),
    }),
  ),
  v.description(
    'A response containing a partial list of manifests and a page token used to build the next request if the request has been truncated.',
  ),
)

export type ManifestsListResponse = v.InferOutput<typeof ManifestsListResponseSchema>

export const OperationsListResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Output only. A token used to continue a truncated list request.'),
      ),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('Output only. Operations contained in this list response.'),
      ),
    }),
  ),
  v.description(
    'A response containing a partial list of operations and a page token used to build the next request if the request has been truncated.',
  ),
)

export type OperationsListResponse = v.InferOutput<typeof OperationsListResponseSchema>

export const ResourceAccessControlSchema = v.pipe(
  v.partial(
    v.object({
      gcpIamPolicy: v.pipe(v.string(), v.description('The GCP IAM Policy to set on the resource.')),
    }),
  ),
  v.description('The access controls set on the resource.'),
)

export type ResourceAccessControl = v.InferOutput<typeof ResourceAccessControlSchema>

export const ResourceUpdateSchema = v.partial(
  v.object({
    accessControl: v.pipe(
      ResourceAccessControlSchema,
      v.description(
        'The Access Control Policy to set on this resource after updating the resource itself.',
      ),
    ),
    error: v.pipe(
      v.partial(
        v.object({
          errors: v.pipe(
            v.array(
              v.partial(
                v.object({
                  code: v.pipe(
                    v.string(),
                    v.description('[Output Only] The error type identifier for this error.'),
                  ),
                  location: v.pipe(
                    v.string(),
                    v.description(
                      '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
                    ),
                  ),
                  message: v.pipe(
                    v.string(),
                    v.description('[Output Only] An optional, human-readable error message.'),
                  ),
                }),
              ),
            ),
            v.description(
              '[Output Only] The array of errors encountered while processing this operation.',
            ),
          ),
        }),
      ),
      v.description(
        'Output only. If errors are generated during update of the resource, this field will be populated.',
      ),
    ),
    finalProperties: v.pipe(
      v.string(),
      v.description(
        'Output only. The expanded properties of the resource with reference values expanded. Returned as serialized YAML.',
      ),
    ),
    intent: v.pipe(
      v.picklist(['CREATE_OR_ACQUIRE', 'DELETE', 'ACQUIRE', 'UPDATE', 'ABANDON', 'CREATE']),
      v.description('Output only. The intent of the resource: `PREVIEW`, `UPDATE`, or `CANCEL`.'),
    ),
    manifest: v.pipe(
      v.string(),
      v.description(
        'Output only. URL of the manifest representing the update configuration of this resource.',
      ),
    ),
    properties: v.pipe(
      v.string(),
      v.description(
        'Output only. The set of updated properties for this resource, before references are expanded. Returned as serialized YAML.',
      ),
    ),
    state: v.pipe(
      v.picklist(['PENDING', 'IN_PROGRESS', 'IN_PREVIEW', 'FAILED', 'ABORTED']),
      v.description('Output only. The state of the resource.'),
    ),
    warnings: v.pipe(
      v.array(
        v.partial(
          v.object({
            code: v.pipe(
              v.picklist([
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
              ]),
              v.description(
                '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
              ),
            ),
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    key: v.pipe(
                      v.string(),
                      v.description(
                        '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                      ),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description('[Output Only] A warning data value corresponding to the key.'),
                    ),
                  }),
                ),
              ),
              v.description(
                '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
              ),
            ),
            message: v.pipe(
              v.string(),
              v.description('[Output Only] A human-readable description of the warning code.'),
            ),
          }),
        ),
      ),
      v.description(
        'Output only. If warning messages are generated during processing of this resource, this field will be populated.',
      ),
    ),
  }),
)

export type ResourceUpdate = v.InferOutput<typeof ResourceUpdateSchema>

export const ResourceSchema = v.partial(
  v.object({
    accessControl: v.pipe(
      ResourceAccessControlSchema,
      v.description('The Access Control Policy set on this resource.'),
    ),
    finalProperties: v.pipe(
      v.string(),
      v.description(
        'Output only. The evaluated properties of the resource with references expanded. Returned as serialized YAML.',
      ),
    ),
    id: v.string(),
    insertTime: v.pipe(
      v.string(),
      v.description('Output only. Creation timestamp in RFC3339 text format.'),
    ),
    manifest: v.pipe(
      v.string(),
      v.description(
        'Output only. URL of the manifest representing the current configuration of this resource.',
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('Output only. The name of the resource as it appears in the YAML config.'),
    ),
    properties: v.pipe(
      v.string(),
      v.description(
        'Output only. The current properties of the resource before any references have been filled in. Returned as serialized YAML.',
      ),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'Output only. The type of the resource, for example `compute.v1.instance`, or `cloudfunctions.v1beta1.function`.',
      ),
    ),
    update: v.pipe(
      ResourceUpdateSchema,
      v.description(
        'Output only. If Deployment Manager is currently updating or previewing an update to this resource, the updated configuration appears here.',
      ),
    ),
    updateTime: v.pipe(
      v.string(),
      v.description('Output only. Update timestamp in RFC3339 text format.'),
    ),
    url: v.pipe(v.string(), v.description('Output only. The URL of the actual resource.')),
    warnings: v.pipe(
      v.array(
        v.partial(
          v.object({
            code: v.pipe(
              v.picklist([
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
              ]),
              v.description(
                '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
              ),
            ),
            data: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    key: v.pipe(
                      v.string(),
                      v.description(
                        '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                      ),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description('[Output Only] A warning data value corresponding to the key.'),
                    ),
                  }),
                ),
              ),
              v.description(
                '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
              ),
            ),
            message: v.pipe(
              v.string(),
              v.description('[Output Only] A human-readable description of the warning code.'),
            ),
          }),
        ),
      ),
      v.description(
        'Output only. If warning messages are generated during processing of this resource, this field will be populated.',
      ),
    ),
  }),
)

export type Resource = v.InferOutput<typeof ResourceSchema>

export const ResourcesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token used to continue a truncated list request.'),
      ),
      resources: v.pipe(
        v.array(ResourceSchema),
        v.description('Resources contained in this list response.'),
      ),
    }),
  ),
  v.description(
    'A response containing a partial list of resources and a page token used to build the next request if the request has been truncated.',
  ),
)

export type ResourcesListResponse = v.InferOutput<typeof ResourcesListResponseSchema>

export const TestPermissionsRequestSchema = v.partial(
  v.object({
    permissions: v.pipe(
      v.array(v.string()),
      v.description(
        "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
      ),
    ),
  }),
)

export type TestPermissionsRequest = v.InferOutput<typeof TestPermissionsRequestSchema>

export const TestPermissionsResponseSchema = v.partial(
  v.object({
    permissions: v.pipe(
      v.array(v.string()),
      v.description('A subset of `TestPermissionsRequest.permissions` that the caller is allowed.'),
    ),
  }),
)

export type TestPermissionsResponse = v.InferOutput<typeof TestPermissionsResponseSchema>

export const TypeLabelEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key of the label')),
      value: v.pipe(v.string(), v.description('Value of the label')),
    }),
  ),
  v.description('Label object for Types'),
)

export type TypeLabelEntry = v.InferOutput<typeof TypeLabelEntrySchema>

export const TypeSchema = v.pipe(
  v.partial(
    v.object({
      base: v.pipe(
        BaseTypeSchema,
        v.description('Base Type (configurable service) that backs this Type.'),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
      ),
      id: v.string(),
      insertTime: v.pipe(
        v.string(),
        v.description('Output only. Creation timestamp in RFC3339 text format.'),
      ),
      labels: v.pipe(
        v.array(TypeLabelEntrySchema),
        v.description(
          'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the type.')),
      operation: v.pipe(
        OperationSchema,
        v.description(
          'Output only. The Operation that most recently ran, or is currently running, on this type.',
        ),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description('Output only. Server defined URL for the resource.'),
      ),
    }),
  ),
  v.description('A resource type supported by Deployment Manager.'),
)

export type Type = v.InferOutput<typeof TypeSchema>

export const TypeInfoSchemaInfoSchema = v.partial(
  v.object({
    input: v.pipe(
      v.string(),
      v.description(
        'The properties that this composite type or base type collection accept as input, represented as a json blob, format is: JSON Schema Draft V4',
      ),
    ),
    output: v.pipe(
      v.string(),
      v.description(
        'The properties that this composite type or base type collection exposes as output, these properties can be used for references, represented as json blob, format is: JSON Schema Draft V4',
      ),
    ),
  }),
)

export type TypeInfoSchemaInfo = v.InferOutput<typeof TypeInfoSchemaInfoSchema>

export const TypeInfoSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(v.string(), v.description('The description of the type.')),
      documentationLink: v.pipe(
        v.string(),
        v.description(
          'For swagger 2.0 externalDocs field will be used. For swagger 1.2 this field will be empty.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Output only. Type of the output. Always `deploymentManager#TypeInfo` for TypeInfo.',
        ),
      ),
      name: v.pipe(v.string(), v.description('The base type or composite type name.')),
      schema: v.pipe(
        TypeInfoSchemaInfoSchema,
        v.description(
          'For base types with a collection, we return a schema and documentation link For template types, we return only a schema',
        ),
      ),
      selfLink: v.pipe(v.string(), v.description('Output only. Self link for the type provider.')),
      title: v.pipe(v.string(), v.description('The title on the API descriptor URL provided.')),
    }),
  ),
  v.description(
    'Type Information. Contains detailed information about a composite type, base type, or base type with specific collection.',
  ),
)

export type TypeInfo = v.InferOutput<typeof TypeInfoSchema>

export const TypeProviderLabelEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key of the label')),
      value: v.pipe(v.string(), v.description('Value of the label')),
    }),
  ),
  v.description('Label object for TypeProviders'),
)

export type TypeProviderLabelEntry = v.InferOutput<typeof TypeProviderLabelEntrySchema>

export const TypeProviderSchema = v.pipe(
  v.partial(
    v.object({
      collectionOverrides: v.pipe(
        v.array(CollectionOverrideSchema),
        v.description('Allows resource handling overrides for specific collections'),
      ),
      credential: v.pipe(
        CredentialSchema,
        v.description('Credential used when interacting with this type.'),
      ),
      customCertificateAuthorityRoots: v.pipe(
        v.array(v.string()),
        v.description(
          'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'An optional textual description of the resource; provided by the client when the resource is created.',
        ),
      ),
      descriptorUrl: v.pipe(
        v.string(),
        v.description('Descriptor Url for the this type provider.'),
      ),
      id: v.pipe(
        v.string(),
        v.description('Output only. Unique identifier for the resource defined by the server.'),
      ),
      insertTime: v.pipe(
        v.string(),
        v.description('Output only. Creation timestamp in RFC3339 text format.'),
      ),
      labels: v.pipe(
        v.array(TypeProviderLabelEntrySchema),
        v.description(
          'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
        ),
      ),
      operation: v.pipe(
        OperationSchema,
        v.description(
          'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
        ),
      ),
      options: v.pipe(
        OptionsSchema,
        v.description('Options to apply when handling any resources in this service.'),
      ),
      selfLink: v.pipe(v.string(), v.description('Output only. Self link for the type provider.')),
    }),
  ),
  v.description('A type provider that describes a service-backed Type.'),
)

export type TypeProvider = v.InferOutput<typeof TypeProviderSchema>

export const TypeProvidersListResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token used to continue a truncated list request.'),
      ),
      typeProviders: v.pipe(
        v.array(TypeProviderSchema),
        v.description(
          'Output only. A list of resource type providers supported by Deployment Manager.',
        ),
      ),
    }),
  ),
  v.description('A response that returns all Type Providers supported by Deployment Manager'),
)

export type TypeProvidersListResponse = v.InferOutput<typeof TypeProvidersListResponseSchema>

export const TypeProvidersListTypesResponseSchema = v.partial(
  v.object({
    nextPageToken: v.pipe(
      v.string(),
      v.description('A token used to continue a truncated list request.'),
    ),
    types: v.pipe(
      v.array(TypeInfoSchema),
      v.description('Output only. A list of resource type info.'),
    ),
  }),
)

export type TypeProvidersListTypesResponse = v.InferOutput<
  typeof TypeProvidersListTypesResponseSchema
>

export const TypesListResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token used to continue a truncated list request.'),
      ),
      types: v.pipe(
        v.array(TypeSchema),
        v.description('Output only. A list of resource types supported by Deployment Manager.'),
      ),
    }),
  ),
  v.description('A response that returns all Types supported by Deployment Manager'),
)

export type TypesListResponse = v.InferOutput<typeof TypesListResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/ndev.cloudman':
          'View and manage your Google Cloud Platform management resources and deployment status information',
        'https://www.googleapis.com/auth/ndev.cloudman.readonly':
          'View your Google Cloud Platform management resources and deployment status information',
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
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/ndev.cloudman':
          'View and manage your Google Cloud Platform management resources and deployment status information',
        'https://www.googleapis.com/auth/ndev.cloudman.readonly':
          'View your Google Cloud Platform management resources and deployment status information',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      orderBy: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: CompositeTypesListResponseSchema,
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: CompositeTypeSchema,
  response: OperationSchema,
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: v.object({ project: v.string(), compositeType: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: CompositeTypeSchema,
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: v.object({ project: v.string(), compositeType: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: CompositeTypeSchema,
    response: OperationSchema,
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: v.object({ project: v.string(), compositeType: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: OperationSchema,
  })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: v.object({ project: v.string(), compositeType: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: CompositeTypeSchema,
    response: OperationSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      orderBy: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: DeploymentsListResponseSchema,
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      createPolicy: v.picklist(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']),
      preview: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: DeploymentSchema,
  response: OperationSchema,
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: v.object({ project: v.string(), deployment: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: DeploymentSchema,
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: v.object({ project: v.string(), deployment: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        createPolicy: v.picklist(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']),
        deletePolicy: v.picklist(['DELETE', 'ABANDON']),
        preview: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    json: DeploymentSchema,
    response: OperationSchema,
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: v.object({ project: v.string(), deployment: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        deletePolicy: v.picklist(['DELETE', 'ABANDON']),
      }),
    ),
    response: OperationSchema,
  })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: v.object({ project: v.string(), deployment: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        createPolicy: v.picklist(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']),
        deletePolicy: v.picklist(['DELETE', 'ABANDON']),
        preview: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    json: DeploymentSchema,
    response: OperationSchema,
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewHandler =
  defineHandler({
    param: v.object({ project: v.string(), deployment: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: DeploymentsCancelPreviewRequestSchema,
    response: OperationSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsHandler =
  defineHandler({
    param: v.object({ project: v.string(), deployment: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        filter: v.string(),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        orderBy: v.string(),
        pageToken: v.string(),
      }),
    ),
    response: ManifestsListResponseSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestHandler =
  defineHandler({
    param: v.object({ project: v.string(), deployment: v.string(), manifest: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: ManifestSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesHandler =
  defineHandler({
    param: v.object({ project: v.string(), deployment: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        filter: v.string(),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        orderBy: v.string(),
        pageToken: v.string(),
      }),
    ),
    response: ResourcesListResponseSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceHandler =
  defineHandler({
    param: v.object({ project: v.string(), deployment: v.string(), resource: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: ResourceSchema,
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopHandler =
  defineHandler({
    param: v.object({ project: v.string(), deployment: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: DeploymentsStopRequestSchema,
    response: OperationSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyHandler =
  defineHandler({
    param: v.object({ project: v.string(), resource: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        optionsRequestedPolicyVersion: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    response: PolicySchema,
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyHandler =
  defineHandler({
    param: v.object({ project: v.string(), resource: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: GlobalSetPolicyRequestSchema,
    response: PolicySchema,
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsHandler =
  defineHandler({
    param: v.object({ project: v.string(), resource: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: TestPermissionsRequestSchema,
    response: TestPermissionsResponseSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalOperationsHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      orderBy: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: OperationsListResponseSchema,
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationHandler =
  defineHandler({
    param: v.object({ project: v.string(), operation: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: OperationSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      orderBy: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: TypeProvidersListResponseSchema,
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: TypeProviderSchema,
  response: OperationSchema,
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: v.object({ project: v.string(), typeProvider: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: TypeProviderSchema,
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: v.object({ project: v.string(), typeProvider: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: TypeProviderSchema,
    response: OperationSchema,
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: v.object({ project: v.string(), typeProvider: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: OperationSchema,
  })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: v.object({ project: v.string(), typeProvider: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    json: TypeProviderSchema,
    response: OperationSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesHandler =
  defineHandler({
    param: v.object({ project: v.string(), typeProvider: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
        filter: v.string(),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        orderBy: v.string(),
        pageToken: v.string(),
      }),
    ),
    response: TypeProvidersListTypesResponseSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeHandler =
  defineHandler({
    param: v.object({ project: v.string(), typeProvider: v.string(), type: v.string() }),
    query: v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
    response: TypeInfoSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypesHandler = defineHandler({
  param: v.object({ project: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
      orderBy: v.string(),
      pageToken: v.string(),
    }),
  ),
  response: TypesListResponseSchema,
})
