import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = Schema.Struct({
  key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'key is the label key that the selector applies to.',
  }),
  operator: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
  }),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
    }),
  ),
}).annotate({
  description:
    'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
})

export type IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema
>

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema = Schema.Struct({
  matchExpressions: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema).annotate({
      description:
        'matchExpressions is a list of label selector requirements. The requirements are ANDed.',
    }),
  ),
  matchLabels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
    }),
  ),
}).annotate({
  description:
    'A label selector is a label query over a set of resources. The result of matchLabels and matchExpressions are ANDed. An empty label selector matches all objects. A null label selector matches no objects.',
})

export type IoK8sApimachineryPkgApisMetaV1LabelSelector = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema
>

export const IoK8sApiRbacV1AggregationRuleSchema = Schema.Struct({
  clusterRoleSelectors: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema).annotate({
      description:
        "clusterRoleSelectors holds a list of selectors which will be used to find ClusterRoles and create the rules. If any of the selectors match, then the ClusterRole's permissions will be added",
    }),
  ),
}).annotate({
  description:
    'AggregationRule describes how to locate ClusterRoles to aggregate into the ClusterRole',
})

export type IoK8sApiRbacV1AggregationRule = Schema.Schema.Type<
  typeof IoK8sApiRbacV1AggregationRuleSchema
>

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
})

export type IoK8sApimachineryPkgApisMetaV1Time = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema
>

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = Schema.Struct({}).annotate({
  description:
    "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
})

export type IoK8sApimachineryPkgApisMetaV1FieldsV1 = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1FieldsV1Schema
>

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.',
    }),
  ),
  fieldsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"',
    }),
  ),
  fieldsV1: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1FieldsV1Schema.annotate({
      description:
        'FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.',
    }),
  ),
  manager: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Manager is an identifier of the workflow managing these fields.',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.",
    }),
  ),
  subresource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource.',
    }),
  ),
  time: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1TimeSchema.annotate({
      description:
        'Time is the timestamp of when the ManagedFields entry was added. The timestamp will also be updated if a field is added, the manager changes any of the owned fields value or removes a field. The timestamp does not update when a field is removed from the entry because another manager took it over.',
    }),
  ),
}).annotate({
  description:
    'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
})

export type IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema
>

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = Schema.Struct({
  apiVersion: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'API version of the referent.',
  }),
  blockOwnerDeletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.',
    }),
  ),
  controller: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this reference points to the managing controller.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
  }),
  uid: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
  }),
}).annotate({
  description:
    'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
})

export type IoK8sApimachineryPkgApisMetaV1OwnerReference = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema
>

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations',
    }),
  ),
  creationTimestamp: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1TimeSchema.annotate({
      description:
        'CreationTimestamp is a timestamp representing the server time when this object was created. It is not guaranteed to be set in happens-before order across separate operations. Clients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system. Read-only. Null for lists. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
    }),
  ),
  deletionGracePeriodSeconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.',
      }),
  ),
  deletionTimestamp: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1TimeSchema.annotate({
      description:
        'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This field is set by the server when a graceful deletion is requested by the user, and is not directly settable by a client. The resource is expected to be deleted (no longer visible from resource lists, and not reachable by name) after the time in this field, once the finalizers list is empty. As long as the finalizers list contains items, deletion is blocked. Once the deletionTimestamp is set, this value may not be unset or be set further into the future, although it may be shortened or the resource may be deleted prior to this time. For example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react by sending a graceful termination signal to the containers in the pod. After that 30 seconds, the Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup, remove the pod from the API. In the presence of network partitions, this object may still exist after this timestamp, until an administrator or automated process can determine the resource is fully terminated. If not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
    }),
  ),
  finalizers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.',
    }),
  ),
  generateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency',
    }),
  ),
  generation: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.',
      }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels',
    }),
  ),
  managedFields: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema).annotate({
      description:
        "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces',
    }),
  ),
  ownerReferences: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema).annotate({
      description:
        'List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.',
    }),
  ),
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
    }),
  ),
}).annotate({
  description:
    'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
})

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema
>

