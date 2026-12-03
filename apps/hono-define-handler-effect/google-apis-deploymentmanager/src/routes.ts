import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const DiagnosticSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JsonPath expression on the resource that if non empty, indicates that this field needs to be extracted as a diagnostic.',
    }),
  ),
  level: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'INFORMATION', 'WARNING', 'ERROR']).annotate({
      description: 'Level to record this diagnostic.',
    }),
  ),
})

export type Diagnostic = Schema.Schema.Type<typeof DiagnosticSchema>

export const PollingOptionsSchema = Schema.Struct({
  diagnostics: Schema.optionalKey(
    Schema.Array(DiagnosticSchema).annotate({
      description:
        'An array of diagnostics to be collected by Deployment Manager, these diagnostics will be displayed to the user.',
    }),
  ),
  failCondition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JsonPath expression that determines if the request failed.',
    }),
  ),
  finishCondition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JsonPath expression that determines if the request is completed.',
    }),
  ),
  pollingLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'JsonPath expression that evaluates to string, it indicates where to poll.',
    }),
  ),
  targetLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JsonPath expression, after polling is completed, indicates where to fetch the resource.',
    }),
  ),
})

export type PollingOptions = Schema.Schema.Type<typeof PollingOptionsSchema>

export const AsyncOptionsSchema = Schema.Struct({
  methodMatch: Schema.optionalKey(
    Schema.String.annotate({ description: 'Method regex where this policy will apply.' }),
  ),
  pollingOptions: Schema.optionalKey(
    PollingOptionsSchema.annotate({
      description:
        'Deployment manager will poll instances for this API resource setting a RUNNING state, and blocking until polling conditions tell whether the resource is completed or failed.',
    }),
  ),
}).annotate({ description: 'Async options that determine when a resource should finish.' })

export type AsyncOptions = Schema.Schema.Type<typeof AsyncOptionsSchema>

export const AuditLogConfigSchema = Schema.Struct({
  exemptedMembers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
    }),
  ),
  logType: Schema.optionalKey(
    Schema.Literals(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ']).annotate({
      description: 'The log type that this config enables.',
    }),
  ),
}).annotate({
  description:
    'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
})

export type AuditLogConfig = Schema.Schema.Type<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Schema.Struct({
  auditLogConfigs: Schema.optionalKey(
    Schema.Array(AuditLogConfigSchema).annotate({
      description: 'The configuration for logging of each type of permission.',
    }),
  ),
  service: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
    }),
  ),
}).annotate({
  description:
    'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
})

export type AuditConfig = Schema.Schema.Type<typeof AuditConfigSchema>

export const InputMappingSchema = Schema.Struct({
  fieldName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the field that is going to be injected.' }),
  ),
  location: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'PATH', 'QUERY', 'BODY', 'HEADER']).annotate({
      description: 'The location where this mapping applies.',
    }),
  ),
  methodMatch: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Regex to evaluate on method to decide if input applies.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'A jsonPath expression to select an element.' }),
  ),
}).annotate({
  description:
    "InputMapping creates a 'virtual' property that will be injected into the properties before sending the request to the underlying API.",
})

export type InputMapping = Schema.Schema.Type<typeof InputMappingSchema>

export const ValidationOptionsSchema = Schema.Struct({
  schemaValidation: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'IGNORE', 'IGNORE_WITH_WARNINGS', 'FAIL']).annotate({
      description:
        'Customize how deployment manager will validate the resource against schema errors.',
    }),
  ),
  undeclaredProperties: Schema.optionalKey(
    Schema.Literals([
      'UNKNOWN',
      'INCLUDE',
      'IGNORE',
      'INCLUDE_WITH_WARNINGS',
      'IGNORE_WITH_WARNINGS',
      'FAIL',
    ]).annotate({
      description: 'Specify what to do with extra properties when executing a request.',
    }),
  ),
}).annotate({ description: 'Options for how to validate and process properties on a resource.' })

export type ValidationOptions = Schema.Schema.Type<typeof ValidationOptionsSchema>

