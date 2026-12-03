import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = z
  .object({})
  .meta({
    description:
      'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
  })

export type IoK8sApimachineryPkgRuntimeRawExtension = z.infer<
  typeof IoK8sApimachineryPkgRuntimeRawExtensionSchema
>

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
  })

export type IoK8sApimachineryPkgApisMetaV1Time = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema
>

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = z
  .object({})
  .meta({
    description:
      "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
  })

export type IoK8sApimachineryPkgApisMetaV1FieldsV1 = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1FieldsV1Schema
>

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.',
      })
      .exactOptional(),
    fieldsType: z
      .string()
      .meta({
        description:
          'FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"',
      })
      .exactOptional(),
    fieldsV1: IoK8sApimachineryPkgApisMetaV1FieldsV1Schema.meta({
      description:
        'FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.',
    }).exactOptional(),
    manager: z
      .string()
      .meta({ description: 'Manager is an identifier of the workflow managing these fields.' })
      .exactOptional(),
    operation: z
      .string()
      .meta({
        description:
          "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.",
      })
      .exactOptional(),
    subresource: z
      .string()
      .meta({
        description:
          'Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource.',
      })
      .exactOptional(),
    time: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description:
        'Time is the timestamp of when the ManagedFields entry was added. The timestamp will also be updated if a field is added, the manager changes any of the owned fields value or removes a field. The timestamp does not update when a field is removed from the entry because another manager took it over.',
    }).exactOptional(),
  })
  .meta({
    description:
      'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
  })

export type IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema
>

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = z
  .object({
    apiVersion: z.string().default('').meta({ description: 'API version of the referent.' }),
    blockOwnerDeletion: z
      .boolean()
      .meta({
        description:
          'If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.',
      })
      .exactOptional(),
    controller: z
      .boolean()
      .meta({ description: 'If true, this reference points to the managing controller.' })
      .exactOptional(),
    kind: z
      .string()
      .default('')
      .meta({
        description:
          'Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    name: z
      .string()
      .default('')
      .meta({
        description:
          'Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
      }),
    uid: z
      .string()
      .default('')
      .meta({
        description:
          'UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      }),
  })
  .meta({
    description:
      'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
  })

export type IoK8sApimachineryPkgApisMetaV1OwnerReference = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema
>

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations',
      })
      .exactOptional(),
    creationTimestamp: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description:
        'CreationTimestamp is a timestamp representing the server time when this object was created. It is not guaranteed to be set in happens-before order across separate operations. Clients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system. Read-only. Null for lists. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
    }).exactOptional(),
    deletionGracePeriodSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.',
      })
      .exactOptional(),
    deletionTimestamp: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description:
        'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This field is set by the server when a graceful deletion is requested by the user, and is not directly settable by a client. The resource is expected to be deleted (no longer visible from resource lists, and not reachable by name) after the time in this field, once the finalizers list is empty. As long as the finalizers list contains items, deletion is blocked. Once the deletionTimestamp is set, this value may not be unset or be set further into the future, although it may be shortened or the resource may be deleted prior to this time. For example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react by sending a graceful termination signal to the containers in the pod. After that 30 seconds, the Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup, remove the pod from the API. In the presence of network partitions, this object may still exist after this timestamp, until an administrator or automated process can determine the resource is fully terminated. If not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
    }).exactOptional(),
    finalizers: z
      .array(z.string())
      .meta({
        description:
          'Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.',
      })
      .exactOptional(),
    generateName: z
      .string()
      .meta({
        description:
          'GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency',
      })
      .exactOptional(),
    generation: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels',
      })
      .exactOptional(),
    managedFields: z
      .array(IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema)
      .meta({
        description:
          "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
      })
      .exactOptional(),
    namespace: z
      .string()
      .meta({
        description:
          'Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces',
      })
      .exactOptional(),
    ownerReferences: z
      .array(IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema)
      .meta({
        description:
          'List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.',
      })
      .exactOptional(),
    resourceVersion: z
      .string()
      .meta({
        description:
          'An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
      })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
  })

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema
>

export const IoK8sApiAppsV1ControllerRevisionSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    data: IoK8sApimachineryPkgRuntimeRawExtensionSchema.meta({
      description: 'data is the serialized representation of the state.',
    }),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.default({})
      .meta({
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      })
      .exactOptional(),
    revision: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({ description: 'revision indicates the revision of the state represented by Data.' })
      .exactOptional(),
  })
  .meta({
    description:
      'ControllerRevision implements an immutable snapshot of state data. Clients are responsible for serializing and deserializing the objects that contain their internal state. Once a ControllerRevision has been successfully created, it can not be updated. The API Server will fail validation of all requests that attempt to mutate the Data field. ControllerRevisions may, however, be deleted. Note that, due to its use by both the DaemonSet and StatefulSet controllers for update and rollback, this object is beta. However, it may be subject to name and representation changes in future releases, and clients should not depend on its stability. It is primarily for internal use by controllers.',
  })

export type IoK8sApiAppsV1ControllerRevision = z.infer<
  typeof IoK8sApiAppsV1ControllerRevisionSchema
>

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = z
  .object({
    selector: z
      .string()
      .default('')
      .meta({
        description:
          'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
      }),
  })
  .meta({
    description:
      'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
  })

export type IoK8sApimachineryPkgApisMetaV1ShardInfo = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1ShardInfoSchema
>

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = z
  .object({
    continue: z
      .string()
      .meta({
        description:
          'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
      })
      .exactOptional(),
    remainingItemCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
      })
      .exactOptional(),
    resourceVersion: z
      .string()
      .meta({
        description:
          "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
      })
      .exactOptional(),
    selfLink: z
      .string()
      .meta({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
      })
      .exactOptional(),
    shardInfo: IoK8sApimachineryPkgApisMetaV1ShardInfoSchema.meta({
      description:
        'shardInfo is set when the list is a filtered subset of the full collection, as selected by a shard selector on the request. It echoes back the selector so clients can verify which shard they received and merge sharded responses. Clients should not cache sharded list responses as a full representation of the collection.\n\nThis is a beta field and is enabled by default via the ShardedListAndWatch feature gate.',
    }).exactOptional(),
  })
  .meta({
    description:
      'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
  })

export type IoK8sApimachineryPkgApisMetaV1ListMeta = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1ListMetaSchema
>

export const IoK8sApiAppsV1ControllerRevisionListSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    items: z
      .array(IoK8sApiAppsV1ControllerRevisionSchema)
      .meta({ description: 'Items is the list of ControllerRevisions' }),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.default({})
      .meta({
        description:
          'More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ControllerRevisionList is a resource containing a list of ControllerRevision objects.',
  })

export type IoK8sApiAppsV1ControllerRevisionList = z.infer<
  typeof IoK8sApiAppsV1ControllerRevisionListSchema
>

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = z
  .object({
    key: z
      .string()
      .default('')
      .meta({ description: 'key is the label key that the selector applies to.' }),
    operator: z
      .string()
      .default('')
      .meta({
        description:
          "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
      }),
    values: z
      .array(z.string())
      .meta({
        description:
          'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
  })

export type IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema
>

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema = z
  .object({
    matchExpressions: z
      .array(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema)
      .meta({
        description:
          'matchExpressions is a list of label selector requirements. The requirements are ANDed.',
      })
      .exactOptional(),
    matchLabels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A label selector is a label query over a set of resources. The result of matchLabels and matchExpressions are ANDed. An empty label selector matches all objects. A null label selector matches no objects.',
  })

export type IoK8sApimachineryPkgApisMetaV1LabelSelector = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema
>

export const IoK8sApiCoreV1NodeSelectorRequirementSchema = z
  .object({
    key: z
      .string()
      .default('')
      .meta({ description: 'key is the label key that the selector applies to.' }),
    operator: z
      .string()
      .default('')
      .meta({
        description:
          "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
      }),
    values: z
      .array(z.string())
      .meta({
        description:
          'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. If the operator is Gt or Lt, the values array must have a single element, which will be interpreted as an integer. This array is replaced during a strategic merge patch.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A node selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
  })

export type IoK8sApiCoreV1NodeSelectorRequirement = z.infer<
  typeof IoK8sApiCoreV1NodeSelectorRequirementSchema
>

export const IoK8sApiCoreV1NodeSelectorTermSchema = z
  .object({
    matchExpressions: z
      .array(IoK8sApiCoreV1NodeSelectorRequirementSchema)
      .meta({
        description: "matchExpressions is a list of node selector requirements by node's labels.",
      })
      .exactOptional(),
    matchFields: z
      .array(IoK8sApiCoreV1NodeSelectorRequirementSchema)
      .meta({
        description: "matchFields is a list of node selector requirements by node's fields.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A null or empty node selector term matches no objects. The requirements of them are ANDed. The TopologySelectorTerm type implements a subset of the NodeSelectorTerm.',
  })

export type IoK8sApiCoreV1NodeSelectorTerm = z.infer<typeof IoK8sApiCoreV1NodeSelectorTermSchema>

export const IoK8sApiCoreV1PreferredSchedulingTermSchema = z
  .object({
    preference: IoK8sApiCoreV1NodeSelectorTermSchema.default({}).meta({
      description: 'preference is a node selector term, associated with the corresponding weight.',
    }),
    weight: z
      .int32()
      .default(0)
      .meta({
        description:
          'weight is the weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.',
      }),
  })
  .meta({
    description:
      "An empty preferred scheduling term matches all objects with implicit weight 0 (i.e. it's a no-op). A null preferred scheduling term matches no objects (i.e. is also a no-op).",
  })

export type IoK8sApiCoreV1PreferredSchedulingTerm = z.infer<
  typeof IoK8sApiCoreV1PreferredSchedulingTermSchema
>

export const IoK8sApiCoreV1NodeSelectorSchema = z
  .object({
    nodeSelectorTerms: z
      .array(IoK8sApiCoreV1NodeSelectorTermSchema)
      .meta({
        description:
          'nodeSelectorTerms is a list of node selector terms. The terms are ORed. Required. A list of node selector terms. The terms are ORed.',
      }),
  })
  .meta({
    description:
      'A node selector represents the union of the results of one or more label queries over a set of nodes; that is, it represents the OR of the selectors represented by the node selector terms.',
  })

export type IoK8sApiCoreV1NodeSelector = z.infer<typeof IoK8sApiCoreV1NodeSelectorSchema>

export const IoK8sApiCoreV1NodeAffinitySchema = z
  .object({
    preferredDuringSchedulingIgnoredDuringExecution: z
      .array(IoK8sApiCoreV1PreferredSchedulingTermSchema)
      .meta({
        description:
          'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling affinity expressions, etc.), compute a sum by iterating through the elements of this field and adding "weight" to the sum if the node matches the corresponding matchExpressions; the node(s) with the highest sum are the most preferred.',
      })
      .exactOptional(),
    requiredDuringSchedulingIgnoredDuringExecution: IoK8sApiCoreV1NodeSelectorSchema.meta({
      description:
        'requiredDuringSchedulingIgnoredDuringExecution specifies that if the affinity requirements specified by this field are not met at scheduling time, the pod will not be scheduled onto the node. If the affinity requirements specified by this field cease to be met at some point during pod execution (e.g. due to an update), the system may or may not try to eventually evict the pod from its node.',
    }).exactOptional(),
  })
  .meta({ description: 'Node affinity is a group of node affinity scheduling rules.' })

export type IoK8sApiCoreV1NodeAffinity = z.infer<typeof IoK8sApiCoreV1NodeAffinitySchema>

export const IoK8sApiCoreV1PodAffinityTermSchema = z
  .object({
    labelSelector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.meta({
      description:
        "labelSelector is a label query over a set of resources, in this case pods. If it's null, this PodAffinityTerm matches with no Pods.",
    }).exactOptional(),
    matchLabelKeys: z
      .array(z.string())
      .meta({
        description:
          "matchLabelKeys is a set of pod label keys to select which pods will be taken into consideration. The keys are used to lookup values from the incoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)` to select the group of existing pods which pods will be taken into consideration for the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming pod labels will be ignored. The default value is empty. The same key is forbidden to exist in both matchLabelKeys and labelSelector. Also, matchLabelKeys cannot be set when labelSelector isn't set.",
      })
      .exactOptional(),
    mismatchLabelKeys: z
      .array(z.string())
      .meta({
        description:
          "mismatchLabelKeys is a set of pod label keys to select which pods will be taken into consideration. The keys are used to lookup values from the incoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)` to select the group of existing pods which pods will be taken into consideration for the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming pod labels will be ignored. The default value is empty. The same key is forbidden to exist in both mismatchLabelKeys and labelSelector. Also, mismatchLabelKeys cannot be set when labelSelector isn't set.",
      })
      .exactOptional(),
    namespaceSelector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.meta({
      description:
        'namespaceSelector is a label query over the set of namespaces that the term applies to. The term is applied to the union of the namespaces selected by this field and the ones listed in the namespaces field. null selector and null or empty namespaces list means "this pod\'s namespace". An empty selector ({}) matches all namespaces.',
    }).exactOptional(),
    namespaces: z
      .array(z.string())
      .meta({
        description:
          'namespaces specifies a static list of namespace names that the term applies to. The term is applied to the union of the namespaces listed in this field and the ones selected by namespaceSelector. null or empty namespaces list and null namespaceSelector means "this pod\'s namespace".',
      })
      .exactOptional(),
    topologyKey: z
      .string()
      .default('')
      .meta({
        description:
          'topologyKey is the key of the node label that the system uses to denote such a topology domain. This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching the labelSelector in the specified namespaces, where co-located is defined as running on a node whose value of the label with key topologyKey matches that of any node on which any of the selected pods is running. Empty topologyKey is not allowed.',
      }),
  })
  .meta({
    description:
      'Defines a set of pods (namely those matching the labelSelector relative to the given namespace(s)) that this pod should be co-located (affinity) or not co-located (anti-affinity) with, where co-located is defined as running on a node whose value of the label with key <topologyKey> matches that of any node on which a pod of the set of pods is running',
  })

export type IoK8sApiCoreV1PodAffinityTerm = z.infer<typeof IoK8sApiCoreV1PodAffinityTermSchema>

export const IoK8sApiCoreV1WeightedPodAffinityTermSchema = z
  .object({
    podAffinityTerm: IoK8sApiCoreV1PodAffinityTermSchema.default({}).meta({
      description:
        'podAffinityTerm is a pod affinity term, associated with the corresponding weight. required.',
    }),
    weight: z
      .int32()
      .default(0)
      .meta({
        description:
          'weight associated with matching the corresponding podAffinityTerm, in the range 1-100.',
      }),
  })
  .meta({
    description:
      'The weights of all of the matched WeightedPodAffinityTerm fields are added per-node to find the most preferred node(s)',
  })

export type IoK8sApiCoreV1WeightedPodAffinityTerm = z.infer<
  typeof IoK8sApiCoreV1WeightedPodAffinityTermSchema
>

export const IoK8sApiCoreV1PodAffinitySchema = z
  .object({
    preferredDuringSchedulingIgnoredDuringExecution: z
      .array(IoK8sApiCoreV1WeightedPodAffinityTermSchema)
      .meta({
        description:
          'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling affinity expressions, etc.), compute a sum by iterating through the elements of this field and adding "weight" to the sum if the node has pods which matches the corresponding podAffinityTerm; the node(s) with the highest sum are the most preferred.',
      })
      .exactOptional(),
    requiredDuringSchedulingIgnoredDuringExecution: z
      .array(IoK8sApiCoreV1PodAffinityTermSchema)
      .meta({
        description:
          'requiredDuringSchedulingIgnoredDuringExecution specifies that if the affinity requirements specified by this field are not met at scheduling time, the pod will not be scheduled onto the node. If the affinity requirements specified by this field cease to be met at some point during pod execution (e.g. due to a pod label update), the system may or may not try to eventually evict the pod from its node. When there are multiple elements, the lists of nodes corresponding to each podAffinityTerm are intersected, i.e. all terms must be satisfied.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Pod affinity is a group of inter pod affinity scheduling rules.' })

export type IoK8sApiCoreV1PodAffinity = z.infer<typeof IoK8sApiCoreV1PodAffinitySchema>

export const IoK8sApiCoreV1PodAntiAffinitySchema = z
  .object({
    preferredDuringSchedulingIgnoredDuringExecution: z
      .array(IoK8sApiCoreV1WeightedPodAffinityTermSchema)
      .meta({
        description:
          'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the anti-affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling anti-affinity expressions, etc.), compute a sum by iterating through the elements of this field and subtracting "weight" from the sum if the node has pods which matches the corresponding podAffinityTerm; the node(s) with the highest sum are the most preferred.',
      })
      .exactOptional(),
    requiredDuringSchedulingIgnoredDuringExecution: z
      .array(IoK8sApiCoreV1PodAffinityTermSchema)
      .meta({
        description:
          'requiredDuringSchedulingIgnoredDuringExecution specifies that if the anti-affinity requirements specified by this field are not met at scheduling time, the pod will not be scheduled onto the node. If the anti-affinity requirements specified by this field cease to be met at some point during pod execution (e.g. due to a pod label update), the system may or may not try to eventually evict the pod from its node. When there are multiple elements, the lists of nodes corresponding to each podAffinityTerm are intersected, i.e. all terms must be satisfied.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Pod anti affinity is a group of inter pod anti affinity scheduling rules.',
  })

export type IoK8sApiCoreV1PodAntiAffinity = z.infer<typeof IoK8sApiCoreV1PodAntiAffinitySchema>

export const IoK8sApiCoreV1AffinitySchema = z
  .object({
    nodeAffinity: IoK8sApiCoreV1NodeAffinitySchema.meta({
      description: 'nodeAffinity describes node affinity scheduling rules for the pod.',
    }).exactOptional(),
    podAffinity: IoK8sApiCoreV1PodAffinitySchema.meta({
      description:
        'podAffinity describes pod affinity scheduling rules (e.g. co-locate this pod in the same node, zone, etc. as some other pod(s)).',
    }).exactOptional(),
    podAntiAffinity: IoK8sApiCoreV1PodAntiAffinitySchema.meta({
      description:
        'podAntiAffinity describes pod anti-affinity scheduling rules (e.g. avoid putting this pod in the same node, zone, etc. as some other pod(s)).',
    }).exactOptional(),
  })
  .meta({ description: 'Affinity is a group of affinity scheduling rules.' })

export type IoK8sApiCoreV1Affinity = z.infer<typeof IoK8sApiCoreV1AffinitySchema>

export const IoK8sApiCoreV1ConfigMapKeySelectorSchema = z
  .object({
    key: z
      .string()
      .default('')
      .meta({
        description:
          "key is the key to select from the ConfigMap's Data field. Keys in the BinaryData field are not currently propagated to container env vars.",
      }),
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      })
      .exactOptional(),
    optional: z
      .boolean()
      .meta({ description: 'optional specifies whether the ConfigMap or its key must be defined' })
      .exactOptional(),
  })
  .meta({ description: 'Selects a key from a ConfigMap.' })

export type IoK8sApiCoreV1ConfigMapKeySelector = z.infer<
  typeof IoK8sApiCoreV1ConfigMapKeySelectorSchema
>

export const IoK8sApiCoreV1ObjectFieldSelectorSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'apiVersion is the version of the schema the FieldPath is written in terms of, defaults to "v1".',
      })
      .exactOptional(),
    fieldPath: z
      .string()
      .default('')
      .meta({
        description: 'fieldPath is the path of the field to select in the specified API version.',
      }),
  })
  .meta({ description: 'ObjectFieldSelector selects an APIVersioned field of an object.' })

export type IoK8sApiCoreV1ObjectFieldSelector = z.infer<
  typeof IoK8sApiCoreV1ObjectFieldSelectorSchema
>

export const IoK8sApiCoreV1FileKeySelectorSchema = z
  .object({
    key: z
      .string()
      .default('')
      .meta({
        description:
          "key is the key within the env file. An invalid key will prevent the pod from starting. The keys defined within a source may consist of any printable ASCII characters except '='. During Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters.",
      }),
    optional: z
      .boolean()
      .default(false)
      .meta({
        description:
          "optional specifies whether the file or its key must be defined. If the file or key does not exist, then the env var is not published. If optional is set to true and the specified key does not exist, the environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist, an error will be returned during Pod creation.",
      })
      .exactOptional(),
    path: z
      .string()
      .default('')
      .meta({
        description:
          "path is the path within the volume from which to select the file. Must be relative and may not contain the '..' path or start with '..'.",
      }),
    volumeName: z
      .string()
      .default('')
      .meta({ description: 'volumeName is the name of the volume mount containing the env file.' }),
  })
  .meta({ description: 'FileKeySelector selects a key of the env file.' })

export type IoK8sApiCoreV1FileKeySelector = z.infer<typeof IoK8sApiCoreV1FileKeySelectorSchema>

export const IoK8sApimachineryPkgApiResourceQuantitySchema = z
  .xor([z.string(), z.number()])
  .meta({
    description:
      'Quantity is a fixed-point representation of a number. It provides convenient marshaling/unmarshaling in JSON and YAML, in addition to String() and AsInt64() accessors.\n\nThe serialization format is:\n\n- `<quantity>`: `<signedNumber><suffix>`\n\n- `<digit>`: `0 | 1 | ... | 9`\n\n- `<digits>`: `<digit> | <digit><digits>`\n\n- `<number>`: `<digits> | <digits>.<digits> | <digits>. | .<digits>`\n\n- `<sign>`: `"+" | "-"`\n\n- `<signedNumber>`: `<number> | <sign><number>`\n\n- `<signedDigits>`: `<digits> | <sign><digits>`\n\n- `<suffix>`: `<binarySI> | <decimalExponent> | <decimalSI>`\n\n- `<binarySI>`: `Ki | Mi | Gi | Ti | Pi | Ei`\n\n- `<decimalSI>`: `n | u | m | "" | k | M | G | T | P | E`\n\n- `<decimalExponent>`: `"e" <signedDigits> | "E" <signedDigits>`\n\nNote that `<suffix>` may be empty, from the `""` case in `<decimalSI>`. For `<binarySI>`, 1024 = 1Ki but 1000 = 1k; I didn\'t choose the capitalization. See http://physics.nist.gov/cuu/Units/binary.html.\n\nA decimal quantity is not capped at 2^63-1 in magnitude, and no quantity is limited to three decimal places: "18446744073709551616" keeps its value, and "1.2345" keeps its precision (String reports it as "1234500u"). Parsing does cap a binarySI quantity, silently, at 2^63-1: "8Ei" parses as 2^63-1. Parsing keeps at most 29 significant digits, enough for any int64 value at nano precision, and rounds any precision beyond this away from zero. Parsing also preserves a value only down to nano, rounding a finer non-zero value away from zero, so "0.9n" becomes "1n". Parsing saturates the exponent to [-2147483647, 2147483647] after accounting for any digits after the decimal point, so "0.01e2147483649" keeps its value but "1e4294967297" parses as 1e2147483647. The int64 accessors round and may overflow on top of that: see Value, MilliValue and ScaledValue.\n\nWhen a Quantity is parsed from a string, it will remember the type of suffix it had, and will use the same type again when it is serialized.\n\nBefore serializing, Quantity will be put in "canonical form". This means that Exponent/suffix will be adjusted up or down (with a corresponding increase or decrease in Mantissa) such that:\n\n- No precision is lost\n\n- No fractional digits will be emitted\n\n- The exponent (or suffix) is as large as possible.\n\nThe sign will be omitted unless the number is negative.\n\nExamples:\n\n- 1.5 will be serialized as "1500m"\n\n- 1.5Gi will be serialized as "1536Mi"\n\nNote that the quantity will NEVER be internally represented by a floating point number. That is the whole point of this exercise.\n\nNon-canonical values will still parse as long as they are well formed, but will be re-emitted in their canonical form. (So always use canonical form, or don\'t diff.)\n\nThis format is intended to make it difficult to use these numbers without writing some sort of special handling code in the hopes that that will cause implementors to also use a fixed point implementation.',
  })

export type IoK8sApimachineryPkgApiResourceQuantity = z.infer<
  typeof IoK8sApimachineryPkgApiResourceQuantitySchema
>

export const IoK8sApiCoreV1ResourceFieldSelectorSchema = z
  .object({
    containerName: z
      .string()
      .meta({
        description:
          'containerName is the name of the container: required for volumes, optional for env vars',
      })
      .exactOptional(),
    divisor: IoK8sApimachineryPkgApiResourceQuantitySchema.meta({
      description:
        'divisor optionally indicates how the resource from the container should be scaled. If unset or 0, the resource is not scaled (divisor is treated as 1).',
    }).exactOptional(),
    resource: z.string().default('').meta({ description: 'resource is the resource to select' }),
  })
  .meta({
    description:
      'ResourceFieldSelector represents container resources (cpu, memory) and their output format',
  })

export type IoK8sApiCoreV1ResourceFieldSelector = z.infer<
  typeof IoK8sApiCoreV1ResourceFieldSelectorSchema
>

export const IoK8sApiCoreV1SecretKeySelectorSchema = z
  .object({
    key: z
      .string()
      .default('')
      .meta({
        description: 'key is the key of the secret to select from.  Must be a valid secret key.',
      }),
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      })
      .exactOptional(),
    optional: z
      .boolean()
      .meta({ description: 'optional specifies whether the Secret or its key must be defined' })
      .exactOptional(),
  })
  .meta({ description: 'SecretKeySelector selects a key of a Secret.' })

export type IoK8sApiCoreV1SecretKeySelector = z.infer<typeof IoK8sApiCoreV1SecretKeySelectorSchema>

export const IoK8sApiCoreV1EnvVarSourceSchema = z
  .object({
    configMapKeyRef: IoK8sApiCoreV1ConfigMapKeySelectorSchema.meta({
      description: 'configMapKeyRef selects a key of a ConfigMap.',
    }).exactOptional(),
    fieldRef: IoK8sApiCoreV1ObjectFieldSelectorSchema.meta({
      description:
        "fieldRef selects a field of the pod: supports metadata.name, metadata.namespace, `metadata.labels['<KEY>']`, `metadata.annotations['<KEY>']`, spec.nodeName, spec.serviceAccountName, status.hostIP, status.podIP, status.podIPs.",
    }).exactOptional(),
    fileKeyRef: IoK8sApiCoreV1FileKeySelectorSchema.meta({
      description:
        'fileKeyRef selects a key of the env file. Requires the EnvFiles feature gate to be enabled.',
    }).exactOptional(),
    resourceFieldRef: IoK8sApiCoreV1ResourceFieldSelectorSchema.meta({
      description:
        'resourceFieldRef selects a resource of the container: only resources limits and requests (limits.cpu, limits.memory, limits.ephemeral-storage, requests.cpu, requests.memory and requests.ephemeral-storage) are currently supported.',
    }).exactOptional(),
    secretKeyRef: IoK8sApiCoreV1SecretKeySelectorSchema.meta({
      description: "secretKeyRef selects a key of a secret in the pod's namespace",
    }).exactOptional(),
  })
  .meta({ description: 'EnvVarSource represents a source for the value of an EnvVar.' })

export type IoK8sApiCoreV1EnvVarSource = z.infer<typeof IoK8sApiCoreV1EnvVarSourceSchema>

export const IoK8sApiCoreV1EnvVarSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          "name is the name of the environment variable. May consist of any printable ASCII characters except '='.",
      }),
    value: z
      .string()
      .meta({
        description:
          'value is the value of the environment variable. Variable references $(VAR_NAME) are expanded using the previously defined environment variables in the container and any service environment variables. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Defaults to "".',
      })
      .exactOptional(),
    valueFrom: IoK8sApiCoreV1EnvVarSourceSchema.meta({
      description:
        "valueFrom is the source for the environment variable's value. Cannot be used if value is not empty.",
    }).exactOptional(),
  })
  .meta({ description: 'EnvVar represents an environment variable present in a Container.' })

export type IoK8sApiCoreV1EnvVar = z.infer<typeof IoK8sApiCoreV1EnvVarSchema>

export const IoK8sApiCoreV1ConfigMapEnvSourceSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      })
      .exactOptional(),
    optional: z
      .boolean()
      .meta({ description: 'optional specifies whether the ConfigMap must be defined' })
      .exactOptional(),
  })
  .meta({
    description:
      "ConfigMapEnvSource selects a ConfigMap to populate the environment variables with.\n\nThe contents of the target ConfigMap's Data field will represent the key-value pairs as environment variables. Keys in the BinaryData field are not currently propagated to container env vars.",
  })

export type IoK8sApiCoreV1ConfigMapEnvSource = z.infer<
  typeof IoK8sApiCoreV1ConfigMapEnvSourceSchema
>

export const IoK8sApiCoreV1SecretEnvSourceSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      })
      .exactOptional(),
    optional: z
      .boolean()
      .meta({ description: 'optional specifies whether the Secret must be defined' })
      .exactOptional(),
  })
  .meta({
    description:
      "SecretEnvSource selects a Secret to populate the environment variables with.\n\nThe contents of the target Secret's Data field will represent the key-value pairs as environment variables.",
  })

export type IoK8sApiCoreV1SecretEnvSource = z.infer<typeof IoK8sApiCoreV1SecretEnvSourceSchema>

export const IoK8sApiCoreV1EnvFromSourceSchema = z
  .object({
    configMapRef: IoK8sApiCoreV1ConfigMapEnvSourceSchema.meta({
      description: 'configMapRef is the ConfigMap to select from',
    }).exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          "prefix is the text to prepend to the name of each environment variable. May consist of any printable ASCII characters except '='.",
      })
      .exactOptional(),
    secretRef: IoK8sApiCoreV1SecretEnvSourceSchema.meta({
      description: 'secretRef is the Secret to select from',
    }).exactOptional(),
  })
  .meta({ description: 'EnvFromSource represents the source of a set of ConfigMaps or Secrets' })

export type IoK8sApiCoreV1EnvFromSource = z.infer<typeof IoK8sApiCoreV1EnvFromSourceSchema>