export const IoK8sApiRbacV1PolicyRuleSchema = Schema.Struct({
  apiGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'apiGroups is the name of the APIGroup that contains the resources.  If multiple API groups are specified, any action requested against one of the enumerated resources in any API group will be allowed. "" represents the core API group and "*" represents all API groups.',
    }),
  ),
  nonResourceURLs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'nonResourceURLs is a set of partial urls that a user should have access to.  *s are allowed, but only as the full, final step in the path Since non-resource URLs are not namespaced, this field is only applicable for ClusterRoles referenced from a ClusterRoleBinding. Rules can either apply to API resources (such as "pods" or "secrets") or non-resource URL paths (such as "/api"),  but not both.',
    }),
  ),
  resourceNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'resourceNames is an optional white list of names that the rule applies to.  An empty set means that everything is allowed.',
    }),
  ),
  resources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "resources is a list of resources this rule applies to. '*' represents all resources.",
    }),
  ),
  verbs: Schema.Array(Schema.String).annotate({
    description:
      "verbs is a list of Verbs that apply to ALL the ResourceKinds contained in this rule. '*' represents all verbs.",
  }),
}).annotate({
  description:
    'PolicyRule holds information that describes a policy rule, but does not contain information about who the rule applies to or which namespace the rule applies to.',
})

export type IoK8sApiRbacV1PolicyRule = Schema.Schema.Type<typeof IoK8sApiRbacV1PolicyRuleSchema>

export const IoK8sApiRbacV1ClusterRoleSchema = Schema.Struct({
  aggregationRule: Schema.optionalKey(
    IoK8sApiRbacV1AggregationRuleSchema.annotate({
      description:
        'aggregationRule is an optional field that describes how to build the Rules for this ClusterRole. If AggregationRule is set, then the Rules are controller managed and direct changes to Rules will be stomped by the controller.',
    }),
  ),
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "metadata is the standard object's metadata." }),
  rules: Schema.optionalKey(
    Schema.Array(IoK8sApiRbacV1PolicyRuleSchema).annotate({
      description: 'rules holds all the PolicyRules for this ClusterRole',
    }),
  ),
}).annotate({
  description:
    'ClusterRole is a cluster level, logical grouping of PolicyRules that can be referenced as a unit by a RoleBinding or ClusterRoleBinding.',
})

export type IoK8sApiRbacV1ClusterRole = Schema.Schema.Type<typeof IoK8sApiRbacV1ClusterRoleSchema>

export const IoK8sApiRbacV1RoleRefSchema = Schema.Struct({
  apiGroup: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'apiGroup is the group for the resource being referenced',
  }),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'kind is the type of resource being referenced',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'name is the name of resource being referenced',
  }),
}).annotate({ description: 'RoleRef contains information that points to the role being used' })

export type IoK8sApiRbacV1RoleRef = Schema.Schema.Type<typeof IoK8sApiRbacV1RoleRefSchema>

export const IoK8sApiRbacV1SubjectSchema = Schema.Struct({
  apiGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'apiGroup holds the API group of the referenced subject. Defaults to "" for ServiceAccount subjects. Defaults to "rbac.authorization.k8s.io" for User and Group subjects.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'kind of object being referenced. Values defined by this API group are "User", "Group", and "ServiceAccount". If the Authorizer does not recognized the kind value, the Authorizer should report an error.',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'name of the object being referenced.',
  }),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'namespace of the referenced object.  If the object kind is non-namespace, such as "User" or "Group", and this value is not empty the Authorizer should report an error.',
    }),
  ),
}).annotate({
  description:
    'Subject contains a reference to the object or user identities a role binding applies to.  This can either hold a direct API object reference, or a value for non-objects such as user and group names.',
})

export type IoK8sApiRbacV1Subject = Schema.Schema.Type<typeof IoK8sApiRbacV1SubjectSchema>

export const IoK8sApiRbacV1ClusterRoleBindingSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "metadata is the standard object's metadata." }),
  roleRef: IoK8sApiRbacV1RoleRefSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'roleRef can only reference a ClusterRole in the global namespace. If the RoleRef cannot be resolved, the Authorizer must return an error. This field is immutable.',
  }),
  subjects: Schema.optionalKey(
    Schema.Array(IoK8sApiRbacV1SubjectSchema).annotate({
      description: 'subjects holds references to the objects the role applies to.',
    }),
  ),
}).annotate({
  description:
    'ClusterRoleBinding references a ClusterRole, but not contain it.  It can reference a ClusterRole in the global namespace, and adds who information via Subject.',
})

export type IoK8sApiRbacV1ClusterRoleBinding = Schema.Schema.Type<
  typeof IoK8sApiRbacV1ClusterRoleBindingSchema
>

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = Schema.Struct({
  selector: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
  }),
}).annotate({
  description:
    'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
})

