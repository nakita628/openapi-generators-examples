import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DiagnosticSchema = z.object({
  field: z
    .string()
    .meta({
      description:
        'JsonPath expression on the resource that if non empty, indicates that this field needs to be extracted as a diagnostic.',
    })
    .exactOptional(),
  level: z
    .enum(['UNKNOWN', 'INFORMATION', 'WARNING', 'ERROR'])
    .meta({ description: 'Level to record this diagnostic.' })
    .exactOptional(),
})

export type Diagnostic = z.infer<typeof DiagnosticSchema>

export const PollingOptionsSchema = z.object({
  diagnostics: z
    .array(DiagnosticSchema)
    .meta({
      description:
        'An array of diagnostics to be collected by Deployment Manager, these diagnostics will be displayed to the user.',
    })
    .exactOptional(),
  failCondition: z
    .string()
    .meta({ description: 'JsonPath expression that determines if the request failed.' })
    .exactOptional(),
  finishCondition: z
    .string()
    .meta({ description: 'JsonPath expression that determines if the request is completed.' })
    .exactOptional(),
  pollingLink: z
    .string()
    .meta({
      description: 'JsonPath expression that evaluates to string, it indicates where to poll.',
    })
    .exactOptional(),
  targetLink: z
    .string()
    .meta({
      description:
        'JsonPath expression, after polling is completed, indicates where to fetch the resource.',
    })
    .exactOptional(),
})

export type PollingOptions = z.infer<typeof PollingOptionsSchema>

export const AsyncOptionsSchema = z
  .object({
    methodMatch: z
      .string()
      .meta({ description: 'Method regex where this policy will apply.' })
      .exactOptional(),
    pollingOptions: PollingOptionsSchema.meta({
      description:
        'Deployment manager will poll instances for this API resource setting a RUNNING state, and blocking until polling conditions tell whether the resource is completed or failed.',
    }).exactOptional(),
  })
  .meta({ description: 'Async options that determine when a resource should finish.' })

export type AsyncOptions = z.infer<typeof AsyncOptionsSchema>

export const AuditLogConfigSchema = z
  .object({
    exemptedMembers: z
      .array(z.string())
      .meta({
        description:
          'Specifies the identities that do not cause logging for this type of permission. Follows the same format of Binding.members.',
      })
      .exactOptional(),
    logType: z
      .enum(['LOG_TYPE_UNSPECIFIED', 'ADMIN_READ', 'DATA_WRITE', 'DATA_READ'])
      .meta({ description: 'The log type that this config enables.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides the configuration for logging a type of permissions. Example: { "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" } ] } This enables \'DATA_READ\' and \'DATA_WRITE\' logging, while exempting jose@example.com from DATA_READ logging.',
  })

export type AuditLogConfig = z.infer<typeof AuditLogConfigSchema>

export const AuditConfigSchema = z
  .object({
    auditLogConfigs: z
      .array(AuditLogConfigSchema)
      .meta({ description: 'The configuration for logging of each type of permission.' })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'Specifies a service that will be enabled for audit logging. For example, `storage.googleapis.com`, `cloudsql.googleapis.com`. `allServices` is a special value that covers all services.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the audit configuration for a service. The configuration determines which permission types are logged, and what identities, if any, are exempted from logging. An AuditConfig must have one or more AuditLogConfigs. If there are AuditConfigs for both `allServices` and a specific service, the union of the two AuditConfigs is used for that service: the log_types specified in each AuditConfig are enabled, and the exempted_members in each AuditLogConfig are exempted. Example Policy with multiple AuditConfigs: { "audit_configs": [ { "service": "allServices", "audit_log_configs": [ { "log_type": "DATA_READ", "exempted_members": [ "user:jose@example.com" ] }, { "log_type": "DATA_WRITE" }, { "log_type": "ADMIN_READ" } ] }, { "service": "sampleservice.googleapis.com", "audit_log_configs": [ { "log_type": "DATA_READ" }, { "log_type": "DATA_WRITE", "exempted_members": [ "user:aliya@example.com" ] } ] } ] } For sampleservice, this policy enables DATA_READ, DATA_WRITE and ADMIN_READ logging. It also exempts `jose@example.com` from DATA_READ logging, and `aliya@example.com` from DATA_WRITE logging.',
  })

export type AuditConfig = z.infer<typeof AuditConfigSchema>

export const InputMappingSchema = z
  .object({
    fieldName: z
      .string()
      .meta({ description: 'The name of the field that is going to be injected.' })
      .exactOptional(),
    location: z
      .enum(['UNKNOWN', 'PATH', 'QUERY', 'BODY', 'HEADER'])
      .meta({ description: 'The location where this mapping applies.' })
      .exactOptional(),
    methodMatch: z
      .string()
      .meta({ description: 'Regex to evaluate on method to decide if input applies.' })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'A jsonPath expression to select an element.' })
      .exactOptional(),
  })
  .meta({
    description:
      "InputMapping creates a 'virtual' property that will be injected into the properties before sending the request to the underlying API.",
  })

export type InputMapping = z.infer<typeof InputMappingSchema>

export const ValidationOptionsSchema = z
  .object({
    schemaValidation: z
      .enum(['UNKNOWN', 'IGNORE', 'IGNORE_WITH_WARNINGS', 'FAIL'])
      .meta({
        description:
          'Customize how deployment manager will validate the resource against schema errors.',
      })
      .exactOptional(),
    undeclaredProperties: z
      .enum([
        'UNKNOWN',
        'INCLUDE',
        'IGNORE',
        'INCLUDE_WITH_WARNINGS',
        'IGNORE_WITH_WARNINGS',
        'FAIL',
      ])
      .meta({ description: 'Specify what to do with extra properties when executing a request.' })
      .exactOptional(),
  })
  .meta({ description: 'Options for how to validate and process properties on a resource.' })

export type ValidationOptions = z.infer<typeof ValidationOptionsSchema>