export const IoK8sApiCoreV1ExecActionSchema = z
  .object({
    command: z
      .array(z.string())
      .meta({
        description:
          "command is the command line to execute inside the container, the working directory for the command  is root ('/') in the container's filesystem. The command is simply exec'd, it is not run inside a shell, so traditional shell instructions ('|', etc) won't work. To use a shell, you need to explicitly call out to that shell. Exit status of 0 is treated as live/healthy and non-zero is unhealthy.",
      })
      .exactOptional(),
  })
  .meta({ description: 'ExecAction describes a "run in container" action.' })

export type IoK8sApiCoreV1ExecAction = z.infer<typeof IoK8sApiCoreV1ExecActionSchema>

export const IoK8sApiCoreV1HTTPHeaderSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name is the header field name. This will be canonicalized upon output, so case-variant names will be understood as the same header.',
      }),
    value: z.string().default('').meta({ description: 'value is the header field value' }),
  })
  .meta({ description: 'HTTPHeader describes a custom header to be used in HTTP probes' })

export type IoK8sApiCoreV1HTTPHeader = z.infer<typeof IoK8sApiCoreV1HTTPHeaderSchema>

export const IoK8sApimachineryPkgUtilIntstrIntOrStringSchema = z
  .xor([z.int(), z.string()])
  .meta({
    description:
      'IntOrString is a type that can hold an int32 or a string.  When used in JSON or YAML marshalling and unmarshalling, it produces or consumes the inner type.  This allows you to have, for example, a JSON field that can accept a name or number.',
  })

export type IoK8sApimachineryPkgUtilIntstrIntOrString = z.infer<
  typeof IoK8sApimachineryPkgUtilIntstrIntOrStringSchema
>

export const IoK8sApiCoreV1HTTPGetActionSchema = z
  .object({
    host: z
      .string()
      .meta({
        description:
          'host is the host name to connect to, defaults to the pod IP. You probably want to set "Host" in httpHeaders instead.',
      })
      .exactOptional(),
    httpHeaders: z
      .array(IoK8sApiCoreV1HTTPHeaderSchema)
      .meta({
        description:
          'httpHeaders are the custom headers to set in the request. HTTP allows repeated headers.',
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'path is the path to access on the HTTP server.' })
      .exactOptional(),
    port: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.meta({
      description:
        'port is the name or number of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.',
    }),
    protocol: z
      .string()
      .meta({
        description:
          'protocol selects the wire protocol for the probe connection. Nil defaults to HTTP/1.1.',
      })
      .exactOptional(),
    scheme: z
      .string()
      .meta({
        description: 'scheme is the scheme to use for connecting to the host. Defaults to HTTP.',
      })
      .exactOptional(),
  })
  .meta({ description: 'HTTPGetAction describes an action based on HTTP Get requests.' })

export type IoK8sApiCoreV1HTTPGetAction = z.infer<typeof IoK8sApiCoreV1HTTPGetActionSchema>

export const IoK8sApiCoreV1SleepActionSchema = z
  .object({
    seconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .default(0n)
      .meta({ description: 'seconds is the number of seconds to sleep.' }),
  })
  .meta({ description: 'SleepAction describes a "sleep" action.' })

export type IoK8sApiCoreV1SleepAction = z.infer<typeof IoK8sApiCoreV1SleepActionSchema>

export const IoK8sApiCoreV1TCPSocketActionSchema = z
  .object({
    host: z
      .string()
      .meta({
        description: 'host is the optional host name to connect to, defaults to the pod IP.',
      })
      .exactOptional(),
    port: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.meta({
      description:
        'port is the number or name of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.',
    }),
  })
  .meta({ description: 'TCPSocketAction describes an action based on opening a socket' })

export type IoK8sApiCoreV1TCPSocketAction = z.infer<typeof IoK8sApiCoreV1TCPSocketActionSchema>

export const IoK8sApiCoreV1LifecycleHandlerSchema = z
  .object({
    exec: IoK8sApiCoreV1ExecActionSchema.meta({
      description: 'exec specifies a command to execute in the container.',
    }).exactOptional(),
    httpGet: IoK8sApiCoreV1HTTPGetActionSchema.meta({
      description: 'httpGet specifies an HTTP GET request to perform.',
    }).exactOptional(),
    sleep: IoK8sApiCoreV1SleepActionSchema.meta({
      description: 'sleep represents a duration that the container should sleep.',
    }).exactOptional(),
    tcpSocket: IoK8sApiCoreV1TCPSocketActionSchema.meta({
      description:
        'tcpSocket is NOT supported as a LifecycleHandler and kept for backward compatibility. There is no validation of this field and lifecycle hooks will fail at runtime when it is specified. Deprecated.',
    }).exactOptional(),
  })
  .meta({
    description:
      'LifecycleHandler defines a specific action that should be taken in a lifecycle hook. One and only one of the fields, except TCPSocket must be specified.',
  })

export type IoK8sApiCoreV1LifecycleHandler = z.infer<typeof IoK8sApiCoreV1LifecycleHandlerSchema>

export const IoK8sApiCoreV1LifecycleSchema = z
  .object({
    postStart: IoK8sApiCoreV1LifecycleHandlerSchema.meta({
      description:
        'postStart is called immediately after a container is created. If the handler fails, the container is terminated and restarted according to its restart policy. Other management of the container blocks until the hook completes. More info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks',
    }).exactOptional(),
    preStop: IoK8sApiCoreV1LifecycleHandlerSchema.meta({
      description:
        "preStop is called immediately before a container is terminated due to an API request or management event such as liveness/startup probe failure, preemption, resource contention, etc. The handler is not called if the container crashes or exits. The Pod's termination grace period countdown begins before the PreStop hook is executed. Regardless of the outcome of the handler, the container will eventually terminate within the Pod's termination grace period (unless delayed by finalizers). Other management of the container blocks until the hook completes or until the termination grace period is reached. More info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks",
    }).exactOptional(),
    stopSignal: z
      .string()
      .meta({
        description:
          'stopSignal defines which signal will be sent to a container when it is being stopped. If not specified, the default is defined by the container runtime in use. StopSignal can only be set for Pods with a non-empty .spec.os.name',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Lifecycle describes actions that the management system should take in response to container lifecycle events. For the PostStart and PreStop lifecycle handlers, management of the container blocks until the action is complete, unless the container process fails, in which case the handler is aborted.',
  })

export type IoK8sApiCoreV1Lifecycle = z.infer<typeof IoK8sApiCoreV1LifecycleSchema>

export const IoK8sApiCoreV1GRPCActionSchema = z
  .object({
    mode: z
      .string()
      .meta({
        description:
          'mode specifies the connection mode for the gRPC health probe. Set to "TLS" to use TLS without certificate verification. Set to "Plaintext" to use a plaintext (insecure) connection explicitly. If not specified, the probe uses a plaintext (insecure) connection.',
      })
      .exactOptional(),
    port: z
      .int32()
      .default(0)
      .meta({
        description:
          'port is the number of the gRPC service. Number must be in the range 1 to 65535.',
      }),
    service: z
      .string()
      .default('')
      .meta({
        description:
          'service is the name of the service to place in the gRPC HealthCheckRequest (see https://github.com/grpc/grpc/blob/master/doc/health-checking.md).\n\nIf this is not specified, the default behavior is defined by gRPC.',
      })
      .exactOptional(),
  })
  .meta({ description: 'GRPCAction specifies an action involving a GRPC service.' })

export type IoK8sApiCoreV1GRPCAction = z.infer<typeof IoK8sApiCoreV1GRPCActionSchema>

export const IoK8sApiCoreV1ProbeSchema = z
  .object({
    exec: IoK8sApiCoreV1ExecActionSchema.meta({
      description: 'exec specifies a command to execute in the container.',
    }).exactOptional(),
    failureThreshold: z
      .int32()
      .meta({
        description:
          'failureThreshold is the minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1.',
      })
      .exactOptional(),
    grpc: IoK8sApiCoreV1GRPCActionSchema.meta({
      description: 'grpc specifies a GRPC HealthCheckRequest.',
    }).exactOptional(),
    httpGet: IoK8sApiCoreV1HTTPGetActionSchema.meta({
      description: 'httpGet specifies an HTTP GET request to perform.',
    }).exactOptional(),
    initialDelaySeconds: z
      .int32()
      .meta({
        description:
          'initialDelaySeconds is the number of seconds after the container has started before liveness probes are initiated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
      })
      .exactOptional(),
    periodSeconds: z
      .int32()
      .meta({
        description:
          'periodSeconds is how often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1.',
      })
      .exactOptional(),
    successThreshold: z
      .int32()
      .meta({
        description:
          'successThreshold is the minimum consecutive successes for the probe to be considered successful after having failed. Defaults to 1. Must be 1 for liveness and startup. Minimum value is 1.',
      })
      .exactOptional(),
    tcpSocket: IoK8sApiCoreV1TCPSocketActionSchema.meta({
      description: 'tcpSocket specifies a connection to a TCP port.',
    }).exactOptional(),
    terminationGracePeriodSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "terminationGracePeriodSeconds is the optional duration in seconds the pod needs to terminate gracefully upon probe failure. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. If this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this value overrides the value provided by the pod spec. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). This is a beta field and requires enabling ProbeTerminationGracePeriod feature gate. Minimum value is 1. spec.terminationGracePeriodSeconds is used if unset.",
      })
      .exactOptional(),
    timeoutSeconds: z
      .int32()
      .meta({
        description:
          'timeoutSeconds is the number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Probe describes a health check to be performed against a container to determine whether it is alive or ready to receive traffic.',
  })

export type IoK8sApiCoreV1Probe = z.infer<typeof IoK8sApiCoreV1ProbeSchema>

export const IoK8sApiCoreV1ContainerPortSchema = z
  .object({
    containerPort: z
      .int32()
      .default(0)
      .meta({
        description:
          "containerPort is the number of port to expose on the pod's IP address. This must be a valid port number, 0 < x < 65536.",
      }),
    hostIP: z
      .string()
      .meta({ description: 'hostIP is the host IP to bind the external port to.' })
      .exactOptional(),
    hostPort: z
      .int32()
      .meta({
        description:
          'hostPort is the number of port to expose on the host. If specified, this must be a valid port number, 0 < x < 65536. If HostNetwork is specified, this must match ContainerPort. Most containers do not need this.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'name is the name of the port. If specified, this must be an IANA_SVC_NAME and unique within the pod. Each named port in a pod must have a unique name. Name for the port that can be referred to by services.',
      })
      .exactOptional(),
    protocol: z
      .string()
      .default('TCP')
      .meta({
        description:
          'protocol is the protocol for port. Must be UDP, TCP, or SCTP. Defaults to "TCP".',
      })
      .exactOptional(),
  })
  .meta({ description: 'ContainerPort represents a network port in a single container.' })

export type IoK8sApiCoreV1ContainerPort = z.infer<typeof IoK8sApiCoreV1ContainerPortSchema>

export const IoK8sApiCoreV1ContainerResizePolicySchema = z
  .object({
    resourceName: z
      .string()
      .default('')
      .meta({
        description:
          'resourceName is the name of the resource to which this resource resize policy applies. Supported values: cpu, memory.',
      }),
    restartPolicy: z
      .string()
      .default('')
      .meta({
        description:
          'restartPolicy is the restart policy to apply when specified resource is resized. If not specified, it defaults to NotRequired.',
      }),
  })
  .meta({
    description: 'ContainerResizePolicy represents resource resize policy for the container.',
  })

export type IoK8sApiCoreV1ContainerResizePolicy = z.infer<
  typeof IoK8sApiCoreV1ContainerResizePolicySchema
>

export const IoK8sApiCoreV1ResourceClaimSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name must match the name of one entry in pod.spec.resourceClaims of the Pod where this field is used. It makes that resource available inside a container.',
      }),
    request: z
      .string()
      .meta({
        description:
          'request is the name chosen for a request in the referenced claim. If empty, everything from the claim is made available, otherwise only the result of this request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ResourceClaim references one entry in PodSpec.ResourceClaims.' })

export type IoK8sApiCoreV1ResourceClaim = z.infer<typeof IoK8sApiCoreV1ResourceClaimSchema>