export type IoK8sApimachineryPkgApisMetaV1ShardInfo = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1ShardInfoSchema
>

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = Schema.Struct({
  continue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
    }),
  ),
  remainingItemCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
      }),
  ),
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
    }),
  ),
  shardInfo: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1ShardInfoSchema.annotate({
      description:
        'shardInfo is set when the list is a filtered subset of the full collection, as selected by a shard selector on the request. It echoes back the selector so clients can verify which shard they received and merge sharded responses. Clients should not cache sharded list responses as a full representation of the collection.\n\nThis is a beta field and is enabled by default via the ShardedListAndWatch feature gate.',
    }),
  ),
}).annotate({
  description:
    'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
})

export type IoK8sApimachineryPkgApisMetaV1ListMeta = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1ListMetaSchema
>

export const IoK8sApiRbacV1ClusterRoleBindingListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiRbacV1ClusterRoleBindingSchema).annotate({
    description: 'Items is a list of ClusterRoleBindings',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "Standard object's metadata." }),
}).annotate({ description: 'ClusterRoleBindingList is a collection of ClusterRoleBindings' })

export type IoK8sApiRbacV1ClusterRoleBindingList = Schema.Schema.Type<
  typeof IoK8sApiRbacV1ClusterRoleBindingListSchema
>

export const IoK8sApiRbacV1ClusterRoleListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiRbacV1ClusterRoleSchema).annotate({
    description: 'Items is a list of ClusterRoles',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "Standard object's metadata." }),
}).annotate({ description: 'ClusterRoleList is a collection of ClusterRoles' })

export type IoK8sApiRbacV1ClusterRoleList = Schema.Schema.Type<
  typeof IoK8sApiRbacV1ClusterRoleListSchema
>

export const IoK8sApiRbacV1RoleSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "metadata is the standard object's metadata." }),
  rules: Schema.optionalKey(
    Schema.Array(IoK8sApiRbacV1PolicyRuleSchema).annotate({
      description: 'rules holds all the PolicyRules for this Role',
    }),
  ),
}).annotate({
  description:
    'Role is a namespaced, logical grouping of PolicyRules that can be referenced as a unit by a RoleBinding.',
})

export type IoK8sApiRbacV1Role = Schema.Schema.Type<typeof IoK8sApiRbacV1RoleSchema>

export const IoK8sApiRbacV1RoleBindingSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "metadata is the standard object's metadata." }),
  roleRef: IoK8sApiRbacV1RoleRefSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'roleRef can reference a Role in the current namespace or a ClusterRole in the global namespace. If the RoleRef cannot be resolved, the Authorizer must return an error. This field is immutable.',
  }),
  subjects: Schema.optionalKey(
    Schema.Array(IoK8sApiRbacV1SubjectSchema).annotate({
      description: 'subjects holds references to the objects the role applies to.',
    }),
  ),
}).annotate({
  description:
    'RoleBinding references a role, but does not contain it.  It can reference a Role in the same namespace or a ClusterRole in the global namespace. It adds who information via Subjects and namespace information by which namespace it exists in.  RoleBindings in a given namespace only have effect in that namespace.',
})

export type IoK8sApiRbacV1RoleBinding = Schema.Schema.Type<typeof IoK8sApiRbacV1RoleBindingSchema>

export const IoK8sApiRbacV1RoleBindingListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiRbacV1RoleBindingSchema).annotate({
    description: 'Items is a list of RoleBindings',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "Standard object's metadata." }),
}).annotate({ description: 'RoleBindingList is a collection of RoleBindings' })

export type IoK8sApiRbacV1RoleBindingList = Schema.Schema.Type<
  typeof IoK8sApiRbacV1RoleBindingListSchema
>

export const IoK8sApiRbacV1RoleListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiRbacV1RoleSchema).annotate({
    description: 'Items is a list of Roles',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "Standard object's metadata." }),
}).annotate({ description: 'RoleList is a collection of Roles' })

export type IoK8sApiRbacV1RoleList = Schema.Schema.Type<typeof IoK8sApiRbacV1RoleListSchema>

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "categories is a list of the grouped resources this resource belongs to (e.g. 'all')",
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'group is the preferred group of the resource.  Empty implies the group of the containing resource list. For subresources, this may have a different value, for example: Scale".',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: "kind is the kind for the resource (e.g. 'Foo' is the kind for a resource 'foo')",
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'name is the plural name of the resource.',
  }),
  namespaced: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'namespaced indicates if a resource is namespaced or not.',
  }),
  shortNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'shortNames is a list of suggested short names of the resource.',
    }),
  ),
  singularName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'singularName is the singular name of the resource.  This allows clients to handle plural and singular opaquely. The singularName is more correct for reporting status on a single item and both singular and plural are allowed from the kubectl CLI interface.',
  }),
  storageVersionHash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hash value of the storage version, the version this resource is converted to when written to the data store. Value must be treated as opaque by clients. Only equality comparison on the value is valid. This is an alpha feature and may change or be removed in the future. The field is populated by the apiserver only if the StorageVersionHash feature gate is enabled. This field will remain optional even if it graduates.',
    }),
  ),
  verbs: Schema.Array(Schema.String).annotate({
    description:
      'verbs is a list of supported kube verbs (this includes get, list, watch, create, update, patch, delete, deletecollection, and proxy)',
  }),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'version is the preferred version of the resource.  Empty implies the version of the containing resource list For subresources, this may have a different value, for example: v1 (while inside a v1beta1 version of the core resource\'s group)".',
    }),
  ),
}).annotate({
  description: 'APIResource specifies the name of a resource and whether it is namespaced.',
})