export const OptionsSchema = Schema.Struct({
  asyncOptions: Schema.optionalKey(
    Schema.Array(AsyncOptionsSchema).annotate({
      description: 'Options regarding how to thread async requests.',
    }),
  ),
  inputMappings: Schema.optionalKey(
    Schema.Array(InputMappingSchema).annotate({
      description: 'The mappings that apply for requests.',
    }),
  ),
  validationOptions: Schema.optionalKey(
    ValidationOptionsSchema.annotate({
      description: 'Options for how to validate and process properties on a resource.',
    }),
  ),
  virtualProperties: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional properties block described as a jsonSchema, these properties will never be part of the json payload, but they can be consumed by InputMappings, this must be a valid json schema draft-04. The properties specified here will be decouple in a different section. This schema will be merged to the schema validation, and properties here will be extracted From the payload and consumed explicitly by InputMappings. ex: field1: type: string field2: type: number',
    }),
  ),
}).annotate({ description: 'Options allows customized resource handling by Deployment Manager.' })

export type Options = Schema.Schema.Type<typeof OptionsSchema>

export const CollectionOverrideSchema = Schema.Struct({
  collection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The collection that identifies this resource within its service.',
    }),
  ),
  options: Schema.optionalKey(
    OptionsSchema.annotate({ description: 'The options to apply to this resource-level override' }),
  ),
}).annotate({
  description:
    'CollectionOverride allows resource handling overrides for specific resources within a BaseType',
})

export type CollectionOverride = Schema.Schema.Type<typeof CollectionOverrideSchema>

export const BasicAuthSchema = Schema.Struct({
  password: Schema.optionalKey(Schema.String),
  user: Schema.optionalKey(Schema.String),
}).annotate({ description: 'Basic Auth used as a credential.' })

export type BasicAuth = Schema.Schema.Type<typeof BasicAuthSchema>

export const ServiceAccountSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The IAM service account email address like test@myproject.iam.gserviceaccount.com',
    }),
  ),
}).annotate({ description: 'Service Account used as a credential.' })

export type ServiceAccount = Schema.Schema.Type<typeof ServiceAccountSchema>

export const CredentialSchema = Schema.Struct({
  basicAuth: Schema.optionalKey(
    BasicAuthSchema.annotate({ description: 'Basic Auth Credential, only used by TypeProvider.' }),
  ),
  serviceAccount: Schema.optionalKey(
    ServiceAccountSchema.annotate({
      description: 'Service Account Credential, only used by Deployment.',
    }),
  ),
  useProjectDefault: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specify to use the project default credential, only supported by Deployment.',
    }),
  ),
}).annotate({
  description:
    'The credential used by Deployment Manager and TypeProvider. Only one of the options is permitted.',
})

export type Credential = Schema.Schema.Type<typeof CredentialSchema>

export const BaseTypeSchema = Schema.Struct({
  collectionOverrides: Schema.optionalKey(
    Schema.Array(CollectionOverrideSchema).annotate({
      description: 'Allows resource handling overrides for specific collections',
    }),
  ),
  credential: Schema.optionalKey(
    CredentialSchema.annotate({ description: 'Credential used when interacting with this type.' }),
  ),
  descriptorUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Descriptor Url for the this type.' }),
  ),
  options: Schema.optionalKey(
    OptionsSchema.annotate({
      description: 'Options to apply when handling any resources in this service.',
    }),
  ),
}).annotate({ description: 'BaseType that describes a service-backed Type.' })

export type BaseType = Schema.Schema.Type<typeof BaseTypeSchema>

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
}).annotate({
  description:
    'Represents a textual expression in the Common Expression Language (CEL) syntax. CEL is a C-like expression language. The syntax and semantics of CEL are documented at https://github.com/google/cel-spec. Example (Comparison): title: "Summary size limit" description: "Determines if a summary is less than 100 chars" expression: "document.summary.size() < 100" Example (Equality): title: "Requestor is owner" description: "Determines if requestor is the document owner" expression: "document.owner == request.auth.claims.email" Example (Logic): title: "Public documents" description: "Determine whether the document should be publicly visible" expression: "document.type != \'private\' && document.type != \'internal\'" Example (Data Manipulation): title: "Notification string" description: "Create a notification string with a timestamp." expression: "\'New message received at \' + string(document.create_time)" The exact variables and functions that may be referenced within an expression are determined by the service that evaluates it. See the service documentation for additional information.',
})

export type Expr = Schema.Schema.Type<typeof ExprSchema>

