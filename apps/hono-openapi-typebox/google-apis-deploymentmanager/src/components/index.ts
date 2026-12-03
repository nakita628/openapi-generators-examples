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

export const DiagnosticSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          'JsonPath expression on the resource that if non empty, indicates that this field needs to be extracted as a diagnostic.',
      }),
    ),
    level: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('INFORMATION'),
          Type.Literal('WARNING'),
          Type.Literal('ERROR'),
        ],
        { description: 'Level to record this diagnostic.' },
      ),
    ),
  },
  { ref: 'Diagnostic' },
)

export type Diagnostic = Static<typeof DiagnosticSchema>

export const PollingOptionsSchema = Type.Object(
  {
    diagnostics: Type.Optional(
      Type.Array(DiagnosticSchema, {
        description:
          'An array of diagnostics to be collected by Deployment Manager, these diagnostics will be displayed to the user.',
      }),
    ),
    failCondition: Type.Optional(
      Type.String({ description: 'JsonPath expression that determines if the request failed.' }),
    ),
    finishCondition: Type.Optional(
      Type.String({
        description: 'JsonPath expression that determines if the request is completed.',
      }),
    ),
    pollingLink: Type.Optional(
      Type.String({
        description: 'JsonPath expression that evaluates to string, it indicates where to poll.',
      }),
    ),
    targetLink: Type.Optional(
      Type.String({
        description:
          'JsonPath expression, after polling is completed, indicates where to fetch the resource.',
      }),
    ),
  },
  { ref: 'PollingOptions' },
)

export type PollingOptions = Static<typeof PollingOptionsSchema>

export const AsyncOptionsSchema = Type.Object(
  {
    methodMatch: Type.Optional(
      Type.String({ description: 'Method regex where this policy will apply.' }),
    ),
    pollingOptions: Type.Optional(PollingOptionsSchema),
  },
  {
    ref: 'AsyncOptions',
    description: 'Async options that determine when a resource should finish.',
  },
)

export type AsyncOptions = Static<typeof AsyncOptionsSchema>

export const AuditLogConfigSchema = Type.Object(
  {
    exemptedMembers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      }),
    ),
    logType: Type.Optional(
      Type.Union(
        [
          Type.Literal('LOG_TYPE_UNSPECIFIED'),
          Type.Literal('ADMIN_READ'),
          Type.Literal('DATA_WRITE'),
          Type.Literal('DATA_READ'),
        ],
        { description: 'The log type that this config enables.' },
      ),
    ),
  },
  {
    ref: 'AuditLogConfig',
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  },
)

export type AuditLogConfig = Static<typeof AuditLogConfigSchema>

export const AuditConfigSchema = Type.Object(
  {
    auditLogConfigs: Type.Optional(
      Type.Array(AuditLogConfigSchema, {
        description: 'The configuration for logging of each type of permission.',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      }),
    ),
  },
  {
    ref: 'AuditConfig',
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  },
)

export type AuditConfig = Static<typeof AuditConfigSchema>

export const InputMappingSchema = Type.Object(
  {
    fieldName: Type.Optional(
      Type.String({ description: 'The name of the field that is going to be injected.' }),
    ),
    location: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('PATH'),
          Type.Literal('QUERY'),
          Type.Literal('BODY'),
          Type.Literal('HEADER'),
        ],
        { description: 'The location where this mapping applies.' },
      ),
    ),
    methodMatch: Type.Optional(
      Type.String({ description: 'Regex to evaluate on method to decide if input applies.' }),
    ),
    value: Type.Optional(
      Type.String({ description: 'A jsonPath expression to select an element.' }),
    ),
  },
  {
    ref: 'InputMapping',
    description:
      "InputMapping creates a 'virtual' property that will be injected into the properties before sending the request to the underlying API.",
  },
)

export type InputMapping = Static<typeof InputMappingSchema>

export const ValidationOptionsSchema = Type.Object(
  {
    schemaValidation: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('IGNORE'),
          Type.Literal('IGNORE_WITH_WARNINGS'),
          Type.Literal('FAIL'),
        ],
        {
          description:
            'Customize how deployment manager will validate the resource against schema errors.',
        },
      ),
    ),
    undeclaredProperties: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('INCLUDE'),
          Type.Literal('IGNORE'),
          Type.Literal('INCLUDE_WITH_WARNINGS'),
          Type.Literal('IGNORE_WITH_WARNINGS'),
          Type.Literal('FAIL'),
        ],
        { description: 'Specify what to do with extra properties when executing a request.' },
      ),
    ),
  },
  {
    ref: 'ValidationOptions',
    description: 'Options for how to validate and process properties on a resource.',
  },
)

export type ValidationOptions = Static<typeof ValidationOptionsSchema>