export const IoK8sApiCoreV1ResourceRequirementsSchema = z
  .object({
    claims: z
      .array(IoK8sApiCoreV1ResourceClaimSchema)
      .meta({
        description:
          'claims lists the names of resources, defined in spec.resourceClaims, that are used by this container.\n\nThis field is immutable. It can only be set for containers.',
      })
      .exactOptional(),
    limits: z
      .record(z.string(), IoK8sApimachineryPkgApiResourceQuantitySchema)
      .meta({
        description:
          'limits describes the maximum amount of compute resources allowed. For kubelet cgroup enforcement: - cpu and memory: a limit of 0 is treated the same as an unspecified limit. If\n  neither the container nor the pod specifies a limit, the resource is not limited.\n- hugepages: an unspecified limit is treated the same as a limit of 0. More details: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      })
      .exactOptional(),
    requests: z
      .record(z.string(), IoK8sApimachineryPkgApiResourceQuantitySchema)
      .meta({
        description:
          'requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. Requests cannot exceed Limits. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      })
      .exactOptional(),
  })
  .meta({ description: 'ResourceRequirements describes the compute resource requirements.' })

export type IoK8sApiCoreV1ResourceRequirements = z.infer<
  typeof IoK8sApiCoreV1ResourceRequirementsSchema
>

export const IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema = z
  .object({
    operator: z
      .string()
      .meta({
        description:
          'operator represents the relationship between the container exit code(s) and the specified values. Possible values are: - In: the requirement is satisfied if the container exit code is in the\n  set of specified values.\n- NotIn: the requirement is satisfied if the container exit code is\n  not in the set of specified values.',
      }),
    values: z
      .array(z.int32())
      .meta({
        description:
          'values specifies the set of values to check for container exit codes. At most 255 elements are allowed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ContainerRestartRuleOnExitCodes describes the condition for handling an exited container based on its exit codes.',
  })

export type IoK8sApiCoreV1ContainerRestartRuleOnExitCodes = z.infer<
  typeof IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema
>

export const IoK8sApiCoreV1ContainerRestartRuleSchema = z
  .object({
    action: z
      .string()
      .meta({
        description:
          'action specifies the action taken on a container exit if the requirements are satisfied. The only possible value is "Restart" to restart the container.',
      }),
    exitCodes: IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema.meta({
      description: 'exitCodes represents the exit codes to check on container exits.',
    }).exactOptional(),
  })
  .meta({ description: 'ContainerRestartRule describes how a container exit is handled.' })

export type IoK8sApiCoreV1ContainerRestartRule = z.infer<
  typeof IoK8sApiCoreV1ContainerRestartRuleSchema
>

export const IoK8sApiCoreV1AppArmorProfileSchema = z
  .object({
    localhostProfile: z
      .string()
      .meta({
        description:
          'localhostProfile indicates a profile loaded on the node that should be used. The profile must be preconfigured on the node to work. Must match the loaded name of the profile. Must be set if and only if type is "Localhost".',
      })
      .exactOptional(),
    type: z
      .string()
      .default('')
      .meta({
        description:
          "type indicates which kind of AppArmor profile will be applied. Valid options are:\n  Localhost - a profile pre-loaded on the node.\n  RuntimeDefault - the container runtime's default profile.\n  Unconfined - no AppArmor enforcement.",
      }),
  })
  .meta({ description: "AppArmorProfile defines a pod or container's AppArmor settings." })

export type IoK8sApiCoreV1AppArmorProfile = z.infer<typeof IoK8sApiCoreV1AppArmorProfileSchema>

export const IoK8sApiCoreV1CapabilitiesSchema = z
  .object({
    add: z
      .array(z.string())
      .meta({ description: 'add lists the capabilities to add to the container.' })
      .exactOptional(),
    drop: z
      .array(z.string())
      .meta({ description: 'drop lists the capabilities to remove from the container.' })
      .exactOptional(),
  })
  .meta({ description: 'Adds and removes POSIX capabilities from running containers.' })

export type IoK8sApiCoreV1Capabilities = z.infer<typeof IoK8sApiCoreV1CapabilitiesSchema>

export const IoK8sApiCoreV1CgroupOptionsSchema = z
  .object({
    mountMode: z
      .string()
      .meta({
        description:
          'mountMode controls how the cgroup filesystem is mounted in the container. Valid values are "ReadOnly" and "ReadWrite". If not specified, the container runtime\'s default mount mode is used. The kubelet refuses to create a container with an unrecognized value. "ReadOnly" cannot be set when the container\'s privileged field is true. "ReadWrite" cannot be set when spec.hostNetwork is true and spec.hostUsers is false.',
      })
      .exactOptional(),
  })
  .meta({ description: 'CgroupOptions defines options for cgroup filesystem access.' })

export type IoK8sApiCoreV1CgroupOptions = z.infer<typeof IoK8sApiCoreV1CgroupOptionsSchema>

export const IoK8sApiCoreV1SELinuxOptionsSchema = z
  .object({
    level: z
      .string()
      .meta({ description: 'level is SELinux level label that applies to the container.' })
      .exactOptional(),
    role: z
      .string()
      .meta({ description: 'role is a SELinux role label that applies to the container.' })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'type is a SELinux type label that applies to the container.' })
      .exactOptional(),
    user: z
      .string()
      .meta({ description: 'user is a SELinux user label that applies to the container.' })
      .exactOptional(),
  })
  .meta({ description: 'SELinuxOptions are the labels to be applied to the container' })

export type IoK8sApiCoreV1SELinuxOptions = z.infer<typeof IoK8sApiCoreV1SELinuxOptionsSchema>

export const IoK8sApiCoreV1SecurityProfileOCIBaseSchema = z
  .object({
    localhostProfile: z
      .string()
      .meta({
        description:
          'localhostProfile indicates a base profile defined in a file on the node should be used. The profile must be preconfigured on the node to work. Must be a non-empty descending path, relative to the kubelet\'s configured seccomp profile location, of at most 4096 characters. Must be set if type is "Localhost". Must NOT be set for any other type.',
      })
      .exactOptional(),
    type: z
      .string()
      .default('')
      .meta({
        description:
          'type indicates which kind of base profile will be applied. Valid options are:\n\nLocalhost - a profile defined in a file on the node should be used. RuntimeDefault - the container runtime default profile should be used.',
      }),
  })
  .meta({
    description: 'SecurityProfileOCIBase specifies the base profile of an OCI security profile.',
  })

export type IoK8sApiCoreV1SecurityProfileOCIBase = z.infer<
  typeof IoK8sApiCoreV1SecurityProfileOCIBaseSchema
>

export const IoK8sApiCoreV1SecurityProfileOCISchema = z
  .object({
    baseProfile: IoK8sApiCoreV1SecurityProfileOCIBaseSchema.meta({
      description:
        'baseProfile optionally specifies the base profile that the container runtime merges with the OCI profile. The effective profile permits an operation only if both permit it. When omitted, the container runtime default profile is the base; a Localhost base profile takes its place.',
    }).exactOptional(),
    ref: z
      .string()
      .default('')
      .meta({
        description:
          'ref is the OCI reference of the profile. It must be a digest-pinned reference in canonical form, registry/repository@<algorithm>:<digest>, with the registry spelled out (for example docker.io/library/profile, not profile or docker.io/profile). Tags are rejected. The digest algorithm must be sha256, sha384, or sha512. The maximum length is 1024 characters. Pull secrets are assembled in the same way as for the container image by looking up node credentials, service account image pull secrets, and pod spec image pull secrets.',
      }),
  })
  .meta({
    description:
      'SecurityProfileOCI references a security profile stored as an artifact in an OCI registry, with an optional base profile.',
  })

export type IoK8sApiCoreV1SecurityProfileOCI = z.infer<
  typeof IoK8sApiCoreV1SecurityProfileOCISchema
>

export const IoK8sApiCoreV1SeccompProfileSchema = z
  .object({
    localhostProfile: z
      .string()
      .meta({
        description:
          'localhostProfile indicates a profile defined in a file on the node should be used. The profile must be preconfigured on the node to work. Must be a descending path, relative to the kubelet\'s configured seccomp profile location. Must be set if type is "Localhost". Must NOT be set for any other type.',
      })
      .exactOptional(),
    oci: IoK8sApiCoreV1SecurityProfileOCISchema.meta({
      description:
        'oci specifies a seccomp profile stored as an artifact in an OCI registry. The container runtime merges the profile with a base profile, so the effective profile permits an operation only if both permit it. Must be set if type is "OCI". Must NOT be set for any other type. This is an alpha field and requires enabling the SecurityProfileOCI feature gate.',
    }).exactOptional(),
    type: z
      .string()
      .default('')
      .meta({
        description:
          'type indicates which kind of seccomp profile will be applied. Valid options are:\n\nLocalhost - a profile defined in a file on the node should be used. RuntimeDefault - the container runtime default profile should be used. Unconfined - no profile should be applied. OCI - a profile pulled from an OCI registry should be used, merged with a base profile (see oci.baseProfile). Privileged containers cannot use it, whether it is set on the container or inherited from the pod. This is an alpha value and requires enabling the SecurityProfileOCI feature gate.',
      }),
  })
  .meta({
    description:
      "SeccompProfile defines a pod/container's seccomp profile settings. Only one profile source may be set.",
  })

export type IoK8sApiCoreV1SeccompProfile = z.infer<typeof IoK8sApiCoreV1SeccompProfileSchema>

export const IoK8sApiCoreV1WindowsSecurityContextOptionsSchema = z
  .object({
    gmsaCredentialSpec: z
      .string()
      .meta({
        description:
          'gmsaCredentialSpec is where the GMSA admission webhook (https://github.com/kubernetes-sigs/windows-gmsa) inlines the contents of the GMSA credential spec named by the GMSACredentialSpecName field.',
      })
      .exactOptional(),
    gmsaCredentialSpecName: z
      .string()
      .meta({
        description: 'gmsaCredentialSpecName is the name of the GMSA credential spec to use.',
      })
      .exactOptional(),
    hostProcess: z
      .boolean()
      .meta({
        description:
          "hostProcess determines if a container should be run as a 'Host Process' container. All of a Pod's containers must have the same effective HostProcess value (it is not allowed to have a mix of HostProcess containers and non-HostProcess containers). In addition, if HostProcess is true then HostNetwork must also be set to true.",
      })
      .exactOptional(),
    runAsUserName: z
      .string()
      .meta({
        description:
          'runAsUserName is the UserName in Windows to run the entrypoint of the container process. Defaults to the user specified in image metadata if unspecified. May also be set in PodSecurityContext. If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'WindowsSecurityContextOptions contain Windows-specific options and credentials.',
  })

export type IoK8sApiCoreV1WindowsSecurityContextOptions = z.infer<
  typeof IoK8sApiCoreV1WindowsSecurityContextOptionsSchema
>

export const IoK8sApiCoreV1SecurityContextSchema = z
  .object({
    allowPrivilegeEscalation: z
      .boolean()
      .meta({
        description:
          'allowPrivilegeEscalation controls whether a process can gain more privileges than its parent process. This bool directly controls if the no_new_privs flag will be set on the container process. AllowPrivilegeEscalation is true always when the container is: 1) run as Privileged 2) has CAP_SYS_ADMIN Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    appArmorProfile: IoK8sApiCoreV1AppArmorProfileSchema.meta({
      description:
        "appArmorProfile is the AppArmor options to use by this container. If set, this profile overrides the pod's appArmorProfile. Note that this field cannot be set when spec.os.name is windows.",
    }).exactOptional(),
    capabilities: IoK8sApiCoreV1CapabilitiesSchema.meta({
      description:
        'capabilities is the capabilities to add/drop when running containers. Defaults to the default set of capabilities granted by the container runtime. Note that this field cannot be set when spec.os.name is windows.',
    }).exactOptional(),
    cgroupOptions: IoK8sApiCoreV1CgroupOptionsSchema.meta({
      description:
        'cgroupOptions holds the cgroup options for this container. If mountMode is specified, the scheduler only places the pod on a node whose status.declaredFeatures includes CgroupOptions. (Alpha) This field requires the CgroupOptions feature gate to be enabled. This field cannot be set for ephemeral containers or when spec.os.name is windows.',
    }).exactOptional(),
    privileged: z
      .boolean()
      .meta({
        description:
          'privileged indicates whether to run container in privileged mode. Processes in privileged containers are essentially equivalent to root on the host. Defaults to false. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    procMount: z
      .string()
      .meta({
        description:
          'procMount denotes the type of proc mount to use for the containers. The default value is Default which uses the container runtime defaults for readonly paths and masked paths. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    readOnlyRootFilesystem: z
      .boolean()
      .meta({
        description:
          'readOnlyRootFilesystem indicates whether this container has a read-only root filesystem. Default is false. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    runAsGroup: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'runAsGroup is the GID to run the entrypoint of the container process. Uses runtime default if unset. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    runAsNonRoot: z
      .boolean()
      .meta({
        description:
          'runAsNonRoot indicates that the container must run as a non-root user. If true, the Kubelet will validate the image at runtime to ensure that it does not run as UID 0 (root) and fail to start the container if it does. If unset or false, no such validation will be performed. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
      })
      .exactOptional(),
    runAsUser: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'runAsUser is the UID to run the entrypoint of the container process. Defaults to user specified in image metadata if unspecified. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    seLinuxOptions: IoK8sApiCoreV1SELinuxOptionsSchema.meta({
      description:
        'seLinuxOptions is the SELinux context to be applied to the container. If unspecified, the container runtime will allocate a random SELinux context for each container.  May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is windows.',
    }).exactOptional(),
    seccompProfile: IoK8sApiCoreV1SeccompProfileSchema.meta({
      description:
        'seccompProfile is the seccomp options to use by this container. If seccomp options are provided at both the pod & container level, the container options override the pod options. Note that this field cannot be set when spec.os.name is windows.',
    }).exactOptional(),
    windowsOptions: IoK8sApiCoreV1WindowsSecurityContextOptionsSchema.meta({
      description:
        'windowsOptions is the Windows specific settings applied to all containers. If unspecified, the options from the PodSecurityContext will be used. If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is linux.',
    }).exactOptional(),
  })
  .meta({
    description:
      'SecurityContext holds security configuration that will be applied to a container. Some fields are present in both SecurityContext and PodSecurityContext.  When both are set, the values in SecurityContext take precedence.',
  })

export type IoK8sApiCoreV1SecurityContext = z.infer<typeof IoK8sApiCoreV1SecurityContextSchema>

export const IoK8sApiCoreV1VolumeDeviceSchema = z
  .object({
    devicePath: z
      .string()
      .default('')
      .meta({
        description:
          'devicePath is the path inside of the container that the device will be mapped to.',
      }),
    name: z
      .string()
      .default('')
      .meta({ description: 'name must match the name of a persistentVolumeClaim in the pod' }),
  })
  .meta({
    description: 'volumeDevice describes a mapping of a raw block device within a container.',
  })

export type IoK8sApiCoreV1VolumeDevice = z.infer<typeof IoK8sApiCoreV1VolumeDeviceSchema>

export const IoK8sApiCoreV1VolumeMountSchema = z
  .object({
    bindMountOptions: z
      .array(z.string())
      .meta({
        description:
          'bindMountOptions is the list of additional bind mount options to apply when mounting this volume into the container. Allowed values are noexec, nodev, and nosuid. These are Linux mount options and have no effect on Windows nodes. This field is not supported with image volumes. This is an alpha field and requires enabling the VolumeBindMountOptions feature gate.',
      })
      .exactOptional(),
    mountPath: z
      .string()
      .default('')
      .meta({
        description:
          'mountPath is the path within the container at which the volume should be mounted.',
      }),
    mountPropagation: z
      .string()
      .meta({
        description:
          'mountPropagation determines how mounts are propagated from the host to container and the other way around. When not set, MountPropagationNone is used. This field is beta in 1.10. When RecursiveReadOnly is set to IfPossible or to Enabled, MountPropagation must be None or unspecified (which defaults to None).',
      })
      .exactOptional(),
    name: z.string().default('').meta({ description: 'name must match the Name of a Volume.' }),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly mounted read-only if true, read-write otherwise (false or unspecified). Defaults to false.',
      })
      .exactOptional(),
    recursiveReadOnly: z
      .string()
      .meta({
        description:
          'recursiveReadOnly specifies whether read-only mounts should be handled recursively.\n\nIf ReadOnly is false, this field has no meaning and must be unspecified.\n\nIf ReadOnly is true, and this field is set to Disabled, the mount is not made recursively read-only.  If this field is set to IfPossible, the mount is made recursively read-only, if it is supported by the container runtime.  If this field is set to Enabled, the mount is made recursively read-only if it is supported by the container runtime, otherwise the pod will not be started and an error will be generated to indicate the reason.\n\nIf this field is set to IfPossible or Enabled, MountPropagation must be set to None (or be unspecified, which defaults to None).\n\nIf this field is not specified, it is treated as an equivalent of Disabled.',
      })
      .exactOptional(),
    subPath: z
      .string()
      .meta({
        description:
          'subPath is the path within the volume from which the container\'s volume should be mounted. Defaults to "" (volume\'s root).',
      })
      .exactOptional(),
    subPathExpr: z
      .string()
      .meta({
        description:
          "subPathExpr is the expanded path within the volume from which the container's volume should be mounted. Behaves similarly to SubPath but environment variable references $(VAR_NAME) are expanded using the container's environment. Defaults to \"\" (volume's root). SubPathExpr and SubPath are mutually exclusive.",
      })
      .exactOptional(),
  })
  .meta({ description: 'VolumeMount describes a mounting of a Volume within a container.' })

export type IoK8sApiCoreV1VolumeMount = z.infer<typeof IoK8sApiCoreV1VolumeMountSchema>

export const IoK8sApiCoreV1ContainerSchema = z
  .object({
    args: z
      .array(z.string())
      .meta({
        description:
          'args are the arguments to the entrypoint. The container image\'s CMD is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      })
      .exactOptional(),
    command: z
      .array(z.string())
      .meta({
        description:
          'command is the entrypoint array. Not executed within a shell. The container image\'s ENTRYPOINT is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      })
      .exactOptional(),
    env: z
      .array(IoK8sApiCoreV1EnvVarSchema)
      .meta({
        description:
          'env is the list of environment variables to set in the container. Cannot be updated.',
      })
      .exactOptional(),
    envFrom: z
      .array(IoK8sApiCoreV1EnvFromSourceSchema)
      .meta({
        description:
          "envFrom is the list of sources to populate environment variables in the container. The keys defined within a source may consist of any printable ASCII characters except '='. When a key exists in multiple sources, the value associated with the last source will take precedence. Values defined by an Env with a duplicate key will take precedence. Cannot be updated.",
      })
      .exactOptional(),
    hostCgroupNamespace: z
      .boolean()
      .meta({
        description:
          "hostCgroupNamespace specifies whether the container uses the host's cgroup namespace. If true, the container shares the cgroup namespace with the host, so cgroups other than the container's own cgroup are visible to the container. If false, a new cgroup namespace rooted at the container's own cgroup is created for the container. If unset, the container runtime selects the behavior. Must not be set to true when the pod uses user namespaces (spec.hostUsers is false). Must not be set to true with securityContext.cgroupOptions.mountMode set to ReadWrite, unless securityContext.privileged is true. Must not be set when spec.os.name is windows. The runtime handler must support cgroup namespaces, otherwise the container will fail to start. Cannot be updated.",
      })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'image is the container image name. More info: https://kubernetes.io/docs/concepts/containers/images This field is optional to allow higher level config management to default or override container images in workload controllers like Deployments and StatefulSets.',
      })
      .exactOptional(),
    imagePullPolicy: z
      .string()
      .meta({
        description:
          'imagePullPolicy is the image pull policy. One of Always, Never, IfNotPresent. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise. Cannot be updated. More info: https://kubernetes.io/docs/concepts/containers/images#updating-images',
      })
      .exactOptional(),
    lifecycle: IoK8sApiCoreV1LifecycleSchema.meta({
      description:
        'lifecycle are the actions that the management system should take in response to container lifecycle events. Cannot be updated.',
    }).exactOptional(),
    livenessProbe: IoK8sApiCoreV1ProbeSchema.meta({
      description:
        'livenessProbe is the periodic probe of container liveness. Container will be restarted if the probe fails. Cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
    }).exactOptional(),
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the container specified as a DNS_LABEL. Each container in a pod must have a unique name (DNS_LABEL). Cannot be updated.',
      }),
    ports: z
      .array(IoK8sApiCoreV1ContainerPortSchema)
      .meta({
        description:
          'ports is the list of ports to expose from the container. Not specifying a port here DOES NOT prevent that port from being exposed. Any port which is listening on the default "0.0.0.0" address inside a container will be accessible from the network. Modifying this array with strategic merge patch may corrupt the data. For more information See https://github.com/kubernetes/kubernetes/issues/108255. Cannot be updated.',
      })
      .exactOptional(),
    readinessProbe: IoK8sApiCoreV1ProbeSchema.meta({
      description:
        'readinessProbe is the periodic probe of container service readiness. Container will be removed from service endpoints if the probe fails. Cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
    }).exactOptional(),
    resizePolicy: z
      .array(IoK8sApiCoreV1ContainerResizePolicySchema)
      .meta({
        description:
          'resizePolicy is the resize policy for the container. This field cannot be set on ephemeral containers.',
      })
      .exactOptional(),
    resources: IoK8sApiCoreV1ResourceRequirementsSchema.default({})
      .meta({
        description:
          'resources is the compute Resources required by this container. Cannot be updated. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      })
      .exactOptional(),
    restartPolicy: z
      .string()
      .meta({
        description:
          'restartPolicy defines the restart behavior of individual containers in a pod. This overrides the pod-level restart policy. When this field is not specified, the restart behavior is defined by the Pod\'s restart policy and the container type. Additionally, setting the RestartPolicy as "Always" for the init container will have the following effect: this init container will be continually restarted on exit until all regular containers have terminated. Once all regular containers have completed, all init containers with restartPolicy "Always" will be shut down. This lifecycle differs from normal init containers and is often referred to as a "sidecar" container. Although this init container still starts in the init container sequence, it does not wait for the container to complete before proceeding to the next init container. Instead, the next init container starts immediately after this init container is started, or after any startupProbe has successfully completed.',
      })
      .exactOptional(),
    restartPolicyRules: z
      .array(IoK8sApiCoreV1ContainerRestartRuleSchema)
      .meta({
        description:
          "restartPolicyRules represents a list of rules to be checked to determine if the container should be restarted on exit. The rules are evaluated in order. Once a rule matches a container exit condition, the remaining rules are ignored. If no rule matches the container exit condition, the Container-level restart policy determines the whether the container is restarted or not. Constraints on the rules: - At most 20 rules are allowed. - Rules can have the same action. - Identical rules are not forbidden in validations. When rules are specified, container MUST set RestartPolicy explicitly even it if matches the Pod's RestartPolicy.",
      })
      .exactOptional(),
    securityContext: IoK8sApiCoreV1SecurityContextSchema.meta({
      description:
        'securityContext defines the security options the container should be run with. If set, the fields of SecurityContext override the equivalent fields of PodSecurityContext. More info: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/',
    }).exactOptional(),
    startupProbe: IoK8sApiCoreV1ProbeSchema.meta({
      description:
        "startupProbe indicates that the Pod has successfully initialized. If specified, no other probes are executed until this completes successfully. If this probe fails, the Pod will be restarted, just as if the livenessProbe failed. This can be used to provide different probe parameters at the beginning of a Pod's lifecycle, when it might take a long time to load data or warm a cache, than during steady-state operation. This cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes",
    }).exactOptional(),
    stdin: z
      .boolean()
      .meta({
        description:
          'stdin indicates whether this container should allocate a buffer for stdin in the container runtime. If this is not set, reads from stdin in the container will always result in EOF. Default is false.',
      })
      .exactOptional(),
    stdinOnce: z
      .boolean()
      .meta({
        description:
          'stdinOnce indicates whether the container runtime should close the stdin channel after it has been opened by a single attach. When stdin is true the stdin stream will remain open across multiple attach sessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the first client attaches to stdin, and then remains open and accepts data until the client disconnects, at which time stdin is closed and remains closed until the container is restarted. If this flag is false, a container processes that reads from stdin will never receive an EOF. Default is false',
      })
      .exactOptional(),
    terminationMessagePath: z
      .string()
      .meta({
        description:
          "terminationMessagePath is the optional path at which the file to which the container's termination message will be written is mounted into the container's filesystem. Message written is intended to be brief final status, such as an assertion failure message. Will be truncated by the node if greater than 4096 bytes. The total message length across all containers will be limited to 12kb. Defaults to /dev/termination-log. Cannot be updated.",
      })
      .exactOptional(),
    terminationMessagePolicy: z
      .string()
      .meta({
        description:
          'terminationMessagePolicy indicates how the termination message should be populated. File will use the contents of terminationMessagePath to populate the container status message on both success and failure. FallbackToLogsOnError will use the last chunk of container log output if the termination message file is empty and the container exited with an error. The log output is limited to 2048 bytes or 80 lines, whichever is smaller. Defaults to File. Cannot be updated.',
      })
      .exactOptional(),
    tty: z
      .boolean()
      .meta({
        description:
          "tty indicates whether this container should allocate a TTY for itself, also requires 'stdin' to be true. Default is false.",
      })
      .exactOptional(),
    volumeDevices: z
      .array(IoK8sApiCoreV1VolumeDeviceSchema)
      .meta({
        description: 'volumeDevices is the list of block devices to be used by the container.',
      })
      .exactOptional(),
    volumeMounts: z
      .array(IoK8sApiCoreV1VolumeMountSchema)
      .meta({
        description:
          "volumeMounts are the pod volumes to mount into the container's filesystem. Cannot be updated.",
      })
      .exactOptional(),
    workingDir: z
      .string()
      .meta({
        description:
          "workingDir is the Container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image. Cannot be updated.",
      })
      .exactOptional(),
  })
  .meta({ description: 'A single application container that you want to run within a pod.' })

export type IoK8sApiCoreV1Container = z.infer<typeof IoK8sApiCoreV1ContainerSchema>

export const IoK8sApiCoreV1PodDNSConfigOptionSchema = z
  .object({
    name: z
      .string()
      .meta({ description: "name is this DNS resolver option's name. Required." })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: "value is this DNS resolver option's value." })
      .exactOptional(),
  })
  .meta({ description: 'PodDNSConfigOption defines DNS resolver options of a pod.' })

export type IoK8sApiCoreV1PodDNSConfigOption = z.infer<
  typeof IoK8sApiCoreV1PodDNSConfigOptionSchema
>

export const IoK8sApiCoreV1PodDNSConfigSchema = z
  .object({
    nameservers: z
      .array(z.string())
      .meta({
        description:
          'nameservers is a list of DNS name server IP addresses. This will be appended to the base nameservers generated from DNSPolicy. Duplicated nameservers will be removed.',
      })
      .exactOptional(),
    options: z
      .array(IoK8sApiCoreV1PodDNSConfigOptionSchema)
      .meta({
        description:
          'options is a list of DNS resolver options. This will be merged with the base options generated from DNSPolicy. Duplicated entries will be removed. Resolution options given in Options will override those that appear in the base DNSPolicy.',
      })
      .exactOptional(),
    searches: z
      .array(z.string())
      .meta({
        description:
          'searches is a list of DNS search domains for host-name lookup. This will be appended to the base search paths generated from DNSPolicy. Duplicated search paths will be removed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'PodDNSConfig defines the DNS parameters of a pod in addition to those generated from DNSPolicy.',
  })

export type IoK8sApiCoreV1PodDNSConfig = z.infer<typeof IoK8sApiCoreV1PodDNSConfigSchema>

export const IoK8sApiCoreV1EphemeralContainerSchema = z
  .object({
    args: z
      .array(z.string())
      .meta({
        description:
          'args are the arguments to the entrypoint. The image\'s CMD is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      })
      .exactOptional(),
    command: z
      .array(z.string())
      .meta({
        description:
          'command is the entrypoint array. Not executed within a shell. The image\'s ENTRYPOINT is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      })
      .exactOptional(),
    env: z
      .array(IoK8sApiCoreV1EnvVarSchema)
      .meta({
        description:
          'env is the list of environment variables to set in the container. Cannot be updated.',
      })
      .exactOptional(),
    envFrom: z
      .array(IoK8sApiCoreV1EnvFromSourceSchema)
      .meta({
        description:
          "envFrom is the list of sources to populate environment variables in the container. The keys defined within a source may consist of any printable ASCII characters except '='. When a key exists in multiple sources, the value associated with the last source will take precedence. Values defined by an Env with a duplicate key will take precedence. Cannot be updated.",
      })
      .exactOptional(),
    hostCgroupNamespace: z
      .boolean()
      .meta({ description: 'hostCgroupNamespace is not allowed for ephemeral containers.' })
      .exactOptional(),
    image: z
      .string()
      .meta({
        description:
          'image is the container image name. More info: https://kubernetes.io/docs/concepts/containers/images',
      })
      .exactOptional(),
    imagePullPolicy: z
      .string()
      .meta({
        description:
          'imagePullPolicy is the image pull policy. One of Always, Never, IfNotPresent. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise. Cannot be updated. More info: https://kubernetes.io/docs/concepts/containers/images#updating-images',
      })
      .exactOptional(),
    lifecycle: IoK8sApiCoreV1LifecycleSchema.meta({
      description: 'lifecycle is not allowed for ephemeral containers.',
    }).exactOptional(),
    livenessProbe: IoK8sApiCoreV1ProbeSchema.meta({
      description: 'livenessProbe is not allowed for ephemeral containers.',
    }).exactOptional(),
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the ephemeral container specified as a DNS_LABEL. This name must be unique among all containers, init containers and ephemeral containers.',
      }),
    ports: z
      .array(IoK8sApiCoreV1ContainerPortSchema)
      .meta({ description: 'ports are not allowed for ephemeral containers.' })
      .exactOptional(),
    readinessProbe: IoK8sApiCoreV1ProbeSchema.meta({
      description: 'readinessProbe is not allowed for ephemeral containers.',
    }).exactOptional(),
    resizePolicy: z
      .array(IoK8sApiCoreV1ContainerResizePolicySchema)
      .meta({ description: 'resizePolicy is the resources resize policy for the container.' })
      .exactOptional(),
    resources: IoK8sApiCoreV1ResourceRequirementsSchema.default({})
      .meta({
        description:
          'resources are not allowed for ephemeral containers. Ephemeral containers use spare resources already allocated to the pod.',
      })
      .exactOptional(),
    restartPolicy: z
      .string()
      .meta({
        description:
          'restartPolicy is the restart policy for the container to manage the restart behavior of each container within a pod. You cannot set this field on ephemeral containers.',
      })
      .exactOptional(),
    restartPolicyRules: z
      .array(IoK8sApiCoreV1ContainerRestartRuleSchema)
      .meta({
        description:
          'restartPolicyRules represents a list of rules to be checked to determine if the container should be restarted on exit. You cannot set this field on ephemeral containers.',
      })
      .exactOptional(),
    securityContext: IoK8sApiCoreV1SecurityContextSchema.meta({
      description:
        'securityContext is optional: SecurityContext defines the security options the ephemeral container should be run with. If set, the fields of SecurityContext override the equivalent fields of PodSecurityContext.',
    }).exactOptional(),
    startupProbe: IoK8sApiCoreV1ProbeSchema.meta({
      description: 'startupProbe is not allowed for ephemeral containers.',
    }).exactOptional(),
    stdin: z
      .boolean()
      .meta({
        description:
          'stdin indicates whether this container should allocate a buffer for stdin in the container runtime. If this is not set, reads from stdin in the container will always result in EOF. Default is false.',
      })
      .exactOptional(),
    stdinOnce: z
      .boolean()
      .meta({
        description:
          'stdinOnce indicates whether the container runtime should close the stdin channel after it has been opened by a single attach. When stdin is true the stdin stream will remain open across multiple attach sessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the first client attaches to stdin, and then remains open and accepts data until the client disconnects, at which time stdin is closed and remains closed until the container is restarted. If this flag is false, a container processes that reads from stdin will never receive an EOF. Default is false',
      })
      .exactOptional(),
    targetContainerName: z
      .string()
      .meta({
        description:
          'targetContainerName if set, the name of the container from PodSpec that this ephemeral container targets. The ephemeral container will be run in the namespaces (IPC, PID, etc) of this container. If not set then the ephemeral container uses the namespaces configured in the Pod spec.\n\nThe container runtime must implement support for this feature. If the runtime does not support namespace targeting then the result of setting this field is undefined.',
      })
      .exactOptional(),
    terminationMessagePath: z
      .string()
      .meta({
        description:
          "terminationMessagePath is the optional path at which the file to which the container's termination message will be written is mounted into the container's filesystem. Message written is intended to be brief final status, such as an assertion failure message. Will be truncated by the node if greater than 4096 bytes. The total message length across all containers will be limited to 12kb. Defaults to /dev/termination-log. Cannot be updated.",
      })
      .exactOptional(),
    terminationMessagePolicy: z
      .string()
      .meta({
        description:
          'terminationMessagePolicy indicates how the termination message should be populated. File will use the contents of terminationMessagePath to populate the container status message on both success and failure. FallbackToLogsOnError will use the last chunk of container log output if the termination message file is empty and the container exited with an error. The log output is limited to 2048 bytes or 80 lines, whichever is smaller. Defaults to File. Cannot be updated.',
      })
      .exactOptional(),
    tty: z
      .boolean()
      .meta({
        description:
          "tty indicates whether this container should allocate a TTY for itself, also requires 'stdin' to be true. Default is false.",
      })
      .exactOptional(),
    volumeDevices: z
      .array(IoK8sApiCoreV1VolumeDeviceSchema)
      .meta({
        description: 'volumeDevices is the list of block devices to be used by the container.',
      })
      .exactOptional(),
    volumeMounts: z
      .array(IoK8sApiCoreV1VolumeMountSchema)
      .meta({
        description:
          "volumeMounts are the pod volumes to mount into the container's filesystem. Subpath mounts are not allowed for ephemeral containers. Cannot be updated.",
      })
      .exactOptional(),
    workingDir: z
      .string()
      .meta({
        description:
          "workingDir is the container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image. Cannot be updated.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An EphemeralContainer is a temporary container that you may add to an existing Pod for user-initiated activities such as debugging. Ephemeral containers have no resource or scheduling guarantees, and they will not be restarted when they exit or when a Pod is removed or restarted. The kubelet may evict a Pod if an ephemeral container causes the Pod to exceed its resource allocation.\n\nTo add an ephemeral container, use the ephemeralcontainers subresource of an existing Pod. Ephemeral containers may not be removed or restarted.',
  })

export type IoK8sApiCoreV1EphemeralContainer = z.infer<
  typeof IoK8sApiCoreV1EphemeralContainerSchema
>

export const IoK8sApiCoreV1EvictionResponderSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name allows you to identify the responder responding to the Eviction.\n\nIt must be a valid domain-prefixed key (such as "acme.io/foo"). Domain names *.k8s.io and *.kubernetes.io are reserved. This field must be unique for each responder. This field is required.',
      }),
    priority: z
      .int32()
      .meta({
        description:
          'priority for this responder. Higher priorities are selected first by the evictionrequest-controller. If there are responders with the same priority, the responder whose domain name comes first in the alphabetical higher domain order, will be picked. This means that the top domain labels are compared alphabetically first, followed by the lower domain labels. The key is compared last.\n\nThe responder that is the managing controller of the pod should set the value of this field to 10000 to allow both for preemption or fallback registration by other responders.\n\nThe minimum value is 0 and the maximum value is 100000. The interval 0-999 is reserved for responders with *.k8s.io suffix. This field is required.',
      }),
  })
  .meta({
    description:
      'EvictionResponder allows you to specify the responder reacting to an Eviction. Responders should observe and communicate through the Eviction Resource API to help with the graceful eviction of a target (e.g. termination of a pod).',
  })

export type IoK8sApiCoreV1EvictionResponder = z.infer<typeof IoK8sApiCoreV1EvictionResponderSchema>

export const IoK8sApiCoreV1HostAliasSchema = z
  .object({
    hostnames: z
      .array(z.string())
      .meta({ description: 'hostnames for the above IP address.' })
      .exactOptional(),
    ip: z.string().default('').meta({ description: 'ip address of the host file entry.' }),
  })
  .meta({
    description:
      "HostAlias holds the mapping between IP and hostnames that will be injected as an entry in the pod's hosts file.",
  })

export type IoK8sApiCoreV1HostAlias = z.infer<typeof IoK8sApiCoreV1HostAliasSchema>

export const IoK8sApiCoreV1LocalObjectReferenceSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'LocalObjectReference contains enough information to let you locate the referenced object inside the same namespace.',
  })

export type IoK8sApiCoreV1LocalObjectReference = z.infer<
  typeof IoK8sApiCoreV1LocalObjectReferenceSchema
>

export const IoK8sApiCoreV1PodOSSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name is the name of the operating system. The currently supported values are linux and windows. Additional value may be defined in future and can be one of: https://github.com/opencontainers/runtime-spec/blob/master/config.md#platform-specific-configuration Clients should expect to handle additional values and treat unrecognized values in this field as os: null',
      }),
  })
  .meta({ description: 'PodOS defines the OS parameters of a pod.' })

export type IoK8sApiCoreV1PodOS = z.infer<typeof IoK8sApiCoreV1PodOSSchema>

export const IoK8sApiCoreV1PodReadinessGateSchema = z
  .object({
    conditionType: z
      .string()
      .default('')
      .meta({
        description:
          "conditionType refers to a condition in the pod's condition list with matching type.",
      }),
  })
  .meta({ description: 'PodReadinessGate contains the reference to a pod condition' })

export type IoK8sApiCoreV1PodReadinessGate = z.infer<typeof IoK8sApiCoreV1PodReadinessGateSchema>

export const IoK8sApiCoreV1PodResourceClaimSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name uniquely identifies this resource claim inside the pod. This must be a DNS_LABEL.',
      }),
    resourceClaimName: z
      .string()
      .meta({
        description:
          'resourceClaimName is the name of a ResourceClaim object in the same namespace as this pod.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must be set.',
      })
      .exactOptional(),
    resourceClaimTemplateName: z
      .string()
      .meta({
        description:
          "resourceClaimTemplateName is the name of a ResourceClaimTemplate object in the same namespace as this pod.\n\nThe template will be used to create a new ResourceClaim, which will be bound to this pod. When this pod is deleted, the ResourceClaim will also be deleted. The pod name and resource name, along with a generated component, will be used to form a unique name for the ResourceClaim, which will be recorded in pod.status.resourceClaimStatuses.\n\nWhen the DRAWorkloadResourceClaims feature gate is enabled and the pod belongs to a PodGroup that defines a PodGroupResourceClaim with the same Name and ResourceClaimTemplateName, this PodResourceClaim resolves to the ResourceClaim generated for the PodGroup. All pods in the group that define an equivalent PodResourceClaim matching the PodGroupResourceClaim's Name and ResourceClaimTemplateName share the same generated ResourceClaim. ResourceClaims generated for a PodGroup are owned by the PodGroup and their lifecycles are tied to the PodGroup instead of any individual pod.\n\nThis field is immutable and no changes will be made to the corresponding ResourceClaim by the control plane after creating the ResourceClaim.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must be set.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'PodResourceClaim references exactly one ResourceClaim, either directly or by naming a ResourceClaimTemplate which is then turned into a ResourceClaim for the pod.\n\nIt adds a name to it that uniquely identifies the ResourceClaim inside the Pod. Containers that need access to the ResourceClaim reference it with this name.\n\nWhen the DRAWorkloadResourceClaims feature gate is enabled and this Pod belongs to a PodGroup, a PodResourceClaim is matched to a PodGroupResourceClaim if all of their fields are equal (Name, ResourceClaimName, and ResourceClaimTemplateName). A matched claim references a single ResourceClaim shared across all Pods in the PodGroup, reserved for the PodGroup in ResourceClaimStatus.ReservedFor rather than for individual Pods.',
  })

export type IoK8sApiCoreV1PodResourceClaim = z.infer<typeof IoK8sApiCoreV1PodResourceClaimSchema>

export const IoK8sApiCoreV1PodSchedulingGateSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the scheduling gate. Each scheduling gate must have a unique name field.',
      }),
  })
  .meta({ description: 'PodSchedulingGate is associated to a Pod to guard its scheduling.' })

export type IoK8sApiCoreV1PodSchedulingGate = z.infer<typeof IoK8sApiCoreV1PodSchedulingGateSchema>