export const BindingSchema = Schema.Struct({
  condition: Schema.optionalKey(
    ExprSchema.annotate({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
  members: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
    }),
  ),
}).annotate({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = Schema.Schema.Type<typeof BindingSchema>

export const CompositeTypeLabelEntrySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Key of the label' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the label' })),
}).annotate({ description: 'Label object for CompositeTypes' })

export type CompositeTypeLabelEntry = Schema.Schema.Type<typeof CompositeTypeLabelEntrySchema>

export const OperationSchema = Schema.Struct({
  clientOperationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The value of `requestId` if you provided it in the request. Not present otherwise.',
    }),
  ),
  creationTimestamp: Schema.optionalKey(
    Schema.String.annotate({ description: '[Deprecated] This field is deprecated.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] A textual description of the operation, which is set when the operation is created.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The time that this operation was completed. This value is in RFC3339 text format.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.Struct({
      errors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            code: Schema.optionalKey(
              Schema.String.annotate({
                description: '[Output Only] The error type identifier for this error.',
              }),
            ),
            location: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
              }),
            ),
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: '[Output Only] An optional, human-readable error message.',
              }),
            ),
          }),
        ).annotate({
          description:
            '[Output Only] The array of errors encountered while processing this operation.',
        }),
      ),
    }).annotate({
      description:
        '[Output Only] If errors are generated during processing of the operation, this field will be populated.',
    }),
  ),
  httpErrorMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] If the operation fails, this field contains the HTTP error message that was returned, such as `NOT FOUND`.',
    }),
  ),
  httpErrorStatusCode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[Output Only] If the operation fails, this field contains the HTTP error status code that was returned. For example, a `404` means the resource was not found.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The unique identifier for the operation. This identifier is defined by the server.',
    }),
  ),
  insertTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The time that this operation was requested. This value is in RFC3339 text format.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('compute#operation')),
  ).annotate({
    description:
      '[Output Only] Type of the resource. Always `compute#operation` for Operation resources.',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: '[Output Only] Name of the operation.' }),
  ),
  operationGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] An ID that represents a group of operations, such as when a group of operations results from a `bulkInsert` API request.',
    }),
  ),
  operationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The type of operation, such as `insert`, `update`, or `delete`, and so on.',
    }),
  ),
  progress: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        '[Output Only] An optional progress indicator that ranges from 0 to 100. There is no requirement that this be linear or support any granularity of operations. This should not be used to guess when the operation will be complete. This number should monotonically increase as the operation progresses.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The URL of the region where the operation resides. Only applicable when performing regional operations.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: '[Output Only] Server-defined URL for the resource.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The time that this operation was started by the server. This value is in RFC3339 text format.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['PENDING', 'RUNNING', 'DONE']).annotate({
      description:
        '[Output Only] The status of the operation, which can be one of the following: `PENDING`, `RUNNING`, or `DONE`.',
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] An optional textual description of the current status of the operation.',
    }),
  ),
  targetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The unique target ID, which identifies a specific incarnation of the target resource.',
    }),
  ),
  targetLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The URL of the resource that the operation modifies. For operations related to creating a snapshot, this points to the persistent disk that the snapshot was created from.',
    }),
  ),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] User who requested the operation, for example: `user@example.com`.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Literals([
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
          ]).annotate({
            description:
              '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
          }),
        ),
        data: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              key: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description: '[Output Only] A warning data value corresponding to the key.',
                }),
              ),
            }),
          ).annotate({
            description:
              '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            description: '[Output Only] A human-readable description of the warning code.',
          }),
        ),
      }),
    ).annotate({
      description:
        '[Output Only] If warning messages are generated during processing of the operation, this field will be populated.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[Output Only] The URL of the zone where the operation resides. Only applicable when performing per-zone operations.',
    }),
  ),
}).annotate({
  description:
    'Represents an Operation resource. Google Compute Engine has three Operation resources: * [Global](/compute/docs/reference/rest/{$api_version}/globalOperations) * [Regional](/compute/docs/reference/rest/{$api_version}/regionOperations) * [Zonal](/compute/docs/reference/rest/{$api_version}/zoneOperations) You can use an operation resource to manage asynchronous API requests. For more information, read Handling API responses. Operations can be global, regional or zonal. - For global operations, use the `globalOperations` resource. - For regional operations, use the `regionOperations` resource. - For zonal operations, use the `zonalOperations` resource. For more information, read Global, Regional, and Zonal Resources.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ImportFileSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String.annotate({ description: 'The contents of the file.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the file.' })),
})