export const OptionsSchema = Type.Object(
  {
    asyncOptions: Type.Optional(
      Type.Array(AsyncOptionsSchema, {
        description: 'Options regarding how to thread async requests.',
      }),
    ),
    inputMappings: Type.Optional(
      Type.Array(InputMappingSchema, { description: 'The mappings that apply for requests.' }),
    ),
    validationOptions: Type.Optional(ValidationOptionsSchema),
    virtualProperties: Type.Optional(
      Type.String({
        description:
          'Additional properties block described as a jsonSchema, these properties will never be part of the json payload, but they can be consumed by InputMappings, this must be a valid json schema draft-04. The properties specified here will be decouple in a different section. This schema will be merged to the schema validation, and properties here will be extracted From the payload and consumed explicitly by InputMappings. ex: field1: type: string field2: type: number',
      }),
    ),
  },
  {
    ref: 'Options',
    description: 'Options allows customized resource handling by Deployment Manager.',
  },
)

export type Options = Static<typeof OptionsSchema>

export const CollectionOverrideSchema = Type.Object(
  {
    collection: Type.Optional(
      Type.String({
        description: 'The collection that identifies this resource within its service.',
      }),
    ),
    options: Type.Optional(OptionsSchema),
  },
  {
    ref: 'CollectionOverride',
    description:
      'CollectionOverride allows resource handling overrides for specific resources within a BaseType',
  },
)

export type CollectionOverride = Static<typeof CollectionOverrideSchema>

export const BasicAuthSchema = Type.Object(
  { password: Type.Optional(Type.String()), user: Type.Optional(Type.String()) },
  { ref: 'BasicAuth', description: 'Basic Auth used as a credential.' },
)

export type BasicAuth = Static<typeof BasicAuthSchema>

export const ServiceAccountSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'The IAM service account email address like test@myproject.iam.gserviceaccount.com',
      }),
    ),
  },
  { ref: 'ServiceAccount', description: 'Service Account used as a credential.' },
)

export type ServiceAccount = Static<typeof ServiceAccountSchema>

export const CredentialSchema = Type.Object(
  {
    basicAuth: Type.Optional(BasicAuthSchema),
    serviceAccount: Type.Optional(ServiceAccountSchema),
    useProjectDefault: Type.Optional(
      Type.Boolean({
        description: 'Specify to use the project default credential, only supported by Deployment.',
      }),
    ),
  },
  {
    ref: 'Credential',
    description:
      'The credential used by Deployment Manager and TypeProvider. Only one of the options is permitted.',
  },
)

export type Credential = Static<typeof CredentialSchema>

export const BaseTypeSchema = Type.Object(
  {
    collectionOverrides: Type.Optional(
      Type.Array(CollectionOverrideSchema, {
        description: 'Allows resource handling overrides for specific collections',
      }),
    ),
    credential: Type.Optional(CredentialSchema),
    descriptorUrl: Type.Optional(Type.String({ description: 'Descriptor Url for the this type.' })),
    options: Type.Optional(OptionsSchema),
  },
  { ref: 'BaseType', description: 'BaseType that describes a service-backed Type.' },
)

export type BaseType = Static<typeof BaseTypeSchema>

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

export const CompositeTypeLabelEntrySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key of the label' })),
    value: Type.Optional(Type.String({ description: 'Value of the label' })),
  },
  { ref: 'CompositeTypeLabelEntry', description: 'Label object for CompositeTypes' },
)

export type CompositeTypeLabelEntry = Static<typeof CompositeTypeLabelEntrySchema>