export type IoK8sApimachineryPkgApisMetaV1APIResource = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  groupVersion: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'groupVersion is the group and version this APIResourceList is for.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  resources: Schema.Array(IoK8sApimachineryPkgApisMetaV1APIResourceSchema).annotate({
    description: 'resources contains the name of the resources and if they are namespaced.',
  }),
}).annotate({
  description:
    'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
})

export type IoK8sApimachineryPkgApisMetaV1APIResourceList = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema
>

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = Schema.Struct({
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies the target ResourceVersion' }),
  ),
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Specifies the target UID.' })),
}).annotate({
  description:
    'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
})

export type IoK8sApimachineryPkgApisMetaV1Preconditions = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1PreconditionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  dryRun: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
    }),
  ),
  gracePeriodSeconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
      }),
  ),
  ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  orphanDependents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
    }),
  ),
  preconditions: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1PreconditionsSchema.annotate({
      description:
        'Must be fulfilled before a deletion is carried out. If not possible, a 409 Conflict status will be returned.',
    }),
  ),
  propagationPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
    }),
  ),
}).annotate({ description: 'DeleteOptions may be provided when deleting an API object.' })

export type IoK8sApimachineryPkgApisMetaV1DeleteOptions = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = Schema.Struct({}).annotate({
  description:
    'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
})

export type IoK8sApimachineryPkgApisMetaV1Patch = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1PatchSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
    }),
  ),
}).annotate({
  description:
    'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
})

export type IoK8sApimachineryPkgApisMetaV1StatusCause = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1StatusCauseSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = Schema.Struct({
  causes: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema).annotate({
      description:
        'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group attribute of the resource associated with the status StatusReason.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
    }),
  ),
  retryAfterSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
    }),
  ),
}).annotate({
  description:
    'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
})

export type IoK8sApimachineryPkgApisMetaV1StatusDetails = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Suggested HTTP return code for this status, 0 if not set.',
    }),
  ),
  details: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema.annotate({
      description:
        'Extended data associated with the reason.  Each reason may define its own extended details. This field is optional and the data returned is not guaranteed to conform to any schema except that defined by the reason type.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable description of the status of this operation.',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  }),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
    }),
  ),
}).annotate({ description: "Status is a return value for calls that don't return other objects." })

export type IoK8sApimachineryPkgApisMetaV1Status = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1StatusSchema
>

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = Schema.Struct({}).annotate({
  description:
    'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
})

export type IoK8sApimachineryPkgRuntimeRawExtension = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgRuntimeRawExtensionSchema
>

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = Schema.Struct({
  object: IoK8sApimachineryPkgRuntimeRawExtensionSchema.annotate({
    description:
      'Object is:\n * If Type is Added or Modified: the new state of the object.\n * If Type is Deleted: the state of the object immediately before deletion.\n * If Type is Error: *Status is recommended; other types may make sense\n   depending on context.',
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
}).annotate({ description: 'Event represents a single event to a watched resource.' })

export type IoK8sApimachineryPkgApisMetaV1WatchEvent = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1WatchEventSchema
>

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}

export const getApisRbacAuthorizationK8sIoV1IndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
})

export const getApisRbacAuthorizationK8sIoV1ClusterrolebindingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleBindingListSchema),
})

export const postApisRbacAuthorizationK8sIoV1ClusterrolebindingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleBindingSchema),
})

export const deleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      continue: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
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
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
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
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      orphanDependents: Schema.optionalKey(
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
      propagationPolicy: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleBindingSchema),
})

export const putApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleBindingSchema),
})

export const deleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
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
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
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
      orphanDependents: Schema.optionalKey(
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
      propagationPolicy: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const patchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleBindingSchema),
})

export const getApisRbacAuthorizationK8sIoV1ClusterrolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleListSchema),
})