export type ImportFile = Schema.Schema.Type<typeof ImportFileSchema>

export const TemplateContentsSchema = Schema.Struct({
  imports: Schema.optionalKey(
    Schema.Array(ImportFileSchema).annotate({
      description: 'Import files referenced by the main template.',
    }),
  ),
  interpreter: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_INTERPRETER', 'PYTHON', 'JINJA']).annotate({
      description: 'Which interpreter (python or jinja) should be used during expansion.',
    }),
  ),
  mainTemplate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The filename of the mainTemplate' }),
  ),
  schema: Schema.optionalKey(
    Schema.String.annotate({ description: 'The contents of the template schema.' }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({ description: 'The contents of the main template file.' }),
  ),
}).annotate({ description: 'Files that make up the template contents of a template type.' })

export type TemplateContents = Schema.Schema.Type<typeof TemplateContentsSchema>

export const CompositeTypeSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional textual description of the resource; provided by the client when the resource is created.',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  insertTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Creation timestamp in RFC3339 text format.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(CompositeTypeLabelEntrySchema).annotate({
      description:
        'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
    }),
  ),
  operation: Schema.optionalKey(
    OperationSchema.annotate({
      description:
        'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Server defined URL for the resource.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED']),
  ),
  templateContents: Schema.optionalKey(
    TemplateContentsSchema.annotate({ description: 'Files for the template type.' }),
  ),
}).annotate({ description: 'Holds the composite type.' })

export type CompositeType = Schema.Schema.Type<typeof CompositeTypeSchema>

export const CompositeTypesListResponseSchema = Schema.Struct({
  compositeTypes: Schema.optionalKey(
    Schema.Array(CompositeTypeSchema).annotate({
      description:
        'Output only. A list of resource composite types supported by Deployment Manager.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token used to continue a truncated list request.' }),
  ),
}).annotate({
  description: 'A response that returns all Composite Types supported by Deployment Manager',
})

export type CompositeTypesListResponse = Schema.Schema.Type<typeof CompositeTypesListResponseSchema>

export const ConfigFileSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String.annotate({ description: 'The contents of the file.' })),
})

export type ConfigFile = Schema.Schema.Type<typeof ConfigFileSchema>

export const DeploymentLabelEntrySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Key of the label' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the label' })),
}).annotate({ description: 'Label object for Deployments' })

export type DeploymentLabelEntry = Schema.Schema.Type<typeof DeploymentLabelEntrySchema>

export const TargetConfigurationSchema = Schema.Struct({
  config: Schema.optionalKey(
    ConfigFileSchema.annotate({ description: 'The configuration to use for this deployment.' }),
  ),
  imports: Schema.optionalKey(
    Schema.Array(ImportFileSchema).annotate({
      description:
        'Specifies any files to import for this configuration. This can be used to import templates or other files. For example, you might import a text file in order to use the file in a template.',
    }),
  ),
})

export type TargetConfiguration = Schema.Schema.Type<typeof TargetConfigurationSchema>

export const DeploymentUpdateLabelEntrySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Key of the label' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the label' })),
}).annotate({ description: 'Label object for DeploymentUpdate' })

export type DeploymentUpdateLabelEntry = Schema.Schema.Type<typeof DeploymentUpdateLabelEntrySchema>

export const DeploymentUpdateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. An optional user-provided description of the deployment after the current update has been applied.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(DeploymentUpdateLabelEntrySchema).annotate({
      description:
        'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    }),
  ),
  manifest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. URL of the manifest representing the update configuration of this deployment.',
    }),
  ),
})

export type DeploymentUpdate = Schema.Schema.Type<typeof DeploymentUpdateSchema>

export const DeploymentSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An optional user-provided description of the deployment.',
    }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  insertTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Creation timestamp in RFC3339 text format.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(DeploymentLabelEntrySchema).annotate({
      description:
        'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    }),
  ),
  manifest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
    }),
  ),
  operation: Schema.optionalKey(
    OperationSchema.annotate({
      description:
        'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Server defined URL for the resource.' }),
  ),
  target: Schema.optionalKey(
    TargetConfigurationSchema.annotate({
      description:
        '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
    }),
  ),
  update: Schema.optionalKey(
    DeploymentUpdateSchema.annotate({
      description:
        'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Update timestamp in RFC3339 text format.',
    }),
  ),
})