export const OptionsSchema = z
  .object({
    asyncOptions: z
      .array(AsyncOptionsSchema)
      .meta({ description: 'Options regarding how to thread async requests.' })
      .exactOptional(),
    inputMappings: z
      .array(InputMappingSchema)
      .meta({ description: 'The mappings that apply for requests.' })
      .exactOptional(),
    validationOptions: ValidationOptionsSchema.meta({
      description: 'Options for how to validate and process properties on a resource.',
    }).exactOptional(),
    virtualProperties: z
      .string()
      .meta({
        description:
          'Additional properties block described as a jsonSchema, these properties will never be part of the json payload, but they can be consumed by InputMappings, this must be a valid json schema draft-04. The properties specified here will be decouple in a different section. This schema will be merged to the schema validation, and properties here will be extracted From the payload and consumed explicitly by InputMappings. ex: field1: type: string field2: type: number',
      })
      .exactOptional(),
  })
  .meta({ description: 'Options allows customized resource handling by Deployment Manager.' })

export type Options = z.infer<typeof OptionsSchema>

export const CollectionOverrideSchema = z
  .object({
    collection: z
      .string()
      .meta({ description: 'The collection that identifies this resource within its service.' })
      .exactOptional(),
    options: OptionsSchema.meta({
      description: 'The options to apply to this resource-level override',
    }).exactOptional(),
  })
  .meta({
    description:
      'CollectionOverride allows resource handling overrides for specific resources within a BaseType',
  })

export type CollectionOverride = z.infer<typeof CollectionOverrideSchema>

export const BasicAuthSchema = z
  .object({ password: z.string().exactOptional(), user: z.string().exactOptional() })
  .meta({ description: 'Basic Auth used as a credential.' })

export type BasicAuth = z.infer<typeof BasicAuthSchema>

export const ServiceAccountSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'The IAM service account email address like test@myproject.iam.gserviceaccount.com',
      })
      .exactOptional(),
  })
  .meta({ description: 'Service Account used as a credential.' })

export type ServiceAccount = z.infer<typeof ServiceAccountSchema>