export const OperationSchema = Type.Object(
  {
    clientOperationId: Type.Optional(
      Type.String({
        description:
          '[Output Only] The value of `requestId` if you provided it in the request. Not present otherwise.',
      }),
    ),
    creationTimestamp: Type.Optional(
      Type.String({ description: '[Deprecated] This field is deprecated.' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          '[Output Only] A textual description of the operation, which is set when the operation is created.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          '[Output Only] The time that this operation was completed. This value is in RFC3339 text format.',
      }),
    ),
    error: Type.Optional(
      Type.Object(
        {
          errors: Type.Optional(
            Type.Array(
              Type.Object({
                code: Type.Optional(
                  Type.String({
                    description: '[Output Only] The error type identifier for this error.',
                  }),
                ),
                location: Type.Optional(
                  Type.String({
                    description:
                      '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
                  }),
                ),
                message: Type.Optional(
                  Type.String({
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
    httpErrorMessage: Type.Optional(
      Type.String({
        description:
          '[Output Only] If the operation fails, this field contains the HTTP error message that was returned, such as `NOT FOUND`.',
      }),
    ),
    httpErrorStatusCode: Type.Optional(
      Type.Integer({
        description:
          '[Output Only] If the operation fails, this field contains the HTTP error status code that was returned. For example, a `404` means the resource was not found.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          '[Output Only] The unique identifier for the operation. This identifier is defined by the server.',
      }),
    ),
    insertTime: Type.Optional(
      Type.String({
        description:
          '[Output Only] The time that this operation was requested. This value is in RFC3339 text format.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          '[Output Only] Type of the resource. Always `compute#operation` for Operation resources.',
        default: 'compute#operation',
      }),
    ),
    name: Type.Optional(Type.String({ description: '[Output Only] Name of the operation.' })),
    operationGroupId: Type.Optional(
      Type.String({
        description:
          '[Output Only] An ID that represents a group of operations, such as when a group of operations results from a `bulkInsert` API request.',
      }),
    ),
    operationType: Type.Optional(
      Type.String({
        description:
          '[Output Only] The type of operation, such as `insert`, `update`, or `delete`, and so on.',
      }),
    ),
    progress: Type.Optional(
      Type.Integer({
        description:
          '[Output Only] An optional progress indicator that ranges from 0 to 100. There is no requirement that this be linear or support any granularity of operations. This should not be used to guess when the operation will be complete. This number should monotonically increase as the operation progresses.',
      }),
    ),
    region: Type.Optional(
      Type.String({
        description:
          '[Output Only] The URL of the region where the operation resides. Only applicable when performing regional operations.',
      }),
    ),
    selfLink: Type.Optional(
      Type.String({ description: '[Output Only] Server-defined URL for the resource.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          '[Output Only] The time that this operation was started by the server. This value is in RFC3339 text format.',
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('PENDING'), Type.Literal('RUNNING'), Type.Literal('DONE')], {
        description:
          '[Output Only] The status of the operation, which can be one of the following: `PENDING`, `RUNNING`, or `DONE`.',
      }),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description:
          '[Output Only] An optional textual description of the current status of the operation.',
      }),
    ),
    targetId: Type.Optional(
      Type.String({
        description:
          '[Output Only] The unique target ID, which identifies a specific incarnation of the target resource.',
      }),
    ),
    targetLink: Type.Optional(
      Type.String({
        description:
          '[Output Only] The URL of the resource that the operation modifies. For operations related to creating a snapshot, this points to the persistent disk that the snapshot was created from.',
      }),
    ),
    user: Type.Optional(
      Type.String({
        description:
          '[Output Only] User who requested the operation, for example: `user@example.com`.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Optional(
            Type.Union(
              [
                Type.Literal('DEPRECATED_RESOURCE_USED'),
                Type.Literal('NO_RESULTS_ON_PAGE'),
                Type.Literal('UNREACHABLE'),
                Type.Literal('NEXT_HOP_ADDRESS_NOT_ASSIGNED'),
                Type.Literal('NEXT_HOP_INSTANCE_NOT_FOUND'),
                Type.Literal('NEXT_HOP_INSTANCE_NOT_ON_NETWORK'),
                Type.Literal('NEXT_HOP_CANNOT_IP_FORWARD'),
                Type.Literal('NEXT_HOP_NOT_RUNNING'),
                Type.Literal('INJECTED_KERNELS_DEPRECATED'),
                Type.Literal('REQUIRED_TOS_AGREEMENT'),
                Type.Literal('DISK_SIZE_LARGER_THAN_IMAGE_SIZE'),
                Type.Literal('RESOURCE_NOT_DELETED'),
                Type.Literal('SINGLE_INSTANCE_PROPERTY_TEMPLATE'),
                Type.Literal('NOT_CRITICAL_ERROR'),
                Type.Literal('CLEANUP_FAILED'),
                Type.Literal('FIELD_VALUE_OVERRIDEN'),
                Type.Literal('RESOURCE_IN_USE_BY_OTHER_RESOURCE_WARNING'),
                Type.Literal('MISSING_TYPE_DEPENDENCY'),
                Type.Literal('EXTERNAL_API_WARNING'),
                Type.Literal('SCHEMA_VALIDATION_IGNORED'),
                Type.Literal('UNDECLARED_PROPERTIES'),
                Type.Literal('EXPERIMENTAL_TYPE_USED'),
                Type.Literal('DEPRECATED_TYPE_USED'),
                Type.Literal('PARTIAL_SUCCESS'),
                Type.Literal('LARGE_DEPLOYMENT_WARNING'),
                Type.Literal('NEXT_HOP_INSTANCE_HAS_NO_IPV6_INTERFACE'),
                Type.Literal('INVALID_HEALTH_CHECK_FOR_DYNAMIC_WIEGHTED_LB'),
              ],
              {
                description:
                  '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
              },
            ),
          ),
          data: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(
                  Type.String({
                    description:
                      '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                  }),
                ),
                value: Type.Optional(
                  Type.String({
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
          message: Type.Optional(
            Type.String({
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
    zone: Type.Optional(
      Type.String({
        description:
          '[Output Only] The URL of the zone where the operation resides. Only applicable when performing per-zone operations.',
      }),
    ),
  },
  {
    ref: 'Operation',
    description:
      'Represents an Operation resource. Google Compute Engine has three Operation resources: * [Global](/compute/docs/reference/rest/{$api_version}/globalOperations) * [Regional](/compute/docs/reference/rest/{$api_version}/regionOperations) * [Zonal](/compute/docs/reference/rest/{$api_version}/zoneOperations) You can use an operation resource to manage asynchronous API requests. For more information, read Handling API responses. Operations can be global, regional or zonal. - For global operations, use the `globalOperations` resource. - For regional operations, use the `regionOperations` resource. - For zonal operations, use the `zonalOperations` resource. For more information, read Global, Regional, and Zonal Resources.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const ImportFileSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'The contents of the file.' })),
    name: Type.Optional(Type.String({ description: 'The name of the file.' })),
  },
  { ref: 'ImportFile' },
)

export type ImportFile = Static<typeof ImportFileSchema>

export const TemplateContentsSchema = Type.Object(
  {
    imports: Type.Optional(
      Type.Array(ImportFileSchema, {
        description: 'Import files referenced by the main template.',
      }),
    ),
    interpreter: Type.Optional(
      Type.Union(
        [Type.Literal('UNKNOWN_INTERPRETER'), Type.Literal('PYTHON'), Type.Literal('JINJA')],
        { description: 'Which interpreter (python or jinja) should be used during expansion.' },
      ),
    ),
    mainTemplate: Type.Optional(Type.String({ description: 'The filename of the mainTemplate' })),
    schema: Type.Optional(Type.String({ description: 'The contents of the template schema.' })),
    template: Type.Optional(
      Type.String({ description: 'The contents of the main template file.' }),
    ),
  },
  {
    ref: 'TemplateContents',
    description: 'Files that make up the template contents of a template type.',
  },
)

export type TemplateContents = Static<typeof TemplateContentsSchema>

export const CompositeTypeSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'An optional textual description of the resource; provided by the client when the resource is created.',
      }),
    ),
    id: Type.Optional(Type.String()),
    insertTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
    ),
    labels: Type.Optional(
      Type.Array(CompositeTypeLabelEntrySchema, {
        description:
          'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
      }),
    ),
    operation: Type.Optional(OperationSchema),
    selfLink: Type.Optional(
      Type.String({ description: 'Output only. Server defined URL for the resource.' }),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN_STATUS'),
        Type.Literal('DEPRECATED'),
        Type.Literal('EXPERIMENTAL'),
        Type.Literal('SUPPORTED'),
      ]),
    ),
    templateContents: Type.Optional(TemplateContentsSchema),
  },
  { ref: 'CompositeType', description: 'Holds the composite type.' },
)

export type CompositeType = Static<typeof CompositeTypeSchema>

export const CompositeTypesListResponseSchema = Type.Object(
  {
    compositeTypes: Type.Optional(
      Type.Array(CompositeTypeSchema, {
        description:
          'Output only. A list of resource composite types supported by Deployment Manager.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token used to continue a truncated list request.' }),
    ),
  },
  {
    ref: 'CompositeTypesListResponse',
    description: 'A response that returns all Composite Types supported by Deployment Manager',
  },
)

export type CompositeTypesListResponse = Static<typeof CompositeTypesListResponseSchema>

export const ConfigFileSchema = Type.Object(
  { content: Type.Optional(Type.String({ description: 'The contents of the file.' })) },
  { ref: 'ConfigFile' },
)

export type ConfigFile = Static<typeof ConfigFileSchema>

export const DeploymentLabelEntrySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key of the label' })),
    value: Type.Optional(Type.String({ description: 'Value of the label' })),
  },
  { ref: 'DeploymentLabelEntry', description: 'Label object for Deployments' },
)

export type DeploymentLabelEntry = Static<typeof DeploymentLabelEntrySchema>

export const TargetConfigurationSchema = Type.Object(
  {
    config: Type.Optional(ConfigFileSchema),
    imports: Type.Optional(
      Type.Array(ImportFileSchema, {
        description:
          'Specifies any files to import for this configuration. This can be used to import templates or other files. For example, you might import a text file in order to use the file in a template.',
      }),
    ),
  },
  { ref: 'TargetConfiguration' },
)

export type TargetConfiguration = Static<typeof TargetConfigurationSchema>

export const DeploymentUpdateLabelEntrySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key of the label' })),
    value: Type.Optional(Type.String({ description: 'Value of the label' })),
  },
  { ref: 'DeploymentUpdateLabelEntry', description: 'Label object for DeploymentUpdate' },
)

export type DeploymentUpdateLabelEntry = Static<typeof DeploymentUpdateLabelEntrySchema>

export const DeploymentUpdateSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Output only. An optional user-provided description of the deployment after the current update has been applied.',
      }),
    ),
    labels: Type.Optional(
      Type.Array(DeploymentUpdateLabelEntrySchema, {
        description:
          'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
      }),
    ),
    manifest: Type.Optional(
      Type.String({
        description:
          'Output only. URL of the manifest representing the update configuration of this deployment.',
      }),
    ),
  },
  { ref: 'DeploymentUpdate' },
)

export type DeploymentUpdate = Static<typeof DeploymentUpdateSchema>

export const DeploymentSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'An optional user-provided description of the deployment.' }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description:
          'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
      }),
    ),
    id: Type.Optional(Type.String()),
    insertTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
    ),
    labels: Type.Optional(
      Type.Array(DeploymentLabelEntrySchema, {
        description:
          'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
      }),
    ),
    manifest: Type.Optional(
      Type.String({
        description:
          'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
      }),
    ),
    operation: Type.Optional(OperationSchema),
    selfLink: Type.Optional(
      Type.String({ description: 'Output only. Server defined URL for the resource.' }),
    ),
    target: Type.Optional(TargetConfigurationSchema),
    update: Type.Optional(DeploymentUpdateSchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Update timestamp in RFC3339 text format.' }),
    ),
  },
  { ref: 'Deployment' },
)