export const IoK8sApiCoreV1PodSchedulingGroupSchema = z
  .object({
    podGroupName: z
      .string()
      .meta({
        description:
          'podGroupName specifies the name of the standalone PodGroup object that represents the runtime instance of this group. Must be a DNS subdomain.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'PodSchedulingGroup identifies the runtime scheduling group instance that a Pod belongs to. The scheduler uses this information to apply workload-aware scheduling semantics. Exactly one field must be specified.',
  })

export type IoK8sApiCoreV1PodSchedulingGroup = z.infer<
  typeof IoK8sApiCoreV1PodSchedulingGroupSchema
>

export const IoK8sApiCoreV1SysctlSchema = z
  .object({
    name: z.string().default('').meta({ description: 'name of a property to set' }),
    value: z.string().default('').meta({ description: 'value of a property to set' }),
  })
  .meta({ description: 'Sysctl defines a kernel parameter to be set' })

export type IoK8sApiCoreV1Sysctl = z.infer<typeof IoK8sApiCoreV1SysctlSchema>

export const IoK8sApiCoreV1PodSecurityContextSchema = z
  .object({
    appArmorProfile: IoK8sApiCoreV1AppArmorProfileSchema.meta({
      description:
        'appArmorProfile is the AppArmor options to use by the containers in this pod. Note that this field cannot be set when spec.os.name is windows.',
    }).exactOptional(),
    fsGroup: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "fsGroup is a special supplemental group that applies to all containers in a pod. Some volume types allow the Kubelet to change the ownership of that volume to be owned by the pod:\n\n1. The owning GID will be the FSGroup 2. The setgid bit is set (new files created in the volume will be owned by FSGroup) 3. The permission bits are OR'd with rw-rw----\n\nIf unset, the Kubelet will not modify the ownership and permissions of any volume. Note that this field cannot be set when spec.os.name is windows.",
      })
      .exactOptional(),
    fsGroupChangePolicy: z
      .string()
      .meta({
        description:
          'fsGroupChangePolicy defines behavior of changing ownership and permission of the volume before being exposed inside Pod. This field will only apply to volume types which support fsGroup based ownership(and permissions). It will have no effect on ephemeral volume types such as: secret, configmaps and emptydir. Valid values are "OnRootMismatch" and "Always". If not specified, "Always" is used. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    runAsGroup: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'runAsGroup is the GID to run the entrypoint of the container process. Uses runtime default if unset. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence for that container. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    runAsNonRoot: z
      .boolean()
      .meta({
        description:
          'runAsNonRoot indicates that the container must run as a non-root user. If true, the Kubelet will validate the image at runtime to ensure that it does not run as UID 0 (root) and fail to start the container if it does. If unset or false, no such validation will be performed. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
      })
      .exactOptional(),
    runAsUser: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'runAsUser is the UID to run the entrypoint of the container process. Defaults to user specified in image metadata if unspecified. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence for that container. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    seLinuxChangePolicy: z
      .string()
      .meta({
        description:
          'seLinuxChangePolicy defines how the container\'s SELinux label is applied to all volumes used by the Pod. It has no effect on nodes that do not support SELinux or to volumes does not support SELinux. Valid values are "MountOption" and "Recursive".\n\n"Recursive" means relabeling of all files on all Pod volumes by the container runtime. This may be slow for large volumes, but allows mixing privileged and unprivileged Pods sharing the same volume on the same node.\n\n"MountOption" mounts all eligible Pod volumes with `-o context` mount option. This requires all Pods that share the same volume to use the same SELinux label. It is not possible to share the same volume among privileged and unprivileged Pods. Eligible volumes are in-tree FibreChannel and iSCSI volumes, and all CSI volumes whose CSI driver announces SELinux support by setting spec.seLinuxMount: true in their CSIDriver instance. Other volumes are always re-labelled recursively.\n\nIf not specified, "MountOption" is used.\n\nThis field affects only Pods that have SELinux label set, either in PodSecurityContext or in SecurityContext of all containers.\n\nAll Pods that use the same volume should use the same seLinuxChangePolicy, otherwise some pods can get stuck in ContainerCreating state. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    seLinuxOptions: IoK8sApiCoreV1SELinuxOptionsSchema.meta({
      description:
        'seLinuxOptions is the SELinux context to be applied to all containers. If unspecified, the container runtime will allocate a random SELinux context for each container.  May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence for that container. Note that this field cannot be set when spec.os.name is windows.',
    }).exactOptional(),
    seccompProfile: IoK8sApiCoreV1SeccompProfileSchema.meta({
      description:
        'seccompProfile is the seccomp options to use by the containers in this pod. Note that this field cannot be set when spec.os.name is windows.',
    }).exactOptional(),
    supplementalGroups: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .meta({
        description:
          "supplementalGroups is a list of groups applied to the first process run in each container, in addition to the container's primary GID and fsGroup (if specified).  If the SupplementalGroupsPolicy feature is enabled, the supplementalGroupsPolicy field determines whether these are in addition to or instead of any group memberships defined in the container image. If unspecified, no additional groups are added, though group memberships defined in the container image may still be used, depending on the supplementalGroupsPolicy field. Note that this field cannot be set when spec.os.name is windows.",
      })
      .exactOptional(),
    supplementalGroupsPolicy: z
      .string()
      .meta({
        description:
          'supplementalGroupsPolicy defines how supplemental groups of the first container processes are calculated. Valid values are "Merge" and "Strict". If not specified, "Merge" is used. The container runtime must implement support for this feature. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    sysctls: z
      .array(IoK8sApiCoreV1SysctlSchema)
      .meta({
        description:
          'sysctls hold a list of namespaced sysctls used for the pod. Pods with unsupported sysctls (by the container runtime) might fail to launch. Note that this field cannot be set when spec.os.name is windows.',
      })
      .exactOptional(),
    windowsOptions: IoK8sApiCoreV1WindowsSecurityContextOptionsSchema.meta({
      description:
        "windowsOptions is the Windows specific settings applied to all containers. If unspecified, the options within a container's SecurityContext will be used. If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is linux.",
    }).exactOptional(),
  })
  .meta({
    description:
      'PodSecurityContext holds pod-level security attributes and common container settings. Some fields are also present in container.securityContext.  Field values of container.securityContext take precedence over field values of PodSecurityContext.',
  })

export type IoK8sApiCoreV1PodSecurityContext = z.infer<
  typeof IoK8sApiCoreV1PodSecurityContextSchema
>

export const IoK8sApiCoreV1TolerationSchema = z
  .object({
    effect: z
      .string()
      .meta({
        description:
          'effect indicates the taint effect to match. Empty means match all taint effects. When specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.',
      })
      .exactOptional(),
    key: z
      .string()
      .meta({
        description:
          'key is the taint key that the toleration applies to. Empty means match all taint keys. If the key is empty, operator must be Exists; this combination means to match all values and all keys.',
      })
      .exactOptional(),
    operator: z
      .string()
      .meta({
        description:
          "operator represents a key's relationship to the value. Valid operators are Exists, Equal, Lt, and Gt. Defaults to Equal. Exists is equivalent to wildcard for value, so that a pod can tolerate all taints of a particular category. Lt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).",
      })
      .exactOptional(),
    tolerationSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'tolerationSeconds represents the period of time the toleration (which must be of effect NoExecute, otherwise this field is ignored) tolerates the taint. By default, it is not set, which means tolerate the taint forever (do not evict). Zero and negative values will be treated as 0 (evict immediately) by the system.',
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'value is the taint value the toleration matches to. If the operator is Exists, the value should be empty, otherwise just a regular string.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The pod this Toleration is attached to tolerates any taint that matches the triple <key,value,effect> using the matching operator <operator>.',
  })

export type IoK8sApiCoreV1Toleration = z.infer<typeof IoK8sApiCoreV1TolerationSchema>

export const IoK8sApiCoreV1TopologySpreadConstraintSchema = z
  .object({
    labelSelector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.meta({
      description:
        'labelSelector is used to find matching pods. Pods that match this label selector are counted to determine the number of pods in their corresponding topology domain.',
    }).exactOptional(),
    matchLabelKeys: z
      .array(z.string())
      .meta({
        description:
          "matchLabelKeys is a set of pod label keys to select the pods over which spreading will be calculated. The keys are used to lookup values from the incoming pod labels, those key-value labels are ANDed with labelSelector to select the group of existing pods over which spreading will be calculated for the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector. MatchLabelKeys cannot be set when LabelSelector isn't set. Keys that don't exist in the incoming pod labels will be ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default).",
      })
      .exactOptional(),
    maxSkew: z
      .int32()
      .default(0)
      .meta({
        description:
          "maxSkew describes the degree to which pods may be unevenly distributed. When `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference between the number of matching pods in the target topology and the global minimum. The global minimum is the minimum number of matching pods in an eligible domain or zero if the number of eligible domains is less than MinDomains. For example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same labelSelector spread as 2/2/1: In this case, the global minimum is 1. | zone1 | zone2 | zone3 | |  P P  |  P P  |   P   | - if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2; scheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2) violate MaxSkew(1). - if MaxSkew is 2, incoming pod can be scheduled onto any zone. When `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence to topologies that satisfy it. It's a required field. Default value is 1 and 0 is not allowed.",
      }),
    minDomains: z
      .int32()
      .meta({
        description:
          'minDomains indicates a minimum number of eligible domains. When the number of eligible domains with matching topology keys is less than minDomains, Pod Topology Spread treats "global minimum" as 0, and then the calculation of Skew is performed. And when the number of eligible domains with matching topology keys equals or greater than minDomains, this value has no effect on scheduling. As a result, when the number of eligible domains is less than minDomains, scheduler won\'t schedule more than maxSkew Pods to those domains. If value is nil, the constraint behaves as if MinDomains is equal to 1. Valid values are integers greater than 0. When value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same labelSelector spread as 2/2/2: | zone1 | zone2 | zone3 | |  P P  |  P P  |  P P  | The number of domains is less than 5(MinDomains), so "global minimum" is treated as 0. In this situation, new pod with the same labelSelector cannot be scheduled, because computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones, it will violate MaxSkew.',
      })
      .exactOptional(),
    nodeAffinityPolicy: z
      .string()
      .meta({
        description:
          "nodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector when calculating pod topology spread skew. Options are: - Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations. - Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy.",
      })
      .exactOptional(),
    nodeTaintsPolicy: z
      .string()
      .meta({
        description:
          'nodeTaintsPolicy indicates how we will treat node taints when calculating pod topology spread skew. Options are: - Honor: nodes without taints, along with tainted nodes for which the incoming pod has a toleration, are included. - Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy.',
      })
      .exactOptional(),
    topologyKey: z
      .string()
      .default('')
      .meta({
        description:
          'topologyKey is the key of node labels. Nodes that have a label with this key and identical values are considered to be in the same topology. We consider each <key, value> as a "bucket", and try to put balanced number of pods into each bucket. We define a domain as a particular instance of a topology. Also, we define an eligible domain as a domain whose nodes meet the requirements of nodeAffinityPolicy and nodeTaintsPolicy. e.g. If TopologyKey is "kubernetes.io/hostname", each Node is a domain of that topology. And, if TopologyKey is "topology.kubernetes.io/zone", each zone is a domain of that topology. It\'s a required field.',
      }),
    whenUnsatisfiable: z
      .string()
      .default('')
      .meta({
        description:
          'whenUnsatisfiable indicates how to deal with a pod if it doesn\'t satisfy the spread constraint. - DoNotSchedule (default) tells the scheduler not to schedule it. - ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered "Unsatisfiable" for an incoming pod if and only if every possible node assignment for that pod would violate "MaxSkew" on some topology. For example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same labelSelector spread as 3/1/1: | zone1 | zone2 | zone3 | | P P P |   P   |   P   | If WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled to zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies MaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler won\'t make it *more* imbalanced. It\'s a required field.',
      }),
  })
  .meta({
    description:
      'TopologySpreadConstraint specifies how to spread matching pods among the given topology.',
  })

export type IoK8sApiCoreV1TopologySpreadConstraint = z.infer<
  typeof IoK8sApiCoreV1TopologySpreadConstraintSchema
>

export const IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema = z
  .object({
    fsType: z
      .string()
      .meta({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      })
      .exactOptional(),
    partition: z
      .int32()
      .meta({
        description:
          'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly value true will force the readOnly setting in VolumeMounts. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      })
      .exactOptional(),
    volumeID: z
      .string()
      .default('')
      .meta({
        description:
          'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume). More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      }),
  })
  .meta({
    description:
      'Represents a Persistent Disk resource in AWS.\n\nAn AWS EBS disk must exist before mounting to a container. The disk must also be in the same AWS zone as the kubelet. An AWS EBS disk can only be mounted as read/write once. AWS EBS volumes support ownership management and SELinux relabeling.',
  })

export type IoK8sApiCoreV1AWSElasticBlockStoreVolumeSource = z.infer<
  typeof IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema
>

export const IoK8sApiCoreV1AzureDiskVolumeSourceSchema = z
  .object({
    cachingMode: z
      .string()
      .default('ReadWrite')
      .meta({ description: 'cachingMode is the Host Caching mode: None, Read Only, Read Write.' })
      .exactOptional(),
    diskName: z
      .string()
      .default('')
      .meta({ description: 'diskName is the Name of the data disk in the blob storage' }),
    diskURI: z
      .string()
      .default('')
      .meta({ description: 'diskURI is the URI of data disk in the blob storage' }),
    fsType: z
      .string()
      .default('ext4')
      .meta({
        description:
          'fsType is Filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('Shared')
      .meta({
        description:
          'kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .default(false)
      .meta({
        description:
          'readOnly Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'AzureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.',
  })

export type IoK8sApiCoreV1AzureDiskVolumeSource = z.infer<
  typeof IoK8sApiCoreV1AzureDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1AzureFileVolumeSourceSchema = z
  .object({
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      })
      .exactOptional(),
    secretName: z
      .string()
      .default('')
      .meta({
        description:
          'secretName is the  name of secret that contains Azure Storage Account Name and Key',
      }),
    shareName: z.string().default('').meta({ description: 'shareName is the azure share Name' }),
  })
  .meta({
    description:
      'AzureFile represents an Azure File Service mount on the host and bind mount to the pod.',
  })

export type IoK8sApiCoreV1AzureFileVolumeSource = z.infer<
  typeof IoK8sApiCoreV1AzureFileVolumeSourceSchema
>

export const IoK8sApiCoreV1CephFSVolumeSourceSchema = z
  .object({
    monitors: z
      .array(z.string())
      .meta({
        description:
          'monitors is Required: Monitors is a collection of Ceph monitors More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    path: z
      .string()
      .meta({
        description:
          'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      })
      .exactOptional(),
    secretFile: z
      .string()
      .meta({
        description:
          'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      })
      .exactOptional(),
    secretRef: IoK8sApiCoreV1LocalObjectReferenceSchema.meta({
      description:
        'secretRef is Optional: SecretRef is reference to the authentication secret for User, default is empty. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
    }).exactOptional(),
    user: z
      .string()
      .meta({
        description:
          'user is optional: User is the rados user name, default is admin More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Ceph Filesystem mount that lasts the lifetime of a pod Cephfs volumes do not support ownership management or SELinux relabeling.',
  })

export type IoK8sApiCoreV1CephFSVolumeSource = z.infer<
  typeof IoK8sApiCoreV1CephFSVolumeSourceSchema
>

export const IoK8sApiCoreV1CinderVolumeSourceSchema = z
  .object({
    fsType: z
      .string()
      .meta({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      })
      .exactOptional(),
    secretRef: IoK8sApiCoreV1LocalObjectReferenceSchema.meta({
      description:
        'secretRef is optional: points to a secret object containing parameters used to connect to OpenStack.',
    }).exactOptional(),
    volumeID: z
      .string()
      .default('')
      .meta({
        description:
          'volumeID used to identify the volume in cinder. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      }),
  })
  .meta({
    description:
      'Represents a cinder volume resource in Openstack. A Cinder volume must exist before mounting to a container. The volume must also be in the same region as the kubelet. Cinder volumes support ownership management and SELinux relabeling.',
  })

export type IoK8sApiCoreV1CinderVolumeSource = z.infer<
  typeof IoK8sApiCoreV1CinderVolumeSourceSchema
>

export const IoK8sApiCoreV1KeyToPathSchema = z
  .object({
    key: z.string().default('').meta({ description: 'key is the key to project.' }),
    mode: z
      .int32()
      .meta({
        description:
          'mode is Optional: mode bits used to set permissions on this file. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. If not specified, the volume defaultMode will be used. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      })
      .exactOptional(),
    path: z
      .string()
      .default('')
      .meta({
        description:
          "path is the relative path of the file to map the key to. May not be an absolute path. May not contain the path element '..'. May not start with the string '..'.",
      }),
    user: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Maps a string key to a path within a volume.' })

export type IoK8sApiCoreV1KeyToPath = z.infer<typeof IoK8sApiCoreV1KeyToPathSchema>

export const IoK8sApiCoreV1ConfigMapVolumeSourceSchema = z
  .object({
    defaultMode: z
      .int32()
      .meta({
        description:
          'defaultMode is optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      })
      .exactOptional(),
    defaultUser: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      })
      .exactOptional(),
    items: z
      .array(IoK8sApiCoreV1KeyToPathSchema)
      .meta({
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced ConfigMap will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the ConfigMap, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      })
      .exactOptional(),
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      })
      .exactOptional(),
    optional: z
      .boolean()
      .meta({ description: 'optional specify whether the ConfigMap or its keys must be defined' })
      .exactOptional(),
  })
  .meta({
    description:
      "Adapts a ConfigMap into a volume.\n\nThe contents of the target ConfigMap's Data field will be presented in a volume as files using the keys in the Data field as the file names, unless the items element is populated with specific mappings of keys to paths. ConfigMap volumes support ownership management and SELinux relabeling.",
  })

export type IoK8sApiCoreV1ConfigMapVolumeSource = z.infer<
  typeof IoK8sApiCoreV1ConfigMapVolumeSourceSchema
>

export const IoK8sApiCoreV1CSIVolumeSourceSchema = z
  .object({
    driver: z
      .string()
      .default('')
      .meta({
        description:
          'driver is the name of the CSI driver that handles this volume. Consult with your admin for the correct name as registered in the cluster.',
      }),
    fsType: z
      .string()
      .meta({
        description:
          'fsType to mount. Ex. "ext4", "xfs", "ntfs". If not provided, the empty value is passed to the associated CSI driver which will determine the default filesystem to apply.',
      })
      .exactOptional(),
    nodePublishSecretRef: IoK8sApiCoreV1LocalObjectReferenceSchema.meta({
      description:
        'nodePublishSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI NodePublishVolume and NodeUnpublishVolume calls. This field is optional, and  may be empty if no secret is required. If the secret object contains more than one secret, all secret references are passed.',
    }).exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly specifies a read-only configuration for the volume. Defaults to false (read/write).',
      })
      .exactOptional(),
    volumeAttributes: z
      .record(z.string(), z.string())
      .meta({
        description:
          "volumeAttributes stores driver-specific properties that are passed to the CSI driver. Consult your driver's documentation for supported values.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a source location of a volume to mount, managed by an external CSI driver',
  })

export type IoK8sApiCoreV1CSIVolumeSource = z.infer<typeof IoK8sApiCoreV1CSIVolumeSourceSchema>

export const IoK8sApiCoreV1DownwardAPIVolumeFileSchema = z
  .object({
    fieldRef: IoK8sApiCoreV1ObjectFieldSelectorSchema.meta({
      description:
        'fieldRef selects a field of the pod: only annotations, labels, name, namespace and uid are supported. Required.',
    }).exactOptional(),
    mode: z
      .int32()
      .meta({
        description:
          'mode is optional: mode bits used to set permissions on this file, must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. If not specified, the volume defaultMode will be used. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      })
      .exactOptional(),
    path: z
      .string()
      .default('')
      .meta({
        description:
          "path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'",
      }),
    resourceFieldRef: IoK8sApiCoreV1ResourceFieldSelectorSchema.meta({
      description:
        'resourceFieldRef selects a resource of the container: only resources limits and requests (limits.cpu, limits.memory, requests.cpu and requests.memory) are currently supported.',
    }).exactOptional(),
    user: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'DownwardAPIVolumeFile represents information to create the file containing the pod field',
  })

export type IoK8sApiCoreV1DownwardAPIVolumeFile = z.infer<
  typeof IoK8sApiCoreV1DownwardAPIVolumeFileSchema
>

export const IoK8sApiCoreV1DownwardAPIVolumeSourceSchema = z
  .object({
    defaultMode: z
      .int32()
      .meta({
        description:
          'defaultMode is mode bits to use on created files by default. Must be a Optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      })
      .exactOptional(),
    defaultUser: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      })
      .exactOptional(),
    items: z
      .array(IoK8sApiCoreV1DownwardAPIVolumeFileSchema)
      .meta({ description: 'items is a list of downward API volume file' })
      .exactOptional(),
  })
  .meta({
    description:
      'DownwardAPIVolumeSource represents a volume containing downward API info. Downward API volumes support ownership management and SELinux relabeling.',
  })

export type IoK8sApiCoreV1DownwardAPIVolumeSource = z.infer<
  typeof IoK8sApiCoreV1DownwardAPIVolumeSourceSchema
>

export const IoK8sApiCoreV1EmptyDirVolumeSourceSchema = z
  .object({
    medium: z
      .string()
      .meta({
        description:
          'medium represents what type of storage medium should back this directory. The default is "" which means to use the node\'s default medium. Must be an empty string (default) or Memory. More info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir',
      })
      .exactOptional(),
    mode: z
      .int32()
      .meta({
        description:
          'mode specifies the permission bits for the emptyDir directory, in numeric notation (e.g., 0755, 01777). Must be a value between 0000 and 01777. If not specified, defaults to 0777. This might be in conflict with other options that affect the file mode, like fsGroup. If fsGroup is specified, the fsGroup permissions will override the mode specified here. This field has no effect on Windows. This field is alpha and requires EmptyDirVolumeMode featuregate to be enabled.',
      })
      .exactOptional(),
    sizeLimit: IoK8sApimachineryPkgApiResourceQuantitySchema.meta({
      description:
        'sizeLimit is the total amount of local storage required for this EmptyDir volume. The size limit is also applicable for memory medium. The maximum usage on memory medium EmptyDir would be the minimum value between the SizeLimit specified here and the sum of memory limits of all containers in a pod. The default is nil which means that the limit is undefined. More info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents an empty directory for a pod. Empty directory volumes support ownership management and SELinux relabeling.',
  })

export type IoK8sApiCoreV1EmptyDirVolumeSource = z.infer<
  typeof IoK8sApiCoreV1EmptyDirVolumeSourceSchema
>

export const IoK8sApiCoreV1TypedLocalObjectReferenceSchema = z
  .object({
    apiGroup: z
      .string()
      .meta({
        description:
          'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('')
      .meta({ description: 'kind is the type of resource being referenced' }),
    name: z
      .string()
      .default('')
      .meta({ description: 'name is the name of resource being referenced' }),
  })
  .meta({
    description:
      'TypedLocalObjectReference contains enough information to let you locate the typed referenced object inside the same namespace.',
  })

export type IoK8sApiCoreV1TypedLocalObjectReference = z.infer<
  typeof IoK8sApiCoreV1TypedLocalObjectReferenceSchema
>

export const IoK8sApiCoreV1TypedObjectReferenceSchema = z
  .object({
    apiGroup: z
      .string()
      .meta({
        description:
          'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('')
      .meta({ description: 'kind is the type of resource being referenced' }),
    name: z
      .string()
      .default('')
      .meta({ description: 'name is the name of resource being referenced' }),
    namespace: z
      .string()
      .meta({
        description:
          "namespace is the namespace of resource being referenced Note that when a namespace is specified, a gateway.networking.k8s.io/ReferenceGrant object is required in the referent namespace to allow that namespace's owner to accept the reference. See the ReferenceGrant documentation for details. (Alpha) This field requires the CrossNamespaceVolumeDataSource feature gate to be enabled.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'TypedObjectReference contains enough information to let you locate the typed referenced object',
  })

export type IoK8sApiCoreV1TypedObjectReference = z.infer<
  typeof IoK8sApiCoreV1TypedObjectReferenceSchema
>

export const IoK8sApiCoreV1VolumeResourceRequirementsSchema = z
  .object({
    limits: z
      .record(z.string(), IoK8sApimachineryPkgApiResourceQuantitySchema)
      .meta({
        description:
          'limits describes the maximum amount of compute resources allowed. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      })
      .exactOptional(),
    requests: z
      .record(z.string(), IoK8sApimachineryPkgApiResourceQuantitySchema)
      .meta({
        description:
          'requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. Requests cannot exceed Limits. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'VolumeResourceRequirements describes the storage resource requirements for a volume.',
  })

export type IoK8sApiCoreV1VolumeResourceRequirements = z.infer<
  typeof IoK8sApiCoreV1VolumeResourceRequirementsSchema
>

export const IoK8sApiCoreV1PersistentVolumeClaimSpecSchema = z
  .object({
    accessModes: z
      .array(z.string())
      .meta({
        description:
          'accessModes contains the desired access modes the volume should have. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1',
      })
      .exactOptional(),
    dataSource: IoK8sApiCoreV1TypedLocalObjectReferenceSchema.meta({
      description:
        'dataSource field can be used to specify either: * An existing VolumeSnapshot object (snapshot.storage.k8s.io/VolumeSnapshot) * An existing PVC (PersistentVolumeClaim) If the provisioner or an external controller can support the specified data source, it will create a new volume based on the contents of the specified data source. dataSource contents will be copied to dataSourceRef, and dataSourceRef contents will be copied to dataSource when dataSourceRef.namespace is not specified. If the namespace is specified, then dataSourceRef will not be copied to dataSource.',
    }).exactOptional(),
    dataSourceRef: IoK8sApiCoreV1TypedObjectReferenceSchema.meta({
      description:
        "dataSourceRef specifies the object from which to populate the volume with data, if a non-empty volume is desired. This may be any object from a non-empty API group (non core object) or a PersistentVolumeClaim object. When this field is specified, volume binding will only succeed if the type of the specified object matches some installed volume populator or dynamic provisioner. This field will replace the functionality of the dataSource field and as such if both fields are non-empty, they must have the same value. For backwards compatibility, when namespace isn't specified in dataSourceRef, both fields (dataSource and dataSourceRef) will be set to the same value automatically if one of them is empty and the other is non-empty. When namespace is specified in dataSourceRef, dataSource isn't set to the same value and must be empty. There are three important differences between dataSource and dataSourceRef: * While dataSource only allows two specific types of objects, dataSourceRef\n  allows any non-core object, as well as PersistentVolumeClaim objects.\n* While dataSource ignores disallowed values (dropping them), dataSourceRef\n  preserves all values, and generates an error if a disallowed value is\n  specified.\n* While dataSource only allows local objects, dataSourceRef allows objects\n  in any namespaces.\n(Alpha) Using the namespace field of dataSourceRef requires the CrossNamespaceVolumeDataSource feature gate to be enabled.",
    }).exactOptional(),
    resources: IoK8sApiCoreV1VolumeResourceRequirementsSchema.default({})
      .meta({
        description:
          'resources represents the minimum resources the volume should have. Users are allowed to specify resource requirements that are lower than previous value but must still be higher than capacity recorded in the status field of the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources',
      })
      .exactOptional(),
    selector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.meta({
      description: 'selector is a label query over volumes to consider for binding.',
    }).exactOptional(),
    storageClassName: z
      .string()
      .meta({
        description:
          'storageClassName is the name of the StorageClass required by the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1',
      })
      .exactOptional(),
    volumeAttributesClassName: z
      .string()
      .meta({
        description:
          'volumeAttributesClassName may be used to set the VolumeAttributesClass used by this claim. If specified, the CSI driver will create or update the volume with the attributes defined in the corresponding VolumeAttributesClass. This has a different purpose than storageClassName, it can be changed after the claim is created. An empty string or nil value indicates that no VolumeAttributesClass will be applied to the claim. If the claim enters an Infeasible error state, this field can be reset to its previous value (including nil) to cancel the modification. If the resource referred to by volumeAttributesClass does not exist, this PersistentVolumeClaim will be set to a Pending state, as reflected by the modifyVolumeStatus field, until such as a resource exists. More info: https://kubernetes.io/docs/concepts/storage/volume-attributes-classes/',
      })
      .exactOptional(),
    volumeMode: z
      .string()
      .meta({
        description:
          'volumeMode defines what type of volume is required by the claim. Value of Filesystem is implied when not included in claim spec.',
      })
      .exactOptional(),
    volumeName: z
      .string()
      .meta({
        description:
          'volumeName is the binding reference to the PersistentVolume backing this claim.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'PersistentVolumeClaimSpec describes the common attributes of storage devices and allows a Source for provider-specific attributes',
  })

export type IoK8sApiCoreV1PersistentVolumeClaimSpec = z.infer<
  typeof IoK8sApiCoreV1PersistentVolumeClaimSpecSchema
>

export const IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema = z
  .object({
    metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.default({})
      .meta({
        description:
          'metadata may contain labels and annotations that will be copied into the PVC when creating it. No other fields are allowed and will be rejected during validation.',
      })
      .exactOptional(),
    spec: IoK8sApiCoreV1PersistentVolumeClaimSpecSchema.default({}).meta({
      description:
        'spec is the specification for the PersistentVolumeClaim. The entire content is copied unchanged into the PVC that gets created from this template. The same fields as in a PersistentVolumeClaim are also valid here.',
    }),
  })
  .meta({
    description:
      'PersistentVolumeClaimTemplate is used to produce PersistentVolumeClaim objects as part of an EphemeralVolumeSource.',
  })

export type IoK8sApiCoreV1PersistentVolumeClaimTemplate = z.infer<
  typeof IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema
>

export const IoK8sApiCoreV1EphemeralVolumeSourceSchema = z
  .object({
    volumeClaimTemplate: IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema.meta({
      description:
        'volumeClaimTemplate will be used to create a stand-alone PVC to provision the volume. The pod in which this EphemeralVolumeSource is embedded will be the owner of the PVC, i.e. the PVC will be deleted together with the pod.  The name of the PVC will be `<pod name>-<volume name>` where `<volume name>` is the name from the `PodSpec.Volumes` array entry. Pod validation will reject the pod if the concatenated name is not valid for a PVC (for example, too long).\n\nAn existing PVC with that name that is not owned by the pod will *not* be used for the pod to avoid using an unrelated volume by mistake. Starting the pod is then blocked until the unrelated PVC is removed. If such a pre-created PVC is meant to be used by the pod, the PVC has to updated with an owner reference to the pod once the pod exists. Normally this should not be necessary, but it may be useful when manually reconstructing a broken cluster.\n\nThis field is read-only and no changes will be made by Kubernetes to the PVC after it has been created.\n\nRequired, must not be nil.',
    }),
  })
  .meta({
    description: 'Represents an ephemeral volume that is handled by a normal storage driver.',
  })

export type IoK8sApiCoreV1EphemeralVolumeSource = z.infer<
  typeof IoK8sApiCoreV1EphemeralVolumeSourceSchema
>

export const IoK8sApiCoreV1FCVolumeSourceSchema = z
  .object({
    fsType: z
      .string()
      .meta({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      })
      .exactOptional(),
    lun: z.int32().meta({ description: 'lun is Optional: FC target lun number' }).exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      })
      .exactOptional(),
    targetWWNs: z
      .array(z.string())
      .meta({ description: 'targetWWNs is Optional: FC target worldwide names (WWNs)' })
      .exactOptional(),
    wwids: z
      .array(z.string())
      .meta({
        description:
          'wwids Optional: FC volume world wide identifiers (wwids) Either wwids or combination of targetWWNs and lun must be set, but not both simultaneously.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Fibre Channel volume. Fibre Channel volumes can only be mounted as read/write once. Fibre Channel volumes support ownership management and SELinux relabeling.',
  })

export type IoK8sApiCoreV1FCVolumeSource = z.infer<typeof IoK8sApiCoreV1FCVolumeSourceSchema>

export const IoK8sApiCoreV1FlexVolumeSourceSchema = z
  .object({
    driver: z
      .string()
      .default('')
      .meta({ description: 'driver is the name of the driver to use for this volume.' }),
    fsType: z
      .string()
      .meta({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.',
      })
      .exactOptional(),
    options: z
      .record(z.string(), z.string())
      .meta({ description: 'options is Optional: this field holds extra command options if any.' })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly is Optional: defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      })
      .exactOptional(),
    secretRef: IoK8sApiCoreV1LocalObjectReferenceSchema.meta({
      description:
        'secretRef is Optional: secretRef is reference to the secret object containing sensitive information to pass to the plugin scripts. This may be empty if no secret object is specified. If the secret object contains more than one secret, all secrets are passed to the plugin scripts.',
    }).exactOptional(),
  })
  .meta({
    description:
      'FlexVolume represents a generic volume resource that is provisioned/attached using an exec based plugin.',
  })

export type IoK8sApiCoreV1FlexVolumeSource = z.infer<typeof IoK8sApiCoreV1FlexVolumeSourceSchema>

export const IoK8sApiCoreV1FlockerVolumeSourceSchema = z
  .object({
    datasetName: z
      .string()
      .meta({
        description:
          'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker should be considered as deprecated',
      })
      .exactOptional(),
    datasetUUID: z
      .string()
      .meta({
        description:
          'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Flocker volume mounted by the Flocker agent. One and only one of datasetName and datasetUUID should be set. Flocker volumes do not support ownership management or SELinux relabeling.',
  })

export type IoK8sApiCoreV1FlockerVolumeSource = z.infer<
  typeof IoK8sApiCoreV1FlockerVolumeSourceSchema
>

export const IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema = z
  .object({
    fsType: z
      .string()
      .meta({
        description:
          'fsType is filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      })
      .exactOptional(),
    partition: z
      .int32()
      .meta({
        description:
          'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty). More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      })
      .exactOptional(),
    pdName: z
      .string()
      .default('')
      .meta({
        description:
          'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Persistent Disk resource in Google Compute Engine.\n\nA GCE PD must exist before mounting to a container. The disk must also be in the same GCE project and zone as the kubelet. A GCE PD can only be mounted as read/write once or read-only many times. GCE PDs support ownership management and SELinux relabeling.',
  })

export type IoK8sApiCoreV1GCEPersistentDiskVolumeSource = z.infer<
  typeof IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1GitRepoVolumeSourceSchema = z
  .object({
    directory: z
      .string()
      .meta({
        description:
          "directory is the target directory name. Must not contain or start with '..'.  If '.' is supplied, the volume directory will be the git repository.  Otherwise, if specified, the volume will contain the git repository in the subdirectory with the given name.",
      })
      .exactOptional(),
    repository: z.string().default('').meta({ description: 'repository is the URL' }),
    revision: z
      .string()
      .meta({ description: 'revision is the commit hash for the specified revision.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a volume that is populated with the contents of a git repository. Git repo volumes do not support ownership management. Git repo volumes support SELinux relabeling.\n\nDeprecated: GitRepo is deprecated. To provision a container with a git repo, mount an EmptyDir into an InitContainer that clones the repo using git, then mount the EmptyDir into the Pod's container.",
  })

export type IoK8sApiCoreV1GitRepoVolumeSource = z.infer<
  typeof IoK8sApiCoreV1GitRepoVolumeSourceSchema
>

export const IoK8sApiCoreV1GlusterfsVolumeSourceSchema = z
  .object({
    endpoints: z
      .string()
      .default('')
      .meta({ description: 'endpoints is the endpoint name that details Glusterfs topology.' }),
    path: z
      .string()
      .default('')
      .meta({
        description:
          'path is the Glusterfs volume path. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      }),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly here will force the Glusterfs volume to be mounted with read-only permissions. Defaults to false. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Glusterfs mount that lasts the lifetime of a pod. Glusterfs volumes do not support ownership management or SELinux relabeling.',
  })

export type IoK8sApiCoreV1GlusterfsVolumeSource = z.infer<
  typeof IoK8sApiCoreV1GlusterfsVolumeSourceSchema
>

export const IoK8sApiCoreV1HostPathVolumeSourceSchema = z
  .object({
    path: z
      .string()
      .default('')
      .meta({
        description:
          'path of the directory on the host. If the path is a symlink, it will follow the link to the real path. More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
      }),
    type: z
      .string()
      .meta({
        description:
          'type for HostPath Volume Defaults to "" More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a host path mapped into a pod. Host path volumes do not support ownership management or SELinux relabeling.',
  })

export type IoK8sApiCoreV1HostPathVolumeSource = z.infer<
  typeof IoK8sApiCoreV1HostPathVolumeSourceSchema
>

export const IoK8sApiCoreV1ImageVolumeSourceSchema = z
  .object({
    pullPolicy: z
      .string()
      .meta({
        description:
          "pullPolicy is the policy for pulling OCI objects. Possible values are: Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails. Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present. IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise.",
      })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          'reference is required: Image or artifact reference to be used. Behaves in the same way as pod.spec.containers[*].image. Pull secrets will be assembled in the same way as for the container image by looking up node credentials, SA image pull secrets, and pod spec image pull secrets. More info: https://kubernetes.io/docs/concepts/containers/images This field is optional to allow higher level config management to default or override container images in workload controllers like Deployments and StatefulSets.',
      })
      .exactOptional(),
  })
  .meta({ description: 'ImageVolumeSource represents a image volume resource.' })

export type IoK8sApiCoreV1ImageVolumeSource = z.infer<typeof IoK8sApiCoreV1ImageVolumeSourceSchema>

export const IoK8sApiCoreV1ISCSIVolumeSourceSchema = z
  .object({
    chapAuthDiscovery: z
      .boolean()
      .meta({
        description:
          'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication',
      })
      .exactOptional(),
    chapAuthSession: z
      .boolean()
      .meta({
        description: 'chapAuthSession defines whether support iSCSI Session CHAP authentication',
      })
      .exactOptional(),
    fsType: z
      .string()
      .meta({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi',
      })
      .exactOptional(),
    initiatorName: z
      .string()
      .meta({
        description:
          'initiatorName is the custom iSCSI Initiator Name. If initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface <target portal>:<volume name> will be created for the connection.',
      })
      .exactOptional(),
    iqn: z.string().default('').meta({ description: 'iqn is the target iSCSI Qualified Name.' }),
    iscsiInterface: z
      .string()
      .default('default')
      .meta({
        description:
          "iscsiInterface is the interface Name that uses an iSCSI transport. Defaults to 'default' (tcp).",
      })
      .exactOptional(),
    lun: z
      .int32()
      .default(0)
      .meta({ description: 'lun represents iSCSI Target Lun number.' })
      .exactOptional(),
    portals: z
      .array(z.string())
      .meta({
        description:
          'portals is the iSCSI Target Portal List. The portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false.',
      })
      .exactOptional(),
    secretRef: IoK8sApiCoreV1LocalObjectReferenceSchema.meta({
      description: 'secretRef is the CHAP Secret for iSCSI target and initiator authentication',
    }).exactOptional(),
    targetPortal: z
      .string()
      .default('')
      .meta({
        description:
          'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
      }),
  })
  .meta({
    description:
      'Represents an ISCSI disk. ISCSI volumes can only be mounted as read/write once. ISCSI volumes support ownership management and SELinux relabeling.',
  })

export type IoK8sApiCoreV1ISCSIVolumeSource = z.infer<typeof IoK8sApiCoreV1ISCSIVolumeSourceSchema>

export const IoK8sApiCoreV1NFSVolumeSourceSchema = z
  .object({
    path: z
      .string()
      .default('')
      .meta({
        description:
          'path that is exported by the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      }),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly here will force the NFS export to be mounted with read-only permissions. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      })
      .exactOptional(),
    server: z
      .string()
      .default('')
      .meta({
        description:
          'server is the hostname or IP address of the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      }),
  })
  .meta({
    description:
      'Represents an NFS mount that lasts the lifetime of a pod. NFS volumes do not support ownership management or SELinux relabeling.',
  })

export type IoK8sApiCoreV1NFSVolumeSource = z.infer<typeof IoK8sApiCoreV1NFSVolumeSourceSchema>

export const IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema = z
  .object({
    claimName: z
      .string()
      .default('')
      .meta({
        description:
          'claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
      }),
    readOnly: z
      .boolean()
      .meta({
        description: 'readOnly Will force the ReadOnly setting in VolumeMounts. Default false.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "PersistentVolumeClaimVolumeSource references the user's PVC in the same namespace. This volume finds the bound PV and mounts that volume for the pod. A PersistentVolumeClaimVolumeSource is, essentially, a wrapper around another type of volume that is owned by someone else (the system).",
  })

export type IoK8sApiCoreV1PersistentVolumeClaimVolumeSource = z.infer<
  typeof IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema
>

export const IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema = z
  .object({
    fsType: z
      .string()
      .meta({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      })
      .exactOptional(),
    pdID: z
      .string()
      .default('')
      .meta({ description: 'pdID is the ID that identifies Photon Controller persistent disk' }),
  })
  .meta({ description: 'Represents a Photon Controller persistent disk resource.' })

export type IoK8sApiCoreV1PhotonPersistentDiskVolumeSource = z.infer<
  typeof IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1PortworxVolumeSourceSchema = z
  .object({
    fsType: z
      .string()
      .meta({
        description:
          'fsType represents the filesystem type to mount Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      })
      .exactOptional(),
    volumeID: z
      .string()
      .default('')
      .meta({ description: 'volumeID uniquely identifies a Portworx volume' }),
  })
  .meta({ description: 'PortworxVolumeSource represents a Portworx volume resource.' })

export type IoK8sApiCoreV1PortworxVolumeSource = z.infer<
  typeof IoK8sApiCoreV1PortworxVolumeSourceSchema
>

export const IoK8sApiCoreV1ClusterTrustBundleProjectionSchema = z
  .object({
    labelSelector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.meta({
      description:
        'labelSelector selects all ClusterTrustBundles that match this label selector.  Only has effect if signerName is set.  Mutually-exclusive with name.  If unset, interpreted as "match nothing".  If set but empty, interpreted as "match everything".',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'name selects a single ClusterTrustBundle by object name.  Mutually-exclusive with signerName and labelSelector.',
      })
      .exactOptional(),
    optional: z
      .boolean()
      .meta({
        description:
          "optional indicates that if true, don't block pod startup if the referenced ClusterTrustBundle(s) aren't available.  If using name, then the named ClusterTrustBundle is allowed not to exist.  If using signerName, then the combination of signerName and labelSelector is allowed to match zero ClusterTrustBundles.",
      })
      .exactOptional(),
    path: z
      .string()
      .default('')
      .meta({ description: 'path is the relative path from the volume root to write the bundle.' }),
    signerName: z
      .string()
      .meta({
        description:
          'signerName selects all ClusterTrustBundles that match this signer name. Mutually-exclusive with name.  The contents of all selected ClusterTrustBundles will be unified and deduplicated.',
      })
      .exactOptional(),
    user: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ClusterTrustBundleProjection describes how to select a set of ClusterTrustBundle objects and project their contents into the pod filesystem.',
  })

export type IoK8sApiCoreV1ClusterTrustBundleProjection = z.infer<
  typeof IoK8sApiCoreV1ClusterTrustBundleProjectionSchema
>

export const IoK8sApiCoreV1ConfigMapProjectionSchema = z
  .object({
    items: z
      .array(IoK8sApiCoreV1KeyToPathSchema)
      .meta({
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced ConfigMap will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the ConfigMap, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      })
      .exactOptional(),
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      })
      .exactOptional(),
    optional: z
      .boolean()
      .meta({ description: 'optional specify whether the ConfigMap or its keys must be defined' })
      .exactOptional(),
  })
  .meta({
    description:
      "Adapts a ConfigMap into a projected volume.\n\nThe contents of the target ConfigMap's Data field will be presented in a projected volume as files using the keys in the Data field as the file names, unless the items element is populated with specific mappings of keys to paths. Note that this is identical to a configmap volume source without the default mode.",
  })

export type IoK8sApiCoreV1ConfigMapProjection = z.infer<
  typeof IoK8sApiCoreV1ConfigMapProjectionSchema
>

export const IoK8sApiCoreV1DownwardAPIProjectionSchema = z
  .object({
    items: z
      .array(IoK8sApiCoreV1DownwardAPIVolumeFileSchema)
      .meta({ description: 'items is a list of DownwardAPIVolume file' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents downward API info for projecting into a projected volume. Note that this is identical to a downwardAPI volume source without the default mode.',
  })

export type IoK8sApiCoreV1DownwardAPIProjection = z.infer<
  typeof IoK8sApiCoreV1DownwardAPIProjectionSchema
>

export const IoK8sApiCoreV1PodCertificateProjectionSchema = z
  .object({
    certificateChainPath: z
      .string()
      .meta({
        description:
          'certificateChainPath is the path to write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath and certificateChainPath, your application needs to check that the key and leaf certificate are consistent, because it is possible to read the files mid-rotation.',
      })
      .exactOptional(),
    credentialBundlePath: z
      .string()
      .meta({
        description:
          "credentialBundlePath is the path to write the credential bundle at in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks. The first PEM block is a PRIVATE KEY block, containing a PKCS#8 private key.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued certificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single atomic read that retrieves a consistent key and certificate chain.  If you project them to separate files, your application code will need to additionally check that the leaf certificate was issued to the key.",
      })
      .exactOptional(),
    keyPath: z
      .string()
      .meta({
        description:
          'keyPath is the path to write the key at in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath and certificateChainPath, your application needs to check that the key and leaf certificate are consistent, because it is possible to read the files mid-rotation.',
      })
      .exactOptional(),
    keyType: z
      .string()
      .meta({
        description:
          'keyType is the type of keypair Kubelet will generate for the pod.\n\nValid values are "RSA3072", "RSA4096", "ECDSAP256", "ECDSAP384", "ECDSAP521", "ED25519", "MLDSA44", "MLDSA65", and "MLDSA87".\n\nMLDSA key types are only allowed when the PodCertificateMLDSA feature gate is enabled.',
      }),
    maxExpirationSeconds: z
      .int32()
      .meta({
        description:
          'maxExpirationSeconds is the maximum lifetime permitted for the certificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it generates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver will reject values shorter than 3600 (1 hour).  The maximum allowable value is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any lifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600 seconds (1 hour).  This constraint is enforced by kube-apiserver. `kubernetes.io` signers will never issue certificates with a lifetime longer than 24 hours.',
      })
      .exactOptional(),
    signerName: z
      .string()
      .meta({
        description:
          "signerName is the name of the signer. Kubelet's generated CSRs will be addressed to this signer.",
      }),
    user: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      })
      .exactOptional(),
    userAnnotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'userAnnotations allow pod authors to pass additional information to the signer implementation.  Kubernetes does not restrict or validate this metadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of the PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations, with the addition that all keys must be domain-prefixed. No restrictions are placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should deny requests that contain keys they do not recognize.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'PodCertificateProjection provides a private key and X.509 certificate in the pod filesystem.',
  })

export type IoK8sApiCoreV1PodCertificateProjection = z.infer<
  typeof IoK8sApiCoreV1PodCertificateProjectionSchema
>

export const IoK8sApiCoreV1SecretProjectionSchema = z
  .object({
    items: z
      .array(IoK8sApiCoreV1KeyToPathSchema)
      .meta({
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced Secret will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the Secret, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      })
      .exactOptional(),
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      })
      .exactOptional(),
    optional: z
      .boolean()
      .meta({ description: 'optional field specify whether the Secret or its key must be defined' })
      .exactOptional(),
  })
  .meta({
    description:
      "Adapts a secret into a projected volume.\n\nThe contents of the target Secret's Data field will be presented in a projected volume as files using the keys in the Data field as the file names. Note that this is identical to a secret volume source without the default mode.",
  })

export type IoK8sApiCoreV1SecretProjection = z.infer<typeof IoK8sApiCoreV1SecretProjectionSchema>

export const IoK8sApiCoreV1ServiceAccountTokenProjectionSchema = z
  .object({
    audience: z
      .string()
      .meta({
        description:
          'audience is the intended audience of the token. A recipient of a token must identify itself with an identifier specified in the audience of the token, and otherwise should reject the token. The audience defaults to the identifier of the apiserver.',
      })
      .exactOptional(),
    expirationSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'expirationSeconds is the requested duration of validity of the service account token. As the token approaches expiration, the kubelet volume plugin will proactively rotate the service account token. The kubelet will start trying to rotate the token if the token is older than 80 percent of its time to live or if the token is older than 24 hours.Defaults to 1 hour and must be at least 10 minutes.',
      })
      .exactOptional(),
    path: z
      .string()
      .default('')
      .meta({
        description:
          'path is the path relative to the mount point of the file to project the token into.',
      }),
    user: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ServiceAccountTokenProjection represents a projected service account token volume. This projection can be used to insert a service account token into the pods runtime filesystem for use against APIs (Kubernetes API Server or otherwise).',
  })

export type IoK8sApiCoreV1ServiceAccountTokenProjection = z.infer<
  typeof IoK8sApiCoreV1ServiceAccountTokenProjectionSchema
>

export const IoK8sApiCoreV1VolumeProjectionSchema = z
  .object({
    clusterTrustBundle: IoK8sApiCoreV1ClusterTrustBundleProjectionSchema.meta({
      description:
        'clusterTrustBundle allows a pod to access the `.spec.trustBundle` field of ClusterTrustBundle objects in an auto-updating file.\n\nAlpha, gated by the ClusterTrustBundleProjection feature gate.\n\nClusterTrustBundle objects can either be selected by name, or by the combination of signer name and a label selector.\n\nKubelet performs aggressive normalization of the PEM contents written into the pod filesystem.  Esoteric PEM features such as inter-block comments and block headers are stripped.  Certificates are deduplicated. The ordering of certificates within the file is arbitrary, and Kubelet may change the order over time.',
    }).exactOptional(),
    configMap: IoK8sApiCoreV1ConfigMapProjectionSchema.meta({
      description: 'configMap information about the configMap data to project',
    }).exactOptional(),
    downwardAPI: IoK8sApiCoreV1DownwardAPIProjectionSchema.meta({
      description: 'downwardAPI information about the downwardAPI data to project',
    }).exactOptional(),
    podCertificate: IoK8sApiCoreV1PodCertificateProjectionSchema.meta({
      description:
        "podCertificate projects an auto-rotating credential bundle (private key and certificate chain) that the pod can use either as a TLS client or server.\n\nKubelet generates a private key and uses it to send a PodCertificateRequest to the named signer.  Once the signer approves the request and issues a certificate chain, Kubelet writes the key and certificate chain to the pod filesystem.  The pod does not start until certificates have been issued for each podCertificate projected volume source in its spec.\n\nKubelet will begin trying to rotate the certificate at the time indicated by the signer using the PodCertificateRequest.Status.BeginRefreshAt timestamp.\n\nKubelet can write a single file, indicated by the credentialBundlePath field, or separate files, indicated by the keyPath and certificateChainPath fields.\n\nThe credential bundle is a single file in PEM format.  The first PEM entry is the private key (in PKCS#8 format), and the remaining PEM entries are the certificate chain issued by the signer (typically, signers will return their certificate chain in leaf-to-root order).\n\nPrefer using the credential bundle format, since your application code can read it atomically.  If you use keyPath and certificateChainPath, your application must make two separate file reads. If these coincide with a certificate rotation, it is possible that the private key and leaf certificate you read may not correspond to each other.  Your application will need to check for this condition, and re-read until they are consistent.\n\nThe named signer controls chooses the format of the certificate it issues; consult the signer implementation's documentation to learn how to use the certificates it issues.",
    }).exactOptional(),
    secret: IoK8sApiCoreV1SecretProjectionSchema.meta({
      description: 'secret information about the secret data to project',
    }).exactOptional(),
    serviceAccountToken: IoK8sApiCoreV1ServiceAccountTokenProjectionSchema.meta({
      description:
        'serviceAccountToken is information about the serviceAccountToken data to project',
    }).exactOptional(),
  })
  .meta({
    description:
      'Projection that may be projected along with other supported volume types. Exactly one of these fields must be set.',
  })

export type IoK8sApiCoreV1VolumeProjection = z.infer<typeof IoK8sApiCoreV1VolumeProjectionSchema>

export const IoK8sApiCoreV1ProjectedVolumeSourceSchema = z
  .object({
    defaultMode: z
      .int32()
      .meta({
        description:
          'defaultMode are the mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      })
      .exactOptional(),
    defaultUser: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      })
      .exactOptional(),
    sources: z
      .array(IoK8sApiCoreV1VolumeProjectionSchema)
      .meta({
        description:
          'sources is the list of volume projections. Each entry in this list handles one source.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a projected volume source' })

export type IoK8sApiCoreV1ProjectedVolumeSource = z.infer<
  typeof IoK8sApiCoreV1ProjectedVolumeSourceSchema
>

export const IoK8sApiCoreV1QuobyteVolumeSourceSchema = z
  .object({
    group: z
      .string()
      .meta({ description: 'group to map volume access to Default is no group' })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly here will force the Quobyte volume to be mounted with read-only permissions. Defaults to false.',
      })
      .exactOptional(),
    registry: z
      .string()
      .default('')
      .meta({
        description:
          'registry represents a single or multiple Quobyte Registry services specified as a string as host:port pair (multiple entries are separated with commas) which acts as the central registry for volumes',
      }),
    tenant: z
      .string()
      .meta({
        description:
          'tenant owning the given Quobyte volume in the Backend Used with dynamically provisioned Quobyte volumes, value is set by the plugin',
      })
      .exactOptional(),
    user: z
      .string()
      .meta({ description: 'user to map volume access to Defaults to serivceaccount user' })
      .exactOptional(),
    volume: z
      .string()
      .default('')
      .meta({
        description:
          'volume is a string that references an already created Quobyte volume by name.',
      }),
  })
  .meta({
    description:
      'Represents a Quobyte mount that lasts the lifetime of a pod. Quobyte volumes do not support ownership management or SELinux relabeling.',
  })

export type IoK8sApiCoreV1QuobyteVolumeSource = z.infer<
  typeof IoK8sApiCoreV1QuobyteVolumeSourceSchema
>

export const IoK8sApiCoreV1RBDVolumeSourceSchema = z
  .object({
    fsType: z
      .string()
      .meta({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#rbd',
      })
      .exactOptional(),
    image: z
      .string()
      .default('')
      .meta({
        description:
          'image is the rados image name. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      }),
    keyring: z
      .string()
      .default('/etc/ceph/keyring')
      .meta({
        description:
          'keyring is the path to key ring for RBDUser. Default is /etc/ceph/keyring. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      })
      .exactOptional(),
    monitors: z
      .array(z.string())
      .meta({
        description:
          'monitors is a collection of Ceph monitors. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      }),
    pool: z
      .string()
      .default('rbd')
      .meta({
        description:
          'pool is the rados pool name. Default is rbd. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      })
      .exactOptional(),
    secretRef: IoK8sApiCoreV1LocalObjectReferenceSchema.meta({
      description:
        'secretRef is name of the authentication secret for RBDUser. If provided overrides keyring. Default is nil. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
    }).exactOptional(),
    user: z
      .string()
      .default('admin')
      .meta({
        description:
          'user is the rados user name. Default is admin. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a Rados Block Device mount that lasts the lifetime of a pod. RBD volumes support ownership management and SELinux relabeling.',
  })

export type IoK8sApiCoreV1RBDVolumeSource = z.infer<typeof IoK8sApiCoreV1RBDVolumeSourceSchema>

export const IoK8sApiCoreV1ScaleIOVolumeSourceSchema = z
  .object({
    fsType: z
      .string()
      .default('xfs')
      .meta({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Default is "xfs".',
      })
      .exactOptional(),
    gateway: z
      .string()
      .default('')
      .meta({ description: 'gateway is the host address of the ScaleIO API Gateway.' }),
    protectionDomain: z
      .string()
      .meta({
        description:
          'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      })
      .exactOptional(),
    secretRef: IoK8sApiCoreV1LocalObjectReferenceSchema.meta({
      description:
        'secretRef references to the secret for ScaleIO user and other sensitive information. If this is not provided, Login operation will fail.',
    }).exactOptional(),
    sslEnabled: z
      .boolean()
      .meta({
        description: 'sslEnabled Flag enable/disable SSL communication with Gateway, default false',
      })
      .exactOptional(),
    storageMode: z
      .string()
      .default('ThinProvisioned')
      .meta({
        description:
          'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned. Default is ThinProvisioned.',
      })
      .exactOptional(),
    storagePool: z
      .string()
      .meta({
        description:
          'storagePool is the ScaleIO Storage Pool associated with the protection domain.',
      })
      .exactOptional(),
    system: z
      .string()
      .default('')
      .meta({ description: 'system is the name of the storage system as configured in ScaleIO.' }),
    volumeName: z
      .string()
      .meta({
        description:
          'volumeName is the name of a volume already created in the ScaleIO system that is associated with this volume source.',
      }),
  })
  .meta({ description: 'ScaleIOVolumeSource represents a persistent ScaleIO volume' })

export type IoK8sApiCoreV1ScaleIOVolumeSource = z.infer<
  typeof IoK8sApiCoreV1ScaleIOVolumeSourceSchema
>

export const IoK8sApiCoreV1SecretVolumeSourceSchema = z
  .object({
    defaultMode: z
      .int32()
      .meta({
        description:
          'defaultMode is Optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      })
      .exactOptional(),
    defaultUser: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      })
      .exactOptional(),
    items: z
      .array(IoK8sApiCoreV1KeyToPathSchema)
      .meta({
        description:
          "items If unspecified, each key-value pair in the Data field of the referenced Secret will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the Secret, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      })
      .exactOptional(),
    optional: z
      .boolean()
      .meta({
        description: 'optional field specify whether the Secret or its keys must be defined',
      })
      .exactOptional(),
    secretName: z
      .string()
      .meta({
        description:
          "secretName is the name of the secret in the pod's namespace to use. More info: https://kubernetes.io/docs/concepts/storage/volumes#secret",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Adapts a Secret into a volume.\n\nThe contents of the target Secret's Data field will be presented in a volume as files using the keys in the Data field as the file names. Secret volumes support ownership management and SELinux relabeling.",
  })

export type IoK8sApiCoreV1SecretVolumeSource = z.infer<
  typeof IoK8sApiCoreV1SecretVolumeSourceSchema
>

export const IoK8sApiCoreV1StorageOSVolumeSourceSchema = z
  .object({
    fsType: z
      .string()
      .meta({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      })
      .exactOptional(),
    readOnly: z
      .boolean()
      .meta({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      })
      .exactOptional(),
    secretRef: IoK8sApiCoreV1LocalObjectReferenceSchema.meta({
      description:
        'secretRef specifies the secret to use for obtaining the StorageOS API credentials.  If not specified, default values will be attempted.',
    }).exactOptional(),
    volumeName: z
      .string()
      .meta({
        description:
          'volumeName is the human-readable name of the StorageOS volume.  Volume names are only unique within a namespace.',
      }),
    volumeNamespace: z
      .string()
      .meta({
        description:
          'volumeNamespace specifies the scope of the volume within StorageOS.  If no namespace is specified then the Pod\'s namespace will be used.  This allows the Kubernetes name scoping to be mirrored within StorageOS for tighter integration. Set VolumeName to any name to override the default behaviour. Set to "default" if you are not using namespaces within StorageOS. Namespaces that do not pre-exist within StorageOS will be created.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents a StorageOS persistent volume resource.' })

export type IoK8sApiCoreV1StorageOSVolumeSource = z.infer<
  typeof IoK8sApiCoreV1StorageOSVolumeSourceSchema
>

export const IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema = z
  .object({
    fsType: z
      .string()
      .meta({
        description:
          'fsType is filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      })
      .exactOptional(),
    storagePolicyID: z
      .string()
      .meta({
        description:
          'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.',
      })
      .exactOptional(),
    storagePolicyName: z
      .string()
      .meta({
        description:
          'storagePolicyName is the storage Policy Based Management (SPBM) profile name.',
      })
      .exactOptional(),
    volumePath: z
      .string()
      .default('')
      .meta({ description: 'volumePath is the path that identifies vSphere volume vmdk' }),
  })
  .meta({ description: 'Represents a vSphere volume resource.' })

export type IoK8sApiCoreV1VsphereVirtualDiskVolumeSource = z.infer<
  typeof IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1VolumeSchema = z
  .object({
    awsElasticBlockStore: IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema.meta({
      description:
        "awsElasticBlockStore represents an AWS Disk resource that is attached to a kubelet's host machine and then exposed to the pod.\n\nDeprecated: AWSElasticBlockStore is deprecated. All operations for the in-tree awsElasticBlockStore type are redirected to the ebs.csi.aws.com CSI driver. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore",
    }).exactOptional(),
    azureDisk: IoK8sApiCoreV1AzureDiskVolumeSourceSchema.meta({
      description:
        'azureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.\n\nDeprecated: AzureDisk is deprecated. All operations for the in-tree azureDisk type are redirected to the disk.csi.azure.com CSI driver.',
    }).exactOptional(),
    azureFile: IoK8sApiCoreV1AzureFileVolumeSourceSchema.meta({
      description:
        'azureFile represents an Azure File Service mount on the host and bind mount to the pod.\n\nDeprecated: AzureFile is deprecated. All operations for the in-tree azureFile type are redirected to the file.csi.azure.com CSI driver.',
    }).exactOptional(),
    cephfs: IoK8sApiCoreV1CephFSVolumeSourceSchema.meta({
      description:
        "cephfs represents a Ceph FS mount on the host that shares a pod's lifetime.\n\nDeprecated: CephFS is deprecated and the in-tree cephfs type is no longer supported.",
    }).exactOptional(),
    cinder: IoK8sApiCoreV1CinderVolumeSourceSchema.meta({
      description:
        'cinder represents a cinder volume attached and mounted on kubelets host machine.\n\nDeprecated: Cinder is deprecated. All operations for the in-tree cinder type are redirected to the cinder.csi.openstack.org CSI driver. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
    }).exactOptional(),
    configMap: IoK8sApiCoreV1ConfigMapVolumeSourceSchema.meta({
      description: 'configMap represents a configMap that should populate this volume',
    }).exactOptional(),
    csi: IoK8sApiCoreV1CSIVolumeSourceSchema.meta({
      description:
        'csi (Container Storage Interface) represents ephemeral storage that is handled by certain external CSI drivers.',
    }).exactOptional(),
    downwardAPI: IoK8sApiCoreV1DownwardAPIVolumeSourceSchema.meta({
      description:
        'downwardAPI represents downward API about the pod that should populate this volume',
    }).exactOptional(),
    emptyDir: IoK8sApiCoreV1EmptyDirVolumeSourceSchema.meta({
      description:
        "emptyDir represents a temporary directory that shares a pod's lifetime. More info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir",
    }).exactOptional(),
    ephemeral: IoK8sApiCoreV1EphemeralVolumeSourceSchema.meta({
      description:
        "ephemeral represents a volume that is handled by a cluster storage driver. The volume's lifecycle is tied to the pod that defines it - it will be created before the pod starts, and deleted when the pod is removed.\n\nUse this if: a) the volume is only needed while the pod runs, b) features of normal volumes like restoring from snapshot or capacity\n   tracking are needed,\nc) the storage driver is specified through a storage class, and d) the storage driver supports dynamic volume provisioning through\n   a PersistentVolumeClaim (see EphemeralVolumeSource for more\n   information on the connection between this volume type\n   and PersistentVolumeClaim).\n\nUse PersistentVolumeClaim or one of the vendor-specific APIs for volumes that persist for longer than the lifecycle of an individual pod.\n\nUse CSI for light-weight local ephemeral volumes if the CSI driver is meant to be used that way - see the documentation of the driver for more information.\n\nA pod can use both types of ephemeral volumes and persistent volumes at the same time.",
    }).exactOptional(),
    fc: IoK8sApiCoreV1FCVolumeSourceSchema.meta({
      description:
        "fc represents a Fibre Channel resource that is attached to a kubelet's host machine and then exposed to the pod.",
    }).exactOptional(),
    flexVolume: IoK8sApiCoreV1FlexVolumeSourceSchema.meta({
      description:
        'flexVolume represents a generic volume resource that is provisioned/attached using an exec based plugin.\n\nDeprecated: FlexVolume is deprecated. Consider using a CSIDriver instead.',
    }).exactOptional(),
    flocker: IoK8sApiCoreV1FlockerVolumeSourceSchema.meta({
      description:
        "flocker represents a Flocker volume attached to a kubelet's host machine. This depends on the Flocker control service being running.\n\nDeprecated: Flocker is deprecated and the in-tree flocker type is no longer supported.",
    }).exactOptional(),
    gcePersistentDisk: IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema.meta({
      description:
        "gcePersistentDisk represents a GCE Disk resource that is attached to a kubelet's host machine and then exposed to the pod.\n\nDeprecated: GCEPersistentDisk is deprecated. All operations for the in-tree gcePersistentDisk type are redirected to the pd.csi.storage.gke.io CSI driver. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk",
    }).exactOptional(),
    gitRepo: IoK8sApiCoreV1GitRepoVolumeSourceSchema.meta({
      description:
        "gitRepo represents a git repository at a particular revision.\n\nDeprecated: GitRepo is deprecated. To provision a container with a git repo, mount an EmptyDir into an InitContainer that clones the repo using git, then mount the EmptyDir into the Pod's container.",
    }).exactOptional(),
    glusterfs: IoK8sApiCoreV1GlusterfsVolumeSourceSchema.meta({
      description:
        "glusterfs represents a Glusterfs mount on the host that shares a pod's lifetime.\n\nDeprecated: Glusterfs is deprecated and the in-tree glusterfs type is no longer supported.",
    }).exactOptional(),
    hostPath: IoK8sApiCoreV1HostPathVolumeSourceSchema.meta({
      description:
        'hostPath represents a pre-existing file or directory on the host machine that is directly exposed to the container. This is generally used for system agents or other privileged things that are allowed to see the host machine. Most containers will NOT need this. More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
    }).exactOptional(),
    image: IoK8sApiCoreV1ImageVolumeSourceSchema.meta({
      description:
        "image represents an OCI object (a container image or artifact) pulled and mounted on the kubelet's host machine. The volume is resolved at pod startup depending on which PullPolicy value is provided:\n\n- Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails. - Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present. - IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails.\n\nThe volume gets re-resolved if the pod gets deleted and recreated, which means that new remote content will become available on pod recreation. A failure to resolve or pull the image during pod startup will block containers from starting and may add significant latency. Failures will be retried using normal volume backoff and will be reported on the pod reason and message. The types of objects that may be mounted by this volume are defined by the container runtime implementation on a host machine and at minimum must include all valid types supported by the container image field. The OCI object gets mounted in a single directory (spec.containers[*].volumeMounts.mountPath) by merging the manifest layers in the same way as for container images. The volume will be mounted read-only (ro). Sub path mounts for containers are not supported (spec.containers[*].volumeMounts.subpath) before 1.33. The field spec.securityContext.fsGroupChangePolicy has no effect on this volume type.",
    }).exactOptional(),
    iscsi: IoK8sApiCoreV1ISCSIVolumeSourceSchema.meta({
      description:
        "iscsi represents an ISCSI Disk resource that is attached to a kubelet's host machine and then exposed to the pod. More info: https://kubernetes.io/docs/concepts/storage/volumes/#iscsi",
    }).exactOptional(),
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name of the volume. Must be a DNS_LABEL and unique within the pod. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      }),
    nfs: IoK8sApiCoreV1NFSVolumeSourceSchema.meta({
      description:
        "nfs represents an NFS mount on the host that shares a pod's lifetime More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs",
    }).exactOptional(),
    persistentVolumeClaim: IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema.meta({
      description:
        'persistentVolumeClaim represents a reference to a PersistentVolumeClaim in the same namespace. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
    }).exactOptional(),
    photonPersistentDisk: IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema.meta({
      description:
        'photonPersistentDisk represents a PhotonController persistent disk attached and mounted on kubelets host machine.\n\nDeprecated: PhotonPersistentDisk is deprecated and the in-tree photonPersistentDisk type is no longer supported.',
    }).exactOptional(),
    portworxVolume: IoK8sApiCoreV1PortworxVolumeSourceSchema.meta({
      description:
        'portworxVolume represents a portworx volume attached and mounted on kubelets host machine.\n\nDeprecated: PortworxVolume is deprecated. All operations for the in-tree portworxVolume type are redirected to the pxd.portworx.com CSI driver.',
    }).exactOptional(),
    projected: IoK8sApiCoreV1ProjectedVolumeSourceSchema.meta({
      description: 'projected items for all in one resources secrets, configmaps, and downward API',
    }).exactOptional(),
    quobyte: IoK8sApiCoreV1QuobyteVolumeSourceSchema.meta({
      description:
        "quobyte represents a Quobyte mount on the host that shares a pod's lifetime.\n\nDeprecated: Quobyte is deprecated and the in-tree quobyte type is no longer supported.",
    }).exactOptional(),
    rbd: IoK8sApiCoreV1RBDVolumeSourceSchema.meta({
      description:
        "rbd represents a Rados Block Device mount on the host that shares a pod's lifetime.\n\nDeprecated: RBD is deprecated and the in-tree rbd type is no longer supported.",
    }).exactOptional(),
    scaleIO: IoK8sApiCoreV1ScaleIOVolumeSourceSchema.meta({
      description:
        'scaleIO represents a ScaleIO persistent volume attached and mounted on Kubernetes nodes.\n\nDeprecated: ScaleIO is deprecated and the in-tree scaleIO type is no longer supported.',
    }).exactOptional(),
    secret: IoK8sApiCoreV1SecretVolumeSourceSchema.meta({
      description:
        'secret represents a secret that should populate this volume. More info: https://kubernetes.io/docs/concepts/storage/volumes#secret',
    }).exactOptional(),
    storageos: IoK8sApiCoreV1StorageOSVolumeSourceSchema.meta({
      description:
        'storageos represents a StorageOS volume attached and mounted on Kubernetes nodes.\n\nDeprecated: StorageOS is deprecated and the in-tree storageos type is no longer supported.',
    }).exactOptional(),
    vsphereVolume: IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema.meta({
      description:
        'vsphereVolume represents a vSphere volume attached and mounted on kubelets host machine.\n\nDeprecated: VsphereVolume is deprecated. All operations for the in-tree vsphereVolume type are redirected to the csi.vsphere.vmware.com CSI driver.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Volume represents a named volume in a pod that may be accessed by any container in the pod.',
  })

export type IoK8sApiCoreV1Volume = z.infer<typeof IoK8sApiCoreV1VolumeSchema>

export const IoK8sApiCoreV1PodSpecSchema = z
  .object({
    activeDeadlineSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'activeDeadlineSeconds is the optional duration in seconds the pod may be active on the node relative to StartTime before the system will actively try to mark it failed and kill associated containers. Value must be a positive integer.',
      })
      .exactOptional(),
    affinity: IoK8sApiCoreV1AffinitySchema.meta({
      description: "affinity specifies the pod's scheduling constraints",
    }).exactOptional(),
    automountServiceAccountToken: z
      .boolean()
      .meta({
        description:
          'automountServiceAccountToken indicates whether a service account token should be automatically mounted.',
      })
      .exactOptional(),
    containers: z
      .array(IoK8sApiCoreV1ContainerSchema)
      .meta({
        description:
          'containers is the list of containers belonging to the pod. Containers cannot currently be added or removed. There must be at least one container in a Pod. Cannot be updated.',
      }),
    dnsConfig: IoK8sApiCoreV1PodDNSConfigSchema.meta({
      description:
        'dnsConfig specifies the DNS parameters of a pod. Parameters specified here will be merged to the generated DNS configuration based on DNSPolicy.',
    }).exactOptional(),
    dnsPolicy: z
      .string()
      .meta({
        description:
          "dnsPolicy sets the DNS policy for the pod. Defaults to \"ClusterFirst\". Valid values are 'ClusterFirstWithHostNet', 'ClusterFirst', 'Default' or 'None'. DNS parameters given in DNSConfig will be merged with the policy selected with DNSPolicy. To have DNS options set along with hostNetwork, you have to specify DNS policy explicitly to 'ClusterFirstWithHostNet'.",
      })
      .exactOptional(),
    enableServiceLinks: z
      .boolean()
      .meta({
        description:
          "enableServiceLinks indicates whether information about services should be injected into pod's environment variables, matching the syntax of Docker links. Optional: Defaults to true.",
      })
      .exactOptional(),
    ephemeralContainers: z
      .array(IoK8sApiCoreV1EphemeralContainerSchema)
      .meta({
        description:
          "ephemeralContainers is the list of ephemeral containers run in this pod. Ephemeral containers may be run in an existing pod to perform user-initiated actions such as debugging. This list cannot be specified when creating a pod, and it cannot be modified by updating the pod spec. In order to add an ephemeral container to an existing pod, use the pod's ephemeralcontainers subresource.",
      })
      .exactOptional(),
    evictionResponders: z
      .array(IoK8sApiCoreV1EvictionResponderSchema)
      .meta({
        description:
          'evictionResponders reference responders that react to Evictions based on EvictionRequests. Responders should observe and communicate through the Eviction Resource API to help with the graceful termination of a pod. The responders are selected sequentially, according to their specified priority.\n\nResponders should periodically report on an eviction progress by updating the .status.responders[].heartbeatTime field of the Eviction object. If this field is not updated within the heartbeat deadline defined by the Eviction API (currently 20 minutes), the eviction is passed over to the next responder with a lower priority. If there is no other responder, the last default imperative-eviction.k8s.io/evictor responder with a priority of 100 will evict the pod using the imperative Eviction API (pods/<name>/eviction subresource).\n\nThe maximum length of the responders list is 10. Responders are not supported when the pod is part of a PodGroup (.spec.schedulingGroup is set). This field can only be set on creation and is immutable afterwards.',
      })
      .exactOptional(),
    hostAliases: z
      .array(IoK8sApiCoreV1HostAliasSchema)
      .meta({
        description:
          "hostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts file if specified.",
      })
      .exactOptional(),
    hostIPC: z
      .boolean()
      .meta({ description: "hostIPC uses the host's ipc namespace. Optional: Default to false." })
      .exactOptional(),
    hostNetwork: z
      .boolean()
      .meta({
        description:
          "hostNetwork indicates that the pod should use the host's network namespace. When using hostNetwork you should specify ports so the scheduler is aware. When `hostNetwork` is true, specified `hostPort` fields in port definitions must match `containerPort`, and unspecified `hostPort` fields in port definitions are defaulted to match `containerPort`. Default to false. When true, podNetwork may not be set: the pod has no network namespace of its own.",
      })
      .exactOptional(),
    hostPID: z
      .boolean()
      .meta({ description: "hostPID uses the host's pid namespace. Optional: Default to false." })
      .exactOptional(),
    hostUsers: z
      .boolean()
      .meta({
        description:
          "hostUsers specifies whether to use the host's user namespace. Optional: Default to true. If set to true or not present, the pod will be run in the host user namespace, useful for when the pod needs a feature only available to the host user namespace, such as loading a kernel module with CAP_SYS_MODULE. When set to false, a new userns is created for the pod. Setting false is useful for mitigating container breakout vulnerabilities even allowing users to run their containers as root without actually having root privileges on the host.",
      })
      .exactOptional(),
    hostname: z
      .string()
      .meta({
        description:
          "hostname specifies the hostname of the Pod If not specified, the pod's hostname will be set to a system-defined value.",
      })
      .exactOptional(),
    hostnameOverride: z
      .string()
      .meta({
        description:
          "hostnameOverride specifies an explicit override for the pod's hostname as perceived by the pod. This field only specifies the pod's hostname and does not affect its DNS records. When this field is set to a non-empty string: - It takes precedence over the values set in `hostname` and `subdomain`. - The Pod's hostname will be set to this value. - `setHostnameAsFQDN` must be nil or set to false. - `hostNetwork` must be set to false.\n\nThis field must be a valid DNS subdomain as defined in RFC 1123 and contain at most 64 characters.",
      })
      .exactOptional(),
    imagePullSecrets: z
      .array(IoK8sApiCoreV1LocalObjectReferenceSchema)
      .meta({
        description:
          'imagePullSecrets is an optional list of references to secrets in the same namespace to use for pulling any of the images used by this PodSpec. If specified, these secrets will be passed to individual puller implementations for them to use. More info: https://kubernetes.io/docs/concepts/containers/images#specifying-imagepullsecrets-on-a-pod',
      })
      .exactOptional(),
    initContainers: z
      .array(IoK8sApiCoreV1ContainerSchema)
      .meta({
        description:
          'initContainers is the list of initialization containers belonging to the pod. Init containers are executed in order prior to containers being started. If any init container fails, the pod is considered to have failed and is handled according to its restartPolicy. The name for an init container or normal container must be unique among all containers. Init containers may not have Lifecycle actions, Readiness probes, Liveness probes, or Startup probes. The resourceRequirements of an init container are taken into account during scheduling by finding the highest request/limit for each resource type, and then using the max of that value or the sum of the normal containers. Limits are applied to init containers in a similar fashion. Init containers cannot currently be added or removed. Cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/',
      })
      .exactOptional(),
    nodeName: z
      .string()
      .meta({
        description:
          'nodeName indicates in which node this pod is scheduled. If empty, this pod is a candidate for scheduling by the scheduler defined in schedulerName. Once this field is set, the kubelet for this node becomes responsible for the lifecycle of this pod. This field should not be used to express a desire for the pod to be scheduled on a specific node. https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodename',
      })
      .exactOptional(),
    nodeSelector: z
      .record(z.string(), z.string())
      .meta({
        description:
          "nodeSelector is a selector which must be true for the pod to fit on a node. Selector which must match a node's labels for the pod to be scheduled on that node. More info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/",
      })
      .exactOptional(),
    os: IoK8sApiCoreV1PodOSSchema.meta({
      description:
        'os specifies the OS of the containers in the pod. Some pod and container fields are restricted if this is set.\n\nIf the OS field is set to linux, the following fields must be unset: -securityContext.windowsOptions\n\nIf the OS field is set to windows, following fields must be unset: - spec.hostPID - spec.hostIPC - spec.hostUsers - spec.resources - spec.securityContext.appArmorProfile - spec.securityContext.seLinuxOptions - spec.securityContext.seccompProfile - spec.securityContext.fsGroup - spec.securityContext.fsGroupChangePolicy - spec.securityContext.sysctls - spec.shareProcessNamespace - spec.securityContext.runAsUser - spec.securityContext.runAsGroup - spec.securityContext.supplementalGroups - spec.securityContext.supplementalGroupsPolicy - spec.containers[*].securityContext.appArmorProfile - spec.containers[*].securityContext.seLinuxOptions - spec.containers[*].securityContext.seccompProfile - spec.containers[*].securityContext.capabilities - spec.containers[*].securityContext.readOnlyRootFilesystem - spec.containers[*].securityContext.privileged - spec.containers[*].securityContext.allowPrivilegeEscalation - spec.containers[*].securityContext.procMount - spec.containers[*].securityContext.runAsUser - spec.containers[*].securityContext.runAsGroup - spec.containers[*].securityContext.cgroupOptions',
    }).exactOptional(),
    overhead: z
      .record(z.string(), IoK8sApimachineryPkgApiResourceQuantitySchema)
      .meta({
        description:
          'overhead represents the resource overhead associated with running a pod for a given RuntimeClass. This field will be autopopulated at admission time by the RuntimeClass admission controller. If the RuntimeClass admission controller is enabled, overhead must not be set in Pod create requests. The RuntimeClass admission controller will reject Pod create requests which have the overhead already set. If RuntimeClass is configured and selected in the PodSpec, Overhead will be set to the value defined in the corresponding RuntimeClass, otherwise it will remain unset and treated as zero. More info: https://git.k8s.io/enhancements/keps/sig-node/688-pod-overhead/README.md',
      })
      .exactOptional(),
    podNetwork: z
      .string()
      .meta({
        description:
          'podNetwork selects whether a non-hostNetwork pod is attached to the pod network. "Default" attaches the pod to the pod network. "Isolated" gives the pod an isolated network namespace with only the loopback interface configured, not attached to the pod network. This field must be unset if hostNetwork is true. For non-hostNetwork pods, this behaves as if it was set to "Default" if it is not set. If a pod is "Isolated", hostPort and network-based probes and lifecycle handlers are not allowed. This field is immutable on Pods.',
      })
      .exactOptional(),
    preemptionPolicy: z
      .string()
      .meta({
        description:
          'preemptionPolicy is the Policy for preempting pods with lower priority. One of Never, PreemptLowerPriority. When Priority Admission Controller is enabled, it prevents users from setting this field. The admission controller populates this field from PriorityClassName. Defaults to PreemptLowerPriority if unset.',
      })
      .exactOptional(),
    priority: z
      .int32()
      .meta({
        description:
          'priority specifies the priority value. Various system components use this field to find the priority of the pod. When Priority Admission Controller is enabled, it prevents users from setting this field. The admission controller populates this field from PriorityClassName. The higher the value, the higher the priority.',
      })
      .exactOptional(),
    priorityClassName: z
      .string()
      .meta({
        description:
          'priorityClassName if specified, indicates the pod\'s priority. "system-node-critical" and "system-cluster-critical" are two special keywords which indicate the highest priorities with the former being the highest priority. Any other name must be defined by creating a PriorityClass object with that name. If not specified, the pod priority will be default or zero if there is no default.',
      })
      .exactOptional(),
    readinessGates: z
      .array(IoK8sApiCoreV1PodReadinessGateSchema)
      .meta({
        description:
          'readinessGates if specified, all readiness gates will be evaluated for pod readiness. A pod is ready when all its containers are ready AND all conditions specified in the readiness gates have status equal to "True" More info: https://git.k8s.io/enhancements/keps/sig-network/580-pod-readiness-gates',
      })
      .exactOptional(),
    resourceClaims: z
      .array(IoK8sApiCoreV1PodResourceClaimSchema)
      .meta({
        description:
          'resourceClaims defines which ResourceClaims must be allocated and reserved before the Pod is allowed to start. The resources will be made available to those containers which consume them by name. This field is immutable.',
      })
      .exactOptional(),
    resources: IoK8sApiCoreV1ResourceRequirementsSchema.meta({
      description:
        'resources is the total amount of CPU and Memory resources required by all containers in the pod. It supports specifying Requests and Limits for "cpu", "memory" and "hugepages-" resource names only. ResourceClaims are not supported.\n\nThis field enables fine-grained control over resource allocation for the entire pod, allowing resource sharing among containers in a pod.\n\nIf a limit is not specified at the pod level, the pod is limited by the aggregate of its container limits: - For cpu and memory, the aggregate is used only if every init and regular container\n  specifies a limit; otherwise the pod is not limited for that resource.\n- For hugepages, the container limits are summed and unspecified values are treated as 0.\n\nMore details: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
    }).exactOptional(),
    restartPolicy: z
      .string()
      .meta({
        description:
          'restartPolicy is the restart policy for all containers within the pod. One of Always, OnFailure, Never. In some contexts, only a subset of those values may be permitted. Default to Always. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#restart-policy',
      })
      .exactOptional(),
    runtimeClassName: z
      .string()
      .meta({
        description:
          'runtimeClassName refers to a RuntimeClass object in the node.k8s.io group, which should be used to run this pod.  If no RuntimeClass resource matches the named class, the pod will not be run. If unset or empty, the "legacy" RuntimeClass will be used, which is an implicit class with an empty definition that uses the default runtime handler. More info: https://git.k8s.io/enhancements/keps/sig-node/585-runtime-class',
      })
      .exactOptional(),
    schedulerName: z
      .string()
      .meta({
        description:
          'schedulerName specifies the scheduler to dispatch the pod. If not specified, the pod will be dispatched by default scheduler.',
      })
      .exactOptional(),
    schedulingGates: z
      .array(IoK8sApiCoreV1PodSchedulingGateSchema)
      .meta({
        description:
          'schedulingGates is an opaque list of values that if specified will block scheduling the pod. If schedulingGates is not empty, the pod will stay in the SchedulingGated state and the scheduler will not attempt to schedule the pod.\n\nSchedulingGates can only be set at pod creation time, and be removed only afterwards.',
      })
      .exactOptional(),
    schedulingGroup: IoK8sApiCoreV1PodSchedulingGroupSchema.meta({
      description:
        'schedulingGroup provides a reference to the immediate scheduling runtime grouping object that this Pod belongs to. This field is used by the scheduler to identify the group and apply the correct group scheduling policies. The association with a group also impacts other lifecycle aspects of a Pod that are relevant in a wider context of scheduling like preemption, resource attachment, etc. If not specified, the Pod is treated as a single unit in all of these aspects. The group object referenced by this field may not exist at the time the Pod is created. This field is immutable. The scheduler cannot distinguish PodGroup runtime instances that reuse the same namespace and name. Controllers should use a new PodGroup name for each runtime instance. Reusing a name for a PodGroup with different policies may result in Pod placement not conforming to the expected policies.',
    }).exactOptional(),
    securityContext: IoK8sApiCoreV1PodSecurityContextSchema.meta({
      description:
        'securityContext holds pod-level security attributes and common container settings. Optional: Defaults to empty.  See type description for default values of each field.',
    }).exactOptional(),
    serviceAccount: z
      .string()
      .meta({
        description:
          'serviceAccount is a deprecated alias for ServiceAccountName.\n\nDeprecated: Use serviceAccountName instead.',
      })
      .exactOptional(),
    serviceAccountName: z
      .string()
      .meta({
        description:
          'serviceAccountName is the name of the ServiceAccount to use to run this pod. More info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/',
      })
      .exactOptional(),
    setHostnameAsFQDN: z
      .boolean()
      .meta({
        description:
          "setHostnameAsFQDN if true the pod's hostname will be configured as the pod's FQDN, rather than the leaf name (the default). In Linux containers, this means setting the FQDN in the hostname field of the kernel (the nodename field of struct utsname). In Windows containers, this means setting the registry value of hostname for the registry key HKEY_LOCAL_MACHINE\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters to FQDN. If a pod does not have FQDN, this has no effect. Default to false.",
      })
      .exactOptional(),
    shareProcessNamespace: z
      .boolean()
      .meta({
        description:
          'shareProcessNamespace indicates whether to share a single process namespace between all of the containers in a pod. When this is set containers will be able to view and signal processes from other containers in the same pod, and the first process in each container will not be assigned PID 1. HostPID and ShareProcessNamespace cannot both be set. Optional: Default to false.',
      })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({
        description:
          'subdomain specifies the subdomain of the Pod. If specified, the fully qualified Pod hostname will be "<hostname>.<subdomain>.<pod namespace>.svc.<cluster domain>". If not specified, the pod will not have a domainname at all.',
      })
      .exactOptional(),
    terminationGracePeriodSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'terminationGracePeriodSeconds is the optional duration in seconds the pod needs to terminate gracefully. May be decreased in delete request. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). If this value is nil, the default grace period will be used instead. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. Defaults to 30 seconds.',
      })
      .exactOptional(),
    tolerations: z
      .array(IoK8sApiCoreV1TolerationSchema)
      .meta({ description: "tolerations specifies the pod's tolerations." })
      .exactOptional(),
    topologySpreadConstraints: z
      .array(IoK8sApiCoreV1TopologySpreadConstraintSchema)
      .meta({
        description:
          'topologySpreadConstraints describes how a group of pods ought to spread across topology domains. Scheduler will schedule pods in a way which abides by the constraints. All topologySpreadConstraints are ANDed.',
      })
      .exactOptional(),
    volumes: z
      .array(IoK8sApiCoreV1VolumeSchema)
      .meta({
        description:
          'volumes is the list of volumes that can be mounted by containers belonging to the pod. More info: https://kubernetes.io/docs/concepts/storage/volumes',
      })
      .exactOptional(),
  })
  .meta({ description: 'PodSpec is a description of a pod.' })

export type IoK8sApiCoreV1PodSpec = z.infer<typeof IoK8sApiCoreV1PodSpecSchema>

export const IoK8sApiCoreV1PodTemplateSpecSchema = z
  .object({
    metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.default({})
      .meta({
        description:
          "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
      })
      .exactOptional(),
    spec: IoK8sApiCoreV1PodSpecSchema.default({})
      .meta({
        description:
          'spec is the specification of the desired behavior of the pod. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'PodTemplateSpec describes the data a pod should have when created from a template',
  })

export type IoK8sApiCoreV1PodTemplateSpec = z.infer<typeof IoK8sApiCoreV1PodTemplateSpecSchema>

export const IoK8sApiAppsV1RollingUpdateDaemonSetSchema = z
  .object({
    maxSurge: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.meta({
      description:
        'maxSurge is the maximum number of nodes with an existing available DaemonSet pod that can have an updated DaemonSet pod during an update. Value can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%). This can not be 0 if MaxUnavailable is 0. Absolute number is calculated from percentage by rounding up to a minimum of 1. Default value is 0. Example: when this is set to 30%, at most 30% of the total number of nodes that should be running the daemon pod (i.e. status.desiredNumberScheduled) can have their a new pod created before the old pod is marked as deleted. The update starts by launching new pods on 30% of nodes. Once an updated pod is available (Ready for at least minReadySeconds) the old DaemonSet pod on that node is marked deleted. If the old pod becomes unavailable for any reason (Ready transitions to false, is evicted, or is drained) an updated pod is immediately created on that node without considering surge limits. Allowing surge implies the possibility that the resources consumed by the daemonset on any given node can double if the readiness check fails, and so resource intensive daemonsets should take into account that they may cause evictions during disruption.',
    }).exactOptional(),
    maxUnavailable: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.meta({
      description:
        'maxUnavailable is the maximum number of DaemonSet pods that can be unavailable during the update. Value can be an absolute number (ex: 5) or a percentage of total number of DaemonSet pods at the start of the update (ex: 10%). Absolute number is calculated from percentage by rounding up. This cannot be 0 if MaxSurge is 0 Default value is 1. Example: when this is set to 30%, at most 30% of the total number of nodes that should be running the daemon pod (i.e. status.desiredNumberScheduled) can have their pods stopped for an update at any given time. The update starts by stopping at most 30% of those DaemonSet pods and then brings up new DaemonSet pods in their place. Once the new pods are available, it then proceeds onto other DaemonSet pods, thus ensuring that at least 70% of original number of DaemonSet pods are available at all times during the update.',
    }).exactOptional(),
  })
  .meta({ description: 'Spec to control the desired behavior of daemon set rolling update.' })

export type IoK8sApiAppsV1RollingUpdateDaemonSet = z.infer<
  typeof IoK8sApiAppsV1RollingUpdateDaemonSetSchema
>

export const IoK8sApiAppsV1DaemonSetUpdateStrategySchema = z
  .object({
    rollingUpdate: IoK8sApiAppsV1RollingUpdateDaemonSetSchema.meta({
      description: 'rollingUpdate config params. Present only if type = "RollingUpdate".',
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'type of daemon set update. Can be "RollingUpdate" or "OnDelete". Default is RollingUpdate.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'DaemonSetUpdateStrategy is a struct used to control the update strategy for a DaemonSet.',
  })

export type IoK8sApiAppsV1DaemonSetUpdateStrategy = z.infer<
  typeof IoK8sApiAppsV1DaemonSetUpdateStrategySchema
>

export const IoK8sApiAppsV1DaemonSetSpecSchema = z
  .object({
    minReadySeconds: z
      .int32()
      .meta({
        description:
          'minReadySeconds is the minimum number of seconds for which a newly created DaemonSet pod should be ready without any of its container crashing, for it to be considered available. Defaults to 0 (pod will be considered available as soon as it is ready).',
      })
      .exactOptional(),
    revisionHistoryLimit: z
      .int32()
      .meta({
        description:
          'revisionHistoryLimit is the maximum number of old revisions to retain to allow rollback. This is a pointer to distinguish between explicit zero and not specified. Defaults to 10.',
      })
      .exactOptional(),
    selector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.meta({
      description:
        "selector is the label query to identify pods that are managed by the daemon set. Must match in order to be controlled. It must match the pod template's labels. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors",
    }),
    template: IoK8sApiCoreV1PodTemplateSpecSchema.default({}).meta({
      description:
        'template describes the pod that will be created. The DaemonSet will create exactly one copy of this pod on every node that matches the template\'s node selector (or on every node if no node selector is specified). The only allowed template.spec.restartPolicy value is "Always". More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicationcontroller#pod-template',
    }),
    updateStrategy: IoK8sApiAppsV1DaemonSetUpdateStrategySchema.default({})
      .meta({ description: 'updateStrategy to replace existing DaemonSet pods with new pods.' })
      .exactOptional(),
  })
  .meta({ description: 'DaemonSetSpec is the specification of a daemon set.' })

export type IoK8sApiAppsV1DaemonSetSpec = z.infer<typeof IoK8sApiAppsV1DaemonSetSpecSchema>

export const IoK8sApiAppsV1DaemonSetConditionSchema = z
  .object({
    lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description:
        'lastTransitionTime is the last time the condition transitioned from one status to another.',
    }).exactOptional(),
    message: z
      .string()
      .meta({
        description: 'message is a human readable string indicating details about the transition.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: "reason for the condition's last transition." })
      .exactOptional(),
    status: z
      .string()
      .default('')
      .meta({ description: 'status of the condition, one of True, False, Unknown.' })
      .exactOptional(),
    type: z
      .string()
      .default('')
      .meta({ description: 'type of DaemonSet condition.' })
      .exactOptional(),
  })
  .meta({
    description: 'DaemonSetCondition describes the state of a DaemonSet at a certain point.',
  })

export type IoK8sApiAppsV1DaemonSetCondition = z.infer<
  typeof IoK8sApiAppsV1DaemonSetConditionSchema
>

export const IoK8sApiAppsV1DaemonSetStatusSchema = z
  .object({
    collisionCount: z
      .int32()
      .meta({
        description:
          'collisionCount is the number of hash collisions for the DaemonSet. The DaemonSet controller uses this field as a collision avoidance mechanism when it needs to create the name for the newest ControllerRevision.',
      })
      .exactOptional(),
    conditions: z
      .array(IoK8sApiAppsV1DaemonSetConditionSchema)
      .meta({
        description:
          "conditions lists the latest available observations of a DaemonSet's current state.",
      })
      .exactOptional(),
    currentNumberScheduled: z
      .int32()
      .default(0)
      .meta({
        description:
          'currentNumberScheduled is the number of nodes that are running at least 1 daemon pod and are supposed to run the daemon pod. More info: https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/',
      }),
    desiredNumberScheduled: z
      .int32()
      .default(0)
      .meta({
        description:
          'desiredNumberScheduled is the total number of nodes that should be running the daemon pod (including nodes correctly running the daemon pod). More info: https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/',
      }),
    numberAvailable: z
      .int32()
      .meta({
        description:
          'numberAvailable is the number of nodes that should be running the daemon pod and have one or more of the daemon pod running and available (ready for at least spec.minReadySeconds).',
      })
      .exactOptional(),
    numberMisscheduled: z
      .int32()
      .default(0)
      .meta({
        description:
          'numberMisscheduled is the number of nodes that are running the daemon pod, but are not supposed to run the daemon pod. More info: https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/',
      }),
    numberReady: z
      .int32()
      .default(0)
      .meta({
        description:
          'numberReady is the number of nodes that should be running the daemon pod and have one or more of the daemon pod running with a Ready Condition.',
      }),
    numberUnavailable: z
      .int32()
      .meta({
        description:
          'numberUnavailable is the number of nodes that should be running the daemon pod and have none of the daemon pod running and available (ready for at least spec.minReadySeconds).',
      })
      .exactOptional(),
    observedGeneration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'observedGeneration is the most recent generation observed by the daemon set controller.',
      })
      .exactOptional(),
    updatedNumberScheduled: z
      .int32()
      .meta({
        description:
          'updatedNumberScheduled is the total number of nodes that are running updated daemon pod.',
      })
      .exactOptional(),
  })
  .meta({ description: 'DaemonSetStatus represents the current status of a daemon set.' })

export type IoK8sApiAppsV1DaemonSetStatus = z.infer<typeof IoK8sApiAppsV1DaemonSetStatusSchema>

export const IoK8sApiAppsV1DaemonSetSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.default({})
      .meta({
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      })
      .exactOptional(),
    spec: IoK8sApiAppsV1DaemonSetSpecSchema.default({}).meta({
      description:
        'spec defines the desired behavior of this daemon set. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
    }),
    status: IoK8sApiAppsV1DaemonSetStatusSchema.default({})
      .meta({
        description:
          'status is the current status of this daemon set. This data may be out of date by some window of time. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      })
      .exactOptional(),
  })
  .meta({ description: 'DaemonSet represents the configuration of a daemon set.' })

export type IoK8sApiAppsV1DaemonSet = z.infer<typeof IoK8sApiAppsV1DaemonSetSchema>

export const IoK8sApiAppsV1DaemonSetListSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    items: z.array(IoK8sApiAppsV1DaemonSetSchema).meta({ description: 'A list of daemon sets.' }),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.default({})
      .meta({
        description:
          'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      })
      .exactOptional(),
  })
  .meta({ description: 'DaemonSetList is a collection of daemon sets.' })

export type IoK8sApiAppsV1DaemonSetList = z.infer<typeof IoK8sApiAppsV1DaemonSetListSchema>

export const IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionModeSchema = z
  .object({})
  .meta({
    description:
      'WorkloadPodGroupAllDisruptionMode indicates that all pods in the group must be disrupted together.',
  })

export type IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionMode = z.infer<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionModeSchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionModeSchema = z
  .object({})
  .meta({
    description:
      'WorkloadPodGroupSingleDisruptionMode indicates that individual pods can be disrupted independently.',
  })

export type IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionMode = z.infer<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionModeSchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupDisruptionModeSchema = z
  .object({
    all: IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionModeSchema.meta({
      description: 'all specifies that all pods in the group must be disrupted together.',
    }).exactOptional(),
    single: IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionModeSchema.meta({
      description: 'single specifies that pods can be disrupted independently from each other.',
    }).exactOptional(),
  })
  .meta({
    description:
      'WorkloadPodGroupDisruptionMode defines how individual pods within a group can be disrupted. Exactly one mode must be set.',
  })

export type IoK8sApiSchedulingV1WorkloadPodGroupDisruptionMode = z.infer<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupDisruptionModeSchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupResourceClaimSchema = z
  .object({
    name: z
      .string()
      .default('')
      .meta({
        description:
          'name uniquely identifies this resource claim inside the group. This field is required. It must be a DNS_LABEL.',
      }),
    resourceClaimName: z
      .string()
      .meta({
        description:
          'resourceClaimName is the name of a ResourceClaim object in the same namespace. This field is optional. If it is not specified, no resource claim is used. If set, it must be a DNS subdomain.',
      })
      .exactOptional(),
    resourceClaimTemplateName: z
      .string()
      .meta({
        description:
          'resourceClaimTemplateName is the name of a ResourceClaimTemplate object in the same namespace. This field is optional. If it is not specified, no resource claim template is used. If set, it must be a DNS subdomain.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'WorkloadPodGroupResourceClaim references a dynamic resource claim that is shared across pods in the group.',
  })

export type IoK8sApiSchedulingV1WorkloadPodGroupResourceClaim = z.infer<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupResourceClaimSchema
>

export const IoK8sApiSchedulingV1WorkloadTopologyConstraintSchema = z
  .object({
    key: z
      .string()
      .default('')
      .meta({
        description:
          'key specifies the key of the node label representing the topology domain. All pods within the PodGroup (or CompositePodGroup) must be colocated within the same domain instance. Different groups can land on different domain instances even if they derive from the same template. Nodes where this label is missing or has an empty value do not belong to any domain instance, so pods within the PodGroup/CompositePodGroup cannot be scheduled onto them. Examples: "topology.kubernetes.io/rack"',
      }),
  })
  .meta({
    description:
      'WorkloadTopologyConstraint defines a topology constraint for a group of pods managed by a workload controller.',
  })

export type IoK8sApiSchedulingV1WorkloadTopologyConstraint = z.infer<
  typeof IoK8sApiSchedulingV1WorkloadTopologyConstraintSchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraintsSchema = z
  .object({
    topology: z
      .array(IoK8sApiSchedulingV1WorkloadTopologyConstraintSchema)
      .meta({
        description:
          'topology specifies desired topological placements for all pods within the pod group. If unset, no topology placement is requested.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'WorkloadPodGroupSchedulingConstraints defines leaf-level scheduling constraints, such as topology.',
  })

export type IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraints = z.infer<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraintsSchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicySchema = z
  .object({})
  .meta({
    description:
      'WorkloadPodGroupBasicSchedulingPolicy indicates standard Kubernetes scheduling behavior.',
  })

export type IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicy = z.infer<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicySchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicySchema = z
  .object({
    minCount: z
      .int32()
      .meta({
        description:
          'minCount is the minimum number of pods that must be scheduled at the same time for the scheduler to admit the entire group. This field is optional. If it is not specified, the controller should inject a context-specific sane default (e.g., parallelism for a Job). If set, it must be a positive integer.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'WorkloadPodGroupGangSchedulingPolicy defines the parameters for gang (all-or-nothing) scheduling.',
  })

export type IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicy = z.infer<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicySchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicySchema = z
  .object({
    basic: IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicySchema.meta({
      description:
        'basic specifies that standard, pod-by-pod Kubernetes scheduling behavior should be used.',
    }).exactOptional(),
    gang: IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicySchema.meta({
      description: 'gang specifies all-or-nothing scheduling semantics.',
    }).exactOptional(),
  })
  .meta({
    description:
      'WorkloadPodGroupSchedulingPolicy defines the scheduling policy for a group of pods managed by a workload controller. Exactly one policy must be set.',
  })

export type IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicy = z.infer<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicySchema
>

export const IoK8sApiAppsV1DeploymentSchedulingConfigurationSchema = z
  .object({
    disruptionMode: IoK8sApiSchedulingV1WorkloadPodGroupDisruptionModeSchema.meta({
      description:
        "disruptionMode defines the mode in which the Deployment's pods can be disrupted. One of Single or All. If omitted, standard per-pod disruption behavior is used. The All mode requires a gang schedulingPolicy. disruptionMode affects scheduler preemption only. It does not affect eviction or PodDisruptionBudgets.",
    }).exactOptional(),
    resourceClaims: z
      .array(IoK8sApiSchedulingV1WorkloadPodGroupResourceClaimSchema)
      .meta({
        description:
          "resourceClaims defines which ResourceClaims may be shared among Pods in the Deployment. Pods consume the devices allocated to a PodGroup's claim by defining a claim in its own Spec.ResourceClaims that matches the PodGroup's claim exactly. The claim must have the same name and refer to the same ResourceClaim or ResourceClaimTemplate. At most 4 claims may be set, matching the limit on the resulting PodGroup.",
      })
      .exactOptional(),
    schedulingConstraints: IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraintsSchema.meta({
      description:
        "schedulingConstraints defines optional scheduling constraints (e.g. topology) for the Deployment's pods.",
    }).exactOptional(),
    schedulingPolicy: IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicySchema.meta({
      description:
        'schedulingPolicy defines the scheduling policy for this Deployment. If spec.scheduling.schedulingPolicy is omitted, the Basic policy is used. Otherwise, exactly one of Basic or Gang must be set. For Gang, minCount may be omitted to derive it from replicas.',
    }).exactOptional(),
  })
  .meta({
    description:
      'DeploymentSchedulingConfiguration composes the reusable scheduling building blocks from scheduling.k8s.io for use on a Deployment.',
  })

export type IoK8sApiAppsV1DeploymentSchedulingConfiguration = z.infer<
  typeof IoK8sApiAppsV1DeploymentSchedulingConfigurationSchema
>

export const IoK8sApiAppsV1RollingUpdateDeploymentSchema = z
  .object({
    maxSurge: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.meta({
      description:
        'maxSurge is the maximum number of pods that can be scheduled above the desired number of pods. Value can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%). This can not be 0 if MaxUnavailable is 0. Absolute number is calculated from percentage by rounding up. Defaults to 25%. Example: when this is set to 30%, the new ReplicaSet can be scaled up immediately when the rolling update starts, such that the total number of old and new pods do not exceed 130% of desired pods. Once old pods have been killed, new ReplicaSet can be scaled up further, ensuring that total number of pods running at any time during the update is at most 130% of desired pods.',
    }).exactOptional(),
    maxUnavailable: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.meta({
      description:
        'maxUnavailable is the maximum number of pods that can be unavailable during the update. Value can be an absolute number (ex: 5) or a percentage of desired pods (ex: 10%). Absolute number is calculated from percentage by rounding down. This can not be 0 if MaxSurge is 0. Defaults to 25%. Example: when this is set to 30%, the old ReplicaSet can be scaled down to 70% of desired pods immediately when the rolling update starts. Once new pods are ready, old ReplicaSet can be scaled down further, followed by scaling up the new ReplicaSet, ensuring that the total number of pods available at all times during the update is at least 70% of desired pods.',
    }).exactOptional(),
  })
  .meta({ description: 'Spec to control the desired behavior of rolling update.' })

export type IoK8sApiAppsV1RollingUpdateDeployment = z.infer<
  typeof IoK8sApiAppsV1RollingUpdateDeploymentSchema
>

export const IoK8sApiAppsV1DeploymentStrategySchema = z
  .object({
    rollingUpdate: IoK8sApiAppsV1RollingUpdateDeploymentSchema.meta({
      description: 'rollingUpdate config params. Present only if type = RollingUpdate.',
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'type of deployment. Can be "Recreate" or "RollingUpdate". Default is RollingUpdate.',
      })
      .exactOptional(),
  })
  .meta({ description: 'DeploymentStrategy describes how to replace existing pods with new ones.' })

export type IoK8sApiAppsV1DeploymentStrategy = z.infer<
  typeof IoK8sApiAppsV1DeploymentStrategySchema
>

export const IoK8sApiAppsV1DeploymentSpecSchema = z
  .object({
    minReadySeconds: z
      .int32()
      .meta({
        description:
          'minReadySeconds is the minimum number of seconds for which a newly created pod should be ready without any of its container crashing, for it to be considered available. Defaults to 0 (pod will be considered available as soon as it is ready).',
      })
      .exactOptional(),
    paused: z
      .boolean()
      .meta({ description: 'paused indicates that the deployment is paused.' })
      .exactOptional(),
    progressDeadlineSeconds: z
      .int32()
      .meta({
        description:
          'progressDeadlineSeconds is the maximum time in seconds for a deployment to make progress before it is considered to be failed. The deployment controller will continue to process failed deployments and a condition with a ProgressDeadlineExceeded reason will be surfaced in the deployment status. Note that progress will not be estimated during the time a deployment is paused. Defaults to 600s.',
      })
      .exactOptional(),
    replicas: z
      .int32()
      .meta({
        description:
          'replicas is the desired number of pods. This is a pointer to distinguish between explicit zero and not specified. Defaults to 1.',
      })
      .exactOptional(),
    revisionHistoryLimit: z
      .int32()
      .meta({
        description:
          'revisionHistoryLimit is the maximum number of old ReplicaSets to retain to allow rollback. This is a pointer to distinguish between explicit zero and not specified. Defaults to 10.',
      })
      .exactOptional(),
    scheduling: IoK8sApiAppsV1DeploymentSchedulingConfigurationSchema.meta({
      description:
        'scheduling defines the Workload-aware Scheduling configuration for this Deployment. When set, it specifies the scheduling policy (basic or gang), topology constraints, disruption mode, and shared resource claims. When spec.scheduling is omitted, no Workload or PodGroup is created and the Deployment uses standard pod-by-pod scheduling. This field is gated by the WorkloadWithDeployment feature gate. Once set, this field is immutable except for schedulingPolicy.gang.minCount.\n\n- The scheduling field can only be set when the Deployment is created. - A gang schedulingPolicy requires strategy.type Recreate. - When schedulingPolicy.gang.minCount is set, replicas must be 0 or at least minCount. - template.spec.schedulingGroup must be unset.',
    }).exactOptional(),
    selector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.meta({
      description:
        "selector is a label selector for pods. Existing ReplicaSets whose pods are selected by this will be the ones affected by this deployment. It must match the pod template's labels.",
    }),
    strategy: IoK8sApiAppsV1DeploymentStrategySchema.default({})
      .meta({ description: 'strategy to use to replace existing Deployment pods with new ones.' })
      .exactOptional(),
    template: IoK8sApiCoreV1PodTemplateSpecSchema.default({}).meta({
      description:
        'template describes the pods that will be created. The only allowed template.spec.restartPolicy value is "Always".',
    }),
  })
  .meta({
    description: 'DeploymentSpec is the specification of the desired behavior of the Deployment.',
  })

export type IoK8sApiAppsV1DeploymentSpec = z.infer<typeof IoK8sApiAppsV1DeploymentSpecSchema>

export const IoK8sApiAppsV1DeploymentConditionSchema = z
  .object({
    lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description:
        'lastTransitionTime is the last time the condition transitioned from one status to another.',
    }).exactOptional(),
    lastUpdateTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description: 'lastUpdateTime is the last time this condition was updated.',
    }).exactOptional(),
    message: z
      .string()
      .meta({
        description: 'message is a human readable string indicating details about the transition.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: "reason for the condition's last transition." })
      .exactOptional(),
    status: z
      .string()
      .default('')
      .meta({ description: 'status of the condition, one of True, False, Unknown.' })
      .exactOptional(),
    type: z
      .string()
      .default('')
      .meta({ description: 'type of deployment condition.' })
      .exactOptional(),
  })
  .meta({
    description: 'DeploymentCondition describes the state of a deployment at a certain point.',
  })

export type IoK8sApiAppsV1DeploymentCondition = z.infer<
  typeof IoK8sApiAppsV1DeploymentConditionSchema
>

export const IoK8sApiAppsV1DeploymentStatusSchema = z
  .object({
    availableReplicas: z
      .int32()
      .meta({
        description:
          'availableReplicas is the total number of available non-terminating pods (ready for at least minReadySeconds) targeted by this deployment.',
      })
      .exactOptional(),
    collisionCount: z
      .int32()
      .meta({
        description:
          'collisionCount is the number of hash collisions for the Deployment. The Deployment controller uses this field as a collision avoidance mechanism when it needs to create the name for the newest ReplicaSet.',
      })
      .exactOptional(),
    conditions: z
      .array(IoK8sApiAppsV1DeploymentConditionSchema)
      .meta({
        description:
          "conditions lists the latest available observations of a deployment's current state.",
      })
      .exactOptional(),
    observedGeneration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'observedGeneration is the generation observed by the deployment controller.',
      })
      .exactOptional(),
    readyReplicas: z
      .int32()
      .meta({
        description:
          'readyReplicas is the total number of non-terminating pods targeted by this Deployment with a Ready Condition.',
      })
      .exactOptional(),
    replicas: z
      .int32()
      .meta({
        description:
          'replicas is the total number of non-terminating pods targeted by this deployment (their labels match the selector).',
      })
      .exactOptional(),
    terminatingReplicas: z
      .int32()
      .meta({
        description:
          'terminatingReplicas is the number of terminating pods targeted by this deployment. Terminating pods have a non-null .metadata.deletionTimestamp and have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).',
      })
      .exactOptional(),
    unavailableReplicas: z
      .int32()
      .meta({
        description:
          'unavailableReplicas is the total number of unavailable pods targeted by this deployment. This is the total number of pods that are still required for the deployment to have 100% available capacity. They may either be pods that are running but not yet available or pods that still have not been created.',
      })
      .exactOptional(),
    updatedReplicas: z
      .int32()
      .meta({
        description:
          'updatedReplicas is total number of non-terminating pods targeted by this deployment that have the desired template spec.',
      })
      .exactOptional(),
  })
  .meta({ description: 'DeploymentStatus is the most recently observed status of the Deployment.' })

export type IoK8sApiAppsV1DeploymentStatus = z.infer<typeof IoK8sApiAppsV1DeploymentStatusSchema>

export const IoK8sApiAppsV1DeploymentSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.default({})
      .meta({
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      })
      .exactOptional(),
    spec: IoK8sApiAppsV1DeploymentSpecSchema.default({}).meta({
      description: 'spec defines the desired behavior of the Deployment.',
    }),
    status: IoK8sApiAppsV1DeploymentStatusSchema.default({})
      .meta({ description: 'status is the most recently observed status of the Deployment.' })
      .exactOptional(),
  })
  .meta({ description: 'Deployment enables declarative updates for Pods and ReplicaSets.' })

export type IoK8sApiAppsV1Deployment = z.infer<typeof IoK8sApiAppsV1DeploymentSchema>

export const IoK8sApiAppsV1DeploymentListSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    items: z
      .array(IoK8sApiAppsV1DeploymentSchema)
      .meta({ description: 'items is the list of Deployments.' }),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.default({})
      .meta({ description: 'metadata is the standard list metadata.' })
      .exactOptional(),
  })
  .meta({ description: 'DeploymentList is a list of Deployments.' })

export type IoK8sApiAppsV1DeploymentList = z.infer<typeof IoK8sApiAppsV1DeploymentListSchema>

export const IoK8sApiAppsV1ReplicaSetSpecSchema = z
  .object({
    minReadySeconds: z
      .int32()
      .meta({
        description:
          'minReadySeconds is the minimum number of seconds for which a newly created pod should be ready without any of its container crashing, for it to be considered available. Defaults to 0 (pod will be considered available as soon as it is ready)',
      })
      .exactOptional(),
    replicas: z
      .int32()
      .meta({
        description:
          'replicas is the number of desired pods. This is a pointer to distinguish between explicit zero and unspecified. Defaults to 1. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
      })
      .exactOptional(),
    selector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.meta({
      description:
        "selector is a label query over pods that should match the replica count. Label keys and values that must match in order to be controlled by this replica set. It must match the pod template's labels. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors",
    }),
    template: IoK8sApiCoreV1PodTemplateSpecSchema.default({})
      .meta({
        description:
          'template is the object that describes the pod that will be created if insufficient replicas are detected. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/#pod-template',
      })
      .exactOptional(),
  })
  .meta({ description: 'ReplicaSetSpec is the specification of a ReplicaSet.' })

export type IoK8sApiAppsV1ReplicaSetSpec = z.infer<typeof IoK8sApiAppsV1ReplicaSetSpecSchema>

export const IoK8sApiAppsV1ReplicaSetConditionSchema = z
  .object({
    lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description:
        'lastTransitionTime is the last time the condition transitioned from one status to another.',
    }).exactOptional(),
    message: z
      .string()
      .meta({
        description: 'message is a human readable string indicating details about the transition.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: "reason for the condition's last transition." })
      .exactOptional(),
    status: z
      .string()
      .default('')
      .meta({ description: 'status of the condition, one of True, False, Unknown.' })
      .exactOptional(),
    type: z
      .string()
      .default('')
      .meta({ description: 'type of replica set condition.' })
      .exactOptional(),
  })
  .meta({
    description: 'ReplicaSetCondition describes the state of a replica set at a certain point.',
  })

export type IoK8sApiAppsV1ReplicaSetCondition = z.infer<
  typeof IoK8sApiAppsV1ReplicaSetConditionSchema
>

export const IoK8sApiAppsV1ReplicaSetStatusSchema = z
  .object({
    availableReplicas: z
      .int32()
      .meta({
        description:
          'availableReplicas is the number of available non-terminating pods (ready for at least minReadySeconds) for this ReplicaSet.',
      })
      .exactOptional(),
    conditions: z
      .array(IoK8sApiAppsV1ReplicaSetConditionSchema)
      .meta({
        description:
          "conditions lists the latest available observations of a ReplicaSet's current state.",
      })
      .exactOptional(),
    fullyLabeledReplicas: z
      .int32()
      .meta({
        description:
          'fullyLabeledReplicas is the number of non-terminating pods that have labels matching the labels of the pod template of the ReplicaSet.',
      })
      .exactOptional(),
    observedGeneration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'observedGeneration reflects the generation of the most recently observed ReplicaSet.',
      })
      .exactOptional(),
    readyReplicas: z
      .int32()
      .meta({
        description:
          'readyReplicas is the number of non-terminating pods targeted by this ReplicaSet with a Ready Condition.',
      })
      .exactOptional(),
    replicas: z
      .int32()
      .default(0)
      .meta({
        description:
          'replicas is the most recently observed number of non-terminating pods. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
      }),
    terminatingReplicas: z
      .int32()
      .meta({
        description:
          'terminatingReplicas is the number of terminating pods for this ReplicaSet. Terminating pods have a non-null .metadata.deletionTimestamp and have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).',
      })
      .exactOptional(),
  })
  .meta({ description: 'ReplicaSetStatus represents the current status of a ReplicaSet.' })

export type IoK8sApiAppsV1ReplicaSetStatus = z.infer<typeof IoK8sApiAppsV1ReplicaSetStatusSchema>

export const IoK8sApiAppsV1ReplicaSetSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.default({})
      .meta({
        description:
          'metadata is the standard object metadata. If the Labels of a ReplicaSet are empty, they are defaulted to be the same as the Pod(s) that the ReplicaSet manages. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      })
      .exactOptional(),
    spec: IoK8sApiAppsV1ReplicaSetSpecSchema.default({}).meta({
      description:
        'spec defines the specification of the desired behavior of the ReplicaSet. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
    }),
    status: IoK8sApiAppsV1ReplicaSetStatusSchema.default({})
      .meta({
        description:
          'status is the most recently observed status of the ReplicaSet. This data may be out of date by some window of time. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ReplicaSet ensures that a specified number of pod replicas are running at any given time.',
  })

export type IoK8sApiAppsV1ReplicaSet = z.infer<typeof IoK8sApiAppsV1ReplicaSetSchema>

export const IoK8sApiAppsV1ReplicaSetListSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    items: z
      .array(IoK8sApiAppsV1ReplicaSetSchema)
      .meta({
        description:
          'List of ReplicaSets. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
      }),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.default({})
      .meta({
        description:
          'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
  })
  .meta({ description: 'ReplicaSetList is a collection of ReplicaSets.' })

export type IoK8sApiAppsV1ReplicaSetList = z.infer<typeof IoK8sApiAppsV1ReplicaSetListSchema>

export const IoK8sApiAppsV1RollingUpdateStatefulSetStrategySchema = z
  .object({
    maxUnavailable: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.meta({
      description:
        'maxUnavailable is the maximum number of pods that can be unavailable during the update. Value can be an absolute number (ex: 5) or a percentage of pods in the update range (ex: 10%). Absolute number is calculated from percentage by rounding down. This can not be 0. Defaults to 1. This field is beta-level and is enabled by default. The field applies only to pods in the update range (ordinals greater than or equal to Partition, up to Replicas-1). Unavailable pods below Partition are not counted towards MaxUnavailable. When MaxUnavailable is a percentage, it is calculated from the number of pods in that update range (Replicas - Partition), not from all replicas. This setting might not be effective for the OrderedReady podManagementPolicy. That policy ensures pods are created and become ready one at a time.',
    }).exactOptional(),
    partition: z
      .int32()
      .meta({
        description:
          'partition indicates the ordinal at which the StatefulSet should be partitioned for updates. During a rolling update, all pods from ordinal Replicas-1 to Partition are updated. All pods from ordinal Partition-1 to 0 remain untouched. This is helpful in being able to do a canary based deployment. The default value is 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'RollingUpdateStatefulSetStrategy is used to communicate parameter for RollingUpdateStatefulSetStrategyType.',
  })

export type IoK8sApiAppsV1RollingUpdateStatefulSetStrategy = z.infer<
  typeof IoK8sApiAppsV1RollingUpdateStatefulSetStrategySchema
>

export const IoK8sApiAppsV1StatefulSetOrdinalsSchema = z
  .object({
    start: z
      .int32()
      .default(0)
      .meta({
        description:
          "start is the number representing the first replica's index. It may be used to number replicas from an alternate index (eg: 1-indexed) over the default 0-indexed names, or to orchestrate progressive movement of replicas from one StatefulSet to another. If set, replica indices will be in the range:\n  [.spec.ordinals.start, .spec.ordinals.start + .spec.replicas).\nIf unset, defaults to 0. Replica indices will be in the range:\n  [0, .spec.replicas).",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'StatefulSetOrdinals describes the policy used for replica ordinal assignment in this StatefulSet.',
  })

export type IoK8sApiAppsV1StatefulSetOrdinals = z.infer<
  typeof IoK8sApiAppsV1StatefulSetOrdinalsSchema
>

export const IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicySchema = z
  .object({
    whenDeleted: z
      .string()
      .meta({
        description:
          'whenDeleted specifies what happens to PVCs created from StatefulSet VolumeClaimTemplates when the StatefulSet is deleted. The default policy of `Retain` causes PVCs to not be affected by StatefulSet deletion. The `Delete` policy causes those PVCs to be deleted.',
      })
      .exactOptional(),
    whenScaled: z
      .string()
      .meta({
        description:
          'whenScaled specifies what happens to PVCs created from StatefulSet VolumeClaimTemplates when the StatefulSet is scaled down. The default policy of `Retain` causes PVCs to not be affected by a scaledown. The `Delete` policy causes the associated PVCs for any excess pods above the replica count to be deleted.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'StatefulSetPersistentVolumeClaimRetentionPolicy describes the policy used for PVCs created from the StatefulSet VolumeClaimTemplates.',
  })

export type IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicy = z.infer<
  typeof IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicySchema
>

export const IoK8sApiAppsV1StatefulSetUpdateStrategySchema = z
  .object({
    rollingUpdate: IoK8sApiAppsV1RollingUpdateStatefulSetStrategySchema.meta({
      description:
        'rollingUpdate is used to communicate parameters when Type is RollingUpdateStatefulSetStrategyType.',
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'type indicates the type of the StatefulSetUpdateStrategy. Default is RollingUpdate.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'StatefulSetUpdateStrategy indicates the strategy that the StatefulSet controller will use to perform updates. It includes any additional parameters necessary to perform the update for the indicated strategy.',
  })

export type IoK8sApiAppsV1StatefulSetUpdateStrategy = z.infer<
  typeof IoK8sApiAppsV1StatefulSetUpdateStrategySchema
>

export const IoK8sApiCoreV1PersistentVolumeClaimConditionSchema = z
  .object({
    lastProbeTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description: 'lastProbeTime is the time we probed the condition.',
    }).exactOptional(),
    lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description:
        'lastTransitionTime is the time the condition transitioned from one status to another.',
    }).exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'message is the human-readable message indicating details about last transition.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'reason is a unique, this should be a short, machine understandable string that gives the reason for condition\'s last transition. If it reports "Resizing" that means the underlying persistent volume is being resized.',
      })
      .exactOptional(),
    status: z
      .string()
      .default('')
      .meta({
        description:
          'status is the status of the condition. Can be True, False, Unknown. More info: https://kubernetes.io/docs/reference/kubernetes-api/config-and-storage-resources/persistent-volume-claim-v1/#:~:text=state%20of%20pvc-,conditions.status,-(string)%2C%20required',
      }),
    type: z
      .string()
      .default('')
      .meta({
        description:
          'type is the type of the condition. More info: https://kubernetes.io/docs/reference/kubernetes-api/config-and-storage-resources/persistent-volume-claim-v1/#:~:text=set%20to%20%27ResizeStarted%27.-,PersistentVolumeClaimCondition,-contains%20details%20about',
      }),
  })
  .meta({ description: 'PersistentVolumeClaimCondition contains details about state of pvc' })

export type IoK8sApiCoreV1PersistentVolumeClaimCondition = z.infer<
  typeof IoK8sApiCoreV1PersistentVolumeClaimConditionSchema
>

export const IoK8sApiCoreV1VolumeHealthConditionSchema = z
  .object({
    message: z
      .string()
      .meta({
        description:
          'message is a human-readable description. Maximum permitted length of a message is 1024 bytes.',
      })
      .exactOptional(),
    reason: z
      .string()
      .default('')
      .meta({
        description:
          'reason is a brief CamelCase machine-parseable reason. Together with status it forms the unique identity of a condition entry. Maximum permitted length of a reason is 256 bytes.',
      }),
    status: z
      .string()
      .default('')
      .meta({
        description:
          'status is the machine-parseable health category. Possible values are: - "Unknown": the driver reported an unknown health status, or a status Kubernetes does not recognize. The volume must not be considered healthy. - "Inaccessible": the volume cannot be accessed. - "DataLoss": data loss has been detected on the volume. - "Degraded": the volume is functioning with reduced capability. - "Healthy": the volume is healthy.\n\nThis field allows additional enum values to be added to VolumeHealthStatusType via CSI spec change. A future version of a CSI driver may emit health conditions that Kubernetes components are not aware of.\n\nA writer which does not know how to handle incoming new VolumeHealthStatusType may classify the status as unknown.\n\nA reader which does not know how to handle new VolumeHealthStatusType MUST only use it for health reporting purposes.',
      }),
  })
  .meta({
    description:
      'VolumeHealthCondition represents a health condition reported for a volume. Both pod and PVC reuse this type to report volume health in their status fields.',
  })

export type IoK8sApiCoreV1VolumeHealthCondition = z.infer<
  typeof IoK8sApiCoreV1VolumeHealthConditionSchema
>

export const IoK8sApiCoreV1VolumeHealthStatusSchema = z
  .object({
    healthConditions: z
      .array(IoK8sApiCoreV1VolumeHealthConditionSchema)
      .meta({
        description:
          'healthConditions is the set of health conditions reported by a CSI plugin. At most 16 conditions may be reported. An empty list means the CSI driver either does not support volume health or has not reported it yet. If the driver supports volume health and the volume is healthy, a Healthy condition is reported.',
      })
      .exactOptional(),
    lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description:
        'lastTransitionTime is when the current set of (status, reason) pairs first appeared. lastTransitionTime remains unchanged when only message associated with healthConditions change.',
    }).exactOptional(),
  })
  .meta({
    description:
      'VolumeHealthStatus contains health information for a volume reported by a CSI controller or node plugin.',
  })

export type IoK8sApiCoreV1VolumeHealthStatus = z.infer<
  typeof IoK8sApiCoreV1VolumeHealthStatusSchema
>

export const IoK8sApiCoreV1ModifyVolumeStatusSchema = z
  .object({
    status: z
      .string()
      .default('')
      .meta({
        description:
          'status is the status of the ControllerModifyVolume operation. It can be in any of following states:\n - Pending\n   Pending indicates that the PersistentVolumeClaim cannot be modified due to unmet requirements, such as\n   the specified VolumeAttributesClass not existing.\n - InProgress\n   InProgress indicates that the volume is being modified.\n - Infeasible\n  Infeasible indicates that the request has been rejected as invalid by the CSI driver. To\n\t  resolve the error, a valid VolumeAttributesClass needs to be specified.\nNote: New statuses can be added in the future. Consumers should check for unknown statuses and fail appropriately.',
      })
      .exactOptional(),
    targetVolumeAttributesClassName: z
      .string()
      .meta({
        description:
          'targetVolumeAttributesClassName is the name of the VolumeAttributesClass the PVC currently being reconciled',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ModifyVolumeStatus represents the status object of ControllerModifyVolume operation',
  })

export type IoK8sApiCoreV1ModifyVolumeStatus = z.infer<
  typeof IoK8sApiCoreV1ModifyVolumeStatusSchema
>

export const IoK8sApiCoreV1PersistentVolumeClaimStatusSchema = z
  .object({
    accessModes: z
      .array(z.string())
      .meta({
        description:
          'accessModes contains the actual access modes the volume backing the PVC has. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1',
      })
      .exactOptional(),
    allocatedResourceStatuses: z
      .record(z.string(), z.string())
      .meta({
        description:
          'allocatedResourceStatuses stores status of resource being resized for the given PVC. Key names follow standard Kubernetes label syntax. Valid values are either:\n\t* Un-prefixed keys:\n\t\t- storage - the capacity of the volume.\n\t* Custom resources must use implementation-defined prefixed names such as "example.com/my-custom-resource"\nApart from above values - keys that are unprefixed or have kubernetes.io prefix are considered reserved and hence may not be used.\n\nClaimResourceStatus can be in any of following states:\n\t- ControllerResizeInProgress:\n\t\tState set when resize controller starts resizing the volume in control-plane.\n\t- ControllerResizeFailed:\n\t\tState set when resize has failed in resize controller with a terminal error.\n\t- NodeResizePending:\n\t\tState set when resize controller has finished resizing the volume but further resizing of\n\t\tvolume is needed on the node.\n\t- NodeResizeInProgress:\n\t\tState set when kubelet starts resizing the volume.\n\t- NodeResizeFailed:\n\t\tState set when resizing has failed in kubelet with a terminal error. Transient errors don\'t set\n\t\tNodeResizeFailed.\nFor example: if expanding a PVC for more capacity - this field can be one of the following states:\n\t- pvc.status.allocatedResourceStatus[\'storage\'] = "ControllerResizeInProgress"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "ControllerResizeFailed"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizePending"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizeInProgress"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizeFailed"\nWhen this field is not set, it means that no resize operation is in progress for the given PVC.\n\nA controller that receives PVC update with previously unknown resourceName or ClaimResourceStatus should ignore the update for the purpose it was designed. For example - a controller that only is responsible for resizing capacity of the volume, should ignore PVC updates that change other valid resources associated with PVC.',
      })
      .exactOptional(),
    allocatedResources: z
      .record(z.string(), IoK8sApimachineryPkgApiResourceQuantitySchema)
      .meta({
        description:
          'allocatedResources tracks the resources allocated to a PVC including its capacity. Key names follow standard Kubernetes label syntax. Valid values are either:\n\t* Un-prefixed keys:\n\t\t- storage - the capacity of the volume.\n\t* Custom resources must use implementation-defined prefixed names such as "example.com/my-custom-resource"\nApart from above values - keys that are unprefixed or have kubernetes.io prefix are considered reserved and hence may not be used.\n\nCapacity reported here may be larger than the actual capacity when a volume expansion operation is requested. For storage quota, the larger value from allocatedResources and PVC.spec.resources is used. If allocatedResources is not set, PVC.spec.resources alone is used for quota calculation. If a volume expansion capacity request is lowered, allocatedResources is only lowered if there are no expansion operations in progress and if the actual volume capacity is equal or lower than the requested capacity.\n\nA controller that receives PVC update with previously unknown resourceName should ignore the update for the purpose it was designed. For example - a controller that only is responsible for resizing capacity of the volume, should ignore PVC updates that change other valid resources associated with PVC.',
      })
      .exactOptional(),
    capacity: z
      .record(z.string(), IoK8sApimachineryPkgApiResourceQuantitySchema)
      .meta({ description: 'capacity represents the actual resources of the underlying volume.' })
      .exactOptional(),
    conditions: z
      .array(IoK8sApiCoreV1PersistentVolumeClaimConditionSchema)
      .meta({
        description:
          "conditions is the current Condition of persistent volume claim. If underlying persistent volume is being resized then the Condition will be set to 'Resizing'.",
      })
      .exactOptional(),
    currentVolumeAttributesClassName: z
      .string()
      .meta({
        description:
          'currentVolumeAttributesClassName is the current name of the VolumeAttributesClass the PVC is using. When unset, there is no VolumeAttributeClass applied to this PersistentVolumeClaim',
      })
      .exactOptional(),
    healthStatus: IoK8sApiCoreV1VolumeHealthStatusSchema.meta({
      description:
        'healthStatus contains the latest controller-reported health information for the volume bound to this claim. This is an alpha field and requires enabling the CSIVolumeHealth feature gate.',
    }).exactOptional(),
    modifyVolumeStatus: IoK8sApiCoreV1ModifyVolumeStatusSchema.meta({
      description:
        'ModifyVolumeStatus represents the status object of ControllerModifyVolume operation. When this is unset, there is no ModifyVolume operation being attempted.',
    }).exactOptional(),
    phase: z
      .string()
      .meta({ description: 'phase represents the current phase of PersistentVolumeClaim.' })
      .exactOptional(),
  })
  .meta({
    description: 'PersistentVolumeClaimStatus is the current status of a persistent volume claim.',
  })

export type IoK8sApiCoreV1PersistentVolumeClaimStatus = z.infer<
  typeof IoK8sApiCoreV1PersistentVolumeClaimStatusSchema
>

export const IoK8sApiCoreV1PersistentVolumeClaimSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.default({})
      .meta({
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      })
      .exactOptional(),
    spec: IoK8sApiCoreV1PersistentVolumeClaimSpecSchema.default({})
      .meta({
        description:
          'spec defines the desired characteristics of a volume requested by a pod author. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
      })
      .exactOptional(),
    status: IoK8sApiCoreV1PersistentVolumeClaimStatusSchema.default({})
      .meta({
        description:
          'status represents the current information/status of a persistent volume claim. Read-only. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
      })
      .exactOptional(),
  })
  .meta({
    description: "PersistentVolumeClaim is a user's request for and claim to a persistent volume",
  })

export type IoK8sApiCoreV1PersistentVolumeClaim = z.infer<
  typeof IoK8sApiCoreV1PersistentVolumeClaimSchema
>

export const IoK8sApiAppsV1StatefulSetSpecSchema = z
  .object({
    minReadySeconds: z
      .int32()
      .meta({
        description:
          'minReadySeconds is the minimum number of seconds for which a newly created pod should be ready without any of its container crashing for it to be considered available. Defaults to 0 (pod will be considered available as soon as it is ready)',
      })
      .exactOptional(),
    ordinals: IoK8sApiAppsV1StatefulSetOrdinalsSchema.meta({
      description:
        'ordinals controls the numbering of replica indices in a StatefulSet. The default ordinals behavior assigns a "0" index to the first replica and increments the index by one for each additional replica requested.',
    }).exactOptional(),
    persistentVolumeClaimRetentionPolicy:
      IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicySchema.meta({
        description:
          'persistentVolumeClaimRetentionPolicy describes the lifecycle of persistent volume claims created from volumeClaimTemplates. By default, all persistent volume claims are created as needed and retained until manually deleted. This policy allows the lifecycle to be altered, for example by deleting persistent volume claims when their stateful set is deleted, or when their pod is scaled down.',
      }).exactOptional(),
    podManagementPolicy: z
      .string()
      .meta({
        description:
          'podManagementPolicy controls how pods are created during initial scale up, when replacing pods on nodes, or when scaling down. The default policy is `OrderedReady`, where pods are created in increasing order (pod-0, then pod-1, etc) and the controller will wait until each pod is ready before continuing. When scaling down, the pods are removed in the opposite order. The alternative policy is `Parallel` which will create pods in parallel to match the desired scale without waiting, and on scale down will delete all pods at once.',
      })
      .exactOptional(),
    replicas: z
      .int32()
      .meta({
        description:
          'replicas is the desired number of replicas of the given Template. These are replicas in the sense that they are instantiations of the same Template, but individual replicas also have a consistent identity. If unspecified, defaults to 1.',
      })
      .exactOptional(),
    revisionHistoryLimit: z
      .int32()
      .meta({
        description:
          "revisionHistoryLimit is the maximum number of revisions that will be maintained in the StatefulSet's revision history. The revision history consists of all revisions not represented by a currently applied StatefulSetSpec version. The default value is 10.",
      })
      .exactOptional(),
    selector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.meta({
      description:
        "selector is a label query over pods that should match the replica count. It must match the pod template's labels. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors",
    }),
    serviceName: z
      .string()
      .default('')
      .meta({
        description:
          'serviceName is the name of the service that governs this StatefulSet. This service must exist before the StatefulSet, and is responsible for the network identity of the set. Pods get DNS/hostnames that follow the pattern: pod-specific-string.serviceName.default.svc.cluster.local where "pod-specific-string" is managed by the StatefulSet controller.',
      })
      .exactOptional(),
    template: IoK8sApiCoreV1PodTemplateSpecSchema.default({}).meta({
      description:
        'template is the object that describes the pod that will be created if insufficient replicas are detected. Each pod stamped out by the StatefulSet will fulfill this Template, but have a unique identity from the rest of the StatefulSet. Each pod will be named with the format <statefulsetname>-<podindex>. For example, a pod in a StatefulSet named "web" with index number "3" would be named "web-3". The only allowed template.spec.restartPolicy value is "Always".',
    }),
    updateStrategy: IoK8sApiAppsV1StatefulSetUpdateStrategySchema.default({})
      .meta({
        description:
          'updateStrategy indicates the StatefulSetUpdateStrategy that will be employed to update Pods in the StatefulSet when a revision is made to Template.',
      })
      .exactOptional(),
    volumeClaimTemplates: z
      .array(IoK8sApiCoreV1PersistentVolumeClaimSchema)
      .meta({
        description:
          'volumeClaimTemplates is a list of claims that pods are allowed to reference. The StatefulSet controller is responsible for mapping network identities to claims in a way that maintains the identity of a pod. Every claim in this list must have at least one matching (by name) volumeMount in one container in the template. A claim in this list takes precedence over any volumes in the template, with the same name.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A StatefulSetSpec is the specification of a StatefulSet.' })

export type IoK8sApiAppsV1StatefulSetSpec = z.infer<typeof IoK8sApiAppsV1StatefulSetSpecSchema>

export const IoK8sApiAppsV1StatefulSetConditionSchema = z
  .object({
    lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.meta({
      description:
        'lastTransitionTime is the last time the condition transitioned from one status to another.',
    }).exactOptional(),
    message: z
      .string()
      .meta({
        description: 'message is a human readable string indicating details about the transition.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: "reason for the condition's last transition." })
      .exactOptional(),
    status: z
      .string()
      .default('')
      .meta({ description: 'status of the condition, one of True, False, Unknown.' })
      .exactOptional(),
    type: z
      .string()
      .default('')
      .meta({ description: 'type of statefulset condition.' })
      .exactOptional(),
  })
  .meta({
    description: 'StatefulSetCondition describes the state of a statefulset at a certain point.',
  })

export type IoK8sApiAppsV1StatefulSetCondition = z.infer<
  typeof IoK8sApiAppsV1StatefulSetConditionSchema
>

export const IoK8sApiAppsV1StatefulSetStatusSchema = z
  .object({
    availableReplicas: z
      .int32()
      .default(0)
      .meta({
        description:
          'availableReplicas is the number of available non-terminating pods (ready for at least minReadySeconds) targeted by this StatefulSet.',
      })
      .exactOptional(),
    collisionCount: z
      .int32()
      .meta({
        description:
          'collisionCount is the count of hash collisions for the StatefulSet. The StatefulSet controller uses this field as a collision avoidance mechanism when it needs to create the name for the newest ControllerRevision.',
      })
      .exactOptional(),
    conditions: z
      .array(IoK8sApiAppsV1StatefulSetConditionSchema)
      .meta({
        description:
          "conditions lists the latest available observations of a StatefulSet's current state.",
      })
      .exactOptional(),
    currentReplicas: z
      .int32()
      .meta({
        description:
          'currentReplicas is the number of Pods created by the StatefulSet controller from the StatefulSet version indicated by currentRevision.',
      })
      .exactOptional(),
    currentRevision: z
      .string()
      .meta({
        description:
          'currentRevision, if not empty, indicates the version of the StatefulSet used to generate Pods in the sequence [0,currentReplicas).',
      })
      .exactOptional(),
    observedGeneration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          "observedGeneration is the most recent generation observed for this StatefulSet. It corresponds to the StatefulSet's generation, which is updated on mutation by the API Server.",
      })
      .exactOptional(),
    readyReplicas: z
      .int32()
      .meta({
        description:
          'readyReplicas is the number of pods created for this StatefulSet with a Ready Condition.',
      })
      .exactOptional(),
    replicas: z
      .int32()
      .default(0)
      .meta({
        description: 'replicas is the number of Pods created by the StatefulSet controller.',
      }),
    updateRevision: z
      .string()
      .meta({
        description:
          'updateRevision indicates the version of the StatefulSet used to generate Pods in the sequence [replicas-updatedReplicas,replicas)',
      })
      .exactOptional(),
    updatedReplicas: z
      .int32()
      .meta({
        description:
          'updatedReplicas is the number of Pods created by the StatefulSet controller from the StatefulSet version indicated by updateRevision.',
      })
      .exactOptional(),
  })
  .meta({ description: 'StatefulSetStatus represents the current state of a StatefulSet.' })

export type IoK8sApiAppsV1StatefulSetStatus = z.infer<typeof IoK8sApiAppsV1StatefulSetStatusSchema>

export const IoK8sApiAppsV1StatefulSetSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.default({})
      .meta({
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      })
      .exactOptional(),
    spec: IoK8sApiAppsV1StatefulSetSpecSchema.default({}).meta({
      description: 'spec defines the desired identities of pods in this set.',
    }),
    status: IoK8sApiAppsV1StatefulSetStatusSchema.default({})
      .meta({
        description:
          'status is the current status of Pods in this StatefulSet. This data may be out of date by some window of time.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'StatefulSet represents a set of pods with consistent identities. Identities are defined as:\n  - Network: A single stable DNS and hostname.\n  - Storage: As many VolumeClaims as requested.\n\nThe StatefulSet guarantees that a given network identity will always map to the same storage identity.',
  })

export type IoK8sApiAppsV1StatefulSet = z.infer<typeof IoK8sApiAppsV1StatefulSetSchema>

export const IoK8sApiAppsV1StatefulSetListSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    items: z
      .array(IoK8sApiAppsV1StatefulSetSchema)
      .meta({ description: 'Items is the list of stateful sets.' }),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.default({})
      .meta({
        description:
          "Standard list's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
      })
      .exactOptional(),
  })
  .meta({ description: 'StatefulSetList is a collection of StatefulSets.' })

export type IoK8sApiAppsV1StatefulSetList = z.infer<typeof IoK8sApiAppsV1StatefulSetListSchema>

export const IoK8sApiAutoscalingV1ScaleSpecSchema = z
  .object({
    replicas: z
      .int32()
      .default(0)
      .meta({ description: 'replicas is the desired number of instances for the scaled object.' })
      .exactOptional(),
  })
  .meta({ description: 'ScaleSpec describes the attributes of a scale subresource.' })

export type IoK8sApiAutoscalingV1ScaleSpec = z.infer<typeof IoK8sApiAutoscalingV1ScaleSpecSchema>

export const IoK8sApiAutoscalingV1ScaleStatusSchema = z
  .object({
    replicas: z
      .int32()
      .default(0)
      .meta({
        description: 'replicas is the actual number of observed instances of the scaled object.',
      }),
    selector: z
      .string()
      .meta({
        description:
          'selector is the label query over pods that should match the replicas count. This is same as the label selector but in the string format to avoid introspection by clients. The string will be in the same format as the query-param syntax. More info about label selectors: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/',
      })
      .exactOptional(),
  })
  .meta({ description: 'ScaleStatus represents the current status of a scale subresource.' })

export type IoK8sApiAutoscalingV1ScaleStatus = z.infer<
  typeof IoK8sApiAutoscalingV1ScaleStatusSchema
>

export const IoK8sApiAutoscalingV1ScaleSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.default({})
      .meta({
        description:
          'metadata is the standard object metadata; More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata.',
      })
      .exactOptional(),
    spec: IoK8sApiAutoscalingV1ScaleSpecSchema.default({})
      .meta({
        description:
          'spec defines the behavior of the scale. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status.',
      })
      .exactOptional(),
    status: IoK8sApiAutoscalingV1ScaleStatusSchema.default({})
      .meta({
        description:
          'status is the current status of the scale. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status. Read-only.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Scale represents a scaling request for a resource.' })

export type IoK8sApiAutoscalingV1Scale = z.infer<typeof IoK8sApiAutoscalingV1ScaleSchema>

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = z
  .object({
    categories: z
      .array(z.string())
      .meta({
        description:
          "categories is a list of the grouped resources this resource belongs to (e.g. 'all')",
      })
      .exactOptional(),
    group: z
      .string()
      .meta({
        description:
          'group is the preferred group of the resource.  Empty implies the group of the containing resource list. For subresources, this may have a different value, for example: Scale".',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('')
      .meta({
        description:
          "kind is the kind for the resource (e.g. 'Foo' is the kind for a resource 'foo')",
      }),
    name: z.string().default('').meta({ description: 'name is the plural name of the resource.' }),
    namespaced: z
      .boolean()
      .default(false)
      .meta({ description: 'namespaced indicates if a resource is namespaced or not.' }),
    shortNames: z
      .array(z.string())
      .meta({ description: 'shortNames is a list of suggested short names of the resource.' })
      .exactOptional(),
    singularName: z
      .string()
      .default('')
      .meta({
        description:
          'singularName is the singular name of the resource.  This allows clients to handle plural and singular opaquely. The singularName is more correct for reporting status on a single item and both singular and plural are allowed from the kubectl CLI interface.',
      }),
    storageVersionHash: z
      .string()
      .meta({
        description:
          'The hash value of the storage version, the version this resource is converted to when written to the data store. Value must be treated as opaque by clients. Only equality comparison on the value is valid. This is an alpha feature and may change or be removed in the future. The field is populated by the apiserver only if the StorageVersionHash feature gate is enabled. This field will remain optional even if it graduates.',
      })
      .exactOptional(),
    verbs: z
      .array(z.string())
      .meta({
        description:
          'verbs is a list of supported kube verbs (this includes get, list, watch, create, update, patch, delete, deletecollection, and proxy)',
      }),
    version: z
      .string()
      .meta({
        description:
          'version is the preferred version of the resource.  Empty implies the version of the containing resource list For subresources, this may have a different value, for example: v1 (while inside a v1beta1 version of the core resource\'s group)".',
      })
      .exactOptional(),
  })
  .meta({
    description: 'APIResource specifies the name of a resource and whether it is namespaced.',
  })

export type IoK8sApimachineryPkgApisMetaV1APIResource = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    groupVersion: z
      .string()
      .default('')
      .meta({ description: 'groupVersion is the group and version this APIResourceList is for.' }),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    resources: z
      .array(IoK8sApimachineryPkgApisMetaV1APIResourceSchema)
      .meta({
        description: 'resources contains the name of the resources and if they are namespaced.',
      }),
  })
  .meta({
    description:
      'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
  })

export type IoK8sApimachineryPkgApisMetaV1APIResourceList = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema
>

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = z
  .object({
    resourceVersion: z
      .string()
      .meta({ description: 'Specifies the target ResourceVersion' })
      .exactOptional(),
    uid: z.string().meta({ description: 'Specifies the target UID.' }).exactOptional(),
  })
  .meta({
    description:
      'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
  })

export type IoK8sApimachineryPkgApisMetaV1Preconditions = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1PreconditionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    dryRun: z
      .array(z.string())
      .meta({
        description:
          'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
      })
      .exactOptional(),
    gracePeriodSeconds: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
      })
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z
      .boolean()
      .meta({
        description:
          'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    orphanDependents: z
      .boolean()
      .meta({
        description:
          'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
      })
      .exactOptional(),
    preconditions: IoK8sApimachineryPkgApisMetaV1PreconditionsSchema.meta({
      description:
        'Must be fulfilled before a deletion is carried out. If not possible, a 409 Conflict status will be returned.',
    }).exactOptional(),
    propagationPolicy: z
      .string()
      .meta({
        description:
          "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
      })
      .exactOptional(),
  })
  .meta({ description: 'DeleteOptions may be provided when deleting an API object.' })

export type IoK8sApimachineryPkgApisMetaV1DeleteOptions = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = z
  .object({})
  .meta({
    description:
      'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
  })

export type IoK8sApimachineryPkgApisMetaV1Patch = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1PatchSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
  })

export type IoK8sApimachineryPkgApisMetaV1StatusCause = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1StatusCauseSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = z
  .object({
    causes: z
      .array(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema)
      .meta({
        description:
          'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
      })
      .exactOptional(),
    group: z
      .string()
      .meta({
        description: 'The group attribute of the resource associated with the status StatusReason.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
      })
      .exactOptional(),
    retryAfterSeconds: z
      .int32()
      .meta({
        description:
          'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
  })

export type IoK8sApimachineryPkgApisMetaV1StatusDetails = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    code: z
      .int32()
      .meta({ description: 'Suggested HTTP return code for this status, 0 if not set.' })
      .exactOptional(),
    details: IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema.meta({
      description:
        'Extended data associated with the reason.  Each reason may define its own extended details. This field is optional and the data returned is not guaranteed to conform to any schema except that defined by the reason type.',
    }).exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'A human-readable description of the status of this operation.' })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.default({})
      .meta({
        description:
          'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      })
      .exactOptional(),
  })
  .meta({ description: "Status is a return value for calls that don't return other objects." })

export type IoK8sApimachineryPkgApisMetaV1Status = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1StatusSchema
>

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = z
  .object({
    object: IoK8sApimachineryPkgRuntimeRawExtensionSchema.meta({
      description:
        'Object is:\n * If Type is Added or Modified: the new state of the object.\n * If Type is Deleted: the state of the object immediately before deletion.\n * If Type is Error: *Status is recommended; other types may make sense\n   depending on context.',
    }),
    type: z.string().default(''),
  })
  .meta({ description: 'Event represents a single event to a watched resource.' })

export type IoK8sApimachineryPkgApisMetaV1WatchEvent = z.infer<
  typeof IoK8sApimachineryPkgApisMetaV1WatchEventSchema
>

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}

export const getApisAppsV1IndexHandler = defineHandler({
  response: IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
})

export const getApisAppsV1ControllerrevisionsHandler = defineHandler({
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApiAppsV1ControllerRevisionListSchema,
})

export const getApisAppsV1DaemonsetsHandler = defineHandler({
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApiAppsV1DaemonSetListSchema,
})

export const getApisAppsV1DeploymentsHandler = defineHandler({
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApiAppsV1DeploymentListSchema,
})

export const getApisAppsV1NamespacesNamespaceControllerrevisionsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApiAppsV1ControllerRevisionListSchema,
})

export const postApisAppsV1NamespacesNamespaceControllerrevisionsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1ControllerRevisionSchema,
})

export const deleteApisAppsV1NamespacesNamespaceControllerrevisionsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    continue: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    gracePeriodSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    orphanDependents: z.stringbool().exactOptional(),
    propagationPolicy: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const getApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAppsV1ControllerRevisionSchema,
})

export const putApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1ControllerRevisionSchema,
})

export const deleteApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    gracePeriodSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
    orphanDependents: z.stringbool().exactOptional(),
    propagationPolicy: z.string().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const patchApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAppsV1ControllerRevisionSchema,
})

export const getApisAppsV1NamespacesNamespaceDaemonsetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApiAppsV1DaemonSetListSchema,
})

export const postApisAppsV1NamespacesNamespaceDaemonsetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1DaemonSetSchema,
})

export const deleteApisAppsV1NamespacesNamespaceDaemonsetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    continue: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    gracePeriodSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    orphanDependents: z.stringbool().exactOptional(),
    propagationPolicy: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const getApisAppsV1NamespacesNamespaceDaemonsetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAppsV1DaemonSetSchema,
})

export const putApisAppsV1NamespacesNamespaceDaemonsetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1DaemonSetSchema,
})

export const deleteApisAppsV1NamespacesNamespaceDaemonsetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    gracePeriodSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
    orphanDependents: z.stringbool().exactOptional(),
    propagationPolicy: z.string().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const patchApisAppsV1NamespacesNamespaceDaemonsetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAppsV1DaemonSetSchema,
})

export const getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAppsV1DaemonSetSchema,
})

export const putApisAppsV1NamespacesNamespaceDaemonsetsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1DaemonSetSchema,
})

export const patchApisAppsV1NamespacesNamespaceDaemonsetsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAppsV1DaemonSetSchema,
})

export const getApisAppsV1NamespacesNamespaceDeploymentsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApiAppsV1DeploymentListSchema,
})

export const postApisAppsV1NamespacesNamespaceDeploymentsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1DeploymentSchema,
})

export const deleteApisAppsV1NamespacesNamespaceDeploymentsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    continue: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    gracePeriodSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    orphanDependents: z.stringbool().exactOptional(),
    propagationPolicy: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const getApisAppsV1NamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAppsV1DeploymentSchema,
})

export const putApisAppsV1NamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1DeploymentSchema,
})

export const deleteApisAppsV1NamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    gracePeriodSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
    orphanDependents: z.stringbool().exactOptional(),
    propagationPolicy: z.string().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const patchApisAppsV1NamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAppsV1DeploymentSchema,
})

export const getApisAppsV1NamespacesNamespaceDeploymentsNameScaleHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAutoscalingV1ScaleSchema,
})

export const putApisAppsV1NamespacesNamespaceDeploymentsNameScaleHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAutoscalingV1ScaleSchema,
})

export const patchApisAppsV1NamespacesNamespaceDeploymentsNameScaleHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAutoscalingV1ScaleSchema,
})

export const getApisAppsV1NamespacesNamespaceDeploymentsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAppsV1DeploymentSchema,
})

export const putApisAppsV1NamespacesNamespaceDeploymentsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1DeploymentSchema,
})

export const patchApisAppsV1NamespacesNamespaceDeploymentsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAppsV1DeploymentSchema,
})

export const getApisAppsV1NamespacesNamespaceReplicasetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApiAppsV1ReplicaSetListSchema,
})

export const postApisAppsV1NamespacesNamespaceReplicasetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1ReplicaSetSchema,
})

export const deleteApisAppsV1NamespacesNamespaceReplicasetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    continue: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    gracePeriodSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    orphanDependents: z.stringbool().exactOptional(),
    propagationPolicy: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const getApisAppsV1NamespacesNamespaceReplicasetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAppsV1ReplicaSetSchema,
})

export const putApisAppsV1NamespacesNamespaceReplicasetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1ReplicaSetSchema,
})

export const deleteApisAppsV1NamespacesNamespaceReplicasetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    gracePeriodSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
    orphanDependents: z.stringbool().exactOptional(),
    propagationPolicy: z.string().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const patchApisAppsV1NamespacesNamespaceReplicasetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAppsV1ReplicaSetSchema,
})

export const getApisAppsV1NamespacesNamespaceReplicasetsNameScaleHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAutoscalingV1ScaleSchema,
})

export const putApisAppsV1NamespacesNamespaceReplicasetsNameScaleHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAutoscalingV1ScaleSchema,
})

export const patchApisAppsV1NamespacesNamespaceReplicasetsNameScaleHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAutoscalingV1ScaleSchema,
})

