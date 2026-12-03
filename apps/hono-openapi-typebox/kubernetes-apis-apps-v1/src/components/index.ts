import { Type, type Static } from 'typebox'

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = Type.Object(
  {},
  {
    ref: 'io.k8s.apimachinery.pkg.runtime.RawExtension',
    description:
      'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
  },
)

export type IoK8sApimachineryPkgRuntimeRawExtension = Static<
  typeof IoK8sApimachineryPkgRuntimeRawExtensionSchema
>

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = Type.String({
  ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Time',
  format: 'date-time',
  description:
    'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
})

export type IoK8sApimachineryPkgApisMetaV1Time = Static<
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema
>

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = Type.Object(
  {},
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.FieldsV1',
    description:
      "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
  },
)

export type IoK8sApimachineryPkgApisMetaV1FieldsV1 = Static<
  typeof IoK8sApimachineryPkgApisMetaV1FieldsV1Schema
>

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.',
      }),
    ),
    fieldsType: Type.Optional(
      Type.String({
        description:
          'FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"',
      }),
    ),
    fieldsV1: Type.Optional(IoK8sApimachineryPkgApisMetaV1FieldsV1Schema),
    manager: Type.Optional(
      Type.String({
        description: 'Manager is an identifier of the workflow managing these fields.',
      }),
    ),
    operation: Type.Optional(
      Type.String({
        description:
          "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.",
      }),
    ),
    subresource: Type.Optional(
      Type.String({
        description:
          'Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource.',
      }),
    ),
    time: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ManagedFieldsEntry',
    description:
      'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry = Static<
  typeof IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema
>

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'API version of the referent.', default: '' }),
    ),
    blockOwnerDeletion: Type.Optional(
      Type.Boolean({
        description:
          'If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.',
      }),
    ),
    controller: Type.Optional(
      Type.Boolean({ description: 'If true, this reference points to the managing controller.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
        default: '',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
        default: '',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.OwnerReference',
    description:
      'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1OwnerReference = Static<
  typeof IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema
>

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations',
      }),
    ),
    creationTimestamp: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    deletionGracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          'Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.',
      }),
    ),
    deletionTimestamp: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    finalizers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.',
      }),
    ),
    generateName: Type.Optional(
      Type.String({
        description:
          'GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency',
      }),
    ),
    generation: Type.Optional(
      Type.Integer({
        description:
          'A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels',
      }),
    ),
    managedFields: Type.Optional(
      Type.Array(IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema, {
        description:
          "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces',
      }),
    ),
    ownerReferences: Type.Optional(
      Type.Array(IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema, {
        description:
          'List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          'An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
      }),
    ),
    selfLink: Type.Optional(
      Type.String({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ObjectMeta',
    description:
      'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta = Static<
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema
>

export const IoK8sApiAppsV1ControllerRevisionSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    data: IoK8sApimachineryPkgRuntimeRawExtensionSchema,
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description: 'revision indicates the revision of the state represented by Data.',
        default: 0,
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.ControllerRevision',
    description:
      'ControllerRevision implements an immutable snapshot of state data. Clients are responsible for serializing and deserializing the objects that contain their internal state. Once a ControllerRevision has been successfully created, it can not be updated. The API Server will fail validation of all requests that attempt to mutate the Data field. ControllerRevisions may, however, be deleted. Note that, due to its use by both the DaemonSet and StatefulSet controllers for update and rollback, this object is beta. However, it may be subject to name and representation changes in future releases, and clients should not depend on its stability. It is primarily for internal use by controllers.',
  },
)

export type IoK8sApiAppsV1ControllerRevision = Static<typeof IoK8sApiAppsV1ControllerRevisionSchema>

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = Type.Object(
  {
    selector: Type.Optional(
      Type.String({
        description:
          'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ShardInfo',
    description:
      'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1ShardInfo = Static<
  typeof IoK8sApimachineryPkgApisMetaV1ShardInfoSchema
>

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = Type.Object(
  {
    continue: Type.Optional(
      Type.String({
        description:
          'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
      }),
    ),
    remainingItemCount: Type.Optional(
      Type.Integer({
        description:
          'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
      }),
    ),
    selfLink: Type.Optional(
      Type.String({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
      }),
    ),
    shardInfo: Type.Optional(IoK8sApimachineryPkgApisMetaV1ShardInfoSchema),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ListMeta',
    description:
      'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1ListMeta = Static<
  typeof IoK8sApimachineryPkgApisMetaV1ListMetaSchema
>

export const IoK8sApiAppsV1ControllerRevisionListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiAppsV1ControllerRevisionSchema, {
      description: 'Items is the list of ControllerRevisions',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.ControllerRevisionList',
    description:
      'ControllerRevisionList is a resource containing a list of ControllerRevision objects.',
  },
)

export type IoK8sApiAppsV1ControllerRevisionList = Static<
  typeof IoK8sApiAppsV1ControllerRevisionListSchema
>

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'key is the label key that the selector applies to.',
        default: '',
      }),
    ),
    operator: Type.Optional(
      Type.String({
        description:
          "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
        default: '',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.LabelSelectorRequirement',
    description:
      'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement = Static<
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema
>

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema = Type.Object(
  {
    matchExpressions: Type.Optional(
      Type.Array(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema, {
        description:
          'matchExpressions is a list of label selector requirements. The requirements are ANDed.',
      }),
    ),
    matchLabels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.LabelSelector',
    description:
      'A label selector is a label query over a set of resources. The result of matchLabels and matchExpressions are ANDed. An empty label selector matches all objects. A null label selector matches no objects.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelector = Static<
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema
>

export const IoK8sApiCoreV1NodeSelectorRequirementSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'key is the label key that the selector applies to.',
        default: '',
      }),
    ),
    operator: Type.Optional(
      Type.String({
        description:
          "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
        default: '',
      }),
    ),
    values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. If the operator is Gt or Lt, the values array must have a single element, which will be interpreted as an integer. This array is replaced during a strategic merge patch.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.NodeSelectorRequirement',
    description:
      'A node selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
  },
)

export type IoK8sApiCoreV1NodeSelectorRequirement = Static<
  typeof IoK8sApiCoreV1NodeSelectorRequirementSchema
>

export const IoK8sApiCoreV1NodeSelectorTermSchema = Type.Object(
  {
    matchExpressions: Type.Optional(
      Type.Array(IoK8sApiCoreV1NodeSelectorRequirementSchema, {
        description: "matchExpressions is a list of node selector requirements by node's labels.",
      }),
    ),
    matchFields: Type.Optional(
      Type.Array(IoK8sApiCoreV1NodeSelectorRequirementSchema, {
        description: "matchFields is a list of node selector requirements by node's fields.",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.NodeSelectorTerm',
    description:
      'A null or empty node selector term matches no objects. The requirements of them are ANDed. The TopologySelectorTerm type implements a subset of the NodeSelectorTerm.',
  },
)

export type IoK8sApiCoreV1NodeSelectorTerm = Static<typeof IoK8sApiCoreV1NodeSelectorTermSchema>

export const IoK8sApiCoreV1PreferredSchedulingTermSchema = Type.Object(
  {
    preference: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1NodeSelectorTermSchema], {
        default: {},
        description:
          'preference is a node selector term, associated with the corresponding weight.',
      }),
    ),
    weight: Type.Optional(
      Type.Integer({
        description:
          'weight is the weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.',
        default: 0,
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PreferredSchedulingTerm',
    description:
      "An empty preferred scheduling term matches all objects with implicit weight 0 (i.e. it's a no-op). A null preferred scheduling term matches no objects (i.e. is also a no-op).",
  },
)

export type IoK8sApiCoreV1PreferredSchedulingTerm = Static<
  typeof IoK8sApiCoreV1PreferredSchedulingTermSchema
>

export const IoK8sApiCoreV1NodeSelectorSchema = Type.Object(
  {
    nodeSelectorTerms: Type.Array(IoK8sApiCoreV1NodeSelectorTermSchema, {
      description:
        'nodeSelectorTerms is a list of node selector terms. The terms are ORed. Required. A list of node selector terms. The terms are ORed.',
    }),
  },
  {
    ref: 'io.k8s.api.core.v1.NodeSelector',
    description:
      'A node selector represents the union of the results of one or more label queries over a set of nodes; that is, it represents the OR of the selectors represented by the node selector terms.',
  },
)

export type IoK8sApiCoreV1NodeSelector = Static<typeof IoK8sApiCoreV1NodeSelectorSchema>

export const IoK8sApiCoreV1NodeAffinitySchema = Type.Object(
  {
    preferredDuringSchedulingIgnoredDuringExecution: Type.Optional(
      Type.Array(IoK8sApiCoreV1PreferredSchedulingTermSchema, {
        description:
          'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling affinity expressions, etc.), compute a sum by iterating through the elements of this field and adding "weight" to the sum if the node matches the corresponding matchExpressions; the node(s) with the highest sum are the most preferred.',
      }),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: Type.Optional(IoK8sApiCoreV1NodeSelectorSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.NodeAffinity',
    description: 'Node affinity is a group of node affinity scheduling rules.',
  },
)

export type IoK8sApiCoreV1NodeAffinity = Static<typeof IoK8sApiCoreV1NodeAffinitySchema>

export const IoK8sApiCoreV1PodAffinityTermSchema = Type.Object(
  {
    labelSelector: Type.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    matchLabelKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "matchLabelKeys is a set of pod label keys to select which pods will be taken into consideration. The keys are used to lookup values from the incoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)` to select the group of existing pods which pods will be taken into consideration for the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming pod labels will be ignored. The default value is empty. The same key is forbidden to exist in both matchLabelKeys and labelSelector. Also, matchLabelKeys cannot be set when labelSelector isn't set.",
      }),
    ),
    mismatchLabelKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "mismatchLabelKeys is a set of pod label keys to select which pods will be taken into consideration. The keys are used to lookup values from the incoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)` to select the group of existing pods which pods will be taken into consideration for the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming pod labels will be ignored. The default value is empty. The same key is forbidden to exist in both mismatchLabelKeys and labelSelector. Also, mismatchLabelKeys cannot be set when labelSelector isn't set.",
      }),
    ),
    namespaceSelector: Type.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    namespaces: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'namespaces specifies a static list of namespace names that the term applies to. The term is applied to the union of the namespaces listed in this field and the ones selected by namespaceSelector. null or empty namespaces list and null namespaceSelector means "this pod\'s namespace".',
      }),
    ),
    topologyKey: Type.Optional(
      Type.String({
        description:
          'topologyKey is the key of the node label that the system uses to denote such a topology domain. This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching the labelSelector in the specified namespaces, where co-located is defined as running on a node whose value of the label with key topologyKey matches that of any node on which any of the selected pods is running. Empty topologyKey is not allowed.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodAffinityTerm',
    description:
      'Defines a set of pods (namely those matching the labelSelector relative to the given namespace(s)) that this pod should be co-located (affinity) or not co-located (anti-affinity) with, where co-located is defined as running on a node whose value of the label with key <topologyKey> matches that of any node on which a pod of the set of pods is running',
  },
)

export type IoK8sApiCoreV1PodAffinityTerm = Static<typeof IoK8sApiCoreV1PodAffinityTermSchema>

export const IoK8sApiCoreV1WeightedPodAffinityTermSchema = Type.Object(
  {
    podAffinityTerm: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1PodAffinityTermSchema], {
        default: {},
        description:
          'podAffinityTerm is a pod affinity term, associated with the corresponding weight. required.',
      }),
    ),
    weight: Type.Optional(
      Type.Integer({
        description:
          'weight associated with matching the corresponding podAffinityTerm, in the range 1-100.',
        default: 0,
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.WeightedPodAffinityTerm',
    description:
      'The weights of all of the matched WeightedPodAffinityTerm fields are added per-node to find the most preferred node(s)',
  },
)

export type IoK8sApiCoreV1WeightedPodAffinityTerm = Static<
  typeof IoK8sApiCoreV1WeightedPodAffinityTermSchema
>

export const IoK8sApiCoreV1PodAffinitySchema = Type.Object(
  {
    preferredDuringSchedulingIgnoredDuringExecution: Type.Optional(
      Type.Array(IoK8sApiCoreV1WeightedPodAffinityTermSchema, {
        description:
          'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling affinity expressions, etc.), compute a sum by iterating through the elements of this field and adding "weight" to the sum if the node has pods which matches the corresponding podAffinityTerm; the node(s) with the highest sum are the most preferred.',
      }),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: Type.Optional(
      Type.Array(IoK8sApiCoreV1PodAffinityTermSchema, {
        description:
          'requiredDuringSchedulingIgnoredDuringExecution specifies that if the affinity requirements specified by this field are not met at scheduling time, the pod will not be scheduled onto the node. If the affinity requirements specified by this field cease to be met at some point during pod execution (e.g. due to a pod label update), the system may or may not try to eventually evict the pod from its node. When there are multiple elements, the lists of nodes corresponding to each podAffinityTerm are intersected, i.e. all terms must be satisfied.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodAffinity',
    description: 'Pod affinity is a group of inter pod affinity scheduling rules.',
  },
)

export type IoK8sApiCoreV1PodAffinity = Static<typeof IoK8sApiCoreV1PodAffinitySchema>

export const IoK8sApiCoreV1PodAntiAffinitySchema = Type.Object(
  {
    preferredDuringSchedulingIgnoredDuringExecution: Type.Optional(
      Type.Array(IoK8sApiCoreV1WeightedPodAffinityTermSchema, {
        description:
          'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the anti-affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling anti-affinity expressions, etc.), compute a sum by iterating through the elements of this field and subtracting "weight" from the sum if the node has pods which matches the corresponding podAffinityTerm; the node(s) with the highest sum are the most preferred.',
      }),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: Type.Optional(
      Type.Array(IoK8sApiCoreV1PodAffinityTermSchema, {
        description:
          'requiredDuringSchedulingIgnoredDuringExecution specifies that if the anti-affinity requirements specified by this field are not met at scheduling time, the pod will not be scheduled onto the node. If the anti-affinity requirements specified by this field cease to be met at some point during pod execution (e.g. due to a pod label update), the system may or may not try to eventually evict the pod from its node. When there are multiple elements, the lists of nodes corresponding to each podAffinityTerm are intersected, i.e. all terms must be satisfied.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodAntiAffinity',
    description: 'Pod anti affinity is a group of inter pod anti affinity scheduling rules.',
  },
)

export type IoK8sApiCoreV1PodAntiAffinity = Static<typeof IoK8sApiCoreV1PodAntiAffinitySchema>

export const IoK8sApiCoreV1AffinitySchema = Type.Object(
  {
    nodeAffinity: Type.Optional(IoK8sApiCoreV1NodeAffinitySchema),
    podAffinity: Type.Optional(IoK8sApiCoreV1PodAffinitySchema),
    podAntiAffinity: Type.Optional(IoK8sApiCoreV1PodAntiAffinitySchema),
  },
  {
    ref: 'io.k8s.api.core.v1.Affinity',
    description: 'Affinity is a group of affinity scheduling rules.',
  },
)

export type IoK8sApiCoreV1Affinity = Static<typeof IoK8sApiCoreV1AffinitySchema>

export const IoK8sApiCoreV1ConfigMapKeySelectorSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          "key is the key to select from the ConfigMap's Data field. Keys in the BinaryData field are not currently propagated to container env vars.",
        default: '',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description: 'optional specifies whether the ConfigMap or its key must be defined',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ConfigMapKeySelector',
    description: 'Selects a key from a ConfigMap.',
  },
)

export type IoK8sApiCoreV1ConfigMapKeySelector = Static<
  typeof IoK8sApiCoreV1ConfigMapKeySelectorSchema
>

export const IoK8sApiCoreV1ObjectFieldSelectorSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'apiVersion is the version of the schema the FieldPath is written in terms of, defaults to "v1".',
      }),
    ),
    fieldPath: Type.Optional(
      Type.String({
        description: 'fieldPath is the path of the field to select in the specified API version.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ObjectFieldSelector',
    description: 'ObjectFieldSelector selects an APIVersioned field of an object.',
  },
)

export type IoK8sApiCoreV1ObjectFieldSelector = Static<
  typeof IoK8sApiCoreV1ObjectFieldSelectorSchema
>

export const IoK8sApiCoreV1FileKeySelectorSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          "key is the key within the env file. An invalid key will prevent the pod from starting. The keys defined within a source may consist of any printable ASCII characters except '='. During Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters.",
        default: '',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description:
          "optional specifies whether the file or its key must be defined. If the file or key does not exist, then the env var is not published. If optional is set to true and the specified key does not exist, the environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist, an error will be returned during Pod creation.",
        default: false,
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "path is the path within the volume from which to select the file. Must be relative and may not contain the '..' path or start with '..'.",
        default: '',
      }),
    ),
    volumeName: Type.Optional(
      Type.String({
        description: 'volumeName is the name of the volume mount containing the env file.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.FileKeySelector',
    description: 'FileKeySelector selects a key of the env file.',
  },
)

export type IoK8sApiCoreV1FileKeySelector = Static<typeof IoK8sApiCoreV1FileKeySelectorSchema>

export const IoK8sApimachineryPkgApiResourceQuantitySchema = Type.Union(
  [Type.String(), Type.Number()],
  {
    ref: 'io.k8s.apimachinery.pkg.api.resource.Quantity',
    description:
      'Quantity is a fixed-point representation of a number. It provides convenient marshaling/unmarshaling in JSON and YAML, in addition to String() and AsInt64() accessors.\n\nThe serialization format is:\n\n- `<quantity>`: `<signedNumber><suffix>`\n\n- `<digit>`: `0 | 1 | ... | 9`\n\n- `<digits>`: `<digit> | <digit><digits>`\n\n- `<number>`: `<digits> | <digits>.<digits> | <digits>. | .<digits>`\n\n- `<sign>`: `"+" | "-"`\n\n- `<signedNumber>`: `<number> | <sign><number>`\n\n- `<signedDigits>`: `<digits> | <sign><digits>`\n\n- `<suffix>`: `<binarySI> | <decimalExponent> | <decimalSI>`\n\n- `<binarySI>`: `Ki | Mi | Gi | Ti | Pi | Ei`\n\n- `<decimalSI>`: `n | u | m | "" | k | M | G | T | P | E`\n\n- `<decimalExponent>`: `"e" <signedDigits> | "E" <signedDigits>`\n\nNote that `<suffix>` may be empty, from the `""` case in `<decimalSI>`. For `<binarySI>`, 1024 = 1Ki but 1000 = 1k; I didn\'t choose the capitalization. See http://physics.nist.gov/cuu/Units/binary.html.\n\nA decimal quantity is not capped at 2^63-1 in magnitude, and no quantity is limited to three decimal places: "18446744073709551616" keeps its value, and "1.2345" keeps its precision (String reports it as "1234500u"). Parsing does cap a binarySI quantity, silently, at 2^63-1: "8Ei" parses as 2^63-1. Parsing keeps at most 29 significant digits, enough for any int64 value at nano precision, and rounds any precision beyond this away from zero. Parsing also preserves a value only down to nano, rounding a finer non-zero value away from zero, so "0.9n" becomes "1n". Parsing saturates the exponent to [-2147483647, 2147483647] after accounting for any digits after the decimal point, so "0.01e2147483649" keeps its value but "1e4294967297" parses as 1e2147483647. The int64 accessors round and may overflow on top of that: see Value, MilliValue and ScaledValue.\n\nWhen a Quantity is parsed from a string, it will remember the type of suffix it had, and will use the same type again when it is serialized.\n\nBefore serializing, Quantity will be put in "canonical form". This means that Exponent/suffix will be adjusted up or down (with a corresponding increase or decrease in Mantissa) such that:\n\n- No precision is lost\n\n- No fractional digits will be emitted\n\n- The exponent (or suffix) is as large as possible.\n\nThe sign will be omitted unless the number is negative.\n\nExamples:\n\n- 1.5 will be serialized as "1500m"\n\n- 1.5Gi will be serialized as "1536Mi"\n\nNote that the quantity will NEVER be internally represented by a floating point number. That is the whole point of this exercise.\n\nNon-canonical values will still parse as long as they are well formed, but will be re-emitted in their canonical form. (So always use canonical form, or don\'t diff.)\n\nThis format is intended to make it difficult to use these numbers without writing some sort of special handling code in the hopes that that will cause implementors to also use a fixed point implementation.',
  },
)

export type IoK8sApimachineryPkgApiResourceQuantity = Static<
  typeof IoK8sApimachineryPkgApiResourceQuantitySchema
>

export const IoK8sApiCoreV1ResourceFieldSelectorSchema = Type.Object(
  {
    containerName: Type.Optional(
      Type.String({
        description:
          'containerName is the name of the container: required for volumes, optional for env vars',
      }),
    ),
    divisor: Type.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
    resource: Type.Optional(
      Type.String({ description: 'resource is the resource to select', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ResourceFieldSelector',
    description:
      'ResourceFieldSelector represents container resources (cpu, memory) and their output format',
  },
)

export type IoK8sApiCoreV1ResourceFieldSelector = Static<
  typeof IoK8sApiCoreV1ResourceFieldSelectorSchema
>

export const IoK8sApiCoreV1SecretKeySelectorSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description: 'key is the key of the secret to select from.  Must be a valid secret key.',
        default: '',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description: 'optional specifies whether the Secret or its key must be defined',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.SecretKeySelector',
    description: 'SecretKeySelector selects a key of a Secret.',
  },
)

export type IoK8sApiCoreV1SecretKeySelector = Static<typeof IoK8sApiCoreV1SecretKeySelectorSchema>

export const IoK8sApiCoreV1EnvVarSourceSchema = Type.Object(
  {
    configMapKeyRef: Type.Optional(IoK8sApiCoreV1ConfigMapKeySelectorSchema),
    fieldRef: Type.Optional(IoK8sApiCoreV1ObjectFieldSelectorSchema),
    fileKeyRef: Type.Optional(IoK8sApiCoreV1FileKeySelectorSchema),
    resourceFieldRef: Type.Optional(IoK8sApiCoreV1ResourceFieldSelectorSchema),
    secretKeyRef: Type.Optional(IoK8sApiCoreV1SecretKeySelectorSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.EnvVarSource',
    description: 'EnvVarSource represents a source for the value of an EnvVar.',
  },
)

export type IoK8sApiCoreV1EnvVarSource = Static<typeof IoK8sApiCoreV1EnvVarSourceSchema>

export const IoK8sApiCoreV1EnvVarSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          "name is the name of the environment variable. May consist of any printable ASCII characters except '='.",
        default: '',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'value is the value of the environment variable. Variable references $(VAR_NAME) are expanded using the previously defined environment variables in the container and any service environment variables. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Defaults to "".',
      }),
    ),
    valueFrom: Type.Optional(IoK8sApiCoreV1EnvVarSourceSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.EnvVar',
    description: 'EnvVar represents an environment variable present in a Container.',
  },
)

export type IoK8sApiCoreV1EnvVar = Static<typeof IoK8sApiCoreV1EnvVarSchema>

export const IoK8sApiCoreV1ConfigMapEnvSourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({ description: 'optional specifies whether the ConfigMap must be defined' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ConfigMapEnvSource',
    description:
      "ConfigMapEnvSource selects a ConfigMap to populate the environment variables with.\n\nThe contents of the target ConfigMap's Data field will represent the key-value pairs as environment variables. Keys in the BinaryData field are not currently propagated to container env vars.",
  },
)

export type IoK8sApiCoreV1ConfigMapEnvSource = Static<typeof IoK8sApiCoreV1ConfigMapEnvSourceSchema>

export const IoK8sApiCoreV1SecretEnvSourceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({ description: 'optional specifies whether the Secret must be defined' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.SecretEnvSource',
    description:
      "SecretEnvSource selects a Secret to populate the environment variables with.\n\nThe contents of the target Secret's Data field will represent the key-value pairs as environment variables.",
  },
)

export type IoK8sApiCoreV1SecretEnvSource = Static<typeof IoK8sApiCoreV1SecretEnvSourceSchema>

export const IoK8sApiCoreV1EnvFromSourceSchema = Type.Object(
  {
    configMapRef: Type.Optional(IoK8sApiCoreV1ConfigMapEnvSourceSchema),
    prefix: Type.Optional(
      Type.String({
        description:
          "prefix is the text to prepend to the name of each environment variable. May consist of any printable ASCII characters except '='.",
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1SecretEnvSourceSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.EnvFromSource',
    description: 'EnvFromSource represents the source of a set of ConfigMaps or Secrets',
  },
)

export type IoK8sApiCoreV1EnvFromSource = Static<typeof IoK8sApiCoreV1EnvFromSourceSchema>

export const IoK8sApiCoreV1ExecActionSchema = Type.Object(
  {
    command: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "command is the command line to execute inside the container, the working directory for the command  is root ('/') in the container's filesystem. The command is simply exec'd, it is not run inside a shell, so traditional shell instructions ('|', etc) won't work. To use a shell, you need to explicitly call out to that shell. Exit status of 0 is treated as live/healthy and non-zero is unhealthy.",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ExecAction',
    description: 'ExecAction describes a "run in container" action.',
  },
)

export type IoK8sApiCoreV1ExecAction = Static<typeof IoK8sApiCoreV1ExecActionSchema>

export const IoK8sApiCoreV1HTTPHeaderSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name is the header field name. This will be canonicalized upon output, so case-variant names will be understood as the same header.',
        default: '',
      }),
    ),
    value: Type.Optional(
      Type.String({ description: 'value is the header field value', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.HTTPHeader',
    description: 'HTTPHeader describes a custom header to be used in HTTP probes',
  },
)

export type IoK8sApiCoreV1HTTPHeader = Static<typeof IoK8sApiCoreV1HTTPHeaderSchema>

export const IoK8sApimachineryPkgUtilIntstrIntOrStringSchema = Type.Union(
  [Type.Integer(), Type.String()],
  {
    ref: 'io.k8s.apimachinery.pkg.util.intstr.IntOrString',
    description:
      'IntOrString is a type that can hold an int32 or a string.  When used in JSON or YAML marshalling and unmarshalling, it produces or consumes the inner type.  This allows you to have, for example, a JSON field that can accept a name or number.',
  },
)

export type IoK8sApimachineryPkgUtilIntstrIntOrString = Static<
  typeof IoK8sApimachineryPkgUtilIntstrIntOrStringSchema
>

export const IoK8sApiCoreV1HTTPGetActionSchema = Type.Object(
  {
    host: Type.Optional(
      Type.String({
        description:
          'host is the host name to connect to, defaults to the pod IP. You probably want to set "Host" in httpHeaders instead.',
      }),
    ),
    httpHeaders: Type.Optional(
      Type.Array(IoK8sApiCoreV1HTTPHeaderSchema, {
        description:
          'httpHeaders are the custom headers to set in the request. HTTP allows repeated headers.',
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'path is the path to access on the HTTP server.' }),
    ),
    port: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
    protocol: Type.Optional(
      Type.String({
        description:
          'protocol selects the wire protocol for the probe connection. Nil defaults to HTTP/1.1.',
      }),
    ),
    scheme: Type.Optional(
      Type.String({
        description: 'scheme is the scheme to use for connecting to the host. Defaults to HTTP.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.HTTPGetAction',
    description: 'HTTPGetAction describes an action based on HTTP Get requests.',
  },
)

export type IoK8sApiCoreV1HTTPGetAction = Static<typeof IoK8sApiCoreV1HTTPGetActionSchema>

export const IoK8sApiCoreV1SleepActionSchema = Type.Object(
  {
    seconds: Type.Optional(
      Type.Integer({ description: 'seconds is the number of seconds to sleep.', default: 0 }),
    ),
  },
  { ref: 'io.k8s.api.core.v1.SleepAction', description: 'SleepAction describes a "sleep" action.' },
)

export type IoK8sApiCoreV1SleepAction = Static<typeof IoK8sApiCoreV1SleepActionSchema>

export const IoK8sApiCoreV1TCPSocketActionSchema = Type.Object(
  {
    host: Type.Optional(
      Type.String({
        description: 'host is the optional host name to connect to, defaults to the pod IP.',
      }),
    ),
    port: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
  },
  {
    ref: 'io.k8s.api.core.v1.TCPSocketAction',
    description: 'TCPSocketAction describes an action based on opening a socket',
  },
)

export type IoK8sApiCoreV1TCPSocketAction = Static<typeof IoK8sApiCoreV1TCPSocketActionSchema>

export const IoK8sApiCoreV1LifecycleHandlerSchema = Type.Object(
  {
    exec: Type.Optional(IoK8sApiCoreV1ExecActionSchema),
    httpGet: Type.Optional(IoK8sApiCoreV1HTTPGetActionSchema),
    sleep: Type.Optional(IoK8sApiCoreV1SleepActionSchema),
    tcpSocket: Type.Optional(IoK8sApiCoreV1TCPSocketActionSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.LifecycleHandler',
    description:
      'LifecycleHandler defines a specific action that should be taken in a lifecycle hook. One and only one of the fields, except TCPSocket must be specified.',
  },
)

export type IoK8sApiCoreV1LifecycleHandler = Static<typeof IoK8sApiCoreV1LifecycleHandlerSchema>

export const IoK8sApiCoreV1LifecycleSchema = Type.Object(
  {
    postStart: Type.Optional(IoK8sApiCoreV1LifecycleHandlerSchema),
    preStop: Type.Optional(IoK8sApiCoreV1LifecycleHandlerSchema),
    stopSignal: Type.Optional(
      Type.String({
        description:
          'stopSignal defines which signal will be sent to a container when it is being stopped. If not specified, the default is defined by the container runtime in use. StopSignal can only be set for Pods with a non-empty .spec.os.name',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.Lifecycle',
    description:
      'Lifecycle describes actions that the management system should take in response to container lifecycle events. For the PostStart and PreStop lifecycle handlers, management of the container blocks until the action is complete, unless the container process fails, in which case the handler is aborted.',
  },
)

export type IoK8sApiCoreV1Lifecycle = Static<typeof IoK8sApiCoreV1LifecycleSchema>

export const IoK8sApiCoreV1GRPCActionSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.String({
        description:
          'mode specifies the connection mode for the gRPC health probe. Set to "TLS" to use TLS without certificate verification. Set to "Plaintext" to use a plaintext (insecure) connection explicitly. If not specified, the probe uses a plaintext (insecure) connection.',
      }),
    ),
    port: Type.Optional(
      Type.Integer({
        description:
          'port is the number of the gRPC service. Number must be in the range 1 to 65535.',
        default: 0,
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'service is the name of the service to place in the gRPC HealthCheckRequest (see https://github.com/grpc/grpc/blob/master/doc/health-checking.md).\n\nIf this is not specified, the default behavior is defined by gRPC.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.GRPCAction',
    description: 'GRPCAction specifies an action involving a GRPC service.',
  },
)

export type IoK8sApiCoreV1GRPCAction = Static<typeof IoK8sApiCoreV1GRPCActionSchema>

export const IoK8sApiCoreV1ProbeSchema = Type.Object(
  {
    exec: Type.Optional(IoK8sApiCoreV1ExecActionSchema),
    failureThreshold: Type.Optional(
      Type.Integer({
        description:
          'failureThreshold is the minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1.',
      }),
    ),
    grpc: Type.Optional(IoK8sApiCoreV1GRPCActionSchema),
    httpGet: Type.Optional(IoK8sApiCoreV1HTTPGetActionSchema),
    initialDelaySeconds: Type.Optional(
      Type.Integer({
        description:
          'initialDelaySeconds is the number of seconds after the container has started before liveness probes are initiated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
      }),
    ),
    periodSeconds: Type.Optional(
      Type.Integer({
        description:
          'periodSeconds is how often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1.',
      }),
    ),
    successThreshold: Type.Optional(
      Type.Integer({
        description:
          'successThreshold is the minimum consecutive successes for the probe to be considered successful after having failed. Defaults to 1. Must be 1 for liveness and startup. Minimum value is 1.',
      }),
    ),
    tcpSocket: Type.Optional(IoK8sApiCoreV1TCPSocketActionSchema),
    terminationGracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          "terminationGracePeriodSeconds is the optional duration in seconds the pod needs to terminate gracefully upon probe failure. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. If this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this value overrides the value provided by the pod spec. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). This is a beta field and requires enabling ProbeTerminationGracePeriod feature gate. Minimum value is 1. spec.terminationGracePeriodSeconds is used if unset.",
      }),
    ),
    timeoutSeconds: Type.Optional(
      Type.Integer({
        description:
          'timeoutSeconds is the number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.Probe',
    description:
      'Probe describes a health check to be performed against a container to determine whether it is alive or ready to receive traffic.',
  },
)

export type IoK8sApiCoreV1Probe = Static<typeof IoK8sApiCoreV1ProbeSchema>

export const IoK8sApiCoreV1ContainerPortSchema = Type.Object(
  {
    containerPort: Type.Optional(
      Type.Integer({
        description:
          "containerPort is the number of port to expose on the pod's IP address. This must be a valid port number, 0 < x < 65536.",
        default: 0,
      }),
    ),
    hostIP: Type.Optional(
      Type.String({ description: 'hostIP is the host IP to bind the external port to.' }),
    ),
    hostPort: Type.Optional(
      Type.Integer({
        description:
          'hostPort is the number of port to expose on the host. If specified, this must be a valid port number, 0 < x < 65536. If HostNetwork is specified, this must match ContainerPort. Most containers do not need this.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'name is the name of the port. If specified, this must be an IANA_SVC_NAME and unique within the pod. Each named port in a pod must have a unique name. Name for the port that can be referred to by services.',
      }),
    ),
    protocol: Type.Optional(
      Type.String({
        description:
          'protocol is the protocol for port. Must be UDP, TCP, or SCTP. Defaults to "TCP".',
        default: 'TCP',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ContainerPort',
    description: 'ContainerPort represents a network port in a single container.',
  },
)

export type IoK8sApiCoreV1ContainerPort = Static<typeof IoK8sApiCoreV1ContainerPortSchema>

export const IoK8sApiCoreV1ContainerResizePolicySchema = Type.Object(
  {
    resourceName: Type.Optional(
      Type.String({
        description:
          'resourceName is the name of the resource to which this resource resize policy applies. Supported values: cpu, memory.',
        default: '',
      }),
    ),
    restartPolicy: Type.Optional(
      Type.String({
        description:
          'restartPolicy is the restart policy to apply when specified resource is resized. If not specified, it defaults to NotRequired.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ContainerResizePolicy',
    description: 'ContainerResizePolicy represents resource resize policy for the container.',
  },
)

export type IoK8sApiCoreV1ContainerResizePolicy = Static<
  typeof IoK8sApiCoreV1ContainerResizePolicySchema
>

export const IoK8sApiCoreV1ResourceClaimSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name must match the name of one entry in pod.spec.resourceClaims of the Pod where this field is used. It makes that resource available inside a container.',
        default: '',
      }),
    ),
    request: Type.Optional(
      Type.String({
        description:
          'request is the name chosen for a request in the referenced claim. If empty, everything from the claim is made available, otherwise only the result of this request.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ResourceClaim',
    description: 'ResourceClaim references one entry in PodSpec.ResourceClaims.',
  },
)

export type IoK8sApiCoreV1ResourceClaim = Static<typeof IoK8sApiCoreV1ResourceClaimSchema>

export const IoK8sApiCoreV1ResourceRequirementsSchema = Type.Object(
  {
    claims: Type.Optional(
      Type.Array(IoK8sApiCoreV1ResourceClaimSchema, {
        description:
          'claims lists the names of resources, defined in spec.resourceClaims, that are used by this container.\n\nThis field is immutable. It can only be set for containers.',
      }),
    ),
    limits: Type.Optional(
      Type.Record(Type.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'limits describes the maximum amount of compute resources allowed. For kubelet cgroup enforcement: - cpu and memory: a limit of 0 is treated the same as an unspecified limit. If\n  neither the container nor the pod specifies a limit, the resource is not limited.\n- hugepages: an unspecified limit is treated the same as a limit of 0. More details: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      }),
    ),
    requests: Type.Optional(
      Type.Record(Type.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. Requests cannot exceed Limits. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ResourceRequirements',
    description: 'ResourceRequirements describes the compute resource requirements.',
  },
)

export type IoK8sApiCoreV1ResourceRequirements = Static<
  typeof IoK8sApiCoreV1ResourceRequirementsSchema
>

export const IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema = Type.Object(
  {
    operator: Type.String({
      description:
        'operator represents the relationship between the container exit code(s) and the specified values. Possible values are: - In: the requirement is satisfied if the container exit code is in the\n  set of specified values.\n- NotIn: the requirement is satisfied if the container exit code is\n  not in the set of specified values.',
    }),
    values: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'values specifies the set of values to check for container exit codes. At most 255 elements are allowed.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ContainerRestartRuleOnExitCodes',
    description:
      'ContainerRestartRuleOnExitCodes describes the condition for handling an exited container based on its exit codes.',
  },
)

export type IoK8sApiCoreV1ContainerRestartRuleOnExitCodes = Static<
  typeof IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema
>

export const IoK8sApiCoreV1ContainerRestartRuleSchema = Type.Object(
  {
    action: Type.String({
      description:
        'action specifies the action taken on a container exit if the requirements are satisfied. The only possible value is "Restart" to restart the container.',
    }),
    exitCodes: Type.Optional(IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.ContainerRestartRule',
    description: 'ContainerRestartRule describes how a container exit is handled.',
  },
)

export type IoK8sApiCoreV1ContainerRestartRule = Static<
  typeof IoK8sApiCoreV1ContainerRestartRuleSchema
>

export const IoK8sApiCoreV1AppArmorProfileSchema = Type.Object(
  {
    localhostProfile: Type.Optional(
      Type.String({
        description:
          'localhostProfile indicates a profile loaded on the node that should be used. The profile must be preconfigured on the node to work. Must match the loaded name of the profile. Must be set if and only if type is "Localhost".',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          "type indicates which kind of AppArmor profile will be applied. Valid options are:\n  Localhost - a profile pre-loaded on the node.\n  RuntimeDefault - the container runtime's default profile.\n  Unconfined - no AppArmor enforcement.",
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.AppArmorProfile',
    description: "AppArmorProfile defines a pod or container's AppArmor settings.",
  },
)

export type IoK8sApiCoreV1AppArmorProfile = Static<typeof IoK8sApiCoreV1AppArmorProfileSchema>

export const IoK8sApiCoreV1CapabilitiesSchema = Type.Object(
  {
    add: Type.Optional(
      Type.Array(Type.String(), {
        description: 'add lists the capabilities to add to the container.',
      }),
    ),
    drop: Type.Optional(
      Type.Array(Type.String(), {
        description: 'drop lists the capabilities to remove from the container.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.Capabilities',
    description: 'Adds and removes POSIX capabilities from running containers.',
  },
)

export type IoK8sApiCoreV1Capabilities = Static<typeof IoK8sApiCoreV1CapabilitiesSchema>

export const IoK8sApiCoreV1CgroupOptionsSchema = Type.Object(
  {
    mountMode: Type.Optional(
      Type.String({
        description:
          'mountMode controls how the cgroup filesystem is mounted in the container. Valid values are "ReadOnly" and "ReadWrite". If not specified, the container runtime\'s default mount mode is used. The kubelet refuses to create a container with an unrecognized value. "ReadOnly" cannot be set when the container\'s privileged field is true. "ReadWrite" cannot be set when spec.hostNetwork is true and spec.hostUsers is false.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.CgroupOptions',
    description: 'CgroupOptions defines options for cgroup filesystem access.',
  },
)

export type IoK8sApiCoreV1CgroupOptions = Static<typeof IoK8sApiCoreV1CgroupOptionsSchema>

export const IoK8sApiCoreV1SELinuxOptionsSchema = Type.Object(
  {
    level: Type.Optional(
      Type.String({ description: 'level is SELinux level label that applies to the container.' }),
    ),
    role: Type.Optional(
      Type.String({ description: 'role is a SELinux role label that applies to the container.' }),
    ),
    type: Type.Optional(
      Type.String({ description: 'type is a SELinux type label that applies to the container.' }),
    ),
    user: Type.Optional(
      Type.String({ description: 'user is a SELinux user label that applies to the container.' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.SELinuxOptions',
    description: 'SELinuxOptions are the labels to be applied to the container',
  },
)

export type IoK8sApiCoreV1SELinuxOptions = Static<typeof IoK8sApiCoreV1SELinuxOptionsSchema>

export const IoK8sApiCoreV1SecurityProfileOCIBaseSchema = Type.Object(
  {
    localhostProfile: Type.Optional(
      Type.String({
        description:
          'localhostProfile indicates a base profile defined in a file on the node should be used. The profile must be preconfigured on the node to work. Must be a non-empty descending path, relative to the kubelet\'s configured seccomp profile location, of at most 4096 characters. Must be set if type is "Localhost". Must NOT be set for any other type.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'type indicates which kind of base profile will be applied. Valid options are:\n\nLocalhost - a profile defined in a file on the node should be used. RuntimeDefault - the container runtime default profile should be used.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.SecurityProfileOCIBase',
    description: 'SecurityProfileOCIBase specifies the base profile of an OCI security profile.',
  },
)

export type IoK8sApiCoreV1SecurityProfileOCIBase = Static<
  typeof IoK8sApiCoreV1SecurityProfileOCIBaseSchema
>

export const IoK8sApiCoreV1SecurityProfileOCISchema = Type.Object(
  {
    baseProfile: Type.Optional(IoK8sApiCoreV1SecurityProfileOCIBaseSchema),
    ref: Type.Optional(
      Type.String({
        description:
          'ref is the OCI reference of the profile. It must be a digest-pinned reference in canonical form, registry/repository@<algorithm>:<digest>, with the registry spelled out (for example docker.io/library/profile, not profile or docker.io/profile). Tags are rejected. The digest algorithm must be sha256, sha384, or sha512. The maximum length is 1024 characters. Pull secrets are assembled in the same way as for the container image by looking up node credentials, service account image pull secrets, and pod spec image pull secrets.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.SecurityProfileOCI',
    description:
      'SecurityProfileOCI references a security profile stored as an artifact in an OCI registry, with an optional base profile.',
  },
)

export type IoK8sApiCoreV1SecurityProfileOCI = Static<typeof IoK8sApiCoreV1SecurityProfileOCISchema>

export const IoK8sApiCoreV1SeccompProfileSchema = Type.Object(
  {
    localhostProfile: Type.Optional(
      Type.String({
        description:
          'localhostProfile indicates a profile defined in a file on the node should be used. The profile must be preconfigured on the node to work. Must be a descending path, relative to the kubelet\'s configured seccomp profile location. Must be set if type is "Localhost". Must NOT be set for any other type.',
      }),
    ),
    oci: Type.Optional(IoK8sApiCoreV1SecurityProfileOCISchema),
    type: Type.Optional(
      Type.String({
        description:
          'type indicates which kind of seccomp profile will be applied. Valid options are:\n\nLocalhost - a profile defined in a file on the node should be used. RuntimeDefault - the container runtime default profile should be used. Unconfined - no profile should be applied. OCI - a profile pulled from an OCI registry should be used, merged with a base profile (see oci.baseProfile). Privileged containers cannot use it, whether it is set on the container or inherited from the pod. This is an alpha value and requires enabling the SecurityProfileOCI feature gate.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.SeccompProfile',
    description:
      "SeccompProfile defines a pod/container's seccomp profile settings. Only one profile source may be set.",
  },
)

export type IoK8sApiCoreV1SeccompProfile = Static<typeof IoK8sApiCoreV1SeccompProfileSchema>

export const IoK8sApiCoreV1WindowsSecurityContextOptionsSchema = Type.Object(
  {
    gmsaCredentialSpec: Type.Optional(
      Type.String({
        description:
          'gmsaCredentialSpec is where the GMSA admission webhook (https://github.com/kubernetes-sigs/windows-gmsa) inlines the contents of the GMSA credential spec named by the GMSACredentialSpecName field.',
      }),
    ),
    gmsaCredentialSpecName: Type.Optional(
      Type.String({
        description: 'gmsaCredentialSpecName is the name of the GMSA credential spec to use.',
      }),
    ),
    hostProcess: Type.Optional(
      Type.Boolean({
        description:
          "hostProcess determines if a container should be run as a 'Host Process' container. All of a Pod's containers must have the same effective HostProcess value (it is not allowed to have a mix of HostProcess containers and non-HostProcess containers). In addition, if HostProcess is true then HostNetwork must also be set to true.",
      }),
    ),
    runAsUserName: Type.Optional(
      Type.String({
        description:
          'runAsUserName is the UserName in Windows to run the entrypoint of the container process. Defaults to the user specified in image metadata if unspecified. May also be set in PodSecurityContext. If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.WindowsSecurityContextOptions',
    description: 'WindowsSecurityContextOptions contain Windows-specific options and credentials.',
  },
)

export type IoK8sApiCoreV1WindowsSecurityContextOptions = Static<
  typeof IoK8sApiCoreV1WindowsSecurityContextOptionsSchema
>

export const IoK8sApiCoreV1SecurityContextSchema = Type.Object(
  {
    allowPrivilegeEscalation: Type.Optional(
      Type.Boolean({
        description:
          'allowPrivilegeEscalation controls whether a process can gain more privileges than its parent process. This bool directly controls if the no_new_privs flag will be set on the container process. AllowPrivilegeEscalation is true always when the container is: 1) run as Privileged 2) has CAP_SYS_ADMIN Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    appArmorProfile: Type.Optional(IoK8sApiCoreV1AppArmorProfileSchema),
    capabilities: Type.Optional(IoK8sApiCoreV1CapabilitiesSchema),
    cgroupOptions: Type.Optional(IoK8sApiCoreV1CgroupOptionsSchema),
    privileged: Type.Optional(
      Type.Boolean({
        description:
          'privileged indicates whether to run container in privileged mode. Processes in privileged containers are essentially equivalent to root on the host. Defaults to false. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    procMount: Type.Optional(
      Type.String({
        description:
          'procMount denotes the type of proc mount to use for the containers. The default value is Default which uses the container runtime defaults for readonly paths and masked paths. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    readOnlyRootFilesystem: Type.Optional(
      Type.Boolean({
        description:
          'readOnlyRootFilesystem indicates whether this container has a read-only root filesystem. Default is false. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    runAsGroup: Type.Optional(
      Type.Integer({
        description:
          'runAsGroup is the GID to run the entrypoint of the container process. Uses runtime default if unset. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    runAsNonRoot: Type.Optional(
      Type.Boolean({
        description:
          'runAsNonRoot indicates that the container must run as a non-root user. If true, the Kubelet will validate the image at runtime to ensure that it does not run as UID 0 (root) and fail to start the container if it does. If unset or false, no such validation will be performed. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
      }),
    ),
    runAsUser: Type.Optional(
      Type.Integer({
        description:
          'runAsUser is the UID to run the entrypoint of the container process. Defaults to user specified in image metadata if unspecified. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    seLinuxOptions: Type.Optional(IoK8sApiCoreV1SELinuxOptionsSchema),
    seccompProfile: Type.Optional(IoK8sApiCoreV1SeccompProfileSchema),
    windowsOptions: Type.Optional(IoK8sApiCoreV1WindowsSecurityContextOptionsSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.SecurityContext',
    description:
      'SecurityContext holds security configuration that will be applied to a container. Some fields are present in both SecurityContext and PodSecurityContext.  When both are set, the values in SecurityContext take precedence.',
  },
)

export type IoK8sApiCoreV1SecurityContext = Static<typeof IoK8sApiCoreV1SecurityContextSchema>

export const IoK8sApiCoreV1VolumeDeviceSchema = Type.Object(
  {
    devicePath: Type.Optional(
      Type.String({
        description:
          'devicePath is the path inside of the container that the device will be mapped to.',
        default: '',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'name must match the name of a persistentVolumeClaim in the pod',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.VolumeDevice',
    description: 'volumeDevice describes a mapping of a raw block device within a container.',
  },
)

export type IoK8sApiCoreV1VolumeDevice = Static<typeof IoK8sApiCoreV1VolumeDeviceSchema>

export const IoK8sApiCoreV1VolumeMountSchema = Type.Object(
  {
    bindMountOptions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'bindMountOptions is the list of additional bind mount options to apply when mounting this volume into the container. Allowed values are noexec, nodev, and nosuid. These are Linux mount options and have no effect on Windows nodes. This field is not supported with image volumes. This is an alpha field and requires enabling the VolumeBindMountOptions feature gate.',
      }),
    ),
    mountPath: Type.Optional(
      Type.String({
        description:
          'mountPath is the path within the container at which the volume should be mounted.',
        default: '',
      }),
    ),
    mountPropagation: Type.Optional(
      Type.String({
        description:
          'mountPropagation determines how mounts are propagated from the host to container and the other way around. When not set, MountPropagationNone is used. This field is beta in 1.10. When RecursiveReadOnly is set to IfPossible or to Enabled, MountPropagation must be None or unspecified (which defaults to None).',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'name must match the Name of a Volume.', default: '' }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly mounted read-only if true, read-write otherwise (false or unspecified). Defaults to false.',
      }),
    ),
    recursiveReadOnly: Type.Optional(
      Type.String({
        description:
          'recursiveReadOnly specifies whether read-only mounts should be handled recursively.\n\nIf ReadOnly is false, this field has no meaning and must be unspecified.\n\nIf ReadOnly is true, and this field is set to Disabled, the mount is not made recursively read-only.  If this field is set to IfPossible, the mount is made recursively read-only, if it is supported by the container runtime.  If this field is set to Enabled, the mount is made recursively read-only if it is supported by the container runtime, otherwise the pod will not be started and an error will be generated to indicate the reason.\n\nIf this field is set to IfPossible or Enabled, MountPropagation must be set to None (or be unspecified, which defaults to None).\n\nIf this field is not specified, it is treated as an equivalent of Disabled.',
      }),
    ),
    subPath: Type.Optional(
      Type.String({
        description:
          'subPath is the path within the volume from which the container\'s volume should be mounted. Defaults to "" (volume\'s root).',
      }),
    ),
    subPathExpr: Type.Optional(
      Type.String({
        description:
          "subPathExpr is the expanded path within the volume from which the container's volume should be mounted. Behaves similarly to SubPath but environment variable references $(VAR_NAME) are expanded using the container's environment. Defaults to \"\" (volume's root). SubPathExpr and SubPath are mutually exclusive.",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.VolumeMount',
    description: 'VolumeMount describes a mounting of a Volume within a container.',
  },
)

export type IoK8sApiCoreV1VolumeMount = Static<typeof IoK8sApiCoreV1VolumeMountSchema>

export const IoK8sApiCoreV1ContainerSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'args are the arguments to the entrypoint. The container image\'s CMD is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      }),
    ),
    command: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'command is the entrypoint array. Not executed within a shell. The container image\'s ENTRYPOINT is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      }),
    ),
    env: Type.Optional(
      Type.Array(IoK8sApiCoreV1EnvVarSchema, {
        description:
          'env is the list of environment variables to set in the container. Cannot be updated.',
      }),
    ),
    envFrom: Type.Optional(
      Type.Array(IoK8sApiCoreV1EnvFromSourceSchema, {
        description:
          "envFrom is the list of sources to populate environment variables in the container. The keys defined within a source may consist of any printable ASCII characters except '='. When a key exists in multiple sources, the value associated with the last source will take precedence. Values defined by an Env with a duplicate key will take precedence. Cannot be updated.",
      }),
    ),
    hostCgroupNamespace: Type.Optional(
      Type.Boolean({
        description:
          "hostCgroupNamespace specifies whether the container uses the host's cgroup namespace. If true, the container shares the cgroup namespace with the host, so cgroups other than the container's own cgroup are visible to the container. If false, a new cgroup namespace rooted at the container's own cgroup is created for the container. If unset, the container runtime selects the behavior. Must not be set to true when the pod uses user namespaces (spec.hostUsers is false). Must not be set to true with securityContext.cgroupOptions.mountMode set to ReadWrite, unless securityContext.privileged is true. Must not be set when spec.os.name is windows. The runtime handler must support cgroup namespaces, otherwise the container will fail to start. Cannot be updated.",
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'image is the container image name. More info: https://kubernetes.io/docs/concepts/containers/images This field is optional to allow higher level config management to default or override container images in workload controllers like Deployments and StatefulSets.',
      }),
    ),
    imagePullPolicy: Type.Optional(
      Type.String({
        description:
          'imagePullPolicy is the image pull policy. One of Always, Never, IfNotPresent. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise. Cannot be updated. More info: https://kubernetes.io/docs/concepts/containers/images#updating-images',
      }),
    ),
    lifecycle: Type.Optional(IoK8sApiCoreV1LifecycleSchema),
    livenessProbe: Type.Optional(IoK8sApiCoreV1ProbeSchema),
    name: Type.Optional(
      Type.String({
        description:
          'name of the container specified as a DNS_LABEL. Each container in a pod must have a unique name (DNS_LABEL). Cannot be updated.',
        default: '',
      }),
    ),
    ports: Type.Optional(
      Type.Array(IoK8sApiCoreV1ContainerPortSchema, {
        description:
          'ports is the list of ports to expose from the container. Not specifying a port here DOES NOT prevent that port from being exposed. Any port which is listening on the default "0.0.0.0" address inside a container will be accessible from the network. Modifying this array with strategic merge patch may corrupt the data. For more information See https://github.com/kubernetes/kubernetes/issues/108255. Cannot be updated.',
      }),
    ),
    readinessProbe: Type.Optional(IoK8sApiCoreV1ProbeSchema),
    resizePolicy: Type.Optional(
      Type.Array(IoK8sApiCoreV1ContainerResizePolicySchema, {
        description:
          'resizePolicy is the resize policy for the container. This field cannot be set on ephemeral containers.',
      }),
    ),
    resources: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1ResourceRequirementsSchema], {
        default: {},
        description:
          'resources is the compute Resources required by this container. Cannot be updated. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      }),
    ),
    restartPolicy: Type.Optional(
      Type.String({
        description:
          'restartPolicy defines the restart behavior of individual containers in a pod. This overrides the pod-level restart policy. When this field is not specified, the restart behavior is defined by the Pod\'s restart policy and the container type. Additionally, setting the RestartPolicy as "Always" for the init container will have the following effect: this init container will be continually restarted on exit until all regular containers have terminated. Once all regular containers have completed, all init containers with restartPolicy "Always" will be shut down. This lifecycle differs from normal init containers and is often referred to as a "sidecar" container. Although this init container still starts in the init container sequence, it does not wait for the container to complete before proceeding to the next init container. Instead, the next init container starts immediately after this init container is started, or after any startupProbe has successfully completed.',
      }),
    ),
    restartPolicyRules: Type.Optional(
      Type.Array(IoK8sApiCoreV1ContainerRestartRuleSchema, {
        description:
          "restartPolicyRules represents a list of rules to be checked to determine if the container should be restarted on exit. The rules are evaluated in order. Once a rule matches a container exit condition, the remaining rules are ignored. If no rule matches the container exit condition, the Container-level restart policy determines the whether the container is restarted or not. Constraints on the rules: - At most 20 rules are allowed. - Rules can have the same action. - Identical rules are not forbidden in validations. When rules are specified, container MUST set RestartPolicy explicitly even it if matches the Pod's RestartPolicy.",
      }),
    ),
    securityContext: Type.Optional(IoK8sApiCoreV1SecurityContextSchema),
    startupProbe: Type.Optional(IoK8sApiCoreV1ProbeSchema),
    stdin: Type.Optional(
      Type.Boolean({
        description:
          'stdin indicates whether this container should allocate a buffer for stdin in the container runtime. If this is not set, reads from stdin in the container will always result in EOF. Default is false.',
      }),
    ),
    stdinOnce: Type.Optional(
      Type.Boolean({
        description:
          'stdinOnce indicates whether the container runtime should close the stdin channel after it has been opened by a single attach. When stdin is true the stdin stream will remain open across multiple attach sessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the first client attaches to stdin, and then remains open and accepts data until the client disconnects, at which time stdin is closed and remains closed until the container is restarted. If this flag is false, a container processes that reads from stdin will never receive an EOF. Default is false',
      }),
    ),
    terminationMessagePath: Type.Optional(
      Type.String({
        description:
          "terminationMessagePath is the optional path at which the file to which the container's termination message will be written is mounted into the container's filesystem. Message written is intended to be brief final status, such as an assertion failure message. Will be truncated by the node if greater than 4096 bytes. The total message length across all containers will be limited to 12kb. Defaults to /dev/termination-log. Cannot be updated.",
      }),
    ),
    terminationMessagePolicy: Type.Optional(
      Type.String({
        description:
          'terminationMessagePolicy indicates how the termination message should be populated. File will use the contents of terminationMessagePath to populate the container status message on both success and failure. FallbackToLogsOnError will use the last chunk of container log output if the termination message file is empty and the container exited with an error. The log output is limited to 2048 bytes or 80 lines, whichever is smaller. Defaults to File. Cannot be updated.',
      }),
    ),
    tty: Type.Optional(
      Type.Boolean({
        description:
          "tty indicates whether this container should allocate a TTY for itself, also requires 'stdin' to be true. Default is false.",
      }),
    ),
    volumeDevices: Type.Optional(
      Type.Array(IoK8sApiCoreV1VolumeDeviceSchema, {
        description: 'volumeDevices is the list of block devices to be used by the container.',
      }),
    ),
    volumeMounts: Type.Optional(
      Type.Array(IoK8sApiCoreV1VolumeMountSchema, {
        description:
          "volumeMounts are the pod volumes to mount into the container's filesystem. Cannot be updated.",
      }),
    ),
    workingDir: Type.Optional(
      Type.String({
        description:
          "workingDir is the Container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image. Cannot be updated.",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.Container',
    description: 'A single application container that you want to run within a pod.',
  },
)

export type IoK8sApiCoreV1Container = Static<typeof IoK8sApiCoreV1ContainerSchema>

export const IoK8sApiCoreV1PodDNSConfigOptionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: "name is this DNS resolver option's name. Required." }),
    ),
    value: Type.Optional(
      Type.String({ description: "value is this DNS resolver option's value." }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodDNSConfigOption',
    description: 'PodDNSConfigOption defines DNS resolver options of a pod.',
  },
)

export type IoK8sApiCoreV1PodDNSConfigOption = Static<typeof IoK8sApiCoreV1PodDNSConfigOptionSchema>

export const IoK8sApiCoreV1PodDNSConfigSchema = Type.Object(
  {
    nameservers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'nameservers is a list of DNS name server IP addresses. This will be appended to the base nameservers generated from DNSPolicy. Duplicated nameservers will be removed.',
      }),
    ),
    options: Type.Optional(
      Type.Array(IoK8sApiCoreV1PodDNSConfigOptionSchema, {
        description:
          'options is a list of DNS resolver options. This will be merged with the base options generated from DNSPolicy. Duplicated entries will be removed. Resolution options given in Options will override those that appear in the base DNSPolicy.',
      }),
    ),
    searches: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'searches is a list of DNS search domains for host-name lookup. This will be appended to the base search paths generated from DNSPolicy. Duplicated search paths will be removed.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodDNSConfig',
    description:
      'PodDNSConfig defines the DNS parameters of a pod in addition to those generated from DNSPolicy.',
  },
)

export type IoK8sApiCoreV1PodDNSConfig = Static<typeof IoK8sApiCoreV1PodDNSConfigSchema>

export const IoK8sApiCoreV1EphemeralContainerSchema = Type.Object(
  {
    args: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'args are the arguments to the entrypoint. The image\'s CMD is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      }),
    ),
    command: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'command is the entrypoint array. Not executed within a shell. The image\'s ENTRYPOINT is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      }),
    ),
    env: Type.Optional(
      Type.Array(IoK8sApiCoreV1EnvVarSchema, {
        description:
          'env is the list of environment variables to set in the container. Cannot be updated.',
      }),
    ),
    envFrom: Type.Optional(
      Type.Array(IoK8sApiCoreV1EnvFromSourceSchema, {
        description:
          "envFrom is the list of sources to populate environment variables in the container. The keys defined within a source may consist of any printable ASCII characters except '='. When a key exists in multiple sources, the value associated with the last source will take precedence. Values defined by an Env with a duplicate key will take precedence. Cannot be updated.",
      }),
    ),
    hostCgroupNamespace: Type.Optional(
      Type.Boolean({ description: 'hostCgroupNamespace is not allowed for ephemeral containers.' }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'image is the container image name. More info: https://kubernetes.io/docs/concepts/containers/images',
      }),
    ),
    imagePullPolicy: Type.Optional(
      Type.String({
        description:
          'imagePullPolicy is the image pull policy. One of Always, Never, IfNotPresent. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise. Cannot be updated. More info: https://kubernetes.io/docs/concepts/containers/images#updating-images',
      }),
    ),
    lifecycle: Type.Optional(IoK8sApiCoreV1LifecycleSchema),
    livenessProbe: Type.Optional(IoK8sApiCoreV1ProbeSchema),
    name: Type.Optional(
      Type.String({
        description:
          'name of the ephemeral container specified as a DNS_LABEL. This name must be unique among all containers, init containers and ephemeral containers.',
        default: '',
      }),
    ),
    ports: Type.Optional(
      Type.Array(IoK8sApiCoreV1ContainerPortSchema, {
        description: 'ports are not allowed for ephemeral containers.',
      }),
    ),
    readinessProbe: Type.Optional(IoK8sApiCoreV1ProbeSchema),
    resizePolicy: Type.Optional(
      Type.Array(IoK8sApiCoreV1ContainerResizePolicySchema, {
        description: 'resizePolicy is the resources resize policy for the container.',
      }),
    ),
    resources: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1ResourceRequirementsSchema], {
        default: {},
        description:
          'resources are not allowed for ephemeral containers. Ephemeral containers use spare resources already allocated to the pod.',
      }),
    ),
    restartPolicy: Type.Optional(
      Type.String({
        description:
          'restartPolicy is the restart policy for the container to manage the restart behavior of each container within a pod. You cannot set this field on ephemeral containers.',
      }),
    ),
    restartPolicyRules: Type.Optional(
      Type.Array(IoK8sApiCoreV1ContainerRestartRuleSchema, {
        description:
          'restartPolicyRules represents a list of rules to be checked to determine if the container should be restarted on exit. You cannot set this field on ephemeral containers.',
      }),
    ),
    securityContext: Type.Optional(IoK8sApiCoreV1SecurityContextSchema),
    startupProbe: Type.Optional(IoK8sApiCoreV1ProbeSchema),
    stdin: Type.Optional(
      Type.Boolean({
        description:
          'stdin indicates whether this container should allocate a buffer for stdin in the container runtime. If this is not set, reads from stdin in the container will always result in EOF. Default is false.',
      }),
    ),
    stdinOnce: Type.Optional(
      Type.Boolean({
        description:
          'stdinOnce indicates whether the container runtime should close the stdin channel after it has been opened by a single attach. When stdin is true the stdin stream will remain open across multiple attach sessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the first client attaches to stdin, and then remains open and accepts data until the client disconnects, at which time stdin is closed and remains closed until the container is restarted. If this flag is false, a container processes that reads from stdin will never receive an EOF. Default is false',
      }),
    ),
    targetContainerName: Type.Optional(
      Type.String({
        description:
          'targetContainerName if set, the name of the container from PodSpec that this ephemeral container targets. The ephemeral container will be run in the namespaces (IPC, PID, etc) of this container. If not set then the ephemeral container uses the namespaces configured in the Pod spec.\n\nThe container runtime must implement support for this feature. If the runtime does not support namespace targeting then the result of setting this field is undefined.',
      }),
    ),
    terminationMessagePath: Type.Optional(
      Type.String({
        description:
          "terminationMessagePath is the optional path at which the file to which the container's termination message will be written is mounted into the container's filesystem. Message written is intended to be brief final status, such as an assertion failure message. Will be truncated by the node if greater than 4096 bytes. The total message length across all containers will be limited to 12kb. Defaults to /dev/termination-log. Cannot be updated.",
      }),
    ),
    terminationMessagePolicy: Type.Optional(
      Type.String({
        description:
          'terminationMessagePolicy indicates how the termination message should be populated. File will use the contents of terminationMessagePath to populate the container status message on both success and failure. FallbackToLogsOnError will use the last chunk of container log output if the termination message file is empty and the container exited with an error. The log output is limited to 2048 bytes or 80 lines, whichever is smaller. Defaults to File. Cannot be updated.',
      }),
    ),
    tty: Type.Optional(
      Type.Boolean({
        description:
          "tty indicates whether this container should allocate a TTY for itself, also requires 'stdin' to be true. Default is false.",
      }),
    ),
    volumeDevices: Type.Optional(
      Type.Array(IoK8sApiCoreV1VolumeDeviceSchema, {
        description: 'volumeDevices is the list of block devices to be used by the container.',
      }),
    ),
    volumeMounts: Type.Optional(
      Type.Array(IoK8sApiCoreV1VolumeMountSchema, {
        description:
          "volumeMounts are the pod volumes to mount into the container's filesystem. Subpath mounts are not allowed for ephemeral containers. Cannot be updated.",
      }),
    ),
    workingDir: Type.Optional(
      Type.String({
        description:
          "workingDir is the container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image. Cannot be updated.",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.EphemeralContainer',
    description:
      'An EphemeralContainer is a temporary container that you may add to an existing Pod for user-initiated activities such as debugging. Ephemeral containers have no resource or scheduling guarantees, and they will not be restarted when they exit or when a Pod is removed or restarted. The kubelet may evict a Pod if an ephemeral container causes the Pod to exceed its resource allocation.\n\nTo add an ephemeral container, use the ephemeralcontainers subresource of an existing Pod. Ephemeral containers may not be removed or restarted.',
  },
)

export type IoK8sApiCoreV1EphemeralContainer = Static<typeof IoK8sApiCoreV1EphemeralContainerSchema>

export const IoK8sApiCoreV1EvictionResponderSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name allows you to identify the responder responding to the Eviction.\n\nIt must be a valid domain-prefixed key (such as "acme.io/foo"). Domain names *.k8s.io and *.kubernetes.io are reserved. This field must be unique for each responder. This field is required.',
        default: '',
      }),
    ),
    priority: Type.Integer({
      description:
        'priority for this responder. Higher priorities are selected first by the evictionrequest-controller. If there are responders with the same priority, the responder whose domain name comes first in the alphabetical higher domain order, will be picked. This means that the top domain labels are compared alphabetically first, followed by the lower domain labels. The key is compared last.\n\nThe responder that is the managing controller of the pod should set the value of this field to 10000 to allow both for preemption or fallback registration by other responders.\n\nThe minimum value is 0 and the maximum value is 100000. The interval 0-999 is reserved for responders with *.k8s.io suffix. This field is required.',
    }),
  },
  {
    ref: 'io.k8s.api.core.v1.EvictionResponder',
    description:
      'EvictionResponder allows you to specify the responder reacting to an Eviction. Responders should observe and communicate through the Eviction Resource API to help with the graceful eviction of a target (e.g. termination of a pod).',
  },
)

export type IoK8sApiCoreV1EvictionResponder = Static<typeof IoK8sApiCoreV1EvictionResponderSchema>

export const IoK8sApiCoreV1HostAliasSchema = Type.Object(
  {
    hostnames: Type.Optional(
      Type.Array(Type.String(), { description: 'hostnames for the above IP address.' }),
    ),
    ip: Type.Optional(
      Type.String({ description: 'ip address of the host file entry.', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.HostAlias',
    description:
      "HostAlias holds the mapping between IP and hostnames that will be injected as an entry in the pod's hosts file.",
  },
)

export type IoK8sApiCoreV1HostAlias = Static<typeof IoK8sApiCoreV1HostAliasSchema>

export const IoK8sApiCoreV1LocalObjectReferenceSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.LocalObjectReference',
    description:
      'LocalObjectReference contains enough information to let you locate the referenced object inside the same namespace.',
  },
)

export type IoK8sApiCoreV1LocalObjectReference = Static<
  typeof IoK8sApiCoreV1LocalObjectReferenceSchema
>

export const IoK8sApiCoreV1PodOSSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name is the name of the operating system. The currently supported values are linux and windows. Additional value may be defined in future and can be one of: https://github.com/opencontainers/runtime-spec/blob/master/config.md#platform-specific-configuration Clients should expect to handle additional values and treat unrecognized values in this field as os: null',
        default: '',
      }),
    ),
  },
  { ref: 'io.k8s.api.core.v1.PodOS', description: 'PodOS defines the OS parameters of a pod.' },
)

export type IoK8sApiCoreV1PodOS = Static<typeof IoK8sApiCoreV1PodOSSchema>

export const IoK8sApiCoreV1PodReadinessGateSchema = Type.Object(
  {
    conditionType: Type.Optional(
      Type.String({
        description:
          "conditionType refers to a condition in the pod's condition list with matching type.",
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodReadinessGate',
    description: 'PodReadinessGate contains the reference to a pod condition',
  },
)

export type IoK8sApiCoreV1PodReadinessGate = Static<typeof IoK8sApiCoreV1PodReadinessGateSchema>

export const IoK8sApiCoreV1PodResourceClaimSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name uniquely identifies this resource claim inside the pod. This must be a DNS_LABEL.',
        default: '',
      }),
    ),
    resourceClaimName: Type.Optional(
      Type.String({
        description:
          'resourceClaimName is the name of a ResourceClaim object in the same namespace as this pod.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must be set.',
      }),
    ),
    resourceClaimTemplateName: Type.Optional(
      Type.String({
        description:
          "resourceClaimTemplateName is the name of a ResourceClaimTemplate object in the same namespace as this pod.\n\nThe template will be used to create a new ResourceClaim, which will be bound to this pod. When this pod is deleted, the ResourceClaim will also be deleted. The pod name and resource name, along with a generated component, will be used to form a unique name for the ResourceClaim, which will be recorded in pod.status.resourceClaimStatuses.\n\nWhen the DRAWorkloadResourceClaims feature gate is enabled and the pod belongs to a PodGroup that defines a PodGroupResourceClaim with the same Name and ResourceClaimTemplateName, this PodResourceClaim resolves to the ResourceClaim generated for the PodGroup. All pods in the group that define an equivalent PodResourceClaim matching the PodGroupResourceClaim's Name and ResourceClaimTemplateName share the same generated ResourceClaim. ResourceClaims generated for a PodGroup are owned by the PodGroup and their lifecycles are tied to the PodGroup instead of any individual pod.\n\nThis field is immutable and no changes will be made to the corresponding ResourceClaim by the control plane after creating the ResourceClaim.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must be set.",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodResourceClaim',
    description:
      'PodResourceClaim references exactly one ResourceClaim, either directly or by naming a ResourceClaimTemplate which is then turned into a ResourceClaim for the pod.\n\nIt adds a name to it that uniquely identifies the ResourceClaim inside the Pod. Containers that need access to the ResourceClaim reference it with this name.\n\nWhen the DRAWorkloadResourceClaims feature gate is enabled and this Pod belongs to a PodGroup, a PodResourceClaim is matched to a PodGroupResourceClaim if all of their fields are equal (Name, ResourceClaimName, and ResourceClaimTemplateName). A matched claim references a single ResourceClaim shared across all Pods in the PodGroup, reserved for the PodGroup in ResourceClaimStatus.ReservedFor rather than for individual Pods.',
  },
)

export type IoK8sApiCoreV1PodResourceClaim = Static<typeof IoK8sApiCoreV1PodResourceClaimSchema>

export const IoK8sApiCoreV1PodSchedulingGateSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name of the scheduling gate. Each scheduling gate must have a unique name field.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodSchedulingGate',
    description: 'PodSchedulingGate is associated to a Pod to guard its scheduling.',
  },
)

export type IoK8sApiCoreV1PodSchedulingGate = Static<typeof IoK8sApiCoreV1PodSchedulingGateSchema>

export const IoK8sApiCoreV1PodSchedulingGroupSchema = Type.Object(
  {
    podGroupName: Type.Optional(
      Type.String({
        description:
          'podGroupName specifies the name of the standalone PodGroup object that represents the runtime instance of this group. Must be a DNS subdomain.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodSchedulingGroup',
    description:
      'PodSchedulingGroup identifies the runtime scheduling group instance that a Pod belongs to. The scheduler uses this information to apply workload-aware scheduling semantics. Exactly one field must be specified.',
  },
)

export type IoK8sApiCoreV1PodSchedulingGroup = Static<typeof IoK8sApiCoreV1PodSchedulingGroupSchema>

export const IoK8sApiCoreV1SysctlSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'name of a property to set', default: '' })),
    value: Type.Optional(Type.String({ description: 'value of a property to set', default: '' })),
  },
  { ref: 'io.k8s.api.core.v1.Sysctl', description: 'Sysctl defines a kernel parameter to be set' },
)

export type IoK8sApiCoreV1Sysctl = Static<typeof IoK8sApiCoreV1SysctlSchema>

export const IoK8sApiCoreV1PodSecurityContextSchema = Type.Object(
  {
    appArmorProfile: Type.Optional(IoK8sApiCoreV1AppArmorProfileSchema),
    fsGroup: Type.Optional(
      Type.Integer({
        description:
          "fsGroup is a special supplemental group that applies to all containers in a pod. Some volume types allow the Kubelet to change the ownership of that volume to be owned by the pod:\n\n1. The owning GID will be the FSGroup 2. The setgid bit is set (new files created in the volume will be owned by FSGroup) 3. The permission bits are OR'd with rw-rw----\n\nIf unset, the Kubelet will not modify the ownership and permissions of any volume. Note that this field cannot be set when spec.os.name is windows.",
      }),
    ),
    fsGroupChangePolicy: Type.Optional(
      Type.String({
        description:
          'fsGroupChangePolicy defines behavior of changing ownership and permission of the volume before being exposed inside Pod. This field will only apply to volume types which support fsGroup based ownership(and permissions). It will have no effect on ephemeral volume types such as: secret, configmaps and emptydir. Valid values are "OnRootMismatch" and "Always". If not specified, "Always" is used. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    runAsGroup: Type.Optional(
      Type.Integer({
        description:
          'runAsGroup is the GID to run the entrypoint of the container process. Uses runtime default if unset. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence for that container. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    runAsNonRoot: Type.Optional(
      Type.Boolean({
        description:
          'runAsNonRoot indicates that the container must run as a non-root user. If true, the Kubelet will validate the image at runtime to ensure that it does not run as UID 0 (root) and fail to start the container if it does. If unset or false, no such validation will be performed. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
      }),
    ),
    runAsUser: Type.Optional(
      Type.Integer({
        description:
          'runAsUser is the UID to run the entrypoint of the container process. Defaults to user specified in image metadata if unspecified. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence for that container. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    seLinuxChangePolicy: Type.Optional(
      Type.String({
        description:
          'seLinuxChangePolicy defines how the container\'s SELinux label is applied to all volumes used by the Pod. It has no effect on nodes that do not support SELinux or to volumes does not support SELinux. Valid values are "MountOption" and "Recursive".\n\n"Recursive" means relabeling of all files on all Pod volumes by the container runtime. This may be slow for large volumes, but allows mixing privileged and unprivileged Pods sharing the same volume on the same node.\n\n"MountOption" mounts all eligible Pod volumes with `-o context` mount option. This requires all Pods that share the same volume to use the same SELinux label. It is not possible to share the same volume among privileged and unprivileged Pods. Eligible volumes are in-tree FibreChannel and iSCSI volumes, and all CSI volumes whose CSI driver announces SELinux support by setting spec.seLinuxMount: true in their CSIDriver instance. Other volumes are always re-labelled recursively.\n\nIf not specified, "MountOption" is used.\n\nThis field affects only Pods that have SELinux label set, either in PodSecurityContext or in SecurityContext of all containers.\n\nAll Pods that use the same volume should use the same seLinuxChangePolicy, otherwise some pods can get stuck in ContainerCreating state. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    seLinuxOptions: Type.Optional(IoK8sApiCoreV1SELinuxOptionsSchema),
    seccompProfile: Type.Optional(IoK8sApiCoreV1SeccompProfileSchema),
    supplementalGroups: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          "supplementalGroups is a list of groups applied to the first process run in each container, in addition to the container's primary GID and fsGroup (if specified).  If the SupplementalGroupsPolicy feature is enabled, the supplementalGroupsPolicy field determines whether these are in addition to or instead of any group memberships defined in the container image. If unspecified, no additional groups are added, though group memberships defined in the container image may still be used, depending on the supplementalGroupsPolicy field. Note that this field cannot be set when spec.os.name is windows.",
      }),
    ),
    supplementalGroupsPolicy: Type.Optional(
      Type.String({
        description:
          'supplementalGroupsPolicy defines how supplemental groups of the first container processes are calculated. Valid values are "Merge" and "Strict". If not specified, "Merge" is used. The container runtime must implement support for this feature. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    sysctls: Type.Optional(
      Type.Array(IoK8sApiCoreV1SysctlSchema, {
        description:
          'sysctls hold a list of namespaced sysctls used for the pod. Pods with unsupported sysctls (by the container runtime) might fail to launch. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    windowsOptions: Type.Optional(IoK8sApiCoreV1WindowsSecurityContextOptionsSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.PodSecurityContext',
    description:
      'PodSecurityContext holds pod-level security attributes and common container settings. Some fields are also present in container.securityContext.  Field values of container.securityContext take precedence over field values of PodSecurityContext.',
  },
)

export type IoK8sApiCoreV1PodSecurityContext = Static<typeof IoK8sApiCoreV1PodSecurityContextSchema>

export const IoK8sApiCoreV1TolerationSchema = Type.Object(
  {
    effect: Type.Optional(
      Type.String({
        description:
          'effect indicates the taint effect to match. Empty means match all taint effects. When specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.',
      }),
    ),
    key: Type.Optional(
      Type.String({
        description:
          'key is the taint key that the toleration applies to. Empty means match all taint keys. If the key is empty, operator must be Exists; this combination means to match all values and all keys.',
      }),
    ),
    operator: Type.Optional(
      Type.String({
        description:
          "operator represents a key's relationship to the value. Valid operators are Exists, Equal, Lt, and Gt. Defaults to Equal. Exists is equivalent to wildcard for value, so that a pod can tolerate all taints of a particular category. Lt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).",
      }),
    ),
    tolerationSeconds: Type.Optional(
      Type.Integer({
        description:
          'tolerationSeconds represents the period of time the toleration (which must be of effect NoExecute, otherwise this field is ignored) tolerates the taint. By default, it is not set, which means tolerate the taint forever (do not evict). Zero and negative values will be treated as 0 (evict immediately) by the system.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'value is the taint value the toleration matches to. If the operator is Exists, the value should be empty, otherwise just a regular string.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.Toleration',
    description:
      'The pod this Toleration is attached to tolerates any taint that matches the triple <key,value,effect> using the matching operator <operator>.',
  },
)

export type IoK8sApiCoreV1Toleration = Static<typeof IoK8sApiCoreV1TolerationSchema>

export const IoK8sApiCoreV1TopologySpreadConstraintSchema = Type.Object(
  {
    labelSelector: Type.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    matchLabelKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "matchLabelKeys is a set of pod label keys to select the pods over which spreading will be calculated. The keys are used to lookup values from the incoming pod labels, those key-value labels are ANDed with labelSelector to select the group of existing pods over which spreading will be calculated for the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector. MatchLabelKeys cannot be set when LabelSelector isn't set. Keys that don't exist in the incoming pod labels will be ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default).",
      }),
    ),
    maxSkew: Type.Optional(
      Type.Integer({
        description:
          "maxSkew describes the degree to which pods may be unevenly distributed. When `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference between the number of matching pods in the target topology and the global minimum. The global minimum is the minimum number of matching pods in an eligible domain or zero if the number of eligible domains is less than MinDomains. For example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same labelSelector spread as 2/2/1: In this case, the global minimum is 1. | zone1 | zone2 | zone3 | |  P P  |  P P  |   P   | - if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2; scheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2) violate MaxSkew(1). - if MaxSkew is 2, incoming pod can be scheduled onto any zone. When `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence to topologies that satisfy it. It's a required field. Default value is 1 and 0 is not allowed.",
        default: 0,
      }),
    ),
    minDomains: Type.Optional(
      Type.Integer({
        description:
          'minDomains indicates a minimum number of eligible domains. When the number of eligible domains with matching topology keys is less than minDomains, Pod Topology Spread treats "global minimum" as 0, and then the calculation of Skew is performed. And when the number of eligible domains with matching topology keys equals or greater than minDomains, this value has no effect on scheduling. As a result, when the number of eligible domains is less than minDomains, scheduler won\'t schedule more than maxSkew Pods to those domains. If value is nil, the constraint behaves as if MinDomains is equal to 1. Valid values are integers greater than 0. When value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same labelSelector spread as 2/2/2: | zone1 | zone2 | zone3 | |  P P  |  P P  |  P P  | The number of domains is less than 5(MinDomains), so "global minimum" is treated as 0. In this situation, new pod with the same labelSelector cannot be scheduled, because computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones, it will violate MaxSkew.',
      }),
    ),
    nodeAffinityPolicy: Type.Optional(
      Type.String({
        description:
          "nodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector when calculating pod topology spread skew. Options are: - Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations. - Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy.",
      }),
    ),
    nodeTaintsPolicy: Type.Optional(
      Type.String({
        description:
          'nodeTaintsPolicy indicates how we will treat node taints when calculating pod topology spread skew. Options are: - Honor: nodes without taints, along with tainted nodes for which the incoming pod has a toleration, are included. - Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy.',
      }),
    ),
    topologyKey: Type.Optional(
      Type.String({
        description:
          'topologyKey is the key of node labels. Nodes that have a label with this key and identical values are considered to be in the same topology. We consider each <key, value> as a "bucket", and try to put balanced number of pods into each bucket. We define a domain as a particular instance of a topology. Also, we define an eligible domain as a domain whose nodes meet the requirements of nodeAffinityPolicy and nodeTaintsPolicy. e.g. If TopologyKey is "kubernetes.io/hostname", each Node is a domain of that topology. And, if TopologyKey is "topology.kubernetes.io/zone", each zone is a domain of that topology. It\'s a required field.',
        default: '',
      }),
    ),
    whenUnsatisfiable: Type.Optional(
      Type.String({
        description:
          'whenUnsatisfiable indicates how to deal with a pod if it doesn\'t satisfy the spread constraint. - DoNotSchedule (default) tells the scheduler not to schedule it. - ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered "Unsatisfiable" for an incoming pod if and only if every possible node assignment for that pod would violate "MaxSkew" on some topology. For example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same labelSelector spread as 3/1/1: | zone1 | zone2 | zone3 | | P P P |   P   |   P   | If WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled to zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies MaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler won\'t make it *more* imbalanced. It\'s a required field.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.TopologySpreadConstraint',
    description:
      'TopologySpreadConstraint specifies how to spread matching pods among the given topology.',
  },
)

export type IoK8sApiCoreV1TopologySpreadConstraint = Static<
  typeof IoK8sApiCoreV1TopologySpreadConstraintSchema
>

export const IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      }),
    ),
    partition: Type.Optional(
      Type.Integer({
        description:
          'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly value true will force the readOnly setting in VolumeMounts. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      }),
    ),
    volumeID: Type.Optional(
      Type.String({
        description:
          'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume). More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.AWSElasticBlockStoreVolumeSource',
    description:
      'Represents a Persistent Disk resource in AWS.\n\nAn AWS EBS disk must exist before mounting to a container. The disk must also be in the same AWS zone as the kubelet. An AWS EBS disk can only be mounted as read/write once. AWS EBS volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1AWSElasticBlockStoreVolumeSource = Static<
  typeof IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema
>

export const IoK8sApiCoreV1AzureDiskVolumeSourceSchema = Type.Object(
  {
    cachingMode: Type.Optional(
      Type.String({
        description: 'cachingMode is the Host Caching mode: None, Read Only, Read Write.',
        default: 'ReadWrite',
      }),
    ),
    diskName: Type.Optional(
      Type.String({
        description: 'diskName is the Name of the data disk in the blob storage',
        default: '',
      }),
    ),
    diskURI: Type.Optional(
      Type.String({
        description: 'diskURI is the URI of data disk in the blob storage',
        default: '',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is Filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
        default: 'ext4',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared',
        default: 'Shared',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
        default: false,
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.AzureDiskVolumeSource',
    description:
      'AzureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.',
  },
)

export type IoK8sApiCoreV1AzureDiskVolumeSource = Static<
  typeof IoK8sApiCoreV1AzureDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1AzureFileVolumeSourceSchema = Type.Object(
  {
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretName: Type.Optional(
      Type.String({
        description:
          'secretName is the  name of secret that contains Azure Storage Account Name and Key',
        default: '',
      }),
    ),
    shareName: Type.Optional(
      Type.String({ description: 'shareName is the azure share Name', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.AzureFileVolumeSource',
    description:
      'AzureFile represents an Azure File Service mount on the host and bind mount to the pod.',
  },
)

export type IoK8sApiCoreV1AzureFileVolumeSource = Static<
  typeof IoK8sApiCoreV1AzureFileVolumeSourceSchema
>

export const IoK8sApiCoreV1CephFSVolumeSourceSchema = Type.Object(
  {
    monitors: Type.Array(Type.String(), {
      description:
        'monitors is Required: Monitors is a collection of Ceph monitors More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
    }),
    path: Type.Optional(
      Type.String({
        description:
          'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
    secretFile: Type.Optional(
      Type.String({
        description:
          'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    user: Type.Optional(
      Type.String({
        description:
          'user is optional: User is the rados user name, default is admin More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.CephFSVolumeSource',
    description:
      'Represents a Ceph Filesystem mount that lasts the lifetime of a pod Cephfs volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1CephFSVolumeSource = Static<typeof IoK8sApiCoreV1CephFSVolumeSourceSchema>

export const IoK8sApiCoreV1CinderVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    volumeID: Type.Optional(
      Type.String({
        description:
          'volumeID used to identify the volume in cinder. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.CinderVolumeSource',
    description:
      'Represents a cinder volume resource in Openstack. A Cinder volume must exist before mounting to a container. The volume must also be in the same region as the kubelet. Cinder volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1CinderVolumeSource = Static<typeof IoK8sApiCoreV1CinderVolumeSourceSchema>

export const IoK8sApiCoreV1KeyToPathSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'key is the key to project.', default: '' })),
    mode: Type.Optional(
      Type.Integer({
        description:
          'mode is Optional: mode bits used to set permissions on this file. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. If not specified, the volume defaultMode will be used. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "path is the relative path of the file to map the key to. May not be an absolute path. May not contain the path element '..'. May not start with the string '..'.",
        default: '',
      }),
    ),
    user: Type.Optional(
      Type.Integer({
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.KeyToPath',
    description: 'Maps a string key to a path within a volume.',
  },
)

export type IoK8sApiCoreV1KeyToPath = Static<typeof IoK8sApiCoreV1KeyToPathSchema>

export const IoK8sApiCoreV1ConfigMapVolumeSourceSchema = Type.Object(
  {
    defaultMode: Type.Optional(
      Type.Integer({
        description:
          'defaultMode is optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    defaultUser: Type.Optional(
      Type.Integer({
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
    items: Type.Optional(
      Type.Array(IoK8sApiCoreV1KeyToPathSchema, {
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced ConfigMap will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the ConfigMap, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description: 'optional specify whether the ConfigMap or its keys must be defined',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ConfigMapVolumeSource',
    description:
      "Adapts a ConfigMap into a volume.\n\nThe contents of the target ConfigMap's Data field will be presented in a volume as files using the keys in the Data field as the file names, unless the items element is populated with specific mappings of keys to paths. ConfigMap volumes support ownership management and SELinux relabeling.",
  },
)

export type IoK8sApiCoreV1ConfigMapVolumeSource = Static<
  typeof IoK8sApiCoreV1ConfigMapVolumeSourceSchema
>

export const IoK8sApiCoreV1CSIVolumeSourceSchema = Type.Object(
  {
    driver: Type.Optional(
      Type.String({
        description:
          'driver is the name of the CSI driver that handles this volume. Consult with your admin for the correct name as registered in the cluster.',
        default: '',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType to mount. Ex. "ext4", "xfs", "ntfs". If not provided, the empty value is passed to the associated CSI driver which will determine the default filesystem to apply.',
      }),
    ),
    nodePublishSecretRef: Type.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly specifies a read-only configuration for the volume. Defaults to false (read/write).',
      }),
    ),
    volumeAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "volumeAttributes stores driver-specific properties that are passed to the CSI driver. Consult your driver's documentation for supported values.",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.CSIVolumeSource',
    description:
      'Represents a source location of a volume to mount, managed by an external CSI driver',
  },
)

export type IoK8sApiCoreV1CSIVolumeSource = Static<typeof IoK8sApiCoreV1CSIVolumeSourceSchema>

export const IoK8sApiCoreV1DownwardAPIVolumeFileSchema = Type.Object(
  {
    fieldRef: Type.Optional(IoK8sApiCoreV1ObjectFieldSelectorSchema),
    mode: Type.Optional(
      Type.Integer({
        description:
          'mode is optional: mode bits used to set permissions on this file, must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. If not specified, the volume defaultMode will be used. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'",
        default: '',
      }),
    ),
    resourceFieldRef: Type.Optional(IoK8sApiCoreV1ResourceFieldSelectorSchema),
    user: Type.Optional(
      Type.Integer({
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.DownwardAPIVolumeFile',
    description:
      'DownwardAPIVolumeFile represents information to create the file containing the pod field',
  },
)

export type IoK8sApiCoreV1DownwardAPIVolumeFile = Static<
  typeof IoK8sApiCoreV1DownwardAPIVolumeFileSchema
>

export const IoK8sApiCoreV1DownwardAPIVolumeSourceSchema = Type.Object(
  {
    defaultMode: Type.Optional(
      Type.Integer({
        description:
          'defaultMode is mode bits to use on created files by default. Must be a Optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    defaultUser: Type.Optional(
      Type.Integer({
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
    items: Type.Optional(
      Type.Array(IoK8sApiCoreV1DownwardAPIVolumeFileSchema, {
        description: 'items is a list of downward API volume file',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.DownwardAPIVolumeSource',
    description:
      'DownwardAPIVolumeSource represents a volume containing downward API info. Downward API volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1DownwardAPIVolumeSource = Static<
  typeof IoK8sApiCoreV1DownwardAPIVolumeSourceSchema
>

export const IoK8sApiCoreV1EmptyDirVolumeSourceSchema = Type.Object(
  {
    medium: Type.Optional(
      Type.String({
        description:
          'medium represents what type of storage medium should back this directory. The default is "" which means to use the node\'s default medium. Must be an empty string (default) or Memory. More info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir',
      }),
    ),
    mode: Type.Optional(
      Type.Integer({
        description:
          'mode specifies the permission bits for the emptyDir directory, in numeric notation (e.g., 0755, 01777). Must be a value between 0000 and 01777. If not specified, defaults to 0777. This might be in conflict with other options that affect the file mode, like fsGroup. If fsGroup is specified, the fsGroup permissions will override the mode specified here. This field has no effect on Windows. This field is alpha and requires EmptyDirVolumeMode featuregate to be enabled.',
      }),
    ),
    sizeLimit: Type.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
  },
  {
    ref: 'io.k8s.api.core.v1.EmptyDirVolumeSource',
    description:
      'Represents an empty directory for a pod. Empty directory volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1EmptyDirVolumeSource = Static<
  typeof IoK8sApiCoreV1EmptyDirVolumeSourceSchema
>

export const IoK8sApiCoreV1TypedLocalObjectReferenceSchema = Type.Object(
  {
    apiGroup: Type.Optional(
      Type.String({
        description:
          'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'kind is the type of resource being referenced', default: '' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'name is the name of resource being referenced', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.TypedLocalObjectReference',
    description:
      'TypedLocalObjectReference contains enough information to let you locate the typed referenced object inside the same namespace.',
  },
)

export type IoK8sApiCoreV1TypedLocalObjectReference = Static<
  typeof IoK8sApiCoreV1TypedLocalObjectReferenceSchema
>

export const IoK8sApiCoreV1TypedObjectReferenceSchema = Type.Object(
  {
    apiGroup: Type.Optional(
      Type.String({
        description:
          'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'kind is the type of resource being referenced', default: '' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'name is the name of resource being referenced', default: '' }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          "namespace is the namespace of resource being referenced Note that when a namespace is specified, a gateway.networking.k8s.io/ReferenceGrant object is required in the referent namespace to allow that namespace's owner to accept the reference. See the ReferenceGrant documentation for details. (Alpha) This field requires the CrossNamespaceVolumeDataSource feature gate to be enabled.",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.TypedObjectReference',
    description:
      'TypedObjectReference contains enough information to let you locate the typed referenced object',
  },
)

export type IoK8sApiCoreV1TypedObjectReference = Static<
  typeof IoK8sApiCoreV1TypedObjectReferenceSchema
>

export const IoK8sApiCoreV1VolumeResourceRequirementsSchema = Type.Object(
  {
    limits: Type.Optional(
      Type.Record(Type.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'limits describes the maximum amount of compute resources allowed. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      }),
    ),
    requests: Type.Optional(
      Type.Record(Type.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. Requests cannot exceed Limits. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.VolumeResourceRequirements',
    description:
      'VolumeResourceRequirements describes the storage resource requirements for a volume.',
  },
)

export type IoK8sApiCoreV1VolumeResourceRequirements = Static<
  typeof IoK8sApiCoreV1VolumeResourceRequirementsSchema
>

export const IoK8sApiCoreV1PersistentVolumeClaimSpecSchema = Type.Object(
  {
    accessModes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'accessModes contains the desired access modes the volume should have. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1',
      }),
    ),
    dataSource: Type.Optional(IoK8sApiCoreV1TypedLocalObjectReferenceSchema),
    dataSourceRef: Type.Optional(IoK8sApiCoreV1TypedObjectReferenceSchema),
    resources: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1VolumeResourceRequirementsSchema], {
        default: {},
        description:
          'resources represents the minimum resources the volume should have. Users are allowed to specify resource requirements that are lower than previous value but must still be higher than capacity recorded in the status field of the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources',
      }),
    ),
    selector: Type.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    storageClassName: Type.Optional(
      Type.String({
        description:
          'storageClassName is the name of the StorageClass required by the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1',
      }),
    ),
    volumeAttributesClassName: Type.Optional(
      Type.String({
        description:
          'volumeAttributesClassName may be used to set the VolumeAttributesClass used by this claim. If specified, the CSI driver will create or update the volume with the attributes defined in the corresponding VolumeAttributesClass. This has a different purpose than storageClassName, it can be changed after the claim is created. An empty string or nil value indicates that no VolumeAttributesClass will be applied to the claim. If the claim enters an Infeasible error state, this field can be reset to its previous value (including nil) to cancel the modification. If the resource referred to by volumeAttributesClass does not exist, this PersistentVolumeClaim will be set to a Pending state, as reflected by the modifyVolumeStatus field, until such as a resource exists. More info: https://kubernetes.io/docs/concepts/storage/volume-attributes-classes/',
      }),
    ),
    volumeMode: Type.Optional(
      Type.String({
        description:
          'volumeMode defines what type of volume is required by the claim. Value of Filesystem is implied when not included in claim spec.',
      }),
    ),
    volumeName: Type.Optional(
      Type.String({
        description:
          'volumeName is the binding reference to the PersistentVolume backing this claim.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PersistentVolumeClaimSpec',
    description:
      'PersistentVolumeClaimSpec describes the common attributes of storage devices and allows a Source for provider-specific attributes',
  },
)

export type IoK8sApiCoreV1PersistentVolumeClaimSpec = Static<
  typeof IoK8sApiCoreV1PersistentVolumeClaimSpecSchema
>

export const IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata may contain labels and annotations that will be copied into the PVC when creating it. No other fields are allowed and will be rejected during validation.',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1PersistentVolumeClaimSpecSchema], {
        default: {},
        description:
          'spec is the specification for the PersistentVolumeClaim. The entire content is copied unchanged into the PVC that gets created from this template. The same fields as in a PersistentVolumeClaim are also valid here.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PersistentVolumeClaimTemplate',
    description:
      'PersistentVolumeClaimTemplate is used to produce PersistentVolumeClaim objects as part of an EphemeralVolumeSource.',
  },
)

export type IoK8sApiCoreV1PersistentVolumeClaimTemplate = Static<
  typeof IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema
>

export const IoK8sApiCoreV1EphemeralVolumeSourceSchema = Type.Object(
  { volumeClaimTemplate: IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema },
  {
    ref: 'io.k8s.api.core.v1.EphemeralVolumeSource',
    description: 'Represents an ephemeral volume that is handled by a normal storage driver.',
  },
)

export type IoK8sApiCoreV1EphemeralVolumeSource = Static<
  typeof IoK8sApiCoreV1EphemeralVolumeSourceSchema
>

export const IoK8sApiCoreV1FCVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    lun: Type.Optional(Type.Integer({ description: 'lun is Optional: FC target lun number' })),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    targetWWNs: Type.Optional(
      Type.Array(Type.String(), {
        description: 'targetWWNs is Optional: FC target worldwide names (WWNs)',
      }),
    ),
    wwids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'wwids Optional: FC volume world wide identifiers (wwids) Either wwids or combination of targetWWNs and lun must be set, but not both simultaneously.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.FCVolumeSource',
    description:
      'Represents a Fibre Channel volume. Fibre Channel volumes can only be mounted as read/write once. Fibre Channel volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1FCVolumeSource = Static<typeof IoK8sApiCoreV1FCVolumeSourceSchema>

export const IoK8sApiCoreV1FlexVolumeSourceSchema = Type.Object(
  {
    driver: Type.Optional(
      Type.String({
        description: 'driver is the name of the driver to use for this volume.',
        default: '',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.',
      }),
    ),
    options: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'options is Optional: this field holds extra command options if any.',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly is Optional: defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.FlexVolumeSource',
    description:
      'FlexVolume represents a generic volume resource that is provisioned/attached using an exec based plugin.',
  },
)

export type IoK8sApiCoreV1FlexVolumeSource = Static<typeof IoK8sApiCoreV1FlexVolumeSourceSchema>

export const IoK8sApiCoreV1FlockerVolumeSourceSchema = Type.Object(
  {
    datasetName: Type.Optional(
      Type.String({
        description:
          'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker should be considered as deprecated',
      }),
    ),
    datasetUUID: Type.Optional(
      Type.String({
        description:
          'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.FlockerVolumeSource',
    description:
      'Represents a Flocker volume mounted by the Flocker agent. One and only one of datasetName and datasetUUID should be set. Flocker volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1FlockerVolumeSource = Static<
  typeof IoK8sApiCoreV1FlockerVolumeSourceSchema
>

export const IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    ),
    partition: Type.Optional(
      Type.Integer({
        description:
          'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty). More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    ),
    pdName: Type.Optional(
      Type.String({
        description:
          'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
        default: '',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.GCEPersistentDiskVolumeSource',
    description:
      'Represents a Persistent Disk resource in Google Compute Engine.\n\nA GCE PD must exist before mounting to a container. The disk must also be in the same GCE project and zone as the kubelet. A GCE PD can only be mounted as read/write once or read-only many times. GCE PDs support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1GCEPersistentDiskVolumeSource = Static<
  typeof IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1GitRepoVolumeSourceSchema = Type.Object(
  {
    directory: Type.Optional(
      Type.String({
        description:
          "directory is the target directory name. Must not contain or start with '..'.  If '.' is supplied, the volume directory will be the git repository.  Otherwise, if specified, the volume will contain the git repository in the subdirectory with the given name.",
      }),
    ),
    repository: Type.Optional(Type.String({ description: 'repository is the URL', default: '' })),
    revision: Type.Optional(
      Type.String({ description: 'revision is the commit hash for the specified revision.' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.GitRepoVolumeSource',
    description:
      "Represents a volume that is populated with the contents of a git repository. Git repo volumes do not support ownership management. Git repo volumes support SELinux relabeling.\n\nDeprecated: GitRepo is deprecated. To provision a container with a git repo, mount an EmptyDir into an InitContainer that clones the repo using git, then mount the EmptyDir into the Pod's container.",
  },
)

export type IoK8sApiCoreV1GitRepoVolumeSource = Static<
  typeof IoK8sApiCoreV1GitRepoVolumeSourceSchema
>

export const IoK8sApiCoreV1GlusterfsVolumeSourceSchema = Type.Object(
  {
    endpoints: Type.Optional(
      Type.String({
        description: 'endpoints is the endpoint name that details Glusterfs topology.',
        default: '',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'path is the Glusterfs volume path. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
        default: '',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the Glusterfs volume to be mounted with read-only permissions. Defaults to false. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.GlusterfsVolumeSource',
    description:
      'Represents a Glusterfs mount that lasts the lifetime of a pod. Glusterfs volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1GlusterfsVolumeSource = Static<
  typeof IoK8sApiCoreV1GlusterfsVolumeSourceSchema
>

export const IoK8sApiCoreV1HostPathVolumeSourceSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'path of the directory on the host. If the path is a symlink, it will follow the link to the real path. More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
        default: '',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'type for HostPath Volume Defaults to "" More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.HostPathVolumeSource',
    description:
      'Represents a host path mapped into a pod. Host path volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1HostPathVolumeSource = Static<
  typeof IoK8sApiCoreV1HostPathVolumeSourceSchema
>

export const IoK8sApiCoreV1ImageVolumeSourceSchema = Type.Object(
  {
    pullPolicy: Type.Optional(
      Type.String({
        description:
          "pullPolicy is the policy for pulling OCI objects. Possible values are: Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails. Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present. IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise.",
      }),
    ),
    reference: Type.Optional(
      Type.String({
        description:
          'reference is required: Image or artifact reference to be used. Behaves in the same way as pod.spec.containers[*].image. Pull secrets will be assembled in the same way as for the container image by looking up node credentials, SA image pull secrets, and pod spec image pull secrets. More info: https://kubernetes.io/docs/concepts/containers/images This field is optional to allow higher level config management to default or override container images in workload controllers like Deployments and StatefulSets.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ImageVolumeSource',
    description: 'ImageVolumeSource represents a image volume resource.',
  },
)

export type IoK8sApiCoreV1ImageVolumeSource = Static<typeof IoK8sApiCoreV1ImageVolumeSourceSchema>

export const IoK8sApiCoreV1ISCSIVolumeSourceSchema = Type.Object(
  {
    chapAuthDiscovery: Type.Optional(
      Type.Boolean({
        description:
          'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication',
      }),
    ),
    chapAuthSession: Type.Optional(
      Type.Boolean({
        description: 'chapAuthSession defines whether support iSCSI Session CHAP authentication',
      }),
    ),
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi',
      }),
    ),
    initiatorName: Type.Optional(
      Type.String({
        description:
          'initiatorName is the custom iSCSI Initiator Name. If initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface <target portal>:<volume name> will be created for the connection.',
      }),
    ),
    iqn: Type.Optional(
      Type.String({ description: 'iqn is the target iSCSI Qualified Name.', default: '' }),
    ),
    iscsiInterface: Type.Optional(
      Type.String({
        description:
          "iscsiInterface is the interface Name that uses an iSCSI transport. Defaults to 'default' (tcp).",
        default: 'default',
      }),
    ),
    lun: Type.Optional(
      Type.Integer({ description: 'lun represents iSCSI Target Lun number.', default: 0 }),
    ),
    portals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'portals is the iSCSI Target Portal List. The portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false.',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    targetPortal: Type.Optional(
      Type.String({
        description:
          'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ISCSIVolumeSource',
    description:
      'Represents an ISCSI disk. ISCSI volumes can only be mounted as read/write once. ISCSI volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1ISCSIVolumeSource = Static<typeof IoK8sApiCoreV1ISCSIVolumeSourceSchema>

export const IoK8sApiCoreV1NFSVolumeSourceSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'path that is exported by the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
        default: '',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the NFS export to be mounted with read-only permissions. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      }),
    ),
    server: Type.Optional(
      Type.String({
        description:
          'server is the hostname or IP address of the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.NFSVolumeSource',
    description:
      'Represents an NFS mount that lasts the lifetime of a pod. NFS volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1NFSVolumeSource = Static<typeof IoK8sApiCoreV1NFSVolumeSourceSchema>

export const IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema = Type.Object(
  {
    claimName: Type.Optional(
      Type.String({
        description:
          'claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
        default: '',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description: 'readOnly Will force the ReadOnly setting in VolumeMounts. Default false.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PersistentVolumeClaimVolumeSource',
    description:
      "PersistentVolumeClaimVolumeSource references the user's PVC in the same namespace. This volume finds the bound PV and mounts that volume for the pod. A PersistentVolumeClaimVolumeSource is, essentially, a wrapper around another type of volume that is owned by someone else (the system).",
  },
)

export type IoK8sApiCoreV1PersistentVolumeClaimVolumeSource = Static<
  typeof IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema
>

export const IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    pdID: Type.Optional(
      Type.String({
        description: 'pdID is the ID that identifies Photon Controller persistent disk',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PhotonPersistentDiskVolumeSource',
    description: 'Represents a Photon Controller persistent disk resource.',
  },
)

export type IoK8sApiCoreV1PhotonPersistentDiskVolumeSource = Static<
  typeof IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1PortworxVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType represents the filesystem type to mount Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    volumeID: Type.Optional(
      Type.String({ description: 'volumeID uniquely identifies a Portworx volume', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PortworxVolumeSource',
    description: 'PortworxVolumeSource represents a Portworx volume resource.',
  },
)

export type IoK8sApiCoreV1PortworxVolumeSource = Static<
  typeof IoK8sApiCoreV1PortworxVolumeSourceSchema
>

export const IoK8sApiCoreV1ClusterTrustBundleProjectionSchema = Type.Object(
  {
    labelSelector: Type.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    name: Type.Optional(
      Type.String({
        description:
          'name selects a single ClusterTrustBundle by object name.  Mutually-exclusive with signerName and labelSelector.',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description:
          "optional indicates that if true, don't block pod startup if the referenced ClusterTrustBundle(s) aren't available.  If using name, then the named ClusterTrustBundle is allowed not to exist.  If using signerName, then the combination of signerName and labelSelector is allowed to match zero ClusterTrustBundles.",
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'path is the relative path from the volume root to write the bundle.',
        default: '',
      }),
    ),
    signerName: Type.Optional(
      Type.String({
        description:
          'signerName selects all ClusterTrustBundles that match this signer name. Mutually-exclusive with name.  The contents of all selected ClusterTrustBundles will be unified and deduplicated.',
      }),
    ),
    user: Type.Optional(
      Type.Integer({
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ClusterTrustBundleProjection',
    description:
      'ClusterTrustBundleProjection describes how to select a set of ClusterTrustBundle objects and project their contents into the pod filesystem.',
  },
)

export type IoK8sApiCoreV1ClusterTrustBundleProjection = Static<
  typeof IoK8sApiCoreV1ClusterTrustBundleProjectionSchema
>

export const IoK8sApiCoreV1ConfigMapProjectionSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(IoK8sApiCoreV1KeyToPathSchema, {
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced ConfigMap will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the ConfigMap, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description: 'optional specify whether the ConfigMap or its keys must be defined',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ConfigMapProjection',
    description:
      "Adapts a ConfigMap into a projected volume.\n\nThe contents of the target ConfigMap's Data field will be presented in a projected volume as files using the keys in the Data field as the file names, unless the items element is populated with specific mappings of keys to paths. Note that this is identical to a configmap volume source without the default mode.",
  },
)

export type IoK8sApiCoreV1ConfigMapProjection = Static<
  typeof IoK8sApiCoreV1ConfigMapProjectionSchema
>

export const IoK8sApiCoreV1DownwardAPIProjectionSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(IoK8sApiCoreV1DownwardAPIVolumeFileSchema, {
        description: 'items is a list of DownwardAPIVolume file',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.DownwardAPIProjection',
    description:
      'Represents downward API info for projecting into a projected volume. Note that this is identical to a downwardAPI volume source without the default mode.',
  },
)

export type IoK8sApiCoreV1DownwardAPIProjection = Static<
  typeof IoK8sApiCoreV1DownwardAPIProjectionSchema
>

export const IoK8sApiCoreV1PodCertificateProjectionSchema = Type.Object(
  {
    certificateChainPath: Type.Optional(
      Type.String({
        description:
          'certificateChainPath is the path to write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath and certificateChainPath, your application needs to check that the key and leaf certificate are consistent, because it is possible to read the files mid-rotation.',
      }),
    ),
    credentialBundlePath: Type.Optional(
      Type.String({
        description:
          "credentialBundlePath is the path to write the credential bundle at in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks. The first PEM block is a PRIVATE KEY block, containing a PKCS#8 private key.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued certificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single atomic read that retrieves a consistent key and certificate chain.  If you project them to separate files, your application code will need to additionally check that the leaf certificate was issued to the key.",
      }),
    ),
    keyPath: Type.Optional(
      Type.String({
        description:
          'keyPath is the path to write the key at in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath and certificateChainPath, your application needs to check that the key and leaf certificate are consistent, because it is possible to read the files mid-rotation.',
      }),
    ),
    keyType: Type.String({
      description:
        'keyType is the type of keypair Kubelet will generate for the pod.\n\nValid values are "RSA3072", "RSA4096", "ECDSAP256", "ECDSAP384", "ECDSAP521", "ED25519", "MLDSA44", "MLDSA65", and "MLDSA87".\n\nMLDSA key types are only allowed when the PodCertificateMLDSA feature gate is enabled.',
    }),
    maxExpirationSeconds: Type.Optional(
      Type.Integer({
        description:
          'maxExpirationSeconds is the maximum lifetime permitted for the certificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it generates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver will reject values shorter than 3600 (1 hour).  The maximum allowable value is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any lifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600 seconds (1 hour).  This constraint is enforced by kube-apiserver. `kubernetes.io` signers will never issue certificates with a lifetime longer than 24 hours.',
      }),
    ),
    signerName: Type.String({
      description:
        "signerName is the name of the signer. Kubelet's generated CSRs will be addressed to this signer.",
    }),
    user: Type.Optional(
      Type.Integer({
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
    userAnnotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'userAnnotations allow pod authors to pass additional information to the signer implementation.  Kubernetes does not restrict or validate this metadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of the PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations, with the addition that all keys must be domain-prefixed. No restrictions are placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should deny requests that contain keys they do not recognize.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodCertificateProjection',
    description:
      'PodCertificateProjection provides a private key and X.509 certificate in the pod filesystem.',
  },
)

export type IoK8sApiCoreV1PodCertificateProjection = Static<
  typeof IoK8sApiCoreV1PodCertificateProjectionSchema
>

export const IoK8sApiCoreV1SecretProjectionSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(IoK8sApiCoreV1KeyToPathSchema, {
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced Secret will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the Secret, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description: 'optional field specify whether the Secret or its key must be defined',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.SecretProjection',
    description:
      "Adapts a secret into a projected volume.\n\nThe contents of the target Secret's Data field will be presented in a projected volume as files using the keys in the Data field as the file names. Note that this is identical to a secret volume source without the default mode.",
  },
)

export type IoK8sApiCoreV1SecretProjection = Static<typeof IoK8sApiCoreV1SecretProjectionSchema>

export const IoK8sApiCoreV1ServiceAccountTokenProjectionSchema = Type.Object(
  {
    audience: Type.Optional(
      Type.String({
        description:
          'audience is the intended audience of the token. A recipient of a token must identify itself with an identifier specified in the audience of the token, and otherwise should reject the token. The audience defaults to the identifier of the apiserver.',
      }),
    ),
    expirationSeconds: Type.Optional(
      Type.Integer({
        description:
          'expirationSeconds is the requested duration of validity of the service account token. As the token approaches expiration, the kubelet volume plugin will proactively rotate the service account token. The kubelet will start trying to rotate the token if the token is older than 80 percent of its time to live or if the token is older than 24 hours.Defaults to 1 hour and must be at least 10 minutes.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'path is the path relative to the mount point of the file to project the token into.',
        default: '',
      }),
    ),
    user: Type.Optional(
      Type.Integer({
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ServiceAccountTokenProjection',
    description:
      'ServiceAccountTokenProjection represents a projected service account token volume. This projection can be used to insert a service account token into the pods runtime filesystem for use against APIs (Kubernetes API Server or otherwise).',
  },
)

export type IoK8sApiCoreV1ServiceAccountTokenProjection = Static<
  typeof IoK8sApiCoreV1ServiceAccountTokenProjectionSchema
>

export const IoK8sApiCoreV1VolumeProjectionSchema = Type.Object(
  {
    clusterTrustBundle: Type.Optional(IoK8sApiCoreV1ClusterTrustBundleProjectionSchema),
    configMap: Type.Optional(IoK8sApiCoreV1ConfigMapProjectionSchema),
    downwardAPI: Type.Optional(IoK8sApiCoreV1DownwardAPIProjectionSchema),
    podCertificate: Type.Optional(IoK8sApiCoreV1PodCertificateProjectionSchema),
    secret: Type.Optional(IoK8sApiCoreV1SecretProjectionSchema),
    serviceAccountToken: Type.Optional(IoK8sApiCoreV1ServiceAccountTokenProjectionSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.VolumeProjection',
    description:
      'Projection that may be projected along with other supported volume types. Exactly one of these fields must be set.',
  },
)

export type IoK8sApiCoreV1VolumeProjection = Static<typeof IoK8sApiCoreV1VolumeProjectionSchema>

export const IoK8sApiCoreV1ProjectedVolumeSourceSchema = Type.Object(
  {
    defaultMode: Type.Optional(
      Type.Integer({
        description:
          'defaultMode are the mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    defaultUser: Type.Optional(
      Type.Integer({
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
    sources: Type.Optional(
      Type.Array(IoK8sApiCoreV1VolumeProjectionSchema, {
        description:
          'sources is the list of volume projections. Each entry in this list handles one source.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ProjectedVolumeSource',
    description: 'Represents a projected volume source',
  },
)

export type IoK8sApiCoreV1ProjectedVolumeSource = Static<
  typeof IoK8sApiCoreV1ProjectedVolumeSourceSchema
>

export const IoK8sApiCoreV1QuobyteVolumeSourceSchema = Type.Object(
  {
    group: Type.Optional(
      Type.String({ description: 'group to map volume access to Default is no group' }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the Quobyte volume to be mounted with read-only permissions. Defaults to false.',
      }),
    ),
    registry: Type.Optional(
      Type.String({
        description:
          'registry represents a single or multiple Quobyte Registry services specified as a string as host:port pair (multiple entries are separated with commas) which acts as the central registry for volumes',
        default: '',
      }),
    ),
    tenant: Type.Optional(
      Type.String({
        description:
          'tenant owning the given Quobyte volume in the Backend Used with dynamically provisioned Quobyte volumes, value is set by the plugin',
      }),
    ),
    user: Type.Optional(
      Type.String({ description: 'user to map volume access to Defaults to serivceaccount user' }),
    ),
    volume: Type.Optional(
      Type.String({
        description:
          'volume is a string that references an already created Quobyte volume by name.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.QuobyteVolumeSource',
    description:
      'Represents a Quobyte mount that lasts the lifetime of a pod. Quobyte volumes do not support ownership management or SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1QuobyteVolumeSource = Static<
  typeof IoK8sApiCoreV1QuobyteVolumeSourceSchema
>

export const IoK8sApiCoreV1RBDVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#rbd',
      }),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'image is the rados image name. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: '',
      }),
    ),
    keyring: Type.Optional(
      Type.String({
        description:
          'keyring is the path to key ring for RBDUser. Default is /etc/ceph/keyring. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: '/etc/ceph/keyring',
      }),
    ),
    monitors: Type.Array(Type.String(), {
      description:
        'monitors is a collection of Ceph monitors. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
    }),
    pool: Type.Optional(
      Type.String({
        description:
          'pool is the rados pool name. Default is rbd. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: 'rbd',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    user: Type.Optional(
      Type.String({
        description:
          'user is the rados user name. Default is admin. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: 'admin',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.RBDVolumeSource',
    description:
      'Represents a Rados Block Device mount that lasts the lifetime of a pod. RBD volumes support ownership management and SELinux relabeling.',
  },
)

export type IoK8sApiCoreV1RBDVolumeSource = Static<typeof IoK8sApiCoreV1RBDVolumeSourceSchema>

export const IoK8sApiCoreV1ScaleIOVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Default is "xfs".',
        default: 'xfs',
      }),
    ),
    gateway: Type.Optional(
      Type.String({
        description: 'gateway is the host address of the ScaleIO API Gateway.',
        default: '',
      }),
    ),
    protectionDomain: Type.Optional(
      Type.String({
        description:
          'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    sslEnabled: Type.Optional(
      Type.Boolean({
        description: 'sslEnabled Flag enable/disable SSL communication with Gateway, default false',
      }),
    ),
    storageMode: Type.Optional(
      Type.String({
        description:
          'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned. Default is ThinProvisioned.',
        default: 'ThinProvisioned',
      }),
    ),
    storagePool: Type.Optional(
      Type.String({
        description:
          'storagePool is the ScaleIO Storage Pool associated with the protection domain.',
      }),
    ),
    system: Type.Optional(
      Type.String({
        description: 'system is the name of the storage system as configured in ScaleIO.',
        default: '',
      }),
    ),
    volumeName: Type.String({
      description:
        'volumeName is the name of a volume already created in the ScaleIO system that is associated with this volume source.',
    }),
  },
  {
    ref: 'io.k8s.api.core.v1.ScaleIOVolumeSource',
    description: 'ScaleIOVolumeSource represents a persistent ScaleIO volume',
  },
)

export type IoK8sApiCoreV1ScaleIOVolumeSource = Static<
  typeof IoK8sApiCoreV1ScaleIOVolumeSourceSchema
>

export const IoK8sApiCoreV1SecretVolumeSourceSchema = Type.Object(
  {
    defaultMode: Type.Optional(
      Type.Integer({
        description:
          'defaultMode is Optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    defaultUser: Type.Optional(
      Type.Integer({
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
    items: Type.Optional(
      Type.Array(IoK8sApiCoreV1KeyToPathSchema, {
        description:
          "items If unspecified, each key-value pair in the Data field of the referenced Secret will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the Secret, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      }),
    ),
    optional: Type.Optional(
      Type.Boolean({
        description: 'optional field specify whether the Secret or its keys must be defined',
      }),
    ),
    secretName: Type.Optional(
      Type.String({
        description:
          "secretName is the name of the secret in the pod's namespace to use. More info: https://kubernetes.io/docs/concepts/storage/volumes#secret",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.SecretVolumeSource',
    description:
      "Adapts a Secret into a volume.\n\nThe contents of the target Secret's Data field will be presented in a volume as files using the keys in the Data field as the file names. Secret volumes support ownership management and SELinux relabeling.",
  },
)

export type IoK8sApiCoreV1SecretVolumeSource = Static<typeof IoK8sApiCoreV1SecretVolumeSourceSchema>

export const IoK8sApiCoreV1StorageOSVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: Type.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    volumeName: Type.String({
      description:
        'volumeName is the human-readable name of the StorageOS volume.  Volume names are only unique within a namespace.',
    }),
    volumeNamespace: Type.Optional(
      Type.String({
        description:
          'volumeNamespace specifies the scope of the volume within StorageOS.  If no namespace is specified then the Pod\'s namespace will be used.  This allows the Kubernetes name scoping to be mirrored within StorageOS for tighter integration. Set VolumeName to any name to override the default behaviour. Set to "default" if you are not using namespaces within StorageOS. Namespaces that do not pre-exist within StorageOS will be created.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.StorageOSVolumeSource',
    description: 'Represents a StorageOS persistent volume resource.',
  },
)

export type IoK8sApiCoreV1StorageOSVolumeSource = Static<
  typeof IoK8sApiCoreV1StorageOSVolumeSourceSchema
>

export const IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema = Type.Object(
  {
    fsType: Type.Optional(
      Type.String({
        description:
          'fsType is filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    storagePolicyID: Type.Optional(
      Type.String({
        description:
          'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.',
      }),
    ),
    storagePolicyName: Type.Optional(
      Type.String({
        description:
          'storagePolicyName is the storage Policy Based Management (SPBM) profile name.',
      }),
    ),
    volumePath: Type.Optional(
      Type.String({
        description: 'volumePath is the path that identifies vSphere volume vmdk',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.VsphereVirtualDiskVolumeSource',
    description: 'Represents a vSphere volume resource.',
  },
)

export type IoK8sApiCoreV1VsphereVirtualDiskVolumeSource = Static<
  typeof IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema
>

export const IoK8sApiCoreV1VolumeSchema = Type.Object(
  {
    awsElasticBlockStore: Type.Optional(IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema),
    azureDisk: Type.Optional(IoK8sApiCoreV1AzureDiskVolumeSourceSchema),
    azureFile: Type.Optional(IoK8sApiCoreV1AzureFileVolumeSourceSchema),
    cephfs: Type.Optional(IoK8sApiCoreV1CephFSVolumeSourceSchema),
    cinder: Type.Optional(IoK8sApiCoreV1CinderVolumeSourceSchema),
    configMap: Type.Optional(IoK8sApiCoreV1ConfigMapVolumeSourceSchema),
    csi: Type.Optional(IoK8sApiCoreV1CSIVolumeSourceSchema),
    downwardAPI: Type.Optional(IoK8sApiCoreV1DownwardAPIVolumeSourceSchema),
    emptyDir: Type.Optional(IoK8sApiCoreV1EmptyDirVolumeSourceSchema),
    ephemeral: Type.Optional(IoK8sApiCoreV1EphemeralVolumeSourceSchema),
    fc: Type.Optional(IoK8sApiCoreV1FCVolumeSourceSchema),
    flexVolume: Type.Optional(IoK8sApiCoreV1FlexVolumeSourceSchema),
    flocker: Type.Optional(IoK8sApiCoreV1FlockerVolumeSourceSchema),
    gcePersistentDisk: Type.Optional(IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema),
    gitRepo: Type.Optional(IoK8sApiCoreV1GitRepoVolumeSourceSchema),
    glusterfs: Type.Optional(IoK8sApiCoreV1GlusterfsVolumeSourceSchema),
    hostPath: Type.Optional(IoK8sApiCoreV1HostPathVolumeSourceSchema),
    image: Type.Optional(IoK8sApiCoreV1ImageVolumeSourceSchema),
    iscsi: Type.Optional(IoK8sApiCoreV1ISCSIVolumeSourceSchema),
    name: Type.Optional(
      Type.String({
        description:
          'name of the volume. Must be a DNS_LABEL and unique within the pod. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    nfs: Type.Optional(IoK8sApiCoreV1NFSVolumeSourceSchema),
    persistentVolumeClaim: Type.Optional(IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema),
    photonPersistentDisk: Type.Optional(IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema),
    portworxVolume: Type.Optional(IoK8sApiCoreV1PortworxVolumeSourceSchema),
    projected: Type.Optional(IoK8sApiCoreV1ProjectedVolumeSourceSchema),
    quobyte: Type.Optional(IoK8sApiCoreV1QuobyteVolumeSourceSchema),
    rbd: Type.Optional(IoK8sApiCoreV1RBDVolumeSourceSchema),
    scaleIO: Type.Optional(IoK8sApiCoreV1ScaleIOVolumeSourceSchema),
    secret: Type.Optional(IoK8sApiCoreV1SecretVolumeSourceSchema),
    storageos: Type.Optional(IoK8sApiCoreV1StorageOSVolumeSourceSchema),
    vsphereVolume: Type.Optional(IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.Volume',
    description:
      'Volume represents a named volume in a pod that may be accessed by any container in the pod.',
  },
)

export type IoK8sApiCoreV1Volume = Static<typeof IoK8sApiCoreV1VolumeSchema>

export const IoK8sApiCoreV1PodSpecSchema = Type.Object(
  {
    activeDeadlineSeconds: Type.Optional(
      Type.Integer({
        description:
          'activeDeadlineSeconds is the optional duration in seconds the pod may be active on the node relative to StartTime before the system will actively try to mark it failed and kill associated containers. Value must be a positive integer.',
      }),
    ),
    affinity: Type.Optional(IoK8sApiCoreV1AffinitySchema),
    automountServiceAccountToken: Type.Optional(
      Type.Boolean({
        description:
          'automountServiceAccountToken indicates whether a service account token should be automatically mounted.',
      }),
    ),
    containers: Type.Array(IoK8sApiCoreV1ContainerSchema, {
      description:
        'containers is the list of containers belonging to the pod. Containers cannot currently be added or removed. There must be at least one container in a Pod. Cannot be updated.',
    }),
    dnsConfig: Type.Optional(IoK8sApiCoreV1PodDNSConfigSchema),
    dnsPolicy: Type.Optional(
      Type.String({
        description:
          "dnsPolicy sets the DNS policy for the pod. Defaults to \"ClusterFirst\". Valid values are 'ClusterFirstWithHostNet', 'ClusterFirst', 'Default' or 'None'. DNS parameters given in DNSConfig will be merged with the policy selected with DNSPolicy. To have DNS options set along with hostNetwork, you have to specify DNS policy explicitly to 'ClusterFirstWithHostNet'.",
      }),
    ),
    enableServiceLinks: Type.Optional(
      Type.Boolean({
        description:
          "enableServiceLinks indicates whether information about services should be injected into pod's environment variables, matching the syntax of Docker links. Optional: Defaults to true.",
      }),
    ),
    ephemeralContainers: Type.Optional(
      Type.Array(IoK8sApiCoreV1EphemeralContainerSchema, {
        description:
          "ephemeralContainers is the list of ephemeral containers run in this pod. Ephemeral containers may be run in an existing pod to perform user-initiated actions such as debugging. This list cannot be specified when creating a pod, and it cannot be modified by updating the pod spec. In order to add an ephemeral container to an existing pod, use the pod's ephemeralcontainers subresource.",
      }),
    ),
    evictionResponders: Type.Optional(
      Type.Array(IoK8sApiCoreV1EvictionResponderSchema, {
        description:
          'evictionResponders reference responders that react to Evictions based on EvictionRequests. Responders should observe and communicate through the Eviction Resource API to help with the graceful termination of a pod. The responders are selected sequentially, according to their specified priority.\n\nResponders should periodically report on an eviction progress by updating the .status.responders[].heartbeatTime field of the Eviction object. If this field is not updated within the heartbeat deadline defined by the Eviction API (currently 20 minutes), the eviction is passed over to the next responder with a lower priority. If there is no other responder, the last default imperative-eviction.k8s.io/evictor responder with a priority of 100 will evict the pod using the imperative Eviction API (pods/<name>/eviction subresource).\n\nThe maximum length of the responders list is 10. Responders are not supported when the pod is part of a PodGroup (.spec.schedulingGroup is set). This field can only be set on creation and is immutable afterwards.',
      }),
    ),
    hostAliases: Type.Optional(
      Type.Array(IoK8sApiCoreV1HostAliasSchema, {
        description:
          "hostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts file if specified.",
      }),
    ),
    hostIPC: Type.Optional(
      Type.Boolean({
        description: "hostIPC uses the host's ipc namespace. Optional: Default to false.",
      }),
    ),
    hostNetwork: Type.Optional(
      Type.Boolean({
        description:
          "hostNetwork indicates that the pod should use the host's network namespace. When using hostNetwork you should specify ports so the scheduler is aware. When `hostNetwork` is true, specified `hostPort` fields in port definitions must match `containerPort`, and unspecified `hostPort` fields in port definitions are defaulted to match `containerPort`. Default to false. When true, podNetwork may not be set: the pod has no network namespace of its own.",
      }),
    ),
    hostPID: Type.Optional(
      Type.Boolean({
        description: "hostPID uses the host's pid namespace. Optional: Default to false.",
      }),
    ),
    hostUsers: Type.Optional(
      Type.Boolean({
        description:
          "hostUsers specifies whether to use the host's user namespace. Optional: Default to true. If set to true or not present, the pod will be run in the host user namespace, useful for when the pod needs a feature only available to the host user namespace, such as loading a kernel module with CAP_SYS_MODULE. When set to false, a new userns is created for the pod. Setting false is useful for mitigating container breakout vulnerabilities even allowing users to run their containers as root without actually having root privileges on the host.",
      }),
    ),
    hostname: Type.Optional(
      Type.String({
        description:
          "hostname specifies the hostname of the Pod If not specified, the pod's hostname will be set to a system-defined value.",
      }),
    ),
    hostnameOverride: Type.Optional(
      Type.String({
        description:
          "hostnameOverride specifies an explicit override for the pod's hostname as perceived by the pod. This field only specifies the pod's hostname and does not affect its DNS records. When this field is set to a non-empty string: - It takes precedence over the values set in `hostname` and `subdomain`. - The Pod's hostname will be set to this value. - `setHostnameAsFQDN` must be nil or set to false. - `hostNetwork` must be set to false.\n\nThis field must be a valid DNS subdomain as defined in RFC 1123 and contain at most 64 characters.",
      }),
    ),
    imagePullSecrets: Type.Optional(
      Type.Array(IoK8sApiCoreV1LocalObjectReferenceSchema, {
        description:
          'imagePullSecrets is an optional list of references to secrets in the same namespace to use for pulling any of the images used by this PodSpec. If specified, these secrets will be passed to individual puller implementations for them to use. More info: https://kubernetes.io/docs/concepts/containers/images#specifying-imagepullsecrets-on-a-pod',
      }),
    ),
    initContainers: Type.Optional(
      Type.Array(IoK8sApiCoreV1ContainerSchema, {
        description:
          'initContainers is the list of initialization containers belonging to the pod. Init containers are executed in order prior to containers being started. If any init container fails, the pod is considered to have failed and is handled according to its restartPolicy. The name for an init container or normal container must be unique among all containers. Init containers may not have Lifecycle actions, Readiness probes, Liveness probes, or Startup probes. The resourceRequirements of an init container are taken into account during scheduling by finding the highest request/limit for each resource type, and then using the max of that value or the sum of the normal containers. Limits are applied to init containers in a similar fashion. Init containers cannot currently be added or removed. Cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/',
      }),
    ),
    nodeName: Type.Optional(
      Type.String({
        description:
          'nodeName indicates in which node this pod is scheduled. If empty, this pod is a candidate for scheduling by the scheduler defined in schedulerName. Once this field is set, the kubelet for this node becomes responsible for the lifecycle of this pod. This field should not be used to express a desire for the pod to be scheduled on a specific node. https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodename',
      }),
    ),
    nodeSelector: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          "nodeSelector is a selector which must be true for the pod to fit on a node. Selector which must match a node's labels for the pod to be scheduled on that node. More info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/",
      }),
    ),
    os: Type.Optional(IoK8sApiCoreV1PodOSSchema),
    overhead: Type.Optional(
      Type.Record(Type.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'overhead represents the resource overhead associated with running a pod for a given RuntimeClass. This field will be autopopulated at admission time by the RuntimeClass admission controller. If the RuntimeClass admission controller is enabled, overhead must not be set in Pod create requests. The RuntimeClass admission controller will reject Pod create requests which have the overhead already set. If RuntimeClass is configured and selected in the PodSpec, Overhead will be set to the value defined in the corresponding RuntimeClass, otherwise it will remain unset and treated as zero. More info: https://git.k8s.io/enhancements/keps/sig-node/688-pod-overhead/README.md',
      }),
    ),
    podNetwork: Type.Optional(
      Type.String({
        description:
          'podNetwork selects whether a non-hostNetwork pod is attached to the pod network. "Default" attaches the pod to the pod network. "Isolated" gives the pod an isolated network namespace with only the loopback interface configured, not attached to the pod network. This field must be unset if hostNetwork is true. For non-hostNetwork pods, this behaves as if it was set to "Default" if it is not set. If a pod is "Isolated", hostPort and network-based probes and lifecycle handlers are not allowed. This field is immutable on Pods.',
      }),
    ),
    preemptionPolicy: Type.Optional(
      Type.String({
        description:
          'preemptionPolicy is the Policy for preempting pods with lower priority. One of Never, PreemptLowerPriority. When Priority Admission Controller is enabled, it prevents users from setting this field. The admission controller populates this field from PriorityClassName. Defaults to PreemptLowerPriority if unset.',
      }),
    ),
    priority: Type.Optional(
      Type.Integer({
        description:
          'priority specifies the priority value. Various system components use this field to find the priority of the pod. When Priority Admission Controller is enabled, it prevents users from setting this field. The admission controller populates this field from PriorityClassName. The higher the value, the higher the priority.',
      }),
    ),
    priorityClassName: Type.Optional(
      Type.String({
        description:
          'priorityClassName if specified, indicates the pod\'s priority. "system-node-critical" and "system-cluster-critical" are two special keywords which indicate the highest priorities with the former being the highest priority. Any other name must be defined by creating a PriorityClass object with that name. If not specified, the pod priority will be default or zero if there is no default.',
      }),
    ),
    readinessGates: Type.Optional(
      Type.Array(IoK8sApiCoreV1PodReadinessGateSchema, {
        description:
          'readinessGates if specified, all readiness gates will be evaluated for pod readiness. A pod is ready when all its containers are ready AND all conditions specified in the readiness gates have status equal to "True" More info: https://git.k8s.io/enhancements/keps/sig-network/580-pod-readiness-gates',
      }),
    ),
    resourceClaims: Type.Optional(
      Type.Array(IoK8sApiCoreV1PodResourceClaimSchema, {
        description:
          'resourceClaims defines which ResourceClaims must be allocated and reserved before the Pod is allowed to start. The resources will be made available to those containers which consume them by name. This field is immutable.',
      }),
    ),
    resources: Type.Optional(IoK8sApiCoreV1ResourceRequirementsSchema),
    restartPolicy: Type.Optional(
      Type.String({
        description:
          'restartPolicy is the restart policy for all containers within the pod. One of Always, OnFailure, Never. In some contexts, only a subset of those values may be permitted. Default to Always. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#restart-policy',
      }),
    ),
    runtimeClassName: Type.Optional(
      Type.String({
        description:
          'runtimeClassName refers to a RuntimeClass object in the node.k8s.io group, which should be used to run this pod.  If no RuntimeClass resource matches the named class, the pod will not be run. If unset or empty, the "legacy" RuntimeClass will be used, which is an implicit class with an empty definition that uses the default runtime handler. More info: https://git.k8s.io/enhancements/keps/sig-node/585-runtime-class',
      }),
    ),
    schedulerName: Type.Optional(
      Type.String({
        description:
          'schedulerName specifies the scheduler to dispatch the pod. If not specified, the pod will be dispatched by default scheduler.',
      }),
    ),
    schedulingGates: Type.Optional(
      Type.Array(IoK8sApiCoreV1PodSchedulingGateSchema, {
        description:
          'schedulingGates is an opaque list of values that if specified will block scheduling the pod. If schedulingGates is not empty, the pod will stay in the SchedulingGated state and the scheduler will not attempt to schedule the pod.\n\nSchedulingGates can only be set at pod creation time, and be removed only afterwards.',
      }),
    ),
    schedulingGroup: Type.Optional(IoK8sApiCoreV1PodSchedulingGroupSchema),
    securityContext: Type.Optional(IoK8sApiCoreV1PodSecurityContextSchema),
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'serviceAccount is a deprecated alias for ServiceAccountName.\n\nDeprecated: Use serviceAccountName instead.',
      }),
    ),
    serviceAccountName: Type.Optional(
      Type.String({
        description:
          'serviceAccountName is the name of the ServiceAccount to use to run this pod. More info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/',
      }),
    ),
    setHostnameAsFQDN: Type.Optional(
      Type.Boolean({
        description:
          "setHostnameAsFQDN if true the pod's hostname will be configured as the pod's FQDN, rather than the leaf name (the default). In Linux containers, this means setting the FQDN in the hostname field of the kernel (the nodename field of struct utsname). In Windows containers, this means setting the registry value of hostname for the registry key HKEY_LOCAL_MACHINE\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters to FQDN. If a pod does not have FQDN, this has no effect. Default to false.",
      }),
    ),
    shareProcessNamespace: Type.Optional(
      Type.Boolean({
        description:
          'shareProcessNamespace indicates whether to share a single process namespace between all of the containers in a pod. When this is set containers will be able to view and signal processes from other containers in the same pod, and the first process in each container will not be assigned PID 1. HostPID and ShareProcessNamespace cannot both be set. Optional: Default to false.',
      }),
    ),
    subdomain: Type.Optional(
      Type.String({
        description:
          'subdomain specifies the subdomain of the Pod. If specified, the fully qualified Pod hostname will be "<hostname>.<subdomain>.<pod namespace>.svc.<cluster domain>". If not specified, the pod will not have a domainname at all.',
      }),
    ),
    terminationGracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          'terminationGracePeriodSeconds is the optional duration in seconds the pod needs to terminate gracefully. May be decreased in delete request. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). If this value is nil, the default grace period will be used instead. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. Defaults to 30 seconds.',
      }),
    ),
    tolerations: Type.Optional(
      Type.Array(IoK8sApiCoreV1TolerationSchema, {
        description: "tolerations specifies the pod's tolerations.",
      }),
    ),
    topologySpreadConstraints: Type.Optional(
      Type.Array(IoK8sApiCoreV1TopologySpreadConstraintSchema, {
        description:
          'topologySpreadConstraints describes how a group of pods ought to spread across topology domains. Scheduler will schedule pods in a way which abides by the constraints. All topologySpreadConstraints are ANDed.',
      }),
    ),
    volumes: Type.Optional(
      Type.Array(IoK8sApiCoreV1VolumeSchema, {
        description:
          'volumes is the list of volumes that can be mounted by containers belonging to the pod. More info: https://kubernetes.io/docs/concepts/storage/volumes',
      }),
    ),
  },
  { ref: 'io.k8s.api.core.v1.PodSpec', description: 'PodSpec is a description of a pod.' },
)

export type IoK8sApiCoreV1PodSpec = Static<typeof IoK8sApiCoreV1PodSpecSchema>

export const IoK8sApiCoreV1PodTemplateSpecSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1PodSpecSchema], {
        default: {},
        description:
          'spec is the specification of the desired behavior of the pod. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PodTemplateSpec',
    description:
      'PodTemplateSpec describes the data a pod should have when created from a template',
  },
)

export type IoK8sApiCoreV1PodTemplateSpec = Static<typeof IoK8sApiCoreV1PodTemplateSpecSchema>

export const IoK8sApiAppsV1RollingUpdateDaemonSetSchema = Type.Object(
  {
    maxSurge: Type.Optional(IoK8sApimachineryPkgUtilIntstrIntOrStringSchema),
    maxUnavailable: Type.Optional(IoK8sApimachineryPkgUtilIntstrIntOrStringSchema),
  },
  {
    ref: 'io.k8s.api.apps.v1.RollingUpdateDaemonSet',
    description: 'Spec to control the desired behavior of daemon set rolling update.',
  },
)

export type IoK8sApiAppsV1RollingUpdateDaemonSet = Static<
  typeof IoK8sApiAppsV1RollingUpdateDaemonSetSchema
>

export const IoK8sApiAppsV1DaemonSetUpdateStrategySchema = Type.Object(
  {
    rollingUpdate: Type.Optional(IoK8sApiAppsV1RollingUpdateDaemonSetSchema),
    type: Type.Optional(
      Type.String({
        description:
          'type of daemon set update. Can be "RollingUpdate" or "OnDelete". Default is RollingUpdate.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.DaemonSetUpdateStrategy',
    description:
      'DaemonSetUpdateStrategy is a struct used to control the update strategy for a DaemonSet.',
  },
)

export type IoK8sApiAppsV1DaemonSetUpdateStrategy = Static<
  typeof IoK8sApiAppsV1DaemonSetUpdateStrategySchema
>

export const IoK8sApiAppsV1DaemonSetSpecSchema = Type.Object(
  {
    minReadySeconds: Type.Optional(
      Type.Integer({
        description:
          'minReadySeconds is the minimum number of seconds for which a newly created DaemonSet pod should be ready without any of its container crashing, for it to be considered available. Defaults to 0 (pod will be considered available as soon as it is ready).',
      }),
    ),
    revisionHistoryLimit: Type.Optional(
      Type.Integer({
        description:
          'revisionHistoryLimit is the maximum number of old revisions to retain to allow rollback. This is a pointer to distinguish between explicit zero and not specified. Defaults to 10.',
      }),
    ),
    selector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
    template: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1PodTemplateSpecSchema], {
        default: {},
        description:
          'template describes the pod that will be created. The DaemonSet will create exactly one copy of this pod on every node that matches the template\'s node selector (or on every node if no node selector is specified). The only allowed template.spec.restartPolicy value is "Always". More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicationcontroller#pod-template',
      }),
    ),
    updateStrategy: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1DaemonSetUpdateStrategySchema], {
        default: {},
        description: 'updateStrategy to replace existing DaemonSet pods with new pods.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.DaemonSetSpec',
    description: 'DaemonSetSpec is the specification of a daemon set.',
  },
)

export type IoK8sApiAppsV1DaemonSetSpec = Static<typeof IoK8sApiAppsV1DaemonSetSpecSchema>

export const IoK8sApiAppsV1DaemonSetConditionSchema = Type.Object(
  {
    lastTransitionTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: Type.Optional(
      Type.String({
        description: 'message is a human readable string indicating details about the transition.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: "reason for the condition's last transition." }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'status of the condition, one of True, False, Unknown.',
        default: '',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'type of DaemonSet condition.', default: '' })),
  },
  {
    ref: 'io.k8s.api.apps.v1.DaemonSetCondition',
    description: 'DaemonSetCondition describes the state of a DaemonSet at a certain point.',
  },
)

export type IoK8sApiAppsV1DaemonSetCondition = Static<typeof IoK8sApiAppsV1DaemonSetConditionSchema>

export const IoK8sApiAppsV1DaemonSetStatusSchema = Type.Object(
  {
    collisionCount: Type.Optional(
      Type.Integer({
        description:
          'collisionCount is the number of hash collisions for the DaemonSet. The DaemonSet controller uses this field as a collision avoidance mechanism when it needs to create the name for the newest ControllerRevision.',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(IoK8sApiAppsV1DaemonSetConditionSchema, {
        description:
          "conditions lists the latest available observations of a DaemonSet's current state.",
      }),
    ),
    currentNumberScheduled: Type.Optional(
      Type.Integer({
        description:
          'currentNumberScheduled is the number of nodes that are running at least 1 daemon pod and are supposed to run the daemon pod. More info: https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/',
        default: 0,
      }),
    ),
    desiredNumberScheduled: Type.Optional(
      Type.Integer({
        description:
          'desiredNumberScheduled is the total number of nodes that should be running the daemon pod (including nodes correctly running the daemon pod). More info: https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/',
        default: 0,
      }),
    ),
    numberAvailable: Type.Optional(
      Type.Integer({
        description:
          'numberAvailable is the number of nodes that should be running the daemon pod and have one or more of the daemon pod running and available (ready for at least spec.minReadySeconds).',
      }),
    ),
    numberMisscheduled: Type.Optional(
      Type.Integer({
        description:
          'numberMisscheduled is the number of nodes that are running the daemon pod, but are not supposed to run the daemon pod. More info: https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/',
        default: 0,
      }),
    ),
    numberReady: Type.Optional(
      Type.Integer({
        description:
          'numberReady is the number of nodes that should be running the daemon pod and have one or more of the daemon pod running with a Ready Condition.',
        default: 0,
      }),
    ),
    numberUnavailable: Type.Optional(
      Type.Integer({
        description:
          'numberUnavailable is the number of nodes that should be running the daemon pod and have none of the daemon pod running and available (ready for at least spec.minReadySeconds).',
      }),
    ),
    observedGeneration: Type.Optional(
      Type.Integer({
        description:
          'observedGeneration is the most recent generation observed by the daemon set controller.',
      }),
    ),
    updatedNumberScheduled: Type.Optional(
      Type.Integer({
        description:
          'updatedNumberScheduled is the total number of nodes that are running updated daemon pod.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.DaemonSetStatus',
    description: 'DaemonSetStatus represents the current status of a daemon set.',
  },
)

export type IoK8sApiAppsV1DaemonSetStatus = Static<typeof IoK8sApiAppsV1DaemonSetStatusSchema>

export const IoK8sApiAppsV1DaemonSetSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1DaemonSetSpecSchema], {
        default: {},
        description:
          'spec defines the desired behavior of this daemon set. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1DaemonSetStatusSchema], {
        default: {},
        description:
          'status is the current status of this daemon set. This data may be out of date by some window of time. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.DaemonSet',
    description: 'DaemonSet represents the configuration of a daemon set.',
  },
)

export type IoK8sApiAppsV1DaemonSet = Static<typeof IoK8sApiAppsV1DaemonSetSchema>

export const IoK8sApiAppsV1DaemonSetListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiAppsV1DaemonSetSchema, { description: 'A list of daemon sets.' }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.DaemonSetList',
    description: 'DaemonSetList is a collection of daemon sets.',
  },
)

export type IoK8sApiAppsV1DaemonSetList = Static<typeof IoK8sApiAppsV1DaemonSetListSchema>

export const IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionModeSchema = Type.Object(
  {},
  {
    ref: 'io.k8s.api.scheduling.v1.WorkloadPodGroupAllDisruptionMode',
    description:
      'WorkloadPodGroupAllDisruptionMode indicates that all pods in the group must be disrupted together.',
  },
)

export type IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionMode = Static<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionModeSchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionModeSchema = Type.Object(
  {},
  {
    ref: 'io.k8s.api.scheduling.v1.WorkloadPodGroupSingleDisruptionMode',
    description:
      'WorkloadPodGroupSingleDisruptionMode indicates that individual pods can be disrupted independently.',
  },
)

export type IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionMode = Static<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionModeSchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupDisruptionModeSchema = Type.Object(
  {
    all: Type.Optional(IoK8sApiSchedulingV1WorkloadPodGroupAllDisruptionModeSchema),
    single: Type.Optional(IoK8sApiSchedulingV1WorkloadPodGroupSingleDisruptionModeSchema),
  },
  {
    ref: 'io.k8s.api.scheduling.v1.WorkloadPodGroupDisruptionMode',
    description:
      'WorkloadPodGroupDisruptionMode defines how individual pods within a group can be disrupted. Exactly one mode must be set.',
  },
)

export type IoK8sApiSchedulingV1WorkloadPodGroupDisruptionMode = Static<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupDisruptionModeSchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupResourceClaimSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name uniquely identifies this resource claim inside the group. This field is required. It must be a DNS_LABEL.',
        default: '',
      }),
    ),
    resourceClaimName: Type.Optional(
      Type.String({
        description:
          'resourceClaimName is the name of a ResourceClaim object in the same namespace. This field is optional. If it is not specified, no resource claim is used. If set, it must be a DNS subdomain.',
      }),
    ),
    resourceClaimTemplateName: Type.Optional(
      Type.String({
        description:
          'resourceClaimTemplateName is the name of a ResourceClaimTemplate object in the same namespace. This field is optional. If it is not specified, no resource claim template is used. If set, it must be a DNS subdomain.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.scheduling.v1.WorkloadPodGroupResourceClaim',
    description:
      'WorkloadPodGroupResourceClaim references a dynamic resource claim that is shared across pods in the group.',
  },
)

export type IoK8sApiSchedulingV1WorkloadPodGroupResourceClaim = Static<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupResourceClaimSchema
>

export const IoK8sApiSchedulingV1WorkloadTopologyConstraintSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'key specifies the key of the node label representing the topology domain. All pods within the PodGroup (or CompositePodGroup) must be colocated within the same domain instance. Different groups can land on different domain instances even if they derive from the same template. Nodes where this label is missing or has an empty value do not belong to any domain instance, so pods within the PodGroup/CompositePodGroup cannot be scheduled onto them. Examples: "topology.kubernetes.io/rack"',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.scheduling.v1.WorkloadTopologyConstraint',
    description:
      'WorkloadTopologyConstraint defines a topology constraint for a group of pods managed by a workload controller.',
  },
)

export type IoK8sApiSchedulingV1WorkloadTopologyConstraint = Static<
  typeof IoK8sApiSchedulingV1WorkloadTopologyConstraintSchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraintsSchema = Type.Object(
  {
    topology: Type.Optional(
      Type.Array(IoK8sApiSchedulingV1WorkloadTopologyConstraintSchema, {
        description:
          'topology specifies desired topological placements for all pods within the pod group. If unset, no topology placement is requested.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.scheduling.v1.WorkloadPodGroupSchedulingConstraints',
    description:
      'WorkloadPodGroupSchedulingConstraints defines leaf-level scheduling constraints, such as topology.',
  },
)

export type IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraints = Static<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraintsSchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicySchema = Type.Object(
  {},
  {
    ref: 'io.k8s.api.scheduling.v1.WorkloadPodGroupBasicSchedulingPolicy',
    description:
      'WorkloadPodGroupBasicSchedulingPolicy indicates standard Kubernetes scheduling behavior.',
  },
)

export type IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicy = Static<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicySchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicySchema = Type.Object(
  {
    minCount: Type.Optional(
      Type.Integer({
        description:
          'minCount is the minimum number of pods that must be scheduled at the same time for the scheduler to admit the entire group. This field is optional. If it is not specified, the controller should inject a context-specific sane default (e.g., parallelism for a Job). If set, it must be a positive integer.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.scheduling.v1.WorkloadPodGroupGangSchedulingPolicy',
    description:
      'WorkloadPodGroupGangSchedulingPolicy defines the parameters for gang (all-or-nothing) scheduling.',
  },
)

export type IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicy = Static<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicySchema
>

export const IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicySchema = Type.Object(
  {
    basic: Type.Optional(IoK8sApiSchedulingV1WorkloadPodGroupBasicSchedulingPolicySchema),
    gang: Type.Optional(IoK8sApiSchedulingV1WorkloadPodGroupGangSchedulingPolicySchema),
  },
  {
    ref: 'io.k8s.api.scheduling.v1.WorkloadPodGroupSchedulingPolicy',
    description:
      'WorkloadPodGroupSchedulingPolicy defines the scheduling policy for a group of pods managed by a workload controller. Exactly one policy must be set.',
  },
)

export type IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicy = Static<
  typeof IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicySchema
>

export const IoK8sApiAppsV1DeploymentSchedulingConfigurationSchema = Type.Object(
  {
    disruptionMode: Type.Optional(IoK8sApiSchedulingV1WorkloadPodGroupDisruptionModeSchema),
    resourceClaims: Type.Optional(
      Type.Array(IoK8sApiSchedulingV1WorkloadPodGroupResourceClaimSchema, {
        description:
          "resourceClaims defines which ResourceClaims may be shared among Pods in the Deployment. Pods consume the devices allocated to a PodGroup's claim by defining a claim in its own Spec.ResourceClaims that matches the PodGroup's claim exactly. The claim must have the same name and refer to the same ResourceClaim or ResourceClaimTemplate. At most 4 claims may be set, matching the limit on the resulting PodGroup.",
      }),
    ),
    schedulingConstraints: Type.Optional(
      IoK8sApiSchedulingV1WorkloadPodGroupSchedulingConstraintsSchema,
    ),
    schedulingPolicy: Type.Optional(IoK8sApiSchedulingV1WorkloadPodGroupSchedulingPolicySchema),
  },
  {
    ref: 'io.k8s.api.apps.v1.DeploymentSchedulingConfiguration',
    description:
      'DeploymentSchedulingConfiguration composes the reusable scheduling building blocks from scheduling.k8s.io for use on a Deployment.',
  },
)

export type IoK8sApiAppsV1DeploymentSchedulingConfiguration = Static<
  typeof IoK8sApiAppsV1DeploymentSchedulingConfigurationSchema
>

export const IoK8sApiAppsV1RollingUpdateDeploymentSchema = Type.Object(
  {
    maxSurge: Type.Optional(IoK8sApimachineryPkgUtilIntstrIntOrStringSchema),
    maxUnavailable: Type.Optional(IoK8sApimachineryPkgUtilIntstrIntOrStringSchema),
  },
  {
    ref: 'io.k8s.api.apps.v1.RollingUpdateDeployment',
    description: 'Spec to control the desired behavior of rolling update.',
  },
)

export type IoK8sApiAppsV1RollingUpdateDeployment = Static<
  typeof IoK8sApiAppsV1RollingUpdateDeploymentSchema
>

export const IoK8sApiAppsV1DeploymentStrategySchema = Type.Object(
  {
    rollingUpdate: Type.Optional(IoK8sApiAppsV1RollingUpdateDeploymentSchema),
    type: Type.Optional(
      Type.String({
        description:
          'type of deployment. Can be "Recreate" or "RollingUpdate". Default is RollingUpdate.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.DeploymentStrategy',
    description: 'DeploymentStrategy describes how to replace existing pods with new ones.',
  },
)

export type IoK8sApiAppsV1DeploymentStrategy = Static<typeof IoK8sApiAppsV1DeploymentStrategySchema>

export const IoK8sApiAppsV1DeploymentSpecSchema = Type.Object(
  {
    minReadySeconds: Type.Optional(
      Type.Integer({
        description:
          'minReadySeconds is the minimum number of seconds for which a newly created pod should be ready without any of its container crashing, for it to be considered available. Defaults to 0 (pod will be considered available as soon as it is ready).',
      }),
    ),
    paused: Type.Optional(
      Type.Boolean({ description: 'paused indicates that the deployment is paused.' }),
    ),
    progressDeadlineSeconds: Type.Optional(
      Type.Integer({
        description:
          'progressDeadlineSeconds is the maximum time in seconds for a deployment to make progress before it is considered to be failed. The deployment controller will continue to process failed deployments and a condition with a ProgressDeadlineExceeded reason will be surfaced in the deployment status. Note that progress will not be estimated during the time a deployment is paused. Defaults to 600s.',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description:
          'replicas is the desired number of pods. This is a pointer to distinguish between explicit zero and not specified. Defaults to 1.',
      }),
    ),
    revisionHistoryLimit: Type.Optional(
      Type.Integer({
        description:
          'revisionHistoryLimit is the maximum number of old ReplicaSets to retain to allow rollback. This is a pointer to distinguish between explicit zero and not specified. Defaults to 10.',
      }),
    ),
    scheduling: Type.Optional(IoK8sApiAppsV1DeploymentSchedulingConfigurationSchema),
    selector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
    strategy: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1DeploymentStrategySchema], {
        default: {},
        description: 'strategy to use to replace existing Deployment pods with new ones.',
      }),
    ),
    template: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1PodTemplateSpecSchema], {
        default: {},
        description:
          'template describes the pods that will be created. The only allowed template.spec.restartPolicy value is "Always".',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.DeploymentSpec',
    description: 'DeploymentSpec is the specification of the desired behavior of the Deployment.',
  },
)

export type IoK8sApiAppsV1DeploymentSpec = Static<typeof IoK8sApiAppsV1DeploymentSpecSchema>

export const IoK8sApiAppsV1DeploymentConditionSchema = Type.Object(
  {
    lastTransitionTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    lastUpdateTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: Type.Optional(
      Type.String({
        description: 'message is a human readable string indicating details about the transition.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: "reason for the condition's last transition." }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'status of the condition, one of True, False, Unknown.',
        default: '',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'type of deployment condition.', default: '' })),
  },
  {
    ref: 'io.k8s.api.apps.v1.DeploymentCondition',
    description: 'DeploymentCondition describes the state of a deployment at a certain point.',
  },
)

export type IoK8sApiAppsV1DeploymentCondition = Static<
  typeof IoK8sApiAppsV1DeploymentConditionSchema
>

export const IoK8sApiAppsV1DeploymentStatusSchema = Type.Object(
  {
    availableReplicas: Type.Optional(
      Type.Integer({
        description:
          'availableReplicas is the total number of available non-terminating pods (ready for at least minReadySeconds) targeted by this deployment.',
      }),
    ),
    collisionCount: Type.Optional(
      Type.Integer({
        description:
          'collisionCount is the number of hash collisions for the Deployment. The Deployment controller uses this field as a collision avoidance mechanism when it needs to create the name for the newest ReplicaSet.',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(IoK8sApiAppsV1DeploymentConditionSchema, {
        description:
          "conditions lists the latest available observations of a deployment's current state.",
      }),
    ),
    observedGeneration: Type.Optional(
      Type.Integer({
        description: 'observedGeneration is the generation observed by the deployment controller.',
      }),
    ),
    readyReplicas: Type.Optional(
      Type.Integer({
        description:
          'readyReplicas is the total number of non-terminating pods targeted by this Deployment with a Ready Condition.',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description:
          'replicas is the total number of non-terminating pods targeted by this deployment (their labels match the selector).',
      }),
    ),
    terminatingReplicas: Type.Optional(
      Type.Integer({
        description:
          'terminatingReplicas is the number of terminating pods targeted by this deployment. Terminating pods have a non-null .metadata.deletionTimestamp and have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).',
      }),
    ),
    unavailableReplicas: Type.Optional(
      Type.Integer({
        description:
          'unavailableReplicas is the total number of unavailable pods targeted by this deployment. This is the total number of pods that are still required for the deployment to have 100% available capacity. They may either be pods that are running but not yet available or pods that still have not been created.',
      }),
    ),
    updatedReplicas: Type.Optional(
      Type.Integer({
        description:
          'updatedReplicas is total number of non-terminating pods targeted by this deployment that have the desired template spec.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.DeploymentStatus',
    description: 'DeploymentStatus is the most recently observed status of the Deployment.',
  },
)

export type IoK8sApiAppsV1DeploymentStatus = Static<typeof IoK8sApiAppsV1DeploymentStatusSchema>

export const IoK8sApiAppsV1DeploymentSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1DeploymentSpecSchema], {
        default: {},
        description: 'spec defines the desired behavior of the Deployment.',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1DeploymentStatusSchema], {
        default: {},
        description: 'status is the most recently observed status of the Deployment.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.Deployment',
    description: 'Deployment enables declarative updates for Pods and ReplicaSets.',
  },
)

export type IoK8sApiAppsV1Deployment = Static<typeof IoK8sApiAppsV1DeploymentSchema>

export const IoK8sApiAppsV1DeploymentListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiAppsV1DeploymentSchema, {
      description: 'items is the list of Deployments.',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description: 'metadata is the standard list metadata.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.DeploymentList',
    description: 'DeploymentList is a list of Deployments.',
  },
)

export type IoK8sApiAppsV1DeploymentList = Static<typeof IoK8sApiAppsV1DeploymentListSchema>

export const IoK8sApiAppsV1ReplicaSetSpecSchema = Type.Object(
  {
    minReadySeconds: Type.Optional(
      Type.Integer({
        description:
          'minReadySeconds is the minimum number of seconds for which a newly created pod should be ready without any of its container crashing, for it to be considered available. Defaults to 0 (pod will be considered available as soon as it is ready)',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description:
          'replicas is the number of desired pods. This is a pointer to distinguish between explicit zero and unspecified. Defaults to 1. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
      }),
    ),
    selector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
    template: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1PodTemplateSpecSchema], {
        default: {},
        description:
          'template is the object that describes the pod that will be created if insufficient replicas are detected. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/#pod-template',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.ReplicaSetSpec',
    description: 'ReplicaSetSpec is the specification of a ReplicaSet.',
  },
)

export type IoK8sApiAppsV1ReplicaSetSpec = Static<typeof IoK8sApiAppsV1ReplicaSetSpecSchema>

export const IoK8sApiAppsV1ReplicaSetConditionSchema = Type.Object(
  {
    lastTransitionTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: Type.Optional(
      Type.String({
        description: 'message is a human readable string indicating details about the transition.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: "reason for the condition's last transition." }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'status of the condition, one of True, False, Unknown.',
        default: '',
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'type of replica set condition.', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.ReplicaSetCondition',
    description: 'ReplicaSetCondition describes the state of a replica set at a certain point.',
  },
)

export type IoK8sApiAppsV1ReplicaSetCondition = Static<
  typeof IoK8sApiAppsV1ReplicaSetConditionSchema
>

export const IoK8sApiAppsV1ReplicaSetStatusSchema = Type.Object(
  {
    availableReplicas: Type.Optional(
      Type.Integer({
        description:
          'availableReplicas is the number of available non-terminating pods (ready for at least minReadySeconds) for this ReplicaSet.',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(IoK8sApiAppsV1ReplicaSetConditionSchema, {
        description:
          "conditions lists the latest available observations of a ReplicaSet's current state.",
      }),
    ),
    fullyLabeledReplicas: Type.Optional(
      Type.Integer({
        description:
          'fullyLabeledReplicas is the number of non-terminating pods that have labels matching the labels of the pod template of the ReplicaSet.',
      }),
    ),
    observedGeneration: Type.Optional(
      Type.Integer({
        description:
          'observedGeneration reflects the generation of the most recently observed ReplicaSet.',
      }),
    ),
    readyReplicas: Type.Optional(
      Type.Integer({
        description:
          'readyReplicas is the number of non-terminating pods targeted by this ReplicaSet with a Ready Condition.',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description:
          'replicas is the most recently observed number of non-terminating pods. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
        default: 0,
      }),
    ),
    terminatingReplicas: Type.Optional(
      Type.Integer({
        description:
          'terminatingReplicas is the number of terminating pods for this ReplicaSet. Terminating pods have a non-null .metadata.deletionTimestamp and have not yet reached the Failed or Succeeded .status.phase.\n\nThis is a beta field and requires enabling DeploymentReplicaSetTerminatingReplicas feature (enabled by default).',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.ReplicaSetStatus',
    description: 'ReplicaSetStatus represents the current status of a ReplicaSet.',
  },
)

export type IoK8sApiAppsV1ReplicaSetStatus = Static<typeof IoK8sApiAppsV1ReplicaSetStatusSchema>

export const IoK8sApiAppsV1ReplicaSetSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. If the Labels of a ReplicaSet are empty, they are defaulted to be the same as the Pod(s) that the ReplicaSet manages. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1ReplicaSetSpecSchema], {
        default: {},
        description:
          'spec defines the specification of the desired behavior of the ReplicaSet. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1ReplicaSetStatusSchema], {
        default: {},
        description:
          'status is the most recently observed status of the ReplicaSet. This data may be out of date by some window of time. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.ReplicaSet',
    description:
      'ReplicaSet ensures that a specified number of pod replicas are running at any given time.',
  },
)

export type IoK8sApiAppsV1ReplicaSet = Static<typeof IoK8sApiAppsV1ReplicaSetSchema>

export const IoK8sApiAppsV1ReplicaSetListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiAppsV1ReplicaSetSchema, {
      description:
        'List of ReplicaSets. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicaset',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.ReplicaSetList',
    description: 'ReplicaSetList is a collection of ReplicaSets.',
  },
)

export type IoK8sApiAppsV1ReplicaSetList = Static<typeof IoK8sApiAppsV1ReplicaSetListSchema>

export const IoK8sApiAppsV1RollingUpdateStatefulSetStrategySchema = Type.Object(
  {
    maxUnavailable: Type.Optional(IoK8sApimachineryPkgUtilIntstrIntOrStringSchema),
    partition: Type.Optional(
      Type.Integer({
        description:
          'partition indicates the ordinal at which the StatefulSet should be partitioned for updates. During a rolling update, all pods from ordinal Replicas-1 to Partition are updated. All pods from ordinal Partition-1 to 0 remain untouched. This is helpful in being able to do a canary based deployment. The default value is 0.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.RollingUpdateStatefulSetStrategy',
    description:
      'RollingUpdateStatefulSetStrategy is used to communicate parameter for RollingUpdateStatefulSetStrategyType.',
  },
)

export type IoK8sApiAppsV1RollingUpdateStatefulSetStrategy = Static<
  typeof IoK8sApiAppsV1RollingUpdateStatefulSetStrategySchema
>

export const IoK8sApiAppsV1StatefulSetOrdinalsSchema = Type.Object(
  {
    start: Type.Optional(
      Type.Integer({
        description:
          "start is the number representing the first replica's index. It may be used to number replicas from an alternate index (eg: 1-indexed) over the default 0-indexed names, or to orchestrate progressive movement of replicas from one StatefulSet to another. If set, replica indices will be in the range:\n  [.spec.ordinals.start, .spec.ordinals.start + .spec.replicas).\nIf unset, defaults to 0. Replica indices will be in the range:\n  [0, .spec.replicas).",
        default: 0,
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.StatefulSetOrdinals',
    description:
      'StatefulSetOrdinals describes the policy used for replica ordinal assignment in this StatefulSet.',
  },
)

export type IoK8sApiAppsV1StatefulSetOrdinals = Static<
  typeof IoK8sApiAppsV1StatefulSetOrdinalsSchema
>

export const IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicySchema = Type.Object(
  {
    whenDeleted: Type.Optional(
      Type.String({
        description:
          'whenDeleted specifies what happens to PVCs created from StatefulSet VolumeClaimTemplates when the StatefulSet is deleted. The default policy of `Retain` causes PVCs to not be affected by StatefulSet deletion. The `Delete` policy causes those PVCs to be deleted.',
      }),
    ),
    whenScaled: Type.Optional(
      Type.String({
        description:
          'whenScaled specifies what happens to PVCs created from StatefulSet VolumeClaimTemplates when the StatefulSet is scaled down. The default policy of `Retain` causes PVCs to not be affected by a scaledown. The `Delete` policy causes the associated PVCs for any excess pods above the replica count to be deleted.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.StatefulSetPersistentVolumeClaimRetentionPolicy',
    description:
      'StatefulSetPersistentVolumeClaimRetentionPolicy describes the policy used for PVCs created from the StatefulSet VolumeClaimTemplates.',
  },
)

export type IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicy = Static<
  typeof IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicySchema
>

export const IoK8sApiAppsV1StatefulSetUpdateStrategySchema = Type.Object(
  {
    rollingUpdate: Type.Optional(IoK8sApiAppsV1RollingUpdateStatefulSetStrategySchema),
    type: Type.Optional(
      Type.String({
        description:
          'type indicates the type of the StatefulSetUpdateStrategy. Default is RollingUpdate.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.StatefulSetUpdateStrategy',
    description:
      'StatefulSetUpdateStrategy indicates the strategy that the StatefulSet controller will use to perform updates. It includes any additional parameters necessary to perform the update for the indicated strategy.',
  },
)

export type IoK8sApiAppsV1StatefulSetUpdateStrategy = Static<
  typeof IoK8sApiAppsV1StatefulSetUpdateStrategySchema
>

export const IoK8sApiCoreV1PersistentVolumeClaimConditionSchema = Type.Object(
  {
    lastProbeTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    lastTransitionTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: Type.Optional(
      Type.String({
        description:
          'message is the human-readable message indicating details about last transition.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'reason is a unique, this should be a short, machine understandable string that gives the reason for condition\'s last transition. If it reports "Resizing" that means the underlying persistent volume is being resized.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'status is the status of the condition. Can be True, False, Unknown. More info: https://kubernetes.io/docs/reference/kubernetes-api/config-and-storage-resources/persistent-volume-claim-v1/#:~:text=state%20of%20pvc-,conditions.status,-(string)%2C%20required',
        default: '',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'type is the type of the condition. More info: https://kubernetes.io/docs/reference/kubernetes-api/config-and-storage-resources/persistent-volume-claim-v1/#:~:text=set%20to%20%27ResizeStarted%27.-,PersistentVolumeClaimCondition,-contains%20details%20about',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PersistentVolumeClaimCondition',
    description: 'PersistentVolumeClaimCondition contains details about state of pvc',
  },
)

export type IoK8sApiCoreV1PersistentVolumeClaimCondition = Static<
  typeof IoK8sApiCoreV1PersistentVolumeClaimConditionSchema
>

export const IoK8sApiCoreV1VolumeHealthConditionSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({
        description:
          'message is a human-readable description. Maximum permitted length of a message is 1024 bytes.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'reason is a brief CamelCase machine-parseable reason. Together with status it forms the unique identity of a condition entry. Maximum permitted length of a reason is 256 bytes.',
        default: '',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'status is the machine-parseable health category. Possible values are: - "Unknown": the driver reported an unknown health status, or a status Kubernetes does not recognize. The volume must not be considered healthy. - "Inaccessible": the volume cannot be accessed. - "DataLoss": data loss has been detected on the volume. - "Degraded": the volume is functioning with reduced capability. - "Healthy": the volume is healthy.\n\nThis field allows additional enum values to be added to VolumeHealthStatusType via CSI spec change. A future version of a CSI driver may emit health conditions that Kubernetes components are not aware of.\n\nA writer which does not know how to handle incoming new VolumeHealthStatusType may classify the status as unknown.\n\nA reader which does not know how to handle new VolumeHealthStatusType MUST only use it for health reporting purposes.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.VolumeHealthCondition',
    description:
      'VolumeHealthCondition represents a health condition reported for a volume. Both pod and PVC reuse this type to report volume health in their status fields.',
  },
)

export type IoK8sApiCoreV1VolumeHealthCondition = Static<
  typeof IoK8sApiCoreV1VolumeHealthConditionSchema
>

export const IoK8sApiCoreV1VolumeHealthStatusSchema = Type.Object(
  {
    healthConditions: Type.Optional(
      Type.Array(IoK8sApiCoreV1VolumeHealthConditionSchema, {
        description:
          'healthConditions is the set of health conditions reported by a CSI plugin. At most 16 conditions may be reported. An empty list means the CSI driver either does not support volume health or has not reported it yet. If the driver supports volume health and the volume is healthy, a Healthy condition is reported.',
      }),
    ),
    lastTransitionTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
  },
  {
    ref: 'io.k8s.api.core.v1.VolumeHealthStatus',
    description:
      'VolumeHealthStatus contains health information for a volume reported by a CSI controller or node plugin.',
  },
)

export type IoK8sApiCoreV1VolumeHealthStatus = Static<typeof IoK8sApiCoreV1VolumeHealthStatusSchema>

export const IoK8sApiCoreV1ModifyVolumeStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description:
          'status is the status of the ControllerModifyVolume operation. It can be in any of following states:\n - Pending\n   Pending indicates that the PersistentVolumeClaim cannot be modified due to unmet requirements, such as\n   the specified VolumeAttributesClass not existing.\n - InProgress\n   InProgress indicates that the volume is being modified.\n - Infeasible\n  Infeasible indicates that the request has been rejected as invalid by the CSI driver. To\n\t  resolve the error, a valid VolumeAttributesClass needs to be specified.\nNote: New statuses can be added in the future. Consumers should check for unknown statuses and fail appropriately.',
        default: '',
      }),
    ),
    targetVolumeAttributesClassName: Type.Optional(
      Type.String({
        description:
          'targetVolumeAttributesClassName is the name of the VolumeAttributesClass the PVC currently being reconciled',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ModifyVolumeStatus',
    description:
      'ModifyVolumeStatus represents the status object of ControllerModifyVolume operation',
  },
)

export type IoK8sApiCoreV1ModifyVolumeStatus = Static<typeof IoK8sApiCoreV1ModifyVolumeStatusSchema>

export const IoK8sApiCoreV1PersistentVolumeClaimStatusSchema = Type.Object(
  {
    accessModes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'accessModes contains the actual access modes the volume backing the PVC has. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1',
      }),
    ),
    allocatedResourceStatuses: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'allocatedResourceStatuses stores status of resource being resized for the given PVC. Key names follow standard Kubernetes label syntax. Valid values are either:\n\t* Un-prefixed keys:\n\t\t- storage - the capacity of the volume.\n\t* Custom resources must use implementation-defined prefixed names such as "example.com/my-custom-resource"\nApart from above values - keys that are unprefixed or have kubernetes.io prefix are considered reserved and hence may not be used.\n\nClaimResourceStatus can be in any of following states:\n\t- ControllerResizeInProgress:\n\t\tState set when resize controller starts resizing the volume in control-plane.\n\t- ControllerResizeFailed:\n\t\tState set when resize has failed in resize controller with a terminal error.\n\t- NodeResizePending:\n\t\tState set when resize controller has finished resizing the volume but further resizing of\n\t\tvolume is needed on the node.\n\t- NodeResizeInProgress:\n\t\tState set when kubelet starts resizing the volume.\n\t- NodeResizeFailed:\n\t\tState set when resizing has failed in kubelet with a terminal error. Transient errors don\'t set\n\t\tNodeResizeFailed.\nFor example: if expanding a PVC for more capacity - this field can be one of the following states:\n\t- pvc.status.allocatedResourceStatus[\'storage\'] = "ControllerResizeInProgress"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "ControllerResizeFailed"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizePending"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizeInProgress"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizeFailed"\nWhen this field is not set, it means that no resize operation is in progress for the given PVC.\n\nA controller that receives PVC update with previously unknown resourceName or ClaimResourceStatus should ignore the update for the purpose it was designed. For example - a controller that only is responsible for resizing capacity of the volume, should ignore PVC updates that change other valid resources associated with PVC.',
      }),
    ),
    allocatedResources: Type.Optional(
      Type.Record(Type.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'allocatedResources tracks the resources allocated to a PVC including its capacity. Key names follow standard Kubernetes label syntax. Valid values are either:\n\t* Un-prefixed keys:\n\t\t- storage - the capacity of the volume.\n\t* Custom resources must use implementation-defined prefixed names such as "example.com/my-custom-resource"\nApart from above values - keys that are unprefixed or have kubernetes.io prefix are considered reserved and hence may not be used.\n\nCapacity reported here may be larger than the actual capacity when a volume expansion operation is requested. For storage quota, the larger value from allocatedResources and PVC.spec.resources is used. If allocatedResources is not set, PVC.spec.resources alone is used for quota calculation. If a volume expansion capacity request is lowered, allocatedResources is only lowered if there are no expansion operations in progress and if the actual volume capacity is equal or lower than the requested capacity.\n\nA controller that receives PVC update with previously unknown resourceName should ignore the update for the purpose it was designed. For example - a controller that only is responsible for resizing capacity of the volume, should ignore PVC updates that change other valid resources associated with PVC.',
      }),
    ),
    capacity: Type.Optional(
      Type.Record(Type.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description: 'capacity represents the actual resources of the underlying volume.',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(IoK8sApiCoreV1PersistentVolumeClaimConditionSchema, {
        description:
          "conditions is the current Condition of persistent volume claim. If underlying persistent volume is being resized then the Condition will be set to 'Resizing'.",
      }),
    ),
    currentVolumeAttributesClassName: Type.Optional(
      Type.String({
        description:
          'currentVolumeAttributesClassName is the current name of the VolumeAttributesClass the PVC is using. When unset, there is no VolumeAttributeClass applied to this PersistentVolumeClaim',
      }),
    ),
    healthStatus: Type.Optional(IoK8sApiCoreV1VolumeHealthStatusSchema),
    modifyVolumeStatus: Type.Optional(IoK8sApiCoreV1ModifyVolumeStatusSchema),
    phase: Type.Optional(
      Type.String({ description: 'phase represents the current phase of PersistentVolumeClaim.' }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PersistentVolumeClaimStatus',
    description: 'PersistentVolumeClaimStatus is the current status of a persistent volume claim.',
  },
)

export type IoK8sApiCoreV1PersistentVolumeClaimStatus = Static<
  typeof IoK8sApiCoreV1PersistentVolumeClaimStatusSchema
>

export const IoK8sApiCoreV1PersistentVolumeClaimSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1PersistentVolumeClaimSpecSchema], {
        default: {},
        description:
          'spec defines the desired characteristics of a volume requested by a pod author. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1PersistentVolumeClaimStatusSchema], {
        default: {},
        description:
          'status represents the current information/status of a persistent volume claim. Read-only. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.PersistentVolumeClaim',
    description: "PersistentVolumeClaim is a user's request for and claim to a persistent volume",
  },
)

export type IoK8sApiCoreV1PersistentVolumeClaim = Static<
  typeof IoK8sApiCoreV1PersistentVolumeClaimSchema
>

export const IoK8sApiAppsV1StatefulSetSpecSchema = Type.Object(
  {
    minReadySeconds: Type.Optional(
      Type.Integer({
        description:
          'minReadySeconds is the minimum number of seconds for which a newly created pod should be ready without any of its container crashing for it to be considered available. Defaults to 0 (pod will be considered available as soon as it is ready)',
      }),
    ),
    ordinals: Type.Optional(IoK8sApiAppsV1StatefulSetOrdinalsSchema),
    persistentVolumeClaimRetentionPolicy: Type.Optional(
      IoK8sApiAppsV1StatefulSetPersistentVolumeClaimRetentionPolicySchema,
    ),
    podManagementPolicy: Type.Optional(
      Type.String({
        description:
          'podManagementPolicy controls how pods are created during initial scale up, when replacing pods on nodes, or when scaling down. The default policy is `OrderedReady`, where pods are created in increasing order (pod-0, then pod-1, etc) and the controller will wait until each pod is ready before continuing. When scaling down, the pods are removed in the opposite order. The alternative policy is `Parallel` which will create pods in parallel to match the desired scale without waiting, and on scale down will delete all pods at once.',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description:
          'replicas is the desired number of replicas of the given Template. These are replicas in the sense that they are instantiations of the same Template, but individual replicas also have a consistent identity. If unspecified, defaults to 1.',
      }),
    ),
    revisionHistoryLimit: Type.Optional(
      Type.Integer({
        description:
          "revisionHistoryLimit is the maximum number of revisions that will be maintained in the StatefulSet's revision history. The revision history consists of all revisions not represented by a currently applied StatefulSetSpec version. The default value is 10.",
      }),
    ),
    selector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema,
    serviceName: Type.Optional(
      Type.String({
        description:
          'serviceName is the name of the service that governs this StatefulSet. This service must exist before the StatefulSet, and is responsible for the network identity of the set. Pods get DNS/hostnames that follow the pattern: pod-specific-string.serviceName.default.svc.cluster.local where "pod-specific-string" is managed by the StatefulSet controller.',
        default: '',
      }),
    ),
    template: Type.Optional(
      Type.Intersect([IoK8sApiCoreV1PodTemplateSpecSchema], {
        default: {},
        description:
          'template is the object that describes the pod that will be created if insufficient replicas are detected. Each pod stamped out by the StatefulSet will fulfill this Template, but have a unique identity from the rest of the StatefulSet. Each pod will be named with the format <statefulsetname>-<podindex>. For example, a pod in a StatefulSet named "web" with index number "3" would be named "web-3". The only allowed template.spec.restartPolicy value is "Always".',
      }),
    ),
    updateStrategy: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1StatefulSetUpdateStrategySchema], {
        default: {},
        description:
          'updateStrategy indicates the StatefulSetUpdateStrategy that will be employed to update Pods in the StatefulSet when a revision is made to Template.',
      }),
    ),
    volumeClaimTemplates: Type.Optional(
      Type.Array(IoK8sApiCoreV1PersistentVolumeClaimSchema, {
        description:
          'volumeClaimTemplates is a list of claims that pods are allowed to reference. The StatefulSet controller is responsible for mapping network identities to claims in a way that maintains the identity of a pod. Every claim in this list must have at least one matching (by name) volumeMount in one container in the template. A claim in this list takes precedence over any volumes in the template, with the same name.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.StatefulSetSpec',
    description: 'A StatefulSetSpec is the specification of a StatefulSet.',
  },
)

export type IoK8sApiAppsV1StatefulSetSpec = Static<typeof IoK8sApiAppsV1StatefulSetSpecSchema>

export const IoK8sApiAppsV1StatefulSetConditionSchema = Type.Object(
  {
    lastTransitionTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: Type.Optional(
      Type.String({
        description: 'message is a human readable string indicating details about the transition.',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: "reason for the condition's last transition." }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'status of the condition, one of True, False, Unknown.',
        default: '',
      }),
    ),
    type: Type.Optional(
      Type.String({ description: 'type of statefulset condition.', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.StatefulSetCondition',
    description: 'StatefulSetCondition describes the state of a statefulset at a certain point.',
  },
)

export type IoK8sApiAppsV1StatefulSetCondition = Static<
  typeof IoK8sApiAppsV1StatefulSetConditionSchema
>

export const IoK8sApiAppsV1StatefulSetStatusSchema = Type.Object(
  {
    availableReplicas: Type.Optional(
      Type.Integer({
        description:
          'availableReplicas is the number of available non-terminating pods (ready for at least minReadySeconds) targeted by this StatefulSet.',
        default: 0,
      }),
    ),
    collisionCount: Type.Optional(
      Type.Integer({
        description:
          'collisionCount is the count of hash collisions for the StatefulSet. The StatefulSet controller uses this field as a collision avoidance mechanism when it needs to create the name for the newest ControllerRevision.',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(IoK8sApiAppsV1StatefulSetConditionSchema, {
        description:
          "conditions lists the latest available observations of a StatefulSet's current state.",
      }),
    ),
    currentReplicas: Type.Optional(
      Type.Integer({
        description:
          'currentReplicas is the number of Pods created by the StatefulSet controller from the StatefulSet version indicated by currentRevision.',
      }),
    ),
    currentRevision: Type.Optional(
      Type.String({
        description:
          'currentRevision, if not empty, indicates the version of the StatefulSet used to generate Pods in the sequence [0,currentReplicas).',
      }),
    ),
    observedGeneration: Type.Optional(
      Type.Integer({
        description:
          "observedGeneration is the most recent generation observed for this StatefulSet. It corresponds to the StatefulSet's generation, which is updated on mutation by the API Server.",
      }),
    ),
    readyReplicas: Type.Optional(
      Type.Integer({
        description:
          'readyReplicas is the number of pods created for this StatefulSet with a Ready Condition.',
      }),
    ),
    replicas: Type.Optional(
      Type.Integer({
        description: 'replicas is the number of Pods created by the StatefulSet controller.',
        default: 0,
      }),
    ),
    updateRevision: Type.Optional(
      Type.String({
        description:
          'updateRevision indicates the version of the StatefulSet used to generate Pods in the sequence [replicas-updatedReplicas,replicas)',
      }),
    ),
    updatedReplicas: Type.Optional(
      Type.Integer({
        description:
          'updatedReplicas is the number of Pods created by the StatefulSet controller from the StatefulSet version indicated by updateRevision.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.StatefulSetStatus',
    description: 'StatefulSetStatus represents the current state of a StatefulSet.',
  },
)

export type IoK8sApiAppsV1StatefulSetStatus = Static<typeof IoK8sApiAppsV1StatefulSetStatusSchema>

export const IoK8sApiAppsV1StatefulSetSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1StatefulSetSpecSchema], {
        default: {},
        description: 'spec defines the desired identities of pods in this set.',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiAppsV1StatefulSetStatusSchema], {
        default: {},
        description:
          'status is the current status of Pods in this StatefulSet. This data may be out of date by some window of time.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.StatefulSet',
    description:
      'StatefulSet represents a set of pods with consistent identities. Identities are defined as:\n  - Network: A single stable DNS and hostname.\n  - Storage: As many VolumeClaims as requested.\n\nThe StatefulSet guarantees that a given network identity will always map to the same storage identity.',
  },
)

export type IoK8sApiAppsV1StatefulSet = Static<typeof IoK8sApiAppsV1StatefulSetSchema>

export const IoK8sApiAppsV1StatefulSetListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiAppsV1StatefulSetSchema, {
      description: 'Items is the list of stateful sets.',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          "Standard list's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.apps.v1.StatefulSetList',
    description: 'StatefulSetList is a collection of StatefulSets.',
  },
)

export type IoK8sApiAppsV1StatefulSetList = Static<typeof IoK8sApiAppsV1StatefulSetListSchema>

export const IoK8sApiAutoscalingV1ScaleSpecSchema = Type.Object(
  {
    replicas: Type.Optional(
      Type.Integer({
        description: 'replicas is the desired number of instances for the scaled object.',
        default: 0,
      }),
    ),
  },
  {
    ref: 'io.k8s.api.autoscaling.v1.ScaleSpec',
    description: 'ScaleSpec describes the attributes of a scale subresource.',
  },
)

export type IoK8sApiAutoscalingV1ScaleSpec = Static<typeof IoK8sApiAutoscalingV1ScaleSpecSchema>

export const IoK8sApiAutoscalingV1ScaleStatusSchema = Type.Object(
  {
    replicas: Type.Optional(
      Type.Integer({
        description: 'replicas is the actual number of observed instances of the scaled object.',
        default: 0,
      }),
    ),
    selector: Type.Optional(
      Type.String({
        description:
          'selector is the label query over pods that should match the replicas count. This is same as the label selector but in the string format to avoid introspection by clients. The string will be in the same format as the query-param syntax. More info about label selectors: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.autoscaling.v1.ScaleStatus',
    description: 'ScaleStatus represents the current status of a scale subresource.',
  },
)

export type IoK8sApiAutoscalingV1ScaleStatus = Static<typeof IoK8sApiAutoscalingV1ScaleStatusSchema>

export const IoK8sApiAutoscalingV1ScaleSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema], {
        default: {},
        description:
          'metadata is the standard object metadata; More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata.',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiAutoscalingV1ScaleSpecSchema], {
        default: {},
        description:
          'spec defines the behavior of the scale. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status.',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiAutoscalingV1ScaleStatusSchema], {
        default: {},
        description:
          'status is the current status of the scale. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status. Read-only.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.autoscaling.v1.Scale',
    description: 'Scale represents a scaling request for a resource.',
  },
)

export type IoK8sApiAutoscalingV1Scale = Static<typeof IoK8sApiAutoscalingV1ScaleSchema>

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "categories is a list of the grouped resources this resource belongs to (e.g. 'all')",
      }),
    ),
    group: Type.Optional(
      Type.String({
        description:
          'group is the preferred group of the resource.  Empty implies the group of the containing resource list. For subresources, this may have a different value, for example: Scale".',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          "kind is the kind for the resource (e.g. 'Foo' is the kind for a resource 'foo')",
        default: '',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'name is the plural name of the resource.', default: '' }),
    ),
    namespaced: Type.Optional(
      Type.Boolean({
        description: 'namespaced indicates if a resource is namespaced or not.',
        default: false,
      }),
    ),
    shortNames: Type.Optional(
      Type.Array(Type.String(), {
        description: 'shortNames is a list of suggested short names of the resource.',
      }),
    ),
    singularName: Type.Optional(
      Type.String({
        description:
          'singularName is the singular name of the resource.  This allows clients to handle plural and singular opaquely. The singularName is more correct for reporting status on a single item and both singular and plural are allowed from the kubectl CLI interface.',
        default: '',
      }),
    ),
    storageVersionHash: Type.Optional(
      Type.String({
        description:
          'The hash value of the storage version, the version this resource is converted to when written to the data store. Value must be treated as opaque by clients. Only equality comparison on the value is valid. This is an alpha feature and may change or be removed in the future. The field is populated by the apiserver only if the StorageVersionHash feature gate is enabled. This field will remain optional even if it graduates.',
      }),
    ),
    verbs: Type.Array(Type.String(), {
      description:
        'verbs is a list of supported kube verbs (this includes get, list, watch, create, update, patch, delete, deletecollection, and proxy)',
    }),
    version: Type.Optional(
      Type.String({
        description:
          'version is the preferred version of the resource.  Empty implies the version of the containing resource list For subresources, this may have a different value, for example: v1 (while inside a v1beta1 version of the core resource\'s group)".',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.APIResource',
    description: 'APIResource specifies the name of a resource and whether it is namespaced.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1APIResource = Static<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    groupVersion: Type.Optional(
      Type.String({
        description: 'groupVersion is the group and version this APIResourceList is for.',
        default: '',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    resources: Type.Array(IoK8sApimachineryPkgApisMetaV1APIResourceSchema, {
      description: 'resources contains the name of the resources and if they are namespaced.',
    }),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.APIResourceList',
    description:
      'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1APIResourceList = Static<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema
>

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = Type.Object(
  {
    resourceVersion: Type.Optional(
      Type.String({ description: 'Specifies the target ResourceVersion' }),
    ),
    uid: Type.Optional(Type.String({ description: 'Specifies the target UID.' })),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Preconditions',
    description:
      'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1Preconditions = Static<
  typeof IoK8sApimachineryPkgApisMetaV1PreconditionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    dryRun: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
      }),
    ),
    gracePeriodSeconds: Type.Optional(
      Type.Integer({
        description:
          'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
      }),
    ),
    ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
      Type.Boolean({
        description:
          'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    orphanDependents: Type.Optional(
      Type.Boolean({
        description:
          'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
      }),
    ),
    preconditions: Type.Optional(IoK8sApimachineryPkgApisMetaV1PreconditionsSchema),
    propagationPolicy: Type.Optional(
      Type.String({
        description:
          "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.DeleteOptions',
    description: 'DeleteOptions may be provided when deleting an API object.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1DeleteOptions = Static<
  typeof IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = Type.Object(
  {},
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Patch',
    description:
      'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1Patch = Static<
  typeof IoK8sApimachineryPkgApisMetaV1PatchSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = Type.Object(
  {
    field: Type.Optional(
      Type.String({
        description:
          'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.StatusCause',
    description:
      'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1StatusCause = Static<
  typeof IoK8sApimachineryPkgApisMetaV1StatusCauseSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = Type.Object(
  {
    causes: Type.Optional(
      Type.Array(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema, {
        description:
          'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
      }),
    ),
    group: Type.Optional(
      Type.String({
        description: 'The group attribute of the resource associated with the status StatusReason.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
      }),
    ),
    retryAfterSeconds: Type.Optional(
      Type.Integer({
        description:
          'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.StatusDetails',
    description:
      'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1StatusDetails = Static<
  typeof IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    code: Type.Optional(
      Type.Integer({ description: 'Suggested HTTP return code for this status, 0 if not set.' }),
    ),
    details: Type.Optional(IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'A human-readable description of the status of this operation.' }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], {
        default: {},
        description:
          'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Status',
    description: "Status is a return value for calls that don't return other objects.",
  },
)

export type IoK8sApimachineryPkgApisMetaV1Status = Static<
  typeof IoK8sApimachineryPkgApisMetaV1StatusSchema
>

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = Type.Object(
  {
    object: IoK8sApimachineryPkgRuntimeRawExtensionSchema,
    type: Type.Optional(Type.String({ default: '' })),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.WatchEvent',
    description: 'Event represents a single event to a watched resource.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1WatchEvent = Static<
  typeof IoK8sApimachineryPkgApisMetaV1WatchEventSchema
>

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}