export type Deployment = Static<typeof DeploymentSchema>

export const DeploymentsCancelPreviewRequestSchema = Type.Object(
  {
    fingerprint: Type.Optional(
      Type.String({
        description:
          'Specifies a fingerprint for `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided in `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to cancel a preview, this would prevent one of the requests). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
      }),
    ),
  },
  { ref: 'DeploymentsCancelPreviewRequest' },
)

export type DeploymentsCancelPreviewRequest = Static<typeof DeploymentsCancelPreviewRequestSchema>

export const DeploymentsListResponseSchema = Type.Object(
  {
    deployments: Type.Optional(
      Type.Array(DeploymentSchema, {
        description: 'Output only. The deployments contained in this response.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'Output only. A token used to continue a truncated list request.',
      }),
    ),
  },
  {
    ref: 'DeploymentsListResponse',
    description:
      'A response containing a partial list of deployments and a page token used to build the next request if the request has been truncated.',
  },
)

export type DeploymentsListResponse = Static<typeof DeploymentsListResponseSchema>

export const DeploymentsStopRequestSchema = Type.Object(
  {
    fingerprint: Type.Optional(
      Type.String({
        description:
          'Specifies a fingerprint for `stop()` requests. A fingerprint is a randomly generated value that must be provided in `stop()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to stop an ongoing update request, this would prevent a collision). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
      }),
    ),
  },
  { ref: 'DeploymentsStopRequest' },
)