export type Deployment = Schema.Schema.Type<typeof DeploymentSchema>

export const DeploymentsCancelPreviewRequestSchema = Schema.Struct({
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a fingerprint for `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided in `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to cancel a preview, this would prevent one of the requests). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
    }),
  ),
})

export type DeploymentsCancelPreviewRequest = Schema.Schema.Type<
  typeof DeploymentsCancelPreviewRequestSchema
>

export const DeploymentsListResponseSchema = Schema.Struct({
  deployments: Schema.optionalKey(
    Schema.Array(DeploymentSchema).annotate({
      description: 'Output only. The deployments contained in this response.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A token used to continue a truncated list request.',
    }),
  ),
}).annotate({
  description:
    'A response containing a partial list of deployments and a page token used to build the next request if the request has been truncated.',
})

export type DeploymentsListResponse = Schema.Schema.Type<typeof DeploymentsListResponseSchema>

export const DeploymentsStopRequestSchema = Schema.Struct({
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a fingerprint for `stop()` requests. A fingerprint is a randomly generated value that must be provided in `stop()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to stop an ongoing update request, this would prevent a collision). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
    }),
  ),
})

export type DeploymentsStopRequest = Schema.Schema.Type<typeof DeploymentsStopRequestSchema>

export const PolicySchema = Schema.Struct({
  auditConfigs: Schema.optionalKey(
    Schema.Array(AuditConfigSchema).annotate({
      description: 'Specifies cloud audit logging configuration for this policy.',
    }),
  ),
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }),
  ),
}).annotate({
  description:
    'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
})

export type Policy = Schema.Schema.Type<typeof PolicySchema>

export const GlobalSetPolicyRequestSchema = Schema.Struct({
  bindings: Schema.optionalKey(
    Schema.Array(BindingSchema).annotate({
      description:
        "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
    }),
  ),
  policy: Schema.optionalKey(
    PolicySchema.annotate({
      description:
        "REQUIRED: The complete policy to be applied to the 'resource'. The size of the policy is limited to a few 10s of KB. An empty policy is in general a valid policy but certain services (like Projects) might reject them.",
    }),
  ),
})

export type GlobalSetPolicyRequest = Schema.Schema.Type<typeof GlobalSetPolicyRequestSchema>

export const ManifestSchema = Schema.Struct({
  config: Schema.optionalKey(
    ConfigFileSchema.annotate({
      description: 'Output only. The YAML configuration for this manifest.',
    }),
  ),
  expandedConfig: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The fully-expanded configuration file, including any templates and references.',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  imports: Schema.optionalKey(
    Schema.Array(ImportFileSchema).annotate({
      description: 'Output only. The imported files for this manifest.',
    }),
  ),
  insertTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Creation timestamp in RFC3339 text format.',
    }),
  ),
  layout: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The YAML layout for this manifest.' }),
  ),
  manifestSizeBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The computed size of the fully expanded manifest.',
    }),
  ),
  manifestSizeLimitBytes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The size limit for expanded manifests in the project.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The name of the manifest.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Self link for the manifest.' }),
  ),
})

export type Manifest = Schema.Schema.Type<typeof ManifestSchema>

export const ManifestsListResponseSchema = Schema.Struct({
  manifests: Schema.optionalKey(
    Schema.Array(ManifestSchema).annotate({
      description: 'Output only. Manifests contained in this list response.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A token used to continue a truncated list request.',
    }),
  ),
}).annotate({
  description:
    'A response containing a partial list of manifests and a page token used to build the next request if the request has been truncated.',
})

export type ManifestsListResponse = Schema.Schema.Type<typeof ManifestsListResponseSchema>

export const OperationsListResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A token used to continue a truncated list request.',
    }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'Output only. Operations contained in this list response.',
    }),
  ),
}).annotate({
  description:
    'A response containing a partial list of operations and a page token used to build the next request if the request has been truncated.',
})

export type OperationsListResponse = Schema.Schema.Type<typeof OperationsListResponseSchema>

export const ResourceAccessControlSchema = Schema.Struct({
  gcpIamPolicy: Schema.optionalKey(
    Schema.String.annotate({ description: 'The GCP IAM Policy to set on the resource.' }),
  ),
}).annotate({ description: 'The access controls set on the resource.' })

export type ResourceAccessControl = Schema.Schema.Type<typeof ResourceAccessControlSchema>

export const ResourceUpdateSchema = Schema.Struct({
  accessControl: Schema.optionalKey(
    ResourceAccessControlSchema.annotate({
      description:
        'The Access Control Policy to set on this resource after updating the resource itself.',
    }),
  ),
  error: Schema.optionalKey(
    Schema.Struct({
      errors: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            code: Schema.optionalKey(
              Schema.String.annotate({
                description: '[Output Only] The error type identifier for this error.',
              }),
            ),
            location: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
              }),
            ),
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: '[Output Only] An optional, human-readable error message.',
              }),
            ),
          }),
        ).annotate({
          description:
            '[Output Only] The array of errors encountered while processing this operation.',
        }),
      ),
    }).annotate({
      description:
        'Output only. If errors are generated during update of the resource, this field will be populated.',
    }),
  ),
  finalProperties: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The expanded properties of the resource with reference values expanded. Returned as serialized YAML.',
    }),
  ),
  intent: Schema.optionalKey(
    Schema.Literals([
      'CREATE_OR_ACQUIRE',
      'DELETE',
      'ACQUIRE',
      'UPDATE',
      'ABANDON',
      'CREATE',
    ]).annotate({
      description: 'Output only. The intent of the resource: `PREVIEW`, `UPDATE`, or `CANCEL`.',
    }),
  ),
  manifest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. URL of the manifest representing the update configuration of this resource.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The set of updated properties for this resource, before references are expanded. Returned as serialized YAML.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['PENDING', 'IN_PROGRESS', 'IN_PREVIEW', 'FAILED', 'ABORTED']).annotate({
      description: 'Output only. The state of the resource.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Literals([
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
          ]).annotate({
            description:
              '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
          }),
        ),
        data: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              key: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description: '[Output Only] A warning data value corresponding to the key.',
                }),
              ),
            }),
          ).annotate({
            description:
              '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            description: '[Output Only] A human-readable description of the warning code.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Output only. If warning messages are generated during processing of this resource, this field will be populated.',
    }),
  ),
})

export type ResourceUpdate = Schema.Schema.Type<typeof ResourceUpdateSchema>

export const ResourceSchema = Schema.Struct({
  accessControl: Schema.optionalKey(
    ResourceAccessControlSchema.annotate({
      description: 'The Access Control Policy set on this resource.',
    }),
  ),
  finalProperties: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The evaluated properties of the resource with references expanded. Returned as serialized YAML.',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  insertTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Creation timestamp in RFC3339 text format.',
    }),
  ),
  manifest: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. URL of the manifest representing the current configuration of this resource.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The name of the resource as it appears in the YAML config.',
    }),
  ),
  properties: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The current properties of the resource before any references have been filled in. Returned as serialized YAML.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The type of the resource, for example `compute.v1.instance`, or `cloudfunctions.v1beta1.function`.',
    }),
  ),
  update: Schema.optionalKey(
    ResourceUpdateSchema.annotate({
      description:
        'Output only. If Deployment Manager is currently updating or previewing an update to this resource, the updated configuration appears here.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Update timestamp in RFC3339 text format.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. The URL of the actual resource.' }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(
          Schema.Literals([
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
          ]).annotate({
            description:
              '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
          }),
        ),
        data: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              key: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description: '[Output Only] A warning data value corresponding to the key.',
                }),
              ),
            }),
          ).annotate({
            description:
              '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
          }),
        ),
        message: Schema.optionalKey(
          Schema.String.annotate({
            description: '[Output Only] A human-readable description of the warning code.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Output only. If warning messages are generated during processing of this resource, this field will be populated.',
    }),
  ),
})

export type Resource = Schema.Schema.Type<typeof ResourceSchema>

export const ResourcesListResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token used to continue a truncated list request.' }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(ResourceSchema).annotate({
      description: 'Resources contained in this list response.',
    }),
  ),
}).annotate({
  description:
    'A response containing a partial list of resources and a page token used to build the next request if the request has been truncated.',
})

export type ResourcesListResponse = Schema.Schema.Type<typeof ResourcesListResponseSchema>

export const TestPermissionsRequestSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
    }),
  ),
})

export type TestPermissionsRequest = Schema.Schema.Type<typeof TestPermissionsRequestSchema>

export const TestPermissionsResponseSchema = Schema.Struct({
  permissions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    }),
  ),
})

export type TestPermissionsResponse = Schema.Schema.Type<typeof TestPermissionsResponseSchema>

export const TypeLabelEntrySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Key of the label' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the label' })),
}).annotate({ description: 'Label object for Types' })

export type TypeLabelEntry = Schema.Schema.Type<typeof TypeLabelEntrySchema>

export const TypeSchema = Schema.Struct({
  base: Schema.optionalKey(
    BaseTypeSchema.annotate({
      description: 'Base Type (configurable service) that backs this Type.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional textual description of the resource; provided by the client when the resource is created.',
    }),
  ),
  id: Schema.optionalKey(Schema.String),
  insertTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Creation timestamp in RFC3339 text format.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(TypeLabelEntrySchema).annotate({
      description:
        'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the type.' })),
  operation: Schema.optionalKey(
    OperationSchema.annotate({
      description:
        'Output only. The Operation that most recently ran, or is currently running, on this type.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Server defined URL for the resource.' }),
  ),
}).annotate({ description: 'A resource type supported by Deployment Manager.' })

export type Type = Schema.Schema.Type<typeof TypeSchema>

export const TypeInfoSchemaInfoSchema = Schema.Struct({
  input: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The properties that this composite type or base type collection accept as input, represented as a json blob, format is: JSON Schema Draft V4',
    }),
  ),
  output: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The properties that this composite type or base type collection exposes as output, these properties can be used for references, represented as json blob, format is: JSON Schema Draft V4',
    }),
  ),
})

export type TypeInfoSchemaInfo = Schema.Schema.Type<typeof TypeInfoSchemaInfoSchema>

export const TypeInfoSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the type.' }),
  ),
  documentationLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For swagger 2.0 externalDocs field will be used. For swagger 1.2 this field will be empty.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Type of the output. Always `deploymentManager#TypeInfo` for TypeInfo.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The base type or composite type name.' }),
  ),
  schema: Schema.optionalKey(
    TypeInfoSchemaInfoSchema.annotate({
      description:
        'For base types with a collection, we return a schema and documentation link For template types, we return only a schema',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Self link for the type provider.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title on the API descriptor URL provided.' }),
  ),
}).annotate({
  description:
    'Type Information. Contains detailed information about a composite type, base type, or base type with specific collection.',
})

export type TypeInfo = Schema.Schema.Type<typeof TypeInfoSchema>

export const TypeProviderLabelEntrySchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Key of the label' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Value of the label' })),
}).annotate({ description: 'Label object for TypeProviders' })