export const getApisAppsV1NamespacesNamespaceReplicasetsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAppsV1ReplicaSetSchema,
})

export const putApisAppsV1NamespacesNamespaceReplicasetsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1ReplicaSetSchema,
})

export const patchApisAppsV1NamespacesNamespaceReplicasetsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAppsV1ReplicaSetSchema,
})

export const getApisAppsV1NamespacesNamespaceStatefulsetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApiAppsV1StatefulSetListSchema,
})

export const postApisAppsV1NamespacesNamespaceStatefulsetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1StatefulSetSchema,
})

export const deleteApisAppsV1NamespacesNamespaceStatefulsetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    continue: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    gracePeriodSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    orphanDependents: z.stringbool().exactOptional(),
    propagationPolicy: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const getApisAppsV1NamespacesNamespaceStatefulsetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAppsV1StatefulSetSchema,
})

export const putApisAppsV1NamespacesNamespaceStatefulsetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1StatefulSetSchema,
})

export const deleteApisAppsV1NamespacesNamespaceStatefulsetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    gracePeriodSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
    orphanDependents: z.stringbool().exactOptional(),
    propagationPolicy: z.string().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const patchApisAppsV1NamespacesNamespaceStatefulsetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAppsV1StatefulSetSchema,
})

export const getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAutoscalingV1ScaleSchema,
})