export type DeploymentsStopRequest = Static<typeof DeploymentsStopRequestSchema>

export const PolicySchema = Type.Object(
  {
    auditConfigs: Type.Optional(
      Type.Array(AuditConfigSchema, {
        description: 'Specifies cloud audit logging configuration for this policy.',
      }),
    ),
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

export const GlobalSetPolicyRequestSchema = Type.Object(
  {
    bindings: Type.Optional(
      Type.Array(BindingSchema, {
        description:
          "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
      }),
    ),
    policy: Type.Optional(PolicySchema),
  },
  { ref: 'GlobalSetPolicyRequest' },
)

export type GlobalSetPolicyRequest = Static<typeof GlobalSetPolicyRequestSchema>

export const ManifestSchema = Type.Object(
  {
    config: Type.Optional(ConfigFileSchema),
    expandedConfig: Type.Optional(
      Type.String({
        description:
          'Output only. The fully-expanded configuration file, including any templates and references.',
      }),
    ),
    id: Type.Optional(Type.String()),
    imports: Type.Optional(
      Type.Array(ImportFileSchema, {
        description: 'Output only. The imported files for this manifest.',
      }),
    ),
    insertTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
    ),
    layout: Type.Optional(
      Type.String({ description: 'Output only. The YAML layout for this manifest.' }),
    ),
    manifestSizeBytes: Type.Optional(
      Type.String({
        description: 'Output only. The computed size of the fully expanded manifest.',
      }),
    ),
    manifestSizeLimitBytes: Type.Optional(
      Type.String({
        description: 'Output only. The size limit for expanded manifests in the project.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Output only. The name of the manifest.' })),
    selfLink: Type.Optional(
      Type.String({ description: 'Output only. Self link for the manifest.' }),
    ),
  },
  { ref: 'Manifest' },
)

export type Manifest = Static<typeof ManifestSchema>

export const ManifestsListResponseSchema = Type.Object(
  {
    manifests: Type.Optional(
      Type.Array(ManifestSchema, {
        description: 'Output only. Manifests contained in this list response.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'Output only. A token used to continue a truncated list request.',
      }),
    ),
  },
  {
    ref: 'ManifestsListResponse',
    description:
      'A response containing a partial list of manifests and a page token used to build the next request if the request has been truncated.',
  },
)

export type ManifestsListResponse = Static<typeof ManifestsListResponseSchema>

export const OperationsListResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description: 'Output only. A token used to continue a truncated list request.',
      }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'Output only. Operations contained in this list response.',
      }),
    ),
  },
  {
    ref: 'OperationsListResponse',
    description:
      'A response containing a partial list of operations and a page token used to build the next request if the request has been truncated.',
  },
)