export type TypeProviderLabelEntry = Schema.Schema.Type<typeof TypeProviderLabelEntrySchema>

export const TypeProviderSchema = Schema.Struct({
  collectionOverrides: Schema.optionalKey(
    Schema.Array(CollectionOverrideSchema).annotate({
      description: 'Allows resource handling overrides for specific collections',
    }),
  ),
  credential: Schema.optionalKey(
    CredentialSchema.annotate({ description: 'Credential used when interacting with this type.' }),
  ),
  customCertificateAuthorityRoots: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional textual description of the resource; provided by the client when the resource is created.',
    }),
  ),
  descriptorUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Descriptor Url for the this type provider.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Unique identifier for the resource defined by the server.',
    }),
  ),
  insertTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Creation timestamp in RFC3339 text format.',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(TypeProviderLabelEntrySchema).annotate({
      description:
        'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
    }),
  ),
  operation: Schema.optionalKey(
    OperationSchema.annotate({
      description:
        'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
    }),
  ),
  options: Schema.optionalKey(
    OptionsSchema.annotate({
      description: 'Options to apply when handling any resources in this service.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Self link for the type provider.' }),
  ),
}).annotate({ description: 'A type provider that describes a service-backed Type.' })

export type TypeProvider = Schema.Schema.Type<typeof TypeProviderSchema>