export const postApisRbacAuthorizationK8sIoV1ClusterrolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleSchema),
})

export const deleteApisRbacAuthorizationK8sIoV1ClusterrolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      continue: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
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
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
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
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      orphanDependents: Schema.optionalKey(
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
      propagationPolicy: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const getApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleSchema),
})

export const putApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleSchema),
})

export const deleteApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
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
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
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
      orphanDependents: Schema.optionalKey(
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
      propagationPolicy: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const patchApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1ClusterRoleSchema),
})

export const getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingListSchema),
})

export const postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        fieldManager: Schema.optionalKey(Schema.String),
        fieldValidation: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingSchema),
  },
)

export const deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        continue: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        fieldSelector: Schema.optionalKey(Schema.String),
        gracePeriodSeconds: Schema.optionalKey(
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
        ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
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
        labelSelector: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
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
        orphanDependents: Schema.optionalKey(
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
        propagationPolicy: Schema.optionalKey(Schema.String),
        resourceVersion: Schema.optionalKey(Schema.String),
        resourceVersionMatch: Schema.optionalKey(Schema.String),
        sendInitialEvents: Schema.optionalKey(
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
        shardSelector: Schema.optionalKey(Schema.String),
        timeoutSeconds: Schema.optionalKey(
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
    response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  })

export const getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingSchema),
  })

export const putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        fieldManager: Schema.optionalKey(Schema.String),
        fieldValidation: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingSchema),
  })

export const deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        gracePeriodSeconds: Schema.optionalKey(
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
        ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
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
        orphanDependents: Schema.optionalKey(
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
        propagationPolicy: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  })

export const patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        fieldManager: Schema.optionalKey(Schema.String),
        fieldValidation: Schema.optionalKey(Schema.String),
        force: Schema.optionalKey(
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
    json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
    response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingSchema),
  })

export const getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleListSchema),
})

export const postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleSchema),
})

export const deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      continue: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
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
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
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
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      orphanDependents: Schema.optionalKey(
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
      propagationPolicy: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleSchema),
})

export const putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleSchema),
})

export const deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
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
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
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
      orphanDependents: Schema.optionalKey(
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
      propagationPolicy: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleSchema),
})

export const getApisRbacAuthorizationK8sIoV1RolebindingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleBindingListSchema),
})

export const getApisRbacAuthorizationK8sIoV1RolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApiRbacV1RoleListSchema),
})

export const getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisRbacAuthorizationK8sIoV1WatchClusterrolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        allowWatchBookmarks: Schema.optionalKey(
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
        continue: Schema.optionalKey(Schema.String),
        fieldSelector: Schema.optionalKey(Schema.String),
        labelSelector: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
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
        pretty: Schema.optionalKey(Schema.String),
        resourceVersion: Schema.optionalKey(Schema.String),
        resourceVersionMatch: Schema.optionalKey(Schema.String),
        sendInitialEvents: Schema.optionalKey(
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
        shardSelector: Schema.optionalKey(Schema.String),
        timeoutSeconds: Schema.optionalKey(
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
        watch: Schema.optionalKey(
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
    response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  })

export const getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        allowWatchBookmarks: Schema.optionalKey(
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
        continue: Schema.optionalKey(Schema.String),
        fieldSelector: Schema.optionalKey(Schema.String),
        labelSelector: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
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
        pretty: Schema.optionalKey(Schema.String),
        resourceVersion: Schema.optionalKey(Schema.String),
        resourceVersionMatch: Schema.optionalKey(Schema.String),
        sendInitialEvents: Schema.optionalKey(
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
        shardSelector: Schema.optionalKey(Schema.String),
        timeoutSeconds: Schema.optionalKey(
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
        watch: Schema.optionalKey(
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
    response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  })

export const getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        allowWatchBookmarks: Schema.optionalKey(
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
        continue: Schema.optionalKey(Schema.String),
        fieldSelector: Schema.optionalKey(Schema.String),
        labelSelector: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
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
        pretty: Schema.optionalKey(Schema.String),
        resourceVersion: Schema.optionalKey(Schema.String),
        resourceVersionMatch: Schema.optionalKey(Schema.String),
        sendInitialEvents: Schema.optionalKey(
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
        shardSelector: Schema.optionalKey(Schema.String),
        timeoutSeconds: Schema.optionalKey(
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
        watch: Schema.optionalKey(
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
    response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  })

export const getApisRbacAuthorizationK8sIoV1WatchRolebindingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisRbacAuthorizationK8sIoV1WatchRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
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
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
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
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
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
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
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
      watch: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})