export const putApisAppsV1NamespacesNamespaceStatefulsetsNameScaleHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAutoscalingV1ScaleSchema,
})

export const patchApisAppsV1NamespacesNamespaceStatefulsetsNameScaleHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAutoscalingV1ScaleSchema,
})

export const getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiAppsV1StatefulSetSchema,
})

export const putApisAppsV1NamespacesNamespaceStatefulsetsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiAppsV1StatefulSetSchema,
})

export const patchApisAppsV1NamespacesNamespaceStatefulsetsNameStatusHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiAppsV1StatefulSetSchema,
})

export const getApisAppsV1ReplicasetsHandler = defineHandler({
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApiAppsV1ReplicaSetListSchema,
})

export const getApisAppsV1StatefulsetsHandler = defineHandler({
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApiAppsV1StatefulSetListSchema,
})

export const getApisAppsV1WatchControllerrevisionsHandler = defineHandler({
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchDaemonsetsHandler = defineHandler({
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchDeploymentsHandler = defineHandler({
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchNamespacesNamespaceControllerrevisionsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchNamespacesNamespaceDaemonsetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchNamespacesNamespaceDeploymentsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchNamespacesNamespaceDeploymentsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchNamespacesNamespaceReplicasetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchNamespacesNamespaceReplicasetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchNamespacesNamespaceStatefulsetsHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchReplicasetsHandler = defineHandler({
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisAppsV1WatchStatefulsetsHandler = defineHandler({
  query: z.object({
    allowWatchBookmarks: z.stringbool().exactOptional(),
    continue: z.string().exactOptional(),
    fieldSelector: z.string().exactOptional(),
    labelSelector: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pretty: z.string().exactOptional(),
    resourceVersion: z.string().exactOptional(),
    resourceVersionMatch: z.string().exactOptional(),
    sendInitialEvents: z.stringbool().exactOptional(),
    shardSelector: z.string().exactOptional(),
    timeoutSeconds: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    watch: z.stringbool().exactOptional(),
  }),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})