export const TypeProvidersListResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token used to continue a truncated list request.' }),
  ),
  typeProviders: Schema.optionalKey(
    Schema.Array(TypeProviderSchema).annotate({
      description:
        'Output only. A list of resource type providers supported by Deployment Manager.',
    }),
  ),
}).annotate({
  description: 'A response that returns all Type Providers supported by Deployment Manager',
})

export type TypeProvidersListResponse = Schema.Schema.Type<typeof TypeProvidersListResponseSchema>

export const TypeProvidersListTypesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token used to continue a truncated list request.' }),
  ),
  types: Schema.optionalKey(
    Schema.Array(TypeInfoSchema).annotate({
      description: 'Output only. A list of resource type info.',
    }),
  ),
})

export type TypeProvidersListTypesResponse = Schema.Schema.Type<
  typeof TypeProvidersListTypesResponseSchema
>

export const TypesListResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token used to continue a truncated list request.' }),
  ),
  types: Schema.optionalKey(
    Schema.Array(TypeSchema).annotate({
      description: 'Output only. A list of resource types supported by Deployment Manager.',
    }),
  ),
}).annotate({ description: 'A response that returns all Types supported by Deployment Manager' })

export type TypesListResponse = Schema.Schema.Type<typeof TypesListResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CompositeTypesListResponseSchema),
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(CompositeTypeSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, compositeType: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(CompositeTypeSchema),
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, compositeType: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(CompositeTypeSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, compositeType: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, compositeType: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(CompositeTypeSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeploymentsListResponseSchema),
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      createPolicy: Schema.optionalKey(Schema.Literals(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE'])),
      preview: Schema.optionalKey(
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
    }),
  ),
  json: Schema.toStandardSchemaV1(DeploymentSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, deployment: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(DeploymentSchema),
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, deployment: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        createPolicy: Schema.optionalKey(
          Schema.Literals(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']),
        ),
        deletePolicy: Schema.optionalKey(Schema.Literals(['DELETE', 'ABANDON'])),
        preview: Schema.optionalKey(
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
      }),
    ),
    json: Schema.toStandardSchemaV1(DeploymentSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, deployment: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        deletePolicy: Schema.optionalKey(Schema.Literals(['DELETE', 'ABANDON'])),
      }),
    ),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, deployment: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        createPolicy: Schema.optionalKey(
          Schema.Literals(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']),
        ),
        deletePolicy: Schema.optionalKey(Schema.Literals(['DELETE', 'ABANDON'])),
        preview: Schema.optionalKey(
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
      }),
    ),
    json: Schema.toStandardSchemaV1(DeploymentSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, deployment: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(DeploymentsCancelPreviewRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, deployment: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        filter: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ),
        orderBy: Schema.optionalKey(Schema.String),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ManifestsListResponseSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, deployment: Schema.String, manifest: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ManifestSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, deployment: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        filter: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ),
        orderBy: Schema.optionalKey(Schema.String),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ResourcesListResponseSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, deployment: Schema.String, resource: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ResourceSchema),
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, deployment: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(DeploymentsStopRequestSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, resource: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        optionsRequestedPolicyVersion: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(PolicySchema),
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, resource: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(GlobalSetPolicyRequestSchema),
    response: Schema.toStandardSchemaV1(PolicySchema),
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, resource: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(TestPermissionsRequestSchema),
    response: Schema.toStandardSchemaV1(TestPermissionsResponseSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OperationsListResponseSchema),
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, operation: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TypeProvidersListResponseSchema),
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(TypeProviderSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, typeProvider: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(TypeProviderSchema),
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, typeProvider: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(TypeProviderSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, typeProvider: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, typeProvider: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(TypeProviderSchema),
    response: Schema.toStandardSchemaV1(OperationSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, typeProvider: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
        filter: Schema.optionalKey(Schema.String),
        maxResults: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ),
        orderBy: Schema.optionalKey(Schema.String),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(TypeProvidersListTypesResponseSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ project: Schema.String, typeProvider: Schema.String, type: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
        access_token: Schema.optionalKey(Schema.String),
        alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
        callback: Schema.optionalKey(Schema.String),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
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
        quotaUser: Schema.optionalKey(Schema.String),
        upload_protocol: Schema.optionalKey(Schema.String),
        uploadType: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(TypeInfoSchema),
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ project: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      orderBy: Schema.optionalKey(Schema.String),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TypesListResponseSchema),
})