export const CredentialSchema = z
  .object({
    basicAuth: BasicAuthSchema.meta({
      description: 'Basic Auth Credential, only used by TypeProvider.',
    }).exactOptional(),
    serviceAccount: ServiceAccountSchema.meta({
      description: 'Service Account Credential, only used by Deployment.',
    }).exactOptional(),
    useProjectDefault: z
      .boolean()
      .meta({
        description: 'Specify to use the project default credential, only supported by Deployment.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The credential used by Deployment Manager and TypeProvider. Only one of the options is permitted.',
  })

export type Credential = z.infer<typeof CredentialSchema>

export const BaseTypeSchema = z
  .object({
    collectionOverrides: z
      .array(CollectionOverrideSchema)
      .meta({ description: 'Allows resource handling overrides for specific collections' })
      .exactOptional(),
    credential: CredentialSchema.meta({
      description: 'Credential used when interacting with this type.',
    }).exactOptional(),
    descriptorUrl: z
      .string()
      .meta({ description: 'Descriptor Url for the this type.' })
      .exactOptional(),
    options: OptionsSchema.meta({
      description: 'Options to apply when handling any resources in this service.',
    }).exactOptional(),
  })
  .meta({ description: 'BaseType that describes a service-backed Type.' })

export type BaseType = z.infer<typeof BaseTypeSchema>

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

export type Expr = z.infer<typeof ExprSchema>

export const BindingSchema = z
  .object({
    condition: ExprSchema.meta({
      description:
        'The condition that is associated with this binding. If the condition evaluates to `true`, then this binding applies to the current request. If the condition evaluates to `false`, then this binding does not apply to the current request. However, a different role binding might grant the same role to one or more of the principals in this binding. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
    }).exactOptional(),
    members: z
      .array(z.string())
      .meta({
        description:
          'Specifies the principals requesting access for a Google Cloud resource. `members` can have the following values: * `allUsers`: A special identifier that represents anyone who is on the internet; with or without a Google account. * `allAuthenticatedUsers`: A special identifier that represents anyone who is authenticated with a Google account or a service account. Does not include identities that come from external identity providers (IdPs) through identity federation. * `user:{emailid}`: An email address that represents a specific Google account. For example, `alice@example.com` . * `serviceAccount:{emailid}`: An email address that represents a Google service account. For example, `my-other-app@appspot.gserviceaccount.com`. * `serviceAccount:{projectid}.svc.id.goog[{namespace}/{kubernetes-sa}]`: An identifier for a [Kubernetes service account](https://cloud.google.com/kubernetes-engine/docs/how-to/kubernetes-service-accounts). For example, `my-project.svc.id.goog[my-namespace/my-kubernetes-sa]`. * `group:{emailid}`: An email address that represents a Google group. For example, `admins@example.com`. * `domain:{domain}`: The G Suite domain (primary) that represents all the users of that domain. For example, `google.com` or `example.com`. * `deleted:user:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a user that has been recently deleted. For example, `alice@example.com?uid=123456789012345678901`. If the user is recovered, this value reverts to `user:{emailid}` and the recovered user retains the role in the binding. * `deleted:serviceAccount:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a service account that has been recently deleted. For example, `my-other-app@appspot.gserviceaccount.com?uid=123456789012345678901`. If the service account is undeleted, this value reverts to `serviceAccount:{emailid}` and the undeleted service account retains the role in the binding. * `deleted:group:{emailid}?uid={uniqueid}`: An email address (plus unique identifier) representing a Google group that has been recently deleted. For example, `admins@example.com?uid=123456789012345678901`. If the group is recovered, this value reverts to `group:{emailid}` and the recovered group retains the role in the binding.',
      })
      .exactOptional(),
    role: z
      .string()
      .meta({
        description:
          'Role that is assigned to the list of `members`, or principals. For example, `roles/viewer`, `roles/editor`, or `roles/owner`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Associates `members`, or principals, with a `role`.' })

export type Binding = z.infer<typeof BindingSchema>

export const CompositeTypeLabelEntrySchema = z
  .object({
    key: z.string().meta({ description: 'Key of the label' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the label' }).exactOptional(),
  })
  .meta({ description: 'Label object for CompositeTypes' })

export type CompositeTypeLabelEntry = z.infer<typeof CompositeTypeLabelEntrySchema>

export const OperationSchema = z
  .object({
    clientOperationId: z
      .string()
      .meta({
        description:
          '[Output Only] The value of `requestId` if you provided it in the request. Not present otherwise.',
      })
      .exactOptional(),
    creationTimestamp: z
      .string()
      .meta({ description: '[Deprecated] This field is deprecated.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          '[Output Only] A textual description of the operation, which is set when the operation is created.',
      })
      .exactOptional(),
    endTime: z
      .string()
      .meta({
        description:
          '[Output Only] The time that this operation was completed. This value is in RFC3339 text format.',
      })
      .exactOptional(),
    error: z
      .object({
        errors: z
          .array(
            z.object({
              code: z
                .string()
                .meta({ description: '[Output Only] The error type identifier for this error.' })
                .exactOptional(),
              location: z
                .string()
                .meta({
                  description:
                    '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
                })
                .exactOptional(),
              message: z
                .string()
                .meta({ description: '[Output Only] An optional, human-readable error message.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '[Output Only] The array of errors encountered while processing this operation.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          '[Output Only] If errors are generated during processing of the operation, this field will be populated.',
      })
      .exactOptional(),
    httpErrorMessage: z
      .string()
      .meta({
        description:
          '[Output Only] If the operation fails, this field contains the HTTP error message that was returned, such as `NOT FOUND`.',
      })
      .exactOptional(),
    httpErrorStatusCode: z
      .int32()
      .meta({
        description:
          '[Output Only] If the operation fails, this field contains the HTTP error status code that was returned. For example, a `404` means the resource was not found.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          '[Output Only] The unique identifier for the operation. This identifier is defined by the server.',
      })
      .exactOptional(),
    insertTime: z
      .string()
      .meta({
        description:
          '[Output Only] The time that this operation was requested. This value is in RFC3339 text format.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('compute#operation')
      .meta({
        description:
          '[Output Only] Type of the resource. Always `compute#operation` for Operation resources.',
      })
      .exactOptional(),
    name: z.string().meta({ description: '[Output Only] Name of the operation.' }).exactOptional(),
    operationGroupId: z
      .string()
      .meta({
        description:
          '[Output Only] An ID that represents a group of operations, such as when a group of operations results from a `bulkInsert` API request.',
      })
      .exactOptional(),
    operationType: z
      .string()
      .meta({
        description:
          '[Output Only] The type of operation, such as `insert`, `update`, or `delete`, and so on.',
      })
      .exactOptional(),
    progress: z
      .int32()
      .meta({
        description:
          '[Output Only] An optional progress indicator that ranges from 0 to 100. There is no requirement that this be linear or support any granularity of operations. This should not be used to guess when the operation will be complete. This number should monotonically increase as the operation progresses.',
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description:
          '[Output Only] The URL of the region where the operation resides. Only applicable when performing regional operations.',
      })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({ description: '[Output Only] Server-defined URL for the resource.' })
      .exactOptional(),
    startTime: z
      .string()
      .meta({
        description:
          '[Output Only] The time that this operation was started by the server. This value is in RFC3339 text format.',
      })
      .exactOptional(),
    status: z
      .enum(['PENDING', 'RUNNING', 'DONE'])
      .meta({
        description:
          '[Output Only] The status of the operation, which can be one of the following: `PENDING`, `RUNNING`, or `DONE`.',
      })
      .exactOptional(),
    statusMessage: z
      .string()
      .meta({
        description:
          '[Output Only] An optional textual description of the current status of the operation.',
      })
      .exactOptional(),
    targetId: z
      .string()
      .meta({
        description:
          '[Output Only] The unique target ID, which identifies a specific incarnation of the target resource.',
      })
      .exactOptional(),
    targetLink: z
      .string()
      .meta({
        description:
          '[Output Only] The URL of the resource that the operation modifies. For operations related to creating a snapshot, this points to the persistent disk that the snapshot was created from.',
      })
      .exactOptional(),
    user: z
      .string()
      .meta({
        description:
          '[Output Only] User who requested the operation, for example: `user@example.com`.',
      })
      .exactOptional(),
    warnings: z
      .array(
        z.object({
          code: z
            .enum([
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
            ])
            .meta({
              description:
                '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
            })
            .exactOptional(),
          data: z
            .array(
              z.object({
                key: z
                  .string()
                  .meta({
                    description:
                      '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                  })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({
                    description: '[Output Only] A warning data value corresponding to the key.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
            })
            .exactOptional(),
          message: z
            .string()
            .meta({
              description: '[Output Only] A human-readable description of the warning code.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          '[Output Only] If warning messages are generated during processing of the operation, this field will be populated.',
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          '[Output Only] The URL of the zone where the operation resides. Only applicable when performing per-zone operations.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an Operation resource. Google Compute Engine has three Operation resources: * [Global](/compute/docs/reference/rest/{$api_version}/globalOperations) * [Regional](/compute/docs/reference/rest/{$api_version}/regionOperations) * [Zonal](/compute/docs/reference/rest/{$api_version}/zoneOperations) You can use an operation resource to manage asynchronous API requests. For more information, read Handling API responses. Operations can be global, regional or zonal. - For global operations, use the `globalOperations` resource. - For regional operations, use the `regionOperations` resource. - For zonal operations, use the `zonalOperations` resource. For more information, read Global, Regional, and Zonal Resources.',
  })

export type Operation = z.infer<typeof OperationSchema>

export const ImportFileSchema = z.object({
  content: z.string().meta({ description: 'The contents of the file.' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the file.' }).exactOptional(),
})

export type ImportFile = z.infer<typeof ImportFileSchema>

export const TemplateContentsSchema = z
  .object({
    imports: z
      .array(ImportFileSchema)
      .meta({ description: 'Import files referenced by the main template.' })
      .exactOptional(),
    interpreter: z
      .enum(['UNKNOWN_INTERPRETER', 'PYTHON', 'JINJA'])
      .meta({ description: 'Which interpreter (python or jinja) should be used during expansion.' })
      .exactOptional(),
    mainTemplate: z
      .string()
      .meta({ description: 'The filename of the mainTemplate' })
      .exactOptional(),
    schema: z
      .string()
      .meta({ description: 'The contents of the template schema.' })
      .exactOptional(),
    template: z
      .string()
      .meta({ description: 'The contents of the main template file.' })
      .exactOptional(),
  })
  .meta({ description: 'Files that make up the template contents of a template type.' })

export type TemplateContents = z.infer<typeof TemplateContentsSchema>

export const CompositeTypeSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'An optional textual description of the resource; provided by the client when the resource is created.',
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    insertTime: z
      .string()
      .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
      .exactOptional(),
    labels: z
      .array(CompositeTypeLabelEntrySchema)
      .meta({
        description:
          'Map of labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the composite type, must follow the expression: `[a-z]([-a-z0-9_.]{0,61}[a-z0-9])?`.',
      })
      .exactOptional(),
    operation: OperationSchema.meta({
      description:
        'Output only. The Operation that most recently ran, or is currently running, on this composite type.',
    }).exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Output only. Server defined URL for the resource.' })
      .exactOptional(),
    status: z.enum(['UNKNOWN_STATUS', 'DEPRECATED', 'EXPERIMENTAL', 'SUPPORTED']).exactOptional(),
    templateContents: TemplateContentsSchema.meta({
      description: 'Files for the template type.',
    }).exactOptional(),
  })
  .meta({ description: 'Holds the composite type.' })

export type CompositeType = z.infer<typeof CompositeTypeSchema>

export const CompositeTypesListResponseSchema = z
  .object({
    compositeTypes: z
      .array(CompositeTypeSchema)
      .meta({
        description:
          'Output only. A list of resource composite types supported by Deployment Manager.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token used to continue a truncated list request.' })
      .exactOptional(),
  })
  .meta({
    description: 'A response that returns all Composite Types supported by Deployment Manager',
  })

export type CompositeTypesListResponse = z.infer<typeof CompositeTypesListResponseSchema>

export const ConfigFileSchema = z.object({
  content: z.string().meta({ description: 'The contents of the file.' }).exactOptional(),
})

export type ConfigFile = z.infer<typeof ConfigFileSchema>

export const DeploymentLabelEntrySchema = z
  .object({
    key: z.string().meta({ description: 'Key of the label' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the label' }).exactOptional(),
  })
  .meta({ description: 'Label object for Deployments' })

export type DeploymentLabelEntry = z.infer<typeof DeploymentLabelEntrySchema>

export const TargetConfigurationSchema = z.object({
  config: ConfigFileSchema.meta({
    description: 'The configuration to use for this deployment.',
  }).exactOptional(),
  imports: z
    .array(ImportFileSchema)
    .meta({
      description:
        'Specifies any files to import for this configuration. This can be used to import templates or other files. For example, you might import a text file in order to use the file in a template.',
    })
    .exactOptional(),
})

export type TargetConfiguration = z.infer<typeof TargetConfigurationSchema>

export const DeploymentUpdateLabelEntrySchema = z
  .object({
    key: z.string().meta({ description: 'Key of the label' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the label' }).exactOptional(),
  })
  .meta({ description: 'Label object for DeploymentUpdate' })

export type DeploymentUpdateLabelEntry = z.infer<typeof DeploymentUpdateLabelEntrySchema>

export const DeploymentUpdateSchema = z.object({
  description: z
    .string()
    .meta({
      description:
        'Output only. An optional user-provided description of the deployment after the current update has been applied.',
    })
    .exactOptional(),
  labels: z
    .array(DeploymentUpdateLabelEntrySchema)
    .meta({
      description:
        'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    })
    .exactOptional(),
  manifest: z
    .string()
    .meta({
      description:
        'Output only. URL of the manifest representing the update configuration of this deployment.',
    })
    .exactOptional(),
})

export type DeploymentUpdate = z.infer<typeof DeploymentUpdateSchema>

export const DeploymentSchema = z.object({
  description: z
    .string()
    .meta({ description: 'An optional user-provided description of the deployment.' })
    .exactOptional(),
  fingerprint: z
    .string()
    .meta({
      description:
        'Provides a fingerprint to use in requests to modify a deployment, such as `update()`, `stop()`, and `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided with `update()`, `stop()`, and `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that only one request happens at a time. The fingerprint is initially generated by Deployment Manager and changes after every request to modify data. To get the latest fingerprint value, perform a `get()` request to a deployment.',
    })
    .exactOptional(),
  id: z.string().exactOptional(),
  insertTime: z
    .string()
    .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
    .exactOptional(),
  labels: z
    .array(DeploymentLabelEntrySchema)
    .meta({
      description:
        'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
    })
    .exactOptional(),
  manifest: z
    .string()
    .meta({
      description:
        'Output only. URL of the manifest representing the last manifest that was successfully deployed. If no manifest has been successfully deployed, this field will be absent.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
    })
    .exactOptional(),
  operation: OperationSchema.meta({
    description:
      'Output only. The Operation that most recently ran, or is currently running, on this deployment.',
  }).exactOptional(),
  selfLink: z
    .string()
    .meta({ description: 'Output only. Server defined URL for the resource.' })
    .exactOptional(),
  target: TargetConfigurationSchema.meta({
    description:
      '[Input Only] The parameters that define your deployment, including the deployment configuration and relevant templates.',
  }).exactOptional(),
  update: DeploymentUpdateSchema.meta({
    description:
      'Output only. If Deployment Manager is currently updating or previewing an update to this deployment, the updated configuration appears here.',
  }).exactOptional(),
  updateTime: z
    .string()
    .meta({ description: 'Output only. Update timestamp in RFC3339 text format.' })
    .exactOptional(),
})

export type Deployment = z.infer<typeof DeploymentSchema>

export const DeploymentsCancelPreviewRequestSchema = z.object({
  fingerprint: z
    .string()
    .meta({
      description:
        'Specifies a fingerprint for `cancelPreview()` requests. A fingerprint is a randomly generated value that must be provided in `cancelPreview()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to cancel a preview, this would prevent one of the requests). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
    })
    .exactOptional(),
})

export type DeploymentsCancelPreviewRequest = z.infer<typeof DeploymentsCancelPreviewRequestSchema>

export const DeploymentsListResponseSchema = z
  .object({
    deployments: z
      .array(DeploymentSchema)
      .meta({ description: 'Output only. The deployments contained in this response.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Output only. A token used to continue a truncated list request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A response containing a partial list of deployments and a page token used to build the next request if the request has been truncated.',
  })

export type DeploymentsListResponse = z.infer<typeof DeploymentsListResponseSchema>

export const DeploymentsStopRequestSchema = z.object({
  fingerprint: z
    .string()
    .meta({
      description:
        'Specifies a fingerprint for `stop()` requests. A fingerprint is a randomly generated value that must be provided in `stop()` requests to perform optimistic locking. This ensures optimistic concurrency so that the deployment does not have conflicting requests (e.g. if someone attempts to make a new update request while another user attempts to stop an ongoing update request, this would prevent a collision). The fingerprint is initially generated by Deployment Manager and changes after every request to modify a deployment. To get the latest fingerprint value, perform a `get()` request on the deployment.',
    })
    .exactOptional(),
})

export type DeploymentsStopRequest = z.infer<typeof DeploymentsStopRequestSchema>

export const PolicySchema = z
  .object({
    auditConfigs: z
      .array(AuditConfigSchema)
      .meta({ description: 'Specifies cloud audit logging configuration for this policy.' })
      .exactOptional(),
    bindings: z
      .array(BindingSchema)
      .meta({
        description:
          'Associates a list of `members`, or principals, with a `role`. Optionally, may specify a `condition` that determines how and when the `bindings` are applied. Each of the `bindings` must contain at least one principal. The `bindings` in a `Policy` can refer to up to 1,500 principals; up to 250 of these principals can be Google groups. Each occurrence of a principal counts towards these limits. For example, if the `bindings` grant 50 different roles to `user:alice@example.com`, and not to any other principal, then you can add another 1,450 principals to the `bindings` in the `Policy`.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a policy from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform policy updates in order to avoid race conditions: An `etag` is returned in the response to `getIamPolicy`, and systems are expected to put that etag in the request to `setIamPolicy` to ensure that their change will be applied to the same version of the policy. **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost.',
      })
      .exactOptional(),
    version: z
      .int32()
      .meta({
        description:
          'Specifies the format of the policy. Valid values are `0`, `1`, and `3`. Requests that specify an invalid value are rejected. Any operation that affects conditional role bindings must specify version `3`. This requirement applies to the following operations: * Getting a policy that includes a conditional role binding * Adding a conditional role binding to a policy * Changing a conditional role binding in a policy * Removing any role binding, with or without a condition, from a policy that includes conditions **Important:** If you use IAM Conditions, you must include the `etag` field whenever you call `setIamPolicy`. If you omit this field, then IAM allows you to overwrite a version `3` policy with a version `1` policy, and all of the conditions in the version `3` policy are lost. If a policy does not include any conditions, operations on that policy may specify any valid version or leave the field unset. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An Identity and Access Management (IAM) policy, which specifies access controls for Google Cloud resources. A `Policy` is a collection of `bindings`. A `binding` binds one or more `members`, or principals, to a single `role`. Principals can be user accounts, service accounts, Google groups, and domains (such as G Suite). A `role` is a named list of permissions; each `role` can be an IAM predefined role or a user-created custom role. For some types of Google Cloud resources, a `binding` can also specify a `condition`, which is a logical expression that allows access to a resource only if the expression evaluates to `true`. A condition can add constraints based on attributes of the request, the resource, or both. To learn which resources support conditions in their IAM policies, see the [IAM documentation](https://cloud.google.com/iam/help/conditions/resource-policies). **JSON example:** { "bindings": [ { "role": "roles/resourcemanager.organizationAdmin", "members": [ "user:mike@example.com", "group:admins@example.com", "domain:google.com", "serviceAccount:my-project-id@appspot.gserviceaccount.com" ] }, { "role": "roles/resourcemanager.organizationViewer", "members": [ "user:eve@example.com" ], "condition": { "title": "expirable access", "description": "Does not grant access after Sep 2020", "expression": "request.time < timestamp(\'2020-10-01T00:00:00.000Z\')", } } ], "etag": "BwWWja0YfJA=", "version": 3 } **YAML example:** bindings: - members: - user:mike@example.com - group:admins@example.com - domain:google.com - serviceAccount:my-project-id@appspot.gserviceaccount.com role: roles/resourcemanager.organizationAdmin - members: - user:eve@example.com role: roles/resourcemanager.organizationViewer condition: title: expirable access description: Does not grant access after Sep 2020 expression: request.time < timestamp(\'2020-10-01T00:00:00.000Z\') etag: BwWWja0YfJA= version: 3 For a description of IAM and its features, see the [IAM documentation](https://cloud.google.com/iam/docs/).',
  })

export type Policy = z.infer<typeof PolicySchema>

export const GlobalSetPolicyRequestSchema = z.object({
  bindings: z
    .array(BindingSchema)
    .meta({
      description:
        "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify bindings.",
    })
    .exactOptional(),
  etag: z
    .string()
    .meta({
      description:
        "Flatten Policy to create a backward compatible wire-format. Deprecated. Use 'policy' to specify the etag.",
    })
    .exactOptional(),
  policy: PolicySchema.meta({
    description:
      "REQUIRED: The complete policy to be applied to the 'resource'. The size of the policy is limited to a few 10s of KB. An empty policy is in general a valid policy but certain services (like Projects) might reject them.",
  }).exactOptional(),
})

export type GlobalSetPolicyRequest = z.infer<typeof GlobalSetPolicyRequestSchema>

export const ManifestSchema = z.object({
  config: ConfigFileSchema.meta({
    description: 'Output only. The YAML configuration for this manifest.',
  }).exactOptional(),
  expandedConfig: z
    .string()
    .meta({
      description:
        'Output only. The fully-expanded configuration file, including any templates and references.',
    })
    .exactOptional(),
  id: z.string().exactOptional(),
  imports: z
    .array(ImportFileSchema)
    .meta({ description: 'Output only. The imported files for this manifest.' })
    .exactOptional(),
  insertTime: z
    .string()
    .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
    .exactOptional(),
  layout: z
    .string()
    .meta({ description: 'Output only. The YAML layout for this manifest.' })
    .exactOptional(),
  manifestSizeBytes: z
    .string()
    .meta({ description: 'Output only. The computed size of the fully expanded manifest.' })
    .exactOptional(),
  manifestSizeLimitBytes: z
    .string()
    .meta({ description: 'Output only. The size limit for expanded manifests in the project.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Output only. The name of the manifest.' }).exactOptional(),
  selfLink: z
    .string()
    .meta({ description: 'Output only. Self link for the manifest.' })
    .exactOptional(),
})

export type Manifest = z.infer<typeof ManifestSchema>

export const ManifestsListResponseSchema = z
  .object({
    manifests: z
      .array(ManifestSchema)
      .meta({ description: 'Output only. Manifests contained in this list response.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Output only. A token used to continue a truncated list request.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A response containing a partial list of manifests and a page token used to build the next request if the request has been truncated.',
  })

export type ManifestsListResponse = z.infer<typeof ManifestsListResponseSchema>

export const OperationsListResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Output only. A token used to continue a truncated list request.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({ description: 'Output only. Operations contained in this list response.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A response containing a partial list of operations and a page token used to build the next request if the request has been truncated.',
  })

export type OperationsListResponse = z.infer<typeof OperationsListResponseSchema>

export const ResourceAccessControlSchema = z
  .object({
    gcpIamPolicy: z
      .string()
      .meta({ description: 'The GCP IAM Policy to set on the resource.' })
      .exactOptional(),
  })
  .meta({ description: 'The access controls set on the resource.' })

export type ResourceAccessControl = z.infer<typeof ResourceAccessControlSchema>

export const ResourceUpdateSchema = z.object({
  accessControl: ResourceAccessControlSchema.meta({
    description:
      'The Access Control Policy to set on this resource after updating the resource itself.',
  }).exactOptional(),
  error: z
    .object({
      errors: z
        .array(
          z.object({
            code: z
              .string()
              .meta({ description: '[Output Only] The error type identifier for this error.' })
              .exactOptional(),
            location: z
              .string()
              .meta({
                description:
                  '[Output Only] Indicates the field in the request that caused the error. This property is optional.',
              })
              .exactOptional(),
            message: z
              .string()
              .meta({ description: '[Output Only] An optional, human-readable error message.' })
              .exactOptional(),
          }),
        )
        .meta({
          description:
            '[Output Only] The array of errors encountered while processing this operation.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Output only. If errors are generated during update of the resource, this field will be populated.',
    })
    .exactOptional(),
  finalProperties: z
    .string()
    .meta({
      description:
        'Output only. The expanded properties of the resource with reference values expanded. Returned as serialized YAML.',
    })
    .exactOptional(),
  intent: z
    .enum(['CREATE_OR_ACQUIRE', 'DELETE', 'ACQUIRE', 'UPDATE', 'ABANDON', 'CREATE'])
    .meta({
      description: 'Output only. The intent of the resource: `PREVIEW`, `UPDATE`, or `CANCEL`.',
    })
    .exactOptional(),
  manifest: z
    .string()
    .meta({
      description:
        'Output only. URL of the manifest representing the update configuration of this resource.',
    })
    .exactOptional(),
  properties: z
    .string()
    .meta({
      description:
        'Output only. The set of updated properties for this resource, before references are expanded. Returned as serialized YAML.',
    })
    .exactOptional(),
  state: z
    .enum(['PENDING', 'IN_PROGRESS', 'IN_PREVIEW', 'FAILED', 'ABORTED'])
    .meta({ description: 'Output only. The state of the resource.' })
    .exactOptional(),
  warnings: z
    .array(
      z.object({
        code: z
          .enum([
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
          ])
          .meta({
            description:
              '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
          })
          .exactOptional(),
        data: z
          .array(
            z.object({
              key: z
                .string()
                .meta({
                  description:
                    '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description: '[Output Only] A warning data value corresponding to the key.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: '[Output Only] A human-readable description of the warning code.' })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'Output only. If warning messages are generated during processing of this resource, this field will be populated.',
    })
    .exactOptional(),
})

export type ResourceUpdate = z.infer<typeof ResourceUpdateSchema>

export const ResourceSchema = z.object({
  accessControl: ResourceAccessControlSchema.meta({
    description: 'The Access Control Policy set on this resource.',
  }).exactOptional(),
  finalProperties: z
    .string()
    .meta({
      description:
        'Output only. The evaluated properties of the resource with references expanded. Returned as serialized YAML.',
    })
    .exactOptional(),
  id: z.string().exactOptional(),
  insertTime: z
    .string()
    .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
    .exactOptional(),
  manifest: z
    .string()
    .meta({
      description:
        'Output only. URL of the manifest representing the current configuration of this resource.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description: 'Output only. The name of the resource as it appears in the YAML config.',
    })
    .exactOptional(),
  properties: z
    .string()
    .meta({
      description:
        'Output only. The current properties of the resource before any references have been filled in. Returned as serialized YAML.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Output only. The type of the resource, for example `compute.v1.instance`, or `cloudfunctions.v1beta1.function`.',
    })
    .exactOptional(),
  update: ResourceUpdateSchema.meta({
    description:
      'Output only. If Deployment Manager is currently updating or previewing an update to this resource, the updated configuration appears here.',
  }).exactOptional(),
  updateTime: z
    .string()
    .meta({ description: 'Output only. Update timestamp in RFC3339 text format.' })
    .exactOptional(),
  url: z
    .string()
    .meta({ description: 'Output only. The URL of the actual resource.' })
    .exactOptional(),
  warnings: z
    .array(
      z.object({
        code: z
          .enum([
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
          ])
          .meta({
            description:
              '[Output Only] A warning code, if applicable. For example, Compute Engine returns NO_RESULTS_ON_PAGE if there are no results in the response.',
          })
          .exactOptional(),
        data: z
          .array(
            z.object({
              key: z
                .string()
                .meta({
                  description:
                    '[Output Only] A key that provides more detail on the warning being returned. For example, for warnings where there are no results in a list request for a particular zone, this key might be scope and the key value might be the zone name. Other examples might be a key indicating a deprecated resource and a suggested replacement, or a warning about invalid network settings (for example, if an instance attempts to perform IP forwarding but is not enabled for IP forwarding).',
                })
                .exactOptional(),
              value: z
                .string()
                .meta({
                  description: '[Output Only] A warning data value corresponding to the key.',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              '[Output Only] Metadata about this warning in key: value format. For example: "data": [ { "key": "scope", "value": "zones/us-east1-d" } ',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: '[Output Only] A human-readable description of the warning code.' })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'Output only. If warning messages are generated during processing of this resource, this field will be populated.',
    })
    .exactOptional(),
})

export type Resource = z.infer<typeof ResourceSchema>

export const ResourcesListResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token used to continue a truncated list request.' })
      .exactOptional(),
    resources: z
      .array(ResourceSchema)
      .meta({ description: 'Resources contained in this list response.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A response containing a partial list of resources and a page token used to build the next request if the request has been truncated.',
  })

export type ResourcesListResponse = z.infer<typeof ResourcesListResponseSchema>

export const TestPermissionsRequestSchema = z.object({
  permissions: z
    .array(z.string())
    .meta({
      description:
        "The set of permissions to check for the 'resource'. Permissions with wildcards (such as '*' or 'storage.*') are not allowed.",
    })
    .exactOptional(),
})

export type TestPermissionsRequest = z.infer<typeof TestPermissionsRequestSchema>

export const TestPermissionsResponseSchema = z.object({
  permissions: z
    .array(z.string())
    .meta({
      description: 'A subset of `TestPermissionsRequest.permissions` that the caller is allowed.',
    })
    .exactOptional(),
})

export type TestPermissionsResponse = z.infer<typeof TestPermissionsResponseSchema>

export const TypeLabelEntrySchema = z
  .object({
    key: z.string().meta({ description: 'Key of the label' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the label' }).exactOptional(),
  })
  .meta({ description: 'Label object for Types' })

export type TypeLabelEntry = z.infer<typeof TypeLabelEntrySchema>

export const TypeSchema = z
  .object({
    base: BaseTypeSchema.meta({
      description: 'Base Type (configurable service) that backs this Type.',
    }).exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'An optional textual description of the resource; provided by the client when the resource is created.',
      })
      .exactOptional(),
    id: z.string().exactOptional(),
    insertTime: z
      .string()
      .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
      .exactOptional(),
    labels: z
      .array(TypeLabelEntrySchema)
      .meta({
        description:
          'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the type.' }).exactOptional(),
    operation: OperationSchema.meta({
      description:
        'Output only. The Operation that most recently ran, or is currently running, on this type.',
    }).exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Output only. Server defined URL for the resource.' })
      .exactOptional(),
  })
  .meta({ description: 'A resource type supported by Deployment Manager.' })

export type Type = z.infer<typeof TypeSchema>

export const TypeInfoSchemaInfoSchema = z.object({
  input: z
    .string()
    .meta({
      description:
        'The properties that this composite type or base type collection accept as input, represented as a json blob, format is: JSON Schema Draft V4',
    })
    .exactOptional(),
  output: z
    .string()
    .meta({
      description:
        'The properties that this composite type or base type collection exposes as output, these properties can be used for references, represented as json blob, format is: JSON Schema Draft V4',
    })
    .exactOptional(),
})

export type TypeInfoSchemaInfo = z.infer<typeof TypeInfoSchemaInfoSchema>

export const TypeInfoSchema = z
  .object({
    description: z.string().meta({ description: 'The description of the type.' }).exactOptional(),
    documentationLink: z
      .string()
      .meta({
        description:
          'For swagger 2.0 externalDocs field will be used. For swagger 1.2 this field will be empty.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Output only. Type of the output. Always `deploymentManager#TypeInfo` for TypeInfo.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The base type or composite type name.' }).exactOptional(),
    schema: TypeInfoSchemaInfoSchema.meta({
      description:
        'For base types with a collection, we return a schema and documentation link For template types, we return only a schema',
    }).exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Output only. Self link for the type provider.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title on the API descriptor URL provided.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Type Information. Contains detailed information about a composite type, base type, or base type with specific collection.',
  })

export type TypeInfo = z.infer<typeof TypeInfoSchema>

export const TypeProviderLabelEntrySchema = z
  .object({
    key: z.string().meta({ description: 'Key of the label' }).exactOptional(),
    value: z.string().meta({ description: 'Value of the label' }).exactOptional(),
  })
  .meta({ description: 'Label object for TypeProviders' })

export type TypeProviderLabelEntry = z.infer<typeof TypeProviderLabelEntrySchema>

export const TypeProviderSchema = z
  .object({
    collectionOverrides: z
      .array(CollectionOverrideSchema)
      .meta({ description: 'Allows resource handling overrides for specific collections' })
      .exactOptional(),
    credential: CredentialSchema.meta({
      description: 'Credential used when interacting with this type.',
    }).exactOptional(),
    customCertificateAuthorityRoots: z
      .array(z.string())
      .meta({
        description:
          'List of up to 2 custom certificate authority roots to use for TLS authentication when making calls on behalf of this type provider. If set, TLS authentication will exclusively use these roots instead of relying on publicly trusted certificate authorities when validating TLS certificate authenticity. The certificates must be in base64-encoded PEM format. The maximum size of each certificate must not exceed 10KB.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'An optional textual description of the resource; provided by the client when the resource is created.',
      })
      .exactOptional(),
    descriptorUrl: z
      .string()
      .meta({ description: 'Descriptor Url for the this type provider.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Output only. Unique identifier for the resource defined by the server.',
      })
      .exactOptional(),
    insertTime: z
      .string()
      .meta({ description: 'Output only. Creation timestamp in RFC3339 text format.' })
      .exactOptional(),
    labels: z
      .array(TypeProviderLabelEntrySchema)
      .meta({
        description:
          'Map of One Platform labels; provided by the client when the resource is created or updated. Specifically: Label keys must be between 1 and 63 characters long and must conform to the following regular expression: `[a-z]([-a-z0-9]*[a-z0-9])?` Label values must be between 0 and 63 characters long and must conform to the regular expression `([a-z]([-a-z0-9]*[a-z0-9])?)?`',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name of the resource; provided by the client when the resource is created. The name must be 1-63 characters long, and comply with RFC1035. Specifically, the name must be 1-63 characters long and match the regular expression `[a-z]([-a-z0-9]*[a-z0-9])?` which means the first character must be a lowercase letter, and all following characters must be a dash, lowercase letter, or digit, except the last character, which cannot be a dash.',
      })
      .exactOptional(),
    operation: OperationSchema.meta({
      description:
        'Output only. The Operation that most recently ran, or is currently running, on this type provider.',
    }).exactOptional(),
    options: OptionsSchema.meta({
      description: 'Options to apply when handling any resources in this service.',
    }).exactOptional(),
    selfLink: z
      .string()
      .meta({ description: 'Output only. Self link for the type provider.' })
      .exactOptional(),
  })
  .meta({ description: 'A type provider that describes a service-backed Type.' })

export type TypeProvider = z.infer<typeof TypeProviderSchema>

export const TypeProvidersListResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token used to continue a truncated list request.' })
      .exactOptional(),
    typeProviders: z
      .array(TypeProviderSchema)
      .meta({
        description:
          'Output only. A list of resource type providers supported by Deployment Manager.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A response that returns all Type Providers supported by Deployment Manager',
  })

export type TypeProvidersListResponse = z.infer<typeof TypeProvidersListResponseSchema>

export const TypeProvidersListTypesResponseSchema = z.object({
  nextPageToken: z
    .string()
    .meta({ description: 'A token used to continue a truncated list request.' })
    .exactOptional(),
  types: z
    .array(TypeInfoSchema)
    .meta({ description: 'Output only. A list of resource type info.' })
    .exactOptional(),
})

export type TypeProvidersListTypesResponse = z.infer<typeof TypeProvidersListTypesResponseSchema>

export const TypesListResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token used to continue a truncated list request.' })
      .exactOptional(),
    types: z
      .array(TypeSchema)
      .meta({
        description: 'Output only. A list of resource types supported by Deployment Manager.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A response that returns all Types supported by Deployment Manager' })

export type TypesListResponse = z.infer<typeof TypesListResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: CompositeTypesListResponseSchema,
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CompositeTypeSchema,
  response: OperationSchema,
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: z.object({ project: z.string(), compositeType: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: CompositeTypeSchema,
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: z.object({ project: z.string(), compositeType: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: CompositeTypeSchema,
    response: OperationSchema,
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: z.object({ project: z.string(), compositeType: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: OperationSchema,
  })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalCompositeTypesCompositeTypeHandler =
  defineHandler({
    param: z.object({ project: z.string(), compositeType: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: CompositeTypeSchema,
    response: OperationSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: DeploymentsListResponseSchema,
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    createPolicy: z.enum(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']).exactOptional(),
    preview: z.stringbool().exactOptional(),
  }),
  json: DeploymentSchema,
  response: OperationSchema,
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: z.object({ project: z.string(), deployment: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: DeploymentSchema,
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: z.object({ project: z.string(), deployment: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      createPolicy: z.enum(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']).exactOptional(),
      deletePolicy: z.enum(['DELETE', 'ABANDON']).exactOptional(),
      preview: z.stringbool().exactOptional(),
    }),
    json: DeploymentSchema,
    response: OperationSchema,
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: z.object({ project: z.string(), deployment: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      deletePolicy: z.enum(['DELETE', 'ABANDON']).exactOptional(),
    }),
    response: OperationSchema,
  })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentHandler =
  defineHandler({
    param: z.object({ project: z.string(), deployment: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      createPolicy: z.enum(['CREATE_OR_ACQUIRE', 'ACQUIRE', 'CREATE']).exactOptional(),
      deletePolicy: z.enum(['DELETE', 'ABANDON']).exactOptional(),
      preview: z.stringbool().exactOptional(),
    }),
    json: DeploymentSchema,
    response: OperationSchema,
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentCancelPreviewHandler =
  defineHandler({
    param: z.object({ project: z.string(), deployment: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: DeploymentsCancelPreviewRequestSchema,
    response: OperationSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsHandler =
  defineHandler({
    param: z.object({ project: z.string(), deployment: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      orderBy: z.string().exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ManifestsListResponseSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentManifestsManifestHandler =
  defineHandler({
    param: z.object({ project: z.string(), deployment: z.string(), manifest: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: ManifestSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesHandler =
  defineHandler({
    param: z.object({ project: z.string(), deployment: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      orderBy: z.string().exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: ResourcesListResponseSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentResourcesResourceHandler =
  defineHandler({
    param: z.object({ project: z.string(), deployment: z.string(), resource: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: ResourceSchema,
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsDeploymentStopHandler =
  defineHandler({
    param: z.object({ project: z.string(), deployment: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: DeploymentsStopRequestSchema,
    response: OperationSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceGetIamPolicyHandler =
  defineHandler({
    param: z.object({ project: z.string(), resource: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      optionsRequestedPolicyVersion: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
    response: PolicySchema,
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceSetIamPolicyHandler =
  defineHandler({
    param: z.object({ project: z.string(), resource: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: GlobalSetPolicyRequestSchema,
    response: PolicySchema,
  })

export const postDeploymentmanagerV2betaProjectsProjectGlobalDeploymentsResourceTestIamPermissionsHandler =
  defineHandler({
    param: z.object({ project: z.string(), resource: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: TestPermissionsRequestSchema,
    response: TestPermissionsResponseSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalOperationsHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: OperationsListResponseSchema,
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalOperationsOperationHandler =
  defineHandler({
    param: z.object({ project: z.string(), operation: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: OperationSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: TypeProvidersListResponseSchema,
})

export const postDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: TypeProviderSchema,
  response: OperationSchema,
})

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: z.object({ project: z.string(), typeProvider: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: TypeProviderSchema,
  })

export const putDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: z.object({ project: z.string(), typeProvider: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: TypeProviderSchema,
    response: OperationSchema,
  })

export const deleteDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: z.object({ project: z.string(), typeProvider: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: OperationSchema,
  })

export const patchDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderHandler =
  defineHandler({
    param: z.object({ project: z.string(), typeProvider: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    json: TypeProviderSchema,
    response: OperationSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesHandler =
  defineHandler({
    param: z.object({ project: z.string(), typeProvider: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      orderBy: z.string().exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
    response: TypeProvidersListTypesResponseSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypeProvidersTypeProviderTypesTypeHandler =
  defineHandler({
    param: z.object({ project: z.string(), typeProvider: z.string(), type: z.string() }),
    query: z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
    response: TypeInfoSchema,
  })

export const getDeploymentmanagerV2betaProjectsProjectGlobalTypesHandler = defineHandler({
  param: z.object({ project: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    orderBy: z.string().exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: TypesListResponseSchema,
})