export type OperationsListResponse = Static<typeof OperationsListResponseSchema>

export const ResourceAccessControlSchema = Type.Object(
  {
    gcpIamPolicy: Type.Optional(
      Type.String({ description: 'The GCP IAM Policy to set on the resource.' }),
    ),
  },
  { ref: 'ResourceAccessControl', description: 'The access controls set on the resource.' },
)

export type ResourceAccessControl = Static<typeof ResourceAccessControlSchema>

export const ResourceUpdateSchema = Type.Object(
  {
    accessControl: Type.Optional(ResourceAccessControlSchema),
    error: Type.Optional(
      Type.Object(
        {
          errors: Type.Optional(
            Type.Array(
              Type.Object({
                code: Type.Optional(
                  Type.String({
                    description: '[Output Only] The error type identifier for this error.',
                  }),
                ),
                location: Type.Optional(
                  Type.String({
                    description:
                      '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
                  }),
                ),
                message: Type.Optional(
                  Type.String({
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
    finalProperties: Type.Optional(
      Type.String({
        description:
          'Output only. The expanded properties of the resource with reference values expanded. Returned as serialized YAML.',
      }),
    ),
    intent: Type.Optional(
      Type.Union(
        [
          Type.Literal('CREATE_OR_ACQUIRE'),
          Type.Literal('DELETE'),
          Type.Literal('ACQUIRE'),
          Type.Literal('UPDATE'),
          Type.Literal('ABANDON'),
          Type.Literal('CREATE'),
        ],
        {
          description: 'Output only. The intent of the resource: `PREVIEW`, `UPDATE`, or `CANCEL`.',
        },
      ),
    ),
    manifest: Type.Optional(
      Type.String({
        description:
          'Output only. URL of the manifest representing the update configuration of this resource.',
      }),
    ),
    properties: Type.Optional(
      Type.String({
        description:
          'Output only. The set of updated properties for this resource, before references are expanded. Returned as serialized YAML.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('IN_PREVIEW'),
          Type.Literal('FAILED'),
          Type.Literal('ABORTED'),
        ],
        { description: 'Output only. The state of the resource.' },
      ),
    ),
    warnings: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Optional(
            Type.Union(
              [
                Type.Literal('DEPRECATED_RESOURCE_USED'),
                Type.Literal('NO_RESULTS_ON_PAGE'),
                Type.Literal('UNREACHABLE'),
                Type.Literal('NEXT_HOP_ADDRESS_NOT_ASSIGNED'),
                Type.Literal('NEXT_HOP_INSTANCE_NOT_FOUND'),
                Type.Literal('NEXT_HOP_INSTANCE_NOT_ON_NETWORK'),
                Type.Literal('NEXT_HOP_CANNOT_IP_FORWARD'),
                Type.Literal('NEXT_HOP_NOT_RUNNING'),
                Type.Literal('INJECTED_KERNELS_DEPRECATED'),
                Type.Literal('REQUIRED_TOS_AGREEMENT'),
                Type.Literal('DISK_SIZE_LARGER_THAN_IMAGE_SIZE'),
                Type.Literal('RESOURCE_NOT_DELETED'),
                Type.Literal('SINGLE_INSTANCE_PROPERTY_TEMPLATE'),
                Type.Literal('NOT_CRITICAL_ERROR'),
                Type.Literal('CLEANUP_FAILED'),
                Type.Literal('FIELD_VALUE_OVERRIDEN'),
                Type.Literal('RESOURCE_IN_USE_BY_OTHER_RESOURCE_WARNING'),
                Type.Literal('MISSING_TYPE_DEPENDENCY'),
                Type.Literal('EXTERNAL_API_WARNING'),
                Type.Literal('SCHEMA_VALIDATION_IGNORED'),
                Type.Literal('UNDECLARED_PROPERTIES'),
                Type.Literal('EXPERIMENTAL_TYPE_USED'),
                Type.Literal('DEPRECATED_TYPE_USED'),
                Type.Literal('PARTIAL_SUCCESS'),
                Type.Literal('LARGE_DEPLOYMENT_WARNING'),
                Type.Literal('NEXT_HOP_INSTANCE_HAS_NO_IPV6_INTERFACE'),
                Type.Literal('INVALID_HEALTH_CHECK_FOR_DYNAMIC_WIEGHTED_LB'),
              ],
              {
                description:
                  '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
              },
            ),
          ),
          data: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(
                  Type.String({
                    description:
                      '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                  }),
                ),
                value: Type.Optional(
                  Type.String({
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
          message: Type.Optional(
            Type.String({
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
  },
  { ref: 'ResourceUpdate' },
)

export type ResourceUpdate = Static<typeof ResourceUpdateSchema>

export const ResourceSchema = Type.Object(
  {
    accessControl: Type.Optional(ResourceAccessControlSchema),
    finalProperties: Type.Optional(
      Type.String({
        description:
          'Output only. The evaluated properties of the resource with references expanded. Returned as serialized YAML.',
      }),
    ),
    id: Type.Optional(Type.String()),
    insertTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
    ),
    manifest: Type.Optional(
      Type.String({
        description:
          'Output only. URL of the manifest representing the current configuration of this resource.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Output only. The name of the resource as it appears in the YAML config.',
      }),
    ),
    properties: Type.Optional(
      Type.String({
        description:
          'Output only. The current properties of the resource before any references have been filled in. Returned as serialized YAML.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Output only. The type of the resource, for example `compute.v1.instance`, or `cloudfunctions.v1beta1.function`.',
      }),
    ),
    update: Type.Optional(ResourceUpdateSchema),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. Update timestamp in RFC3339 text format.' }),
    ),
    url: Type.Optional(
      Type.String({ description: 'Output only. The URL of the actual resource.' }),
    ),
    warnings: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Optional(
            Type.Union(
              [
                Type.Literal('DEPRECATED_RESOURCE_USED'),
                Type.Literal('NO_RESULTS_ON_PAGE'),
                Type.Literal('UNREACHABLE'),
                Type.Literal('NEXT_HOP_ADDRESS_NOT_ASSIGNED'),
                Type.Literal('NEXT_HOP_INSTANCE_NOT_FOUND'),
                Type.Literal('NEXT_HOP_INSTANCE_NOT_ON_NETWORK'),
                Type.Literal('NEXT_HOP_CANNOT_IP_FORWARD'),
                Type.Literal('NEXT_HOP_NOT_RUNNING'),
                Type.Literal('INJECTED_KERNELS_DEPRECATED'),
                Type.Literal('REQUIRED_TOS_AGREEMENT'),
                Type.Literal('DISK_SIZE_LARGER_THAN_IMAGE_SIZE'),
                Type.Literal('RESOURCE_NOT_DELETED'),
                Type.Literal('SINGLE_INSTANCE_PROPERTY_TEMPLATE'),
                Type.Literal('NOT_CRITICAL_ERROR'),
                Type.Literal('CLEANUP_FAILED'),
                Type.Literal('FIELD_VALUE_OVERRIDEN'),
                Type.Literal('RESOURCE_IN_USE_BY_OTHER_RESOURCE_WARNING'),
                Type.Literal('MISSING_TYPE_DEPENDENCY'),
                Type.Literal('EXTERNAL_API_WARNING'),
                Type.Literal('SCHEMA_VALIDATION_IGNORED'),
                Type.Literal('UNDECLARED_PROPERTIES'),
                Type.Literal('EXPERIMENTAL_TYPE_USED'),
                Type.Literal('DEPRECATED_TYPE_USED'),
                Type.Literal('PARTIAL_SUCCESS'),
                Type.Literal('LARGE_DEPLOYMENT_WARNING'),
                Type.Literal('NEXT_HOP_INSTANCE_HAS_NO_IPV6_INTERFACE'),
                Type.Literal('INVALID_HEALTH_CHECK_FOR_DYNAMIC_WIEGHTED_LB'),
              ],
              {
                description:
                  '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
              },
            ),
          ),
          data: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.Optional(
                  Type.String({
                    description:
                      '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                  }),
                ),
                value: Type.Optional(
                  Type.String({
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
          message: Type.Optional(
            Type.String({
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
  },
  { ref: 'Resource' },
)

export type Resource = Static<typeof ResourceSchema>

export const ResourcesListResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token used to continue a truncated list request.' }),
    ),
    resources: Type.Optional(
      Type.Array(ResourceSchema, { description: 'Resources contained in this list response.' }),
    ),
  },
  {
    ref: 'ResourcesListResponse',
    description:
      'A response containing a partial list of resources and a page token used to build the next request if the request has been truncated.',
  },
)

export type ResourcesListResponse = Static<typeof ResourcesListResponseSchema>

export const TestPermissionsRequestSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
      }),
    ),
  },
  { ref: 'TestPermissionsRequest' },
)

export type TestPermissionsRequest = Static<typeof TestPermissionsRequestSchema>

export const TestPermissionsResponseSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
      }),
    ),
  },
  { ref: 'TestPermissionsResponse' },
)

export type TestPermissionsResponse = Static<typeof TestPermissionsResponseSchema>

export const TypeLabelEntrySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key of the label' })),
    value: Type.Optional(Type.String({ description: 'Value of the label' })),
  },
  { ref: 'TypeLabelEntry', description: 'Label object for Types' },
)

export type TypeLabelEntry = Static<typeof TypeLabelEntrySchema>

export const TypeSchema = Type.Object(
  {
    base: Type.Optional(BaseTypeSchema),
    description: Type.Optional(
      Type.String({
        description:
          'An optional textual description of the resource; provided by the client when the resource is created.',
      }),
    ),
    id: Type.Optional(Type.String()),
    insertTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
    ),
    labels: Type.Optional(
      Type.Array(TypeLabelEntrySchema, {
        description:
          'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the type.' })),
    operation: Type.Optional(OperationSchema),
    selfLink: Type.Optional(
      Type.String({ description: 'Output only. Server defined URL for the resource.' }),
    ),
  },
  { ref: 'Type', description: 'A resource type supported by Deployment Manager.' },
)

export type TypeType = Static<typeof TypeSchema>

export const TypeInfoSchemaInfoSchema = Type.Object(
  {
    input: Type.Optional(
      Type.String({
        description:
          'The properties that this composite type or base type collection accept as input, represented as a json blob, format is: JSON Schema Draft V4',
      }),
    ),
    output: Type.Optional(
      Type.String({
        description:
          'The properties that this composite type or base type collection exposes as output, these properties can be used for references, represented as json blob, format is: JSON Schema Draft V4',
      }),
    ),
  },
  { ref: 'TypeInfoSchemaInfo' },
)

export type TypeInfoSchemaInfo = Static<typeof TypeInfoSchemaInfoSchema>

export const TypeInfoSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of the type.' })),
    documentationLink: Type.Optional(
      Type.String({
        description:
          'For swagger 2.0 externalDocs field will be used. For swagger 1.2 this field will be empty.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Output only. Type of the output. Always `deploymentManager#TypeInfo` for TypeInfo.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The base type or composite type name.' })),
    schema: Type.Optional(TypeInfoSchemaInfoSchema),
    selfLink: Type.Optional(
      Type.String({ description: 'Output only. Self link for the type provider.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title on the API descriptor URL provided.' }),
    ),
  },
  {
    ref: 'TypeInfo',
    description:
      'Type Information. Contains detailed information about a composite type, base type, or base type with specific collection.',
  },
)

export type TypeInfo = Static<typeof TypeInfoSchema>

export const TypeProviderLabelEntrySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key of the label' })),
    value: Type.Optional(Type.String({ description: 'Value of the label' })),
  },
  { ref: 'TypeProviderLabelEntry', description: 'Label object for TypeProviders' },
)

export type TypeProviderLabelEntry = Static<typeof TypeProviderLabelEntrySchema>

export const TypeProviderSchema = Type.Object(
  {
    collectionOverrides: Type.Optional(
      Type.Array(CollectionOverrideSchema, {
        description: 'Allows resource handling overrides for specific collections',
      }),
    ),
    credential: Type.Optional(CredentialSchema),
    customCertificateAuthorityRoots: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'An optional textual description of the resource; provided by the client when the resource is created.',
      }),
    ),
    descriptorUrl: Type.Optional(
      Type.String({ description: 'Descriptor Url for the this type provider.' }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Output only. Unique identifier for the resource defined by the server.',
      }),
    ),
    insertTime: Type.Optional(
      Type.String({ description: 'Output only. Creation timestamp in RFC3339 text format.' }),
    ),
    labels: Type.Optional(
      Type.Array(TypeProviderLabelEntrySchema, {
        description:
          'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
      }),
    ),
    operation: Type.Optional(OperationSchema),
    options: Type.Optional(OptionsSchema),
    selfLink: Type.Optional(
      Type.String({ description: 'Output only. Self link for the type provider.' }),
    ),
  },
  { ref: 'TypeProvider', description: 'A type provider that describes a service-backed Type.' },
)

export type TypeProvider = Static<typeof TypeProviderSchema>

export const TypeProvidersListResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token used to continue a truncated list request.' }),
    ),
    typeProviders: Type.Optional(
      Type.Array(TypeProviderSchema, {
        description:
          'Output only. A list of resource type providers supported by Deployment Manager.',
      }),
    ),
  },
  {
    ref: 'TypeProvidersListResponse',
    description: 'A response that returns all Type Providers supported by Deployment Manager',
  },
)

export type TypeProvidersListResponse = Static<typeof TypeProvidersListResponseSchema>

export const TypeProvidersListTypesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token used to continue a truncated list request.' }),
    ),
    types: Type.Optional(
      Type.Array(TypeInfoSchema, { description: 'Output only. A list of resource type info.' }),
    ),
  },
  { ref: 'TypeProvidersListTypesResponse' },
)

export type TypeProvidersListTypesResponse = Static<typeof TypeProvidersListTypesResponseSchema>

export const TypesListResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token used to continue a truncated list request.' }),
    ),
    types: Type.Optional(
      Type.Array(TypeSchema, {
        description: 'Output only. A list of resource types supported by Deployment Manager.',
      }),
    ),
  },
  {
    ref: 'TypesListResponse',
    description: 'A response that returns all Types supported by Deployment Manager',
  },
)

export type TypesListResponse = Static<typeof TypesListResponseSchema>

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
