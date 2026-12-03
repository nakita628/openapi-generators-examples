import { t } from 'elysia'

export const IoK8sApiAuthenticationV1BoundObjectReferenceSchema = t.Object(
  {
    apiVersion: t.Optional(t.String({ description: 'apiVersion is API version of the referent.' })),
    kind: t.Optional(
      t.String({
        description:
          "kind of the referent. Valid kinds are 'Pod', 'Secret', 'Node', 'ValidatingWebhookConfiguration', and 'MutatingWebhookConfiguration'.",
      }),
    ),
    name: t.Optional(t.String({ description: 'name of the referent.' })),
    uid: t.Optional(t.String({ description: 'uid of the referent.' })),
  },
  { description: 'BoundObjectReference is a reference to an object that a token is bound to.' },
)

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = t.Date({
  description:
    'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
})

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = t.Object(
  {},
  {
    description:
      "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
  },
)

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.',
      }),
    ),
    fieldsType: t.Optional(
      t.String({
        description:
          'FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"',
      }),
    ),
    fieldsV1: t.Optional(IoK8sApimachineryPkgApisMetaV1FieldsV1Schema),
    manager: t.Optional(
      t.String({ description: 'Manager is an identifier of the workflow managing these fields.' }),
    ),
    operation: t.Optional(
      t.String({
        description:
          "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.",
      }),
    ),
    subresource: t.Optional(
      t.String({
        description:
          'Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource.',
      }),
    ),
    time: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
  },
  {
    description:
      'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = t.Object(
  {
    apiVersion: t.String({ description: 'API version of the referent.', default: '' }),
    blockOwnerDeletion: t.Optional(
      t.Boolean({
        description:
          'If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.',
      }),
    ),
    controller: t.Optional(
      t.Boolean({ description: 'If true, this reference points to the managing controller.' }),
    ),
    kind: t.String({
      description:
        'Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      default: '',
    }),
    name: t.String({
      description:
        'Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
      default: '',
    }),
    uid: t.String({
      description:
        'UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      default: '',
    }),
  },
  {
    description:
      'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations',
      }),
    ),
    creationTimestamp: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    deletionGracePeriodSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.',
      }),
    ),
    deletionTimestamp: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    finalizers: t.Optional(
      t.Array(t.String(), {
        description:
          'Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.',
      }),
    ),
    generateName: t.Optional(
      t.String({
        description:
          'GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency',
      }),
    ),
    generation: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels',
      }),
    ),
    managedFields: t.Optional(
      t.Array(IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema, {
        description:
          "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
      }),
    ),
    namespace: t.Optional(
      t.String({
        description:
          'Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces',
      }),
    ),
    ownerReferences: t.Optional(
      t.Array(IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema, {
        description:
          'List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.',
      }),
    ),
    resourceVersion: t.Optional(
      t.String({
        description:
          'An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
      }),
    ),
    selfLink: t.Optional(
      t.String({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      }),
    ),
  },
  {
    description:
      'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
  },
)

export const IoK8sApiAuthenticationV1TokenRequestSpecSchema = t.Object(
  {
    attestations: t.Optional(
      t.Record(t.String(), t.Array(t.String()), {
        description:
          'attestations is a map of well-known keys to string-slice values. The values for each key have a specific semantic meaning, which is documented on the key definition. Requesters of tokens may ask the Kubernetes API Server to attest to certain claims. The API Server may perform authorization checks depending on the key of this map.',
      }),
    ),
    audiences: t.Optional(
      t.Array(t.String(), {
        description:
          'audiences are the intendend audiences of the token. A recipient of a token must identify themself with an identifier in the list of audiences of the token, and otherwise should reject the token. A token issued for multiple audiences may be used to authenticate against any of the audiences listed but implies a high degree of trust between the target audiences.',
      }),
    ),
    boundObjectRef: t.Optional(IoK8sApiAuthenticationV1BoundObjectReferenceSchema),
    expirationSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "expirationSeconds is the requested duration of validity of the request. The token issuer may return a token with a different validity duration so a client needs to check the 'expiration' field in a response.",
      }),
    ),
  },
  { description: 'TokenRequestSpec contains client provided parameters of a token request.' },
)

export const IoK8sApiAuthenticationV1TokenRequestStatusSchema = t.Object(
  {
    expirationTimestamp: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    token: t.Optional(t.String({ description: 'token is the opaque bearer token.', default: '' })),
  },
  { description: 'TokenRequestStatus is the result of a token request.' },
)

export const IoK8sApiAuthenticationV1TokenRequestSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiAuthenticationV1TokenRequestSpecSchema),
    status: t.Optional(IoK8sApiAuthenticationV1TokenRequestStatusSchema),
  },
  { description: 'TokenRequest requests a token for a given service account.' },
)

export const IoK8sApiAutoscalingV1ScaleSpecSchema = t.Object(
  {
    replicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'replicas is the desired number of instances for the scaled object.',
        default: 0,
      }),
    ),
  },
  { description: 'ScaleSpec describes the attributes of a scale subresource.' },
)

export const IoK8sApiAutoscalingV1ScaleStatusSchema = t.Object(
  {
    replicas: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'replicas is the actual number of observed instances of the scaled object.',
      default: 0,
    }),
    selector: t.Optional(
      t.String({
        description:
          'selector is the label query over pods that should match the replicas count. This is same as the label selector but in the string format to avoid introspection by clients. The string will be in the same format as the query-param syntax. More info about label selectors: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/',
      }),
    ),
  },
  { description: 'ScaleStatus represents the current status of a scale subresource.' },
)

export const IoK8sApiAutoscalingV1ScaleSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiAutoscalingV1ScaleSpecSchema),
    status: t.Optional(IoK8sApiAutoscalingV1ScaleStatusSchema),
  },
  { description: 'Scale represents a scaling request for a resource.' },
)

export const IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      }),
    ),
    partition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly value true will force the readOnly setting in VolumeMounts. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      }),
    ),
    volumeID: t.String({
      description:
        'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume). More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
      default: '',
    }),
  },
  {
    description:
      'Represents a Persistent Disk resource in AWS.\n\nAn AWS EBS disk must exist before mounting to a container. The disk must also be in the same AWS zone as the kubelet. An AWS EBS disk can only be mounted as read/write once. AWS EBS volumes support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1NodeSelectorRequirementSchema = t.Object(
  {
    key: t.String({
      description: 'key is the label key that the selector applies to.',
      default: '',
    }),
    operator: t.String({
      description:
        "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
      default: '',
    }),
    values: t.Optional(
      t.Array(t.String(), {
        description:
          'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. If the operator is Gt or Lt, the values array must have a single element, which will be interpreted as an integer. This array is replaced during a strategic merge patch.',
      }),
    ),
  },
  {
    description:
      'A node selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
  },
)

export const IoK8sApiCoreV1NodeSelectorTermSchema = t.Object(
  {
    matchExpressions: t.Optional(
      t.Array(IoK8sApiCoreV1NodeSelectorRequirementSchema, {
        description: "matchExpressions is a list of node selector requirements by node's labels.",
      }),
    ),
    matchFields: t.Optional(
      t.Array(IoK8sApiCoreV1NodeSelectorRequirementSchema, {
        description: "matchFields is a list of node selector requirements by node's fields.",
      }),
    ),
  },
  {
    description:
      'A null or empty node selector term matches no objects. The requirements of them are ANDed. The TopologySelectorTerm type implements a subset of the NodeSelectorTerm.',
  },
)

export const IoK8sApiCoreV1PreferredSchedulingTermSchema = t.Object(
  {
    preference: IoK8sApiCoreV1NodeSelectorTermSchema,
    weight: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'weight is the weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.',
      default: 0,
    }),
  },
  {
    description:
      "An empty preferred scheduling term matches all objects with implicit weight 0 (i.e. it's a no-op). A null preferred scheduling term matches no objects (i.e. is also a no-op).",
  },
)

export const IoK8sApiCoreV1NodeSelectorSchema = t.Object(
  {
    nodeSelectorTerms: t.Array(IoK8sApiCoreV1NodeSelectorTermSchema, {
      description:
        'nodeSelectorTerms is a list of node selector terms. The terms are ORed. Required. A list of node selector terms. The terms are ORed.',
    }),
  },
  {
    description:
      'A node selector represents the union of the results of one or more label queries over a set of nodes; that is, it represents the OR of the selectors represented by the node selector terms.',
  },
)

export const IoK8sApiCoreV1NodeAffinitySchema = t.Object(
  {
    preferredDuringSchedulingIgnoredDuringExecution: t.Optional(
      t.Array(IoK8sApiCoreV1PreferredSchedulingTermSchema, {
        description:
          'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling affinity expressions, etc.), compute a sum by iterating through the elements of this field and adding "weight" to the sum if the node matches the corresponding matchExpressions; the node(s) with the highest sum are the most preferred.',
      }),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: t.Optional(IoK8sApiCoreV1NodeSelectorSchema),
  },
  { description: 'Node affinity is a group of node affinity scheduling rules.' },
)

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = t.Object(
  {
    key: t.String({
      description: 'key is the label key that the selector applies to.',
      default: '',
    }),
    operator: t.String({
      description:
        "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
      default: '',
    }),
    values: t.Optional(
      t.Array(t.String(), {
        description:
          'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
      }),
    ),
  },
  {
    description:
      'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema = t.Object(
  {
    matchExpressions: t.Optional(
      t.Array(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema, {
        description:
          'matchExpressions is a list of label selector requirements. The requirements are ANDed.',
      }),
    ),
    matchLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
      }),
    ),
  },
  {
    description:
      'A label selector is a label query over a set of resources. The result of matchLabels and matchExpressions are ANDed. An empty label selector matches all objects. A null label selector matches no objects.',
  },
)

export const IoK8sApiCoreV1PodAffinityTermSchema = t.Object(
  {
    labelSelector: t.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    matchLabelKeys: t.Optional(
      t.Array(t.String(), {
        description:
          "matchLabelKeys is a set of pod label keys to select which pods will be taken into consideration. The keys are used to lookup values from the incoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)` to select the group of existing pods which pods will be taken into consideration for the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming pod labels will be ignored. The default value is empty. The same key is forbidden to exist in both matchLabelKeys and labelSelector. Also, matchLabelKeys cannot be set when labelSelector isn't set.",
      }),
    ),
    mismatchLabelKeys: t.Optional(
      t.Array(t.String(), {
        description:
          "mismatchLabelKeys is a set of pod label keys to select which pods will be taken into consideration. The keys are used to lookup values from the incoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)` to select the group of existing pods which pods will be taken into consideration for the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming pod labels will be ignored. The default value is empty. The same key is forbidden to exist in both mismatchLabelKeys and labelSelector. Also, mismatchLabelKeys cannot be set when labelSelector isn't set.",
      }),
    ),
    namespaceSelector: t.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    namespaces: t.Optional(
      t.Array(t.String(), {
        description:
          'namespaces specifies a static list of namespace names that the term applies to. The term is applied to the union of the namespaces listed in this field and the ones selected by namespaceSelector. null or empty namespaces list and null namespaceSelector means "this pod\'s namespace".',
      }),
    ),
    topologyKey: t.String({
      description:
        'topologyKey is the key of the node label that the system uses to denote such a topology domain. This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching the labelSelector in the specified namespaces, where co-located is defined as running on a node whose value of the label with key topologyKey matches that of any node on which any of the selected pods is running. Empty topologyKey is not allowed.',
      default: '',
    }),
  },
  {
    description:
      'Defines a set of pods (namely those matching the labelSelector relative to the given namespace(s)) that this pod should be co-located (affinity) or not co-located (anti-affinity) with, where co-located is defined as running on a node whose value of the label with key <topologyKey> matches that of any node on which a pod of the set of pods is running',
  },
)

export const IoK8sApiCoreV1WeightedPodAffinityTermSchema = t.Object(
  {
    podAffinityTerm: IoK8sApiCoreV1PodAffinityTermSchema,
    weight: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'weight associated with matching the corresponding podAffinityTerm, in the range 1-100.',
      default: 0,
    }),
  },
  {
    description:
      'The weights of all of the matched WeightedPodAffinityTerm fields are added per-node to find the most preferred node(s)',
  },
)

export const IoK8sApiCoreV1PodAffinitySchema = t.Object(
  {
    preferredDuringSchedulingIgnoredDuringExecution: t.Optional(
      t.Array(IoK8sApiCoreV1WeightedPodAffinityTermSchema, {
        description:
          'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling affinity expressions, etc.), compute a sum by iterating through the elements of this field and adding "weight" to the sum if the node has pods which matches the corresponding podAffinityTerm; the node(s) with the highest sum are the most preferred.',
      }),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: t.Optional(
      t.Array(IoK8sApiCoreV1PodAffinityTermSchema, {
        description:
          'requiredDuringSchedulingIgnoredDuringExecution specifies that if the affinity requirements specified by this field are not met at scheduling time, the pod will not be scheduled onto the node. If the affinity requirements specified by this field cease to be met at some point during pod execution (e.g. due to a pod label update), the system may or may not try to eventually evict the pod from its node. When there are multiple elements, the lists of nodes corresponding to each podAffinityTerm are intersected, i.e. all terms must be satisfied.',
      }),
    ),
  },
  { description: 'Pod affinity is a group of inter pod affinity scheduling rules.' },
)

export const IoK8sApiCoreV1PodAntiAffinitySchema = t.Object(
  {
    preferredDuringSchedulingIgnoredDuringExecution: t.Optional(
      t.Array(IoK8sApiCoreV1WeightedPodAffinityTermSchema, {
        description:
          'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the anti-affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling anti-affinity expressions, etc.), compute a sum by iterating through the elements of this field and subtracting "weight" from the sum if the node has pods which matches the corresponding podAffinityTerm; the node(s) with the highest sum are the most preferred.',
      }),
    ),
    requiredDuringSchedulingIgnoredDuringExecution: t.Optional(
      t.Array(IoK8sApiCoreV1PodAffinityTermSchema, {
        description:
          'requiredDuringSchedulingIgnoredDuringExecution specifies that if the anti-affinity requirements specified by this field are not met at scheduling time, the pod will not be scheduled onto the node. If the anti-affinity requirements specified by this field cease to be met at some point during pod execution (e.g. due to a pod label update), the system may or may not try to eventually evict the pod from its node. When there are multiple elements, the lists of nodes corresponding to each podAffinityTerm are intersected, i.e. all terms must be satisfied.',
      }),
    ),
  },
  { description: 'Pod anti affinity is a group of inter pod anti affinity scheduling rules.' },
)

export const IoK8sApiCoreV1AffinitySchema = t.Object(
  {
    nodeAffinity: t.Optional(IoK8sApiCoreV1NodeAffinitySchema),
    podAffinity: t.Optional(IoK8sApiCoreV1PodAffinitySchema),
    podAntiAffinity: t.Optional(IoK8sApiCoreV1PodAntiAffinitySchema),
  },
  { description: 'Affinity is a group of affinity scheduling rules.' },
)

export const IoK8sApiCoreV1AppArmorProfileSchema = t.Object(
  {
    localhostProfile: t.Optional(
      t.String({
        description:
          'localhostProfile indicates a profile loaded on the node that should be used. The profile must be preconfigured on the node to work. Must match the loaded name of the profile. Must be set if and only if type is "Localhost".',
      }),
    ),
    type: t.String({
      description:
        "type indicates which kind of AppArmor profile will be applied. Valid options are:\n  Localhost - a profile pre-loaded on the node.\n  RuntimeDefault - the container runtime's default profile.\n  Unconfined - no AppArmor enforcement.",
      default: '',
    }),
  },
  { description: "AppArmorProfile defines a pod or container's AppArmor settings." },
)

export const IoK8sApiCoreV1AttachedVolumeSchema = t.Object(
  {
    devicePath: t.String({
      description:
        'devicePath represents the path where the attached volume is available on the node. On Linux nodes, this is the host block-device node (e.g. /dev/xvdX) that the kubelet uses to mount and format the volume. On Windows nodes there is no /dev device tree, so this carries the CSI VolumeID (the attach identity reported by the CSI driver) instead of a device path.',
      default: '',
    }),
    name: t.String({ description: 'name of the attached volume', default: '' }),
  },
  { description: 'AttachedVolume describes a volume attached to a node' },
)

export const IoK8sApiCoreV1AzureDiskVolumeSourceSchema = t.Object(
  {
    cachingMode: t.Optional(
      t.String({
        description: 'cachingMode is the Host Caching mode: None, Read Only, Read Write.',
        default: 'ReadWrite',
      }),
    ),
    diskName: t.String({
      description: 'diskName is the Name of the data disk in the blob storage',
      default: '',
    }),
    diskURI: t.String({
      description: 'diskURI is the URI of data disk in the blob storage',
      default: '',
    }),
    fsType: t.Optional(
      t.String({
        description:
          'fsType is Filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
        default: 'ext4',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared',
        default: 'Shared',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
        default: false,
      }),
    ),
  },
  {
    description:
      'AzureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.',
  },
)

export const IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema = t.Object(
  {
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretName: t.String({
      description:
        'secretName is the name of secret that contains Azure Storage Account Name and Key',
      default: '',
    }),
    secretNamespace: t.Optional(
      t.String({
        description:
          'secretNamespace is the namespace of the secret that contains Azure Storage Account Name and Key default is the same as the Pod',
      }),
    ),
    shareName: t.String({ description: 'shareName is the azure Share Name', default: '' }),
  },
  {
    description:
      'AzureFile represents an Azure File Service mount on the host and bind mount to the pod.',
  },
)

export const IoK8sApiCoreV1AzureFileVolumeSourceSchema = t.Object(
  {
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretName: t.String({
      description:
        'secretName is the  name of secret that contains Azure Storage Account Name and Key',
      default: '',
    }),
    shareName: t.String({ description: 'shareName is the azure share Name', default: '' }),
  },
  {
    description:
      'AzureFile represents an Azure File Service mount on the host and bind mount to the pod.',
  },
)

export const IoK8sApiCoreV1ObjectReferenceSchema = t.Object(
  {
    apiVersion: t.Optional(t.String({ description: 'apiVersion is API version of the referent.' })),
    fieldPath: t.Optional(
      t.String({
        description:
          'fieldPath if referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      }),
    ),
    namespace: t.Optional(
      t.String({
        description:
          'namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/',
      }),
    ),
    resourceVersion: t.Optional(
      t.String({
        description:
          'resourceVersion is the specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'uid of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids',
      }),
    ),
  },
  {
    description:
      'ObjectReference contains enough information to let you inspect or modify the referred object.',
  },
)

export const IoK8sApiCoreV1BindingSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    target: IoK8sApiCoreV1ObjectReferenceSchema,
  },
  { description: 'Binding assigns a pod to a node.' },
)

export const IoK8sApiCoreV1SecretReferenceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description: 'name is unique within a namespace to reference a secret resource.',
      }),
    ),
    namespace: t.Optional(
      t.String({
        description: 'namespace defines the space within which the secret name must be unique.',
      }),
    ),
  },
  {
    description:
      'SecretReference represents a Secret Reference. It has enough information to retrieve secret in any namespace',
  },
)

export const IoK8sApiCoreV1CSIPersistentVolumeSourceSchema = t.Object(
  {
    controllerExpandSecretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    controllerPublishSecretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    driver: t.String({
      description: 'driver is the name of the driver to use for this volume. Required.',
      default: '',
    }),
    fsType: t.Optional(
      t.String({
        description:
          'fsType to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs".',
      }),
    ),
    nodeExpandSecretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    nodePublishSecretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    nodeStageSecretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly value to pass to ControllerPublishVolumeRequest. Defaults to false (read/write).',
      }),
    ),
    volumeAttributes: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'volumeAttributes of the volume to publish.',
      }),
    ),
    volumeHandle: t.String({
      description:
        'volumeHandle is the unique volume name returned by the CSI volume plugin’s CreateVolume to refer to the volume on all subsequent calls. Required.',
      default: '',
    }),
  },
  { description: 'Represents storage that is managed by an external CSI volume driver' },
)

export const IoK8sApiCoreV1LocalObjectReferenceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
  },
  {
    description:
      'LocalObjectReference contains enough information to let you locate the referenced object inside the same namespace.',
  },
)

export const IoK8sApiCoreV1CSIVolumeSourceSchema = t.Object(
  {
    driver: t.String({
      description:
        'driver is the name of the CSI driver that handles this volume. Consult with your admin for the correct name as registered in the cluster.',
      default: '',
    }),
    fsType: t.Optional(
      t.String({
        description:
          'fsType to mount. Ex. "ext4", "xfs", "ntfs". If not provided, the empty value is passed to the associated CSI driver which will determine the default filesystem to apply.',
      }),
    ),
    nodePublishSecretRef: t.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly specifies a read-only configuration for the volume. Defaults to false (read/write).',
      }),
    ),
    volumeAttributes: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "volumeAttributes stores driver-specific properties that are passed to the CSI driver. Consult your driver's documentation for supported values.",
      }),
    ),
  },
  {
    description:
      'Represents a source location of a volume to mount, managed by an external CSI driver',
  },
)

export const IoK8sApiCoreV1CapabilitiesSchema = t.Object(
  {
    add: t.Optional(
      t.Array(t.String(), { description: 'add lists the capabilities to add to the container.' }),
    ),
    drop: t.Optional(
      t.Array(t.String(), {
        description: 'drop lists the capabilities to remove from the container.',
      }),
    ),
  },
  { description: 'Adds and removes POSIX capabilities from running containers.' },
)

export const IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema = t.Object(
  {
    monitors: t.Array(t.String(), {
      description:
        'monitors is Required: Monitors is a collection of Ceph monitors More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
    }),
    path: t.Optional(
      t.String({
        description:
          'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
    secretFile: t.Optional(
      t.String({
        description:
          'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    user: t.Optional(
      t.String({
        description:
          'user is Optional: User is the rados user name, default is admin More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
  },
  {
    description:
      'Represents a Ceph Filesystem mount that lasts the lifetime of a pod Cephfs volumes do not support ownership management or SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1CephFSVolumeSourceSchema = t.Object(
  {
    monitors: t.Array(t.String(), {
      description:
        'monitors is Required: Monitors is a collection of Ceph monitors More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
    }),
    path: t.Optional(
      t.String({
        description:
          'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
    secretFile: t.Optional(
      t.String({
        description:
          'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    user: t.Optional(
      t.String({
        description:
          'user is optional: User is the rados user name, default is admin More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
      }),
    ),
  },
  {
    description:
      'Represents a Ceph Filesystem mount that lasts the lifetime of a pod Cephfs volumes do not support ownership management or SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1CgroupOptionsSchema = t.Object(
  {
    mountMode: t.Optional(
      t.String({
        description:
          'mountMode controls how the cgroup filesystem is mounted in the container. Valid values are "ReadOnly" and "ReadWrite". If not specified, the container runtime\'s default mount mode is used. The kubelet refuses to create a container with an unrecognized value. "ReadOnly" cannot be set when the container\'s privileged field is true. "ReadWrite" cannot be set when spec.hostNetwork is true and spec.hostUsers is false.',
      }),
    ),
  },
  { description: 'CgroupOptions defines options for cgroup filesystem access.' },
)

export const IoK8sApiCoreV1CinderPersistentVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType Filesystem type to mount. Must be a filesystem type supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    volumeID: t.String({
      description:
        'volumeID used to identify the volume in cinder. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      default: '',
    }),
  },
  {
    description:
      'Represents a cinder volume resource in Openstack. A Cinder volume must exist before mounting to a container. The volume must also be in the same region as the kubelet. Cinder volumes support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1CinderVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    volumeID: t.String({
      description:
        'volumeID used to identify the volume in cinder. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
      default: '',
    }),
  },
  {
    description:
      'Represents a cinder volume resource in Openstack. A Cinder volume must exist before mounting to a container. The volume must also be in the same region as the kubelet. Cinder volumes support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1ClientIPConfigSchema = t.Object(
  {
    timeoutSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'timeoutSeconds specifies the seconds of ClientIP type session sticky time. The value must be >0 && <=86400(for 1 day) if ServiceAffinity == "ClientIP". Default value is 10800(for 3 hours).',
      }),
    ),
  },
  {
    description:
      'ClientIPConfig represents the configurations of Client IP based session affinity.',
  },
)

export const IoK8sApiCoreV1ClusterTrustBundleProjectionSchema = t.Object(
  {
    labelSelector: t.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    name: t.Optional(
      t.String({
        description:
          'name selects a single ClusterTrustBundle by object name.  Mutually-exclusive with signerName and labelSelector.',
      }),
    ),
    optional: t.Optional(
      t.Boolean({
        description:
          "optional indicates that if true, don't block pod startup if the referenced ClusterTrustBundle(s) aren't available.  If using name, then the named ClusterTrustBundle is allowed not to exist.  If using signerName, then the combination of signerName and labelSelector is allowed to match zero ClusterTrustBundles.",
      }),
    ),
    path: t.String({
      description: 'path is the relative path from the volume root to write the bundle.',
      default: '',
    }),
    signerName: t.Optional(
      t.String({
        description:
          'signerName selects all ClusterTrustBundles that match this signer name. Mutually-exclusive with name.  The contents of all selected ClusterTrustBundles will be unified and deduplicated.',
      }),
    ),
    user: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
  },
  {
    description:
      'ClusterTrustBundleProjection describes how to select a set of ClusterTrustBundle objects and project their contents into the pod filesystem.',
  },
)

export const IoK8sApiCoreV1ComponentConditionSchema = t.Object(
  {
    error: t.Optional(
      t.String({
        description:
          'error is the condition error code for a component. For example, a health check error code.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'message about the condition for a component. For example, information about a health check.',
      }),
    ),
    status: t.String({
      description:
        'status of the condition for a component. Valid values for "Healthy": "True", "False", or "Unknown".',
      default: '',
    }),
    type: t.String({
      description: 'type of condition for a component. Valid value: "Healthy"',
      default: '',
    }),
  },
  { description: 'Information about the condition of a component.' },
)

export const IoK8sApiCoreV1ComponentStatusSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    conditions: t.Optional(
      t.Array(IoK8sApiCoreV1ComponentConditionSchema, {
        description: 'List of component conditions observed',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
  },
  { description: 'ComponentStatus (and ComponentStatusList) holds the cluster validation info.' },
)

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = t.Object(
  {
    selector: t.String({
      description:
        'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
      default: '',
    }),
  },
  {
    description:
      'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = t.Object(
  {
    continue: t.Optional(
      t.String({
        description:
          'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
      }),
    ),
    remainingItemCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
      }),
    ),
    resourceVersion: t.Optional(
      t.String({
        description:
          "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
      }),
    ),
    selfLink: t.Optional(
      t.String({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
      }),
    ),
    shardInfo: t.Optional(IoK8sApimachineryPkgApisMetaV1ShardInfoSchema),
  },
  {
    description:
      'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
  },
)

export const IoK8sApiCoreV1ComponentStatusListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1ComponentStatusSchema, {
      description: 'List of ComponentStatus objects.',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  {
    description:
      'Status of all the conditions for the component as a list of ComponentStatus objects.',
  },
)

export const IoK8sApiCoreV1ConfigMapSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    binaryData: t.Optional(
      t.Record(t.String(), t.String({ format: 'byte' }), {
        description:
          "binaryData contains the binary data. Each key must consist of alphanumeric characters, '-', '_' or '.'. BinaryData can contain byte sequences that are not in the UTF-8 range. The keys stored in BinaryData must not overlap with the ones in the Data field, this is enforced during validation process. Using this field will require 1.10+ apiserver and kubelet. Note: BinaryData keys are not currently propagated to container env vars via ConfigMapKeyRef or ConfigMapRef env sources; only Data keys are used.",
      }),
    ),
    data: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "data contains the configuration data. Each key must consist of alphanumeric characters, '-', '_' or '.'. Values with non-UTF-8 byte sequences must use the BinaryData field. The keys stored in Data must not overlap with the keys in the BinaryData field, this is enforced during validation process.",
      }),
    ),
    immutable: t.Optional(
      t.Boolean({
        description:
          'immutable if set to true, ensures that data stored in the ConfigMap cannot be updated (only object metadata can be modified). If not set to true, the field can be modified at any time. Defaulted to nil.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
  },
  { description: 'ConfigMap holds configuration data for pods to consume.' },
)

export const IoK8sApiCoreV1ConfigMapEnvSourceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: t.Optional(
      t.Boolean({ description: 'optional specifies whether the ConfigMap must be defined' }),
    ),
  },
  {
    description:
      "ConfigMapEnvSource selects a ConfigMap to populate the environment variables with.\n\nThe contents of the target ConfigMap's Data field will represent the key-value pairs as environment variables. Keys in the BinaryData field are not currently propagated to container env vars.",
  },
)

export const IoK8sApiCoreV1ConfigMapKeySelectorSchema = t.Object(
  {
    key: t.String({
      description:
        "key is the key to select from the ConfigMap's Data field. Keys in the BinaryData field are not currently propagated to container env vars.",
      default: '',
    }),
    name: t.Optional(
      t.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: t.Optional(
      t.Boolean({
        description: 'optional specifies whether the ConfigMap or its key must be defined',
      }),
    ),
  },
  { description: 'Selects a key from a ConfigMap.' },
)

export const IoK8sApiCoreV1ConfigMapListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1ConfigMapSchema, {
      description: 'Items is the list of ConfigMaps.',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'ConfigMapList is a resource containing a list of ConfigMap objects.' },
)

export const IoK8sApiCoreV1ConfigMapNodeConfigSourceSchema = t.Object(
  {
    kubeletConfigKey: t.String({
      description:
        'kubeletConfigKey declares which key of the referenced ConfigMap corresponds to the KubeletConfiguration structure This field is required in all cases.',
      default: '',
    }),
    name: t.String({
      description:
        'name is the metadata.name of the referenced ConfigMap. This field is required in all cases.',
      default: '',
    }),
    namespace: t.String({
      description:
        'namespace is the metadata.namespace of the referenced ConfigMap. This field is required in all cases.',
      default: '',
    }),
    resourceVersion: t.Optional(
      t.String({
        description:
          'resourceVersion is the metadata.ResourceVersion of the referenced ConfigMap. This field is forbidden in Node.Spec, and required in Node.Status.',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'uid is the metadata.UID of the referenced ConfigMap. This field is forbidden in Node.Spec, and required in Node.Status.',
      }),
    ),
  },
  {
    description:
      'ConfigMapNodeConfigSource contains the information to reference a ConfigMap as a config source for the Node. This API is deprecated since 1.22: https://git.k8s.io/enhancements/keps/sig-node/281-dynamic-kubelet-configuration',
  },
)

export const IoK8sApiCoreV1KeyToPathSchema = t.Object(
  {
    key: t.String({ description: 'key is the key to project.', default: '' }),
    mode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'mode is Optional: mode bits used to set permissions on this file. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. If not specified, the volume defaultMode will be used. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    path: t.String({
      description:
        "path is the relative path of the file to map the key to. May not be an absolute path. May not contain the path element '..'. May not start with the string '..'.",
      default: '',
    }),
    user: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
  },
  { description: 'Maps a string key to a path within a volume.' },
)

export const IoK8sApiCoreV1ConfigMapProjectionSchema = t.Object(
  {
    items: t.Optional(
      t.Array(IoK8sApiCoreV1KeyToPathSchema, {
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced ConfigMap will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the ConfigMap, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: t.Optional(
      t.Boolean({
        description: 'optional specify whether the ConfigMap or its keys must be defined',
      }),
    ),
  },
  {
    description:
      "Adapts a ConfigMap into a projected volume.\n\nThe contents of the target ConfigMap's Data field will be presented in a projected volume as files using the keys in the Data field as the file names, unless the items element is populated with specific mappings of keys to paths. Note that this is identical to a configmap volume source without the default mode.",
  },
)

export const IoK8sApiCoreV1ConfigMapVolumeSourceSchema = t.Object(
  {
    defaultMode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'defaultMode is optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    defaultUser: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
    items: t.Optional(
      t.Array(IoK8sApiCoreV1KeyToPathSchema, {
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced ConfigMap will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the ConfigMap, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: t.Optional(
      t.Boolean({
        description: 'optional specify whether the ConfigMap or its keys must be defined',
      }),
    ),
  },
  {
    description:
      "Adapts a ConfigMap into a volume.\n\nThe contents of the target ConfigMap's Data field will be presented in a volume as files using the keys in the Data field as the file names, unless the items element is populated with specific mappings of keys to paths. ConfigMap volumes support ownership management and SELinux relabeling.",
  },
)

export const IoK8sApiCoreV1ObjectFieldSelectorSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'apiVersion is the version of the schema the FieldPath is written in terms of, defaults to "v1".',
      }),
    ),
    fieldPath: t.String({
      description: 'fieldPath is the path of the field to select in the specified API version.',
      default: '',
    }),
  },
  { description: 'ObjectFieldSelector selects an APIVersioned field of an object.' },
)

export const IoK8sApiCoreV1FileKeySelectorSchema = t.Object(
  {
    key: t.String({
      description:
        "key is the key within the env file. An invalid key will prevent the pod from starting. The keys defined within a source may consist of any printable ASCII characters except '='. During Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters.",
      default: '',
    }),
    optional: t.Optional(
      t.Boolean({
        description:
          "optional specifies whether the file or its key must be defined. If the file or key does not exist, then the env var is not published. If optional is set to true and the specified key does not exist, the environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist, an error will be returned during Pod creation.",
        default: false,
      }),
    ),
    path: t.String({
      description:
        "path is the path within the volume from which to select the file. Must be relative and may not contain the '..' path or start with '..'.",
      default: '',
    }),
    volumeName: t.String({
      description: 'volumeName is the name of the volume mount containing the env file.',
      default: '',
    }),
  },
  { description: 'FileKeySelector selects a key of the env file.' },
)

export const IoK8sApimachineryPkgApiResourceQuantitySchema = t.Union([t.String(), t.Number()], {
  description:
    'Quantity is a fixed-point representation of a number. It provides convenient marshaling/unmarshaling in JSON and YAML, in addition to String() and AsInt64() accessors.\n\nThe serialization format is:\n\n- `<quantity>`: `<signedNumber><suffix>`\n\n- `<digit>`: `0 | 1 | ... | 9`\n\n- `<digits>`: `<digit> | <digit><digits>`\n\n- `<number>`: `<digits> | <digits>.<digits> | <digits>. | .<digits>`\n\n- `<sign>`: `"+" | "-"`\n\n- `<signedNumber>`: `<number> | <sign><number>`\n\n- `<signedDigits>`: `<digits> | <sign><digits>`\n\n- `<suffix>`: `<binarySI> | <decimalExponent> | <decimalSI>`\n\n- `<binarySI>`: `Ki | Mi | Gi | Ti | Pi | Ei`\n\n- `<decimalSI>`: `n | u | m | "" | k | M | G | T | P | E`\n\n- `<decimalExponent>`: `"e" <signedDigits> | "E" <signedDigits>`\n\nNote that `<suffix>` may be empty, from the `""` case in `<decimalSI>`. For `<binarySI>`, 1024 = 1Ki but 1000 = 1k; I didn\'t choose the capitalization. See http://physics.nist.gov/cuu/Units/binary.html.\n\nA decimal quantity is not capped at 2^63-1 in magnitude, and no quantity is limited to three decimal places: "18446744073709551616" keeps its value, and "1.2345" keeps its precision (String reports it as "1234500u"). Parsing does cap a binarySI quantity, silently, at 2^63-1: "8Ei" parses as 2^63-1. Parsing keeps at most 29 significant digits, enough for any int64 value at nano precision, and rounds any precision beyond this away from zero. Parsing also preserves a value only down to nano, rounding a finer non-zero value away from zero, so "0.9n" becomes "1n". Parsing saturates the exponent to [-2147483647, 2147483647] after accounting for any digits after the decimal point, so "0.01e2147483649" keeps its value but "1e4294967297" parses as 1e2147483647. The int64 accessors round and may overflow on top of that: see Value, MilliValue and ScaledValue.\n\nWhen a Quantity is parsed from a string, it will remember the type of suffix it had, and will use the same type again when it is serialized.\n\nBefore serializing, Quantity will be put in "canonical form". This means that Exponent/suffix will be adjusted up or down (with a corresponding increase or decrease in Mantissa) such that:\n\n- No precision is lost\n\n- No fractional digits will be emitted\n\n- The exponent (or suffix) is as large as possible.\n\nThe sign will be omitted unless the number is negative.\n\nExamples:\n\n- 1.5 will be serialized as "1500m"\n\n- 1.5Gi will be serialized as "1536Mi"\n\nNote that the quantity will NEVER be internally represented by a floating point number. That is the whole point of this exercise.\n\nNon-canonical values will still parse as long as they are well formed, but will be re-emitted in their canonical form. (So always use canonical form, or don\'t diff.)\n\nThis format is intended to make it difficult to use these numbers without writing some sort of special handling code in the hopes that that will cause implementors to also use a fixed point implementation.',
})

export const IoK8sApiCoreV1ResourceFieldSelectorSchema = t.Object(
  {
    containerName: t.Optional(
      t.String({
        description:
          'containerName is the name of the container: required for volumes, optional for env vars',
      }),
    ),
    divisor: t.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
    resource: t.String({ description: 'resource is the resource to select', default: '' }),
  },
  {
    description:
      'ResourceFieldSelector represents container resources (cpu, memory) and their output format',
  },
)

export const IoK8sApiCoreV1SecretKeySelectorSchema = t.Object(
  {
    key: t.String({
      description: 'key is the key of the secret to select from.  Must be a valid secret key.',
      default: '',
    }),
    name: t.Optional(
      t.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: t.Optional(
      t.Boolean({
        description: 'optional specifies whether the Secret or its key must be defined',
      }),
    ),
  },
  { description: 'SecretKeySelector selects a key of a Secret.' },
)

export const IoK8sApiCoreV1EnvVarSourceSchema = t.Object(
  {
    configMapKeyRef: t.Optional(IoK8sApiCoreV1ConfigMapKeySelectorSchema),
    fieldRef: t.Optional(IoK8sApiCoreV1ObjectFieldSelectorSchema),
    fileKeyRef: t.Optional(IoK8sApiCoreV1FileKeySelectorSchema),
    resourceFieldRef: t.Optional(IoK8sApiCoreV1ResourceFieldSelectorSchema),
    secretKeyRef: t.Optional(IoK8sApiCoreV1SecretKeySelectorSchema),
  },
  { description: 'EnvVarSource represents a source for the value of an EnvVar.' },
)

export const IoK8sApiCoreV1EnvVarSchema = t.Object(
  {
    name: t.String({
      description:
        "name is the name of the environment variable. May consist of any printable ASCII characters except '='.",
      default: '',
    }),
    value: t.Optional(
      t.String({
        description:
          'value is the value of the environment variable. Variable references $(VAR_NAME) are expanded using the previously defined environment variables in the container and any service environment variables. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Defaults to "".',
      }),
    ),
    valueFrom: t.Optional(IoK8sApiCoreV1EnvVarSourceSchema),
  },
  { description: 'EnvVar represents an environment variable present in a Container.' },
)

export const IoK8sApiCoreV1SecretEnvSourceSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: t.Optional(
      t.Boolean({ description: 'optional specifies whether the Secret must be defined' }),
    ),
  },
  {
    description:
      "SecretEnvSource selects a Secret to populate the environment variables with.\n\nThe contents of the target Secret's Data field will represent the key-value pairs as environment variables.",
  },
)

export const IoK8sApiCoreV1EnvFromSourceSchema = t.Object(
  {
    configMapRef: t.Optional(IoK8sApiCoreV1ConfigMapEnvSourceSchema),
    prefix: t.Optional(
      t.String({
        description:
          "prefix is the text to prepend to the name of each environment variable. May consist of any printable ASCII characters except '='.",
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1SecretEnvSourceSchema),
  },
  { description: 'EnvFromSource represents the source of a set of ConfigMaps or Secrets' },
)

export const IoK8sApiCoreV1ExecActionSchema = t.Object(
  {
    command: t.Optional(
      t.Array(t.String(), {
        description:
          "command is the command line to execute inside the container, the working directory for the command  is root ('/') in the container's filesystem. The command is simply exec'd, it is not run inside a shell, so traditional shell instructions ('|', etc) won't work. To use a shell, you need to explicitly call out to that shell. Exit status of 0 is treated as live/healthy and non-zero is unhealthy.",
      }),
    ),
  },
  { description: 'ExecAction describes a "run in container" action.' },
)

export const IoK8sApiCoreV1HTTPHeaderSchema = t.Object(
  {
    name: t.String({
      description:
        'name is the header field name. This will be canonicalized upon output, so case-variant names will be understood as the same header.',
      default: '',
    }),
    value: t.String({ description: 'value is the header field value', default: '' }),
  },
  { description: 'HTTPHeader describes a custom header to be used in HTTP probes' },
)

export const IoK8sApimachineryPkgUtilIntstrIntOrStringSchema = t.Union(
  [t.Integer({ maximum: 9007199254740991 }), t.String()],
  {
    description:
      'IntOrString is a type that can hold an int32 or a string.  When used in JSON or YAML marshalling and unmarshalling, it produces or consumes the inner type.  This allows you to have, for example, a JSON field that can accept a name or number.',
  },
)

export const IoK8sApiCoreV1HTTPGetActionSchema = t.Object(
  {
    host: t.Optional(
      t.String({
        description:
          'host is the host name to connect to, defaults to the pod IP. You probably want to set "Host" in httpHeaders instead.',
      }),
    ),
    httpHeaders: t.Optional(
      t.Array(IoK8sApiCoreV1HTTPHeaderSchema, {
        description:
          'httpHeaders are the custom headers to set in the request. HTTP allows repeated headers.',
      }),
    ),
    path: t.Optional(t.String({ description: 'path is the path to access on the HTTP server.' })),
    port: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
    protocol: t.Optional(
      t.String({
        description:
          'protocol selects the wire protocol for the probe connection. Nil defaults to HTTP/1.1.',
      }),
    ),
    scheme: t.Optional(
      t.String({
        description: 'scheme is the scheme to use for connecting to the host. Defaults to HTTP.',
      }),
    ),
  },
  { description: 'HTTPGetAction describes an action based on HTTP Get requests.' },
)

export const IoK8sApiCoreV1SleepActionSchema = t.Object(
  {
    seconds: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'seconds is the number of seconds to sleep.',
      default: 0,
    }),
  },
  { description: 'SleepAction describes a "sleep" action.' },
)

export const IoK8sApiCoreV1TCPSocketActionSchema = t.Object(
  {
    host: t.Optional(
      t.String({
        description: 'host is the optional host name to connect to, defaults to the pod IP.',
      }),
    ),
    port: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema,
  },
  { description: 'TCPSocketAction describes an action based on opening a socket' },
)

export const IoK8sApiCoreV1LifecycleHandlerSchema = t.Object(
  {
    exec: t.Optional(IoK8sApiCoreV1ExecActionSchema),
    httpGet: t.Optional(IoK8sApiCoreV1HTTPGetActionSchema),
    sleep: t.Optional(IoK8sApiCoreV1SleepActionSchema),
    tcpSocket: t.Optional(IoK8sApiCoreV1TCPSocketActionSchema),
  },
  {
    description:
      'LifecycleHandler defines a specific action that should be taken in a lifecycle hook. One and only one of the fields, except TCPSocket must be specified.',
  },
)

export const IoK8sApiCoreV1LifecycleSchema = t.Object(
  {
    postStart: t.Optional(IoK8sApiCoreV1LifecycleHandlerSchema),
    preStop: t.Optional(IoK8sApiCoreV1LifecycleHandlerSchema),
    stopSignal: t.Optional(
      t.String({
        description:
          'stopSignal defines which signal will be sent to a container when it is being stopped. If not specified, the default is defined by the container runtime in use. StopSignal can only be set for Pods with a non-empty .spec.os.name',
      }),
    ),
  },
  {
    description:
      'Lifecycle describes actions that the management system should take in response to container lifecycle events. For the PostStart and PreStop lifecycle handlers, management of the container blocks until the action is complete, unless the container process fails, in which case the handler is aborted.',
  },
)

export const IoK8sApiCoreV1GRPCActionSchema = t.Object(
  {
    mode: t.Optional(
      t.String({
        description:
          'mode specifies the connection mode for the gRPC health probe. Set to "TLS" to use TLS without certificate verification. Set to "Plaintext" to use a plaintext (insecure) connection explicitly. If not specified, the probe uses a plaintext (insecure) connection.',
      }),
    ),
    port: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'port is the number of the gRPC service. Number must be in the range 1 to 65535.',
      default: 0,
    }),
    service: t.Optional(
      t.String({
        description:
          'service is the name of the service to place in the gRPC HealthCheckRequest (see https://github.com/grpc/grpc/blob/master/doc/health-checking.md).\n\nIf this is not specified, the default behavior is defined by gRPC.',
        default: '',
      }),
    ),
  },
  { description: 'GRPCAction specifies an action involving a GRPC service.' },
)

export const IoK8sApiCoreV1ProbeSchema = t.Object(
  {
    exec: t.Optional(IoK8sApiCoreV1ExecActionSchema),
    failureThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'failureThreshold is the minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1.',
      }),
    ),
    grpc: t.Optional(IoK8sApiCoreV1GRPCActionSchema),
    httpGet: t.Optional(IoK8sApiCoreV1HTTPGetActionSchema),
    initialDelaySeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'initialDelaySeconds is the number of seconds after the container has started before liveness probes are initiated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
      }),
    ),
    periodSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'periodSeconds is how often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1.',
      }),
    ),
    successThreshold: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'successThreshold is the minimum consecutive successes for the probe to be considered successful after having failed. Defaults to 1. Must be 1 for liveness and startup. Minimum value is 1.',
      }),
    ),
    tcpSocket: t.Optional(IoK8sApiCoreV1TCPSocketActionSchema),
    terminationGracePeriodSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "terminationGracePeriodSeconds is the optional duration in seconds the pod needs to terminate gracefully upon probe failure. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. If this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this value overrides the value provided by the pod spec. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). This is a beta field and requires enabling ProbeTerminationGracePeriod feature gate. Minimum value is 1. spec.terminationGracePeriodSeconds is used if unset.",
      }),
    ),
    timeoutSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'timeoutSeconds is the number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
      }),
    ),
  },
  {
    description:
      'Probe describes a health check to be performed against a container to determine whether it is alive or ready to receive traffic.',
  },
)

export const IoK8sApiCoreV1ContainerPortSchema = t.Object(
  {
    containerPort: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "containerPort is the number of port to expose on the pod's IP address. This must be a valid port number, 0 < x < 65536.",
      default: 0,
    }),
    hostIP: t.Optional(
      t.String({ description: 'hostIP is the host IP to bind the external port to.' }),
    ),
    hostPort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'hostPort is the number of port to expose on the host. If specified, this must be a valid port number, 0 < x < 65536. If HostNetwork is specified, this must match ContainerPort. Most containers do not need this.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'name is the name of the port. If specified, this must be an IANA_SVC_NAME and unique within the pod. Each named port in a pod must have a unique name. Name for the port that can be referred to by services.',
      }),
    ),
    protocol: t.Optional(
      t.String({
        description:
          'protocol is the protocol for port. Must be UDP, TCP, or SCTP. Defaults to "TCP".',
        default: 'TCP',
      }),
    ),
  },
  { description: 'ContainerPort represents a network port in a single container.' },
)

export const IoK8sApiCoreV1ContainerResizePolicySchema = t.Object(
  {
    resourceName: t.String({
      description:
        'resourceName is the name of the resource to which this resource resize policy applies. Supported values: cpu, memory.',
      default: '',
    }),
    restartPolicy: t.String({
      description:
        'restartPolicy is the restart policy to apply when specified resource is resized. If not specified, it defaults to NotRequired.',
      default: '',
    }),
  },
  { description: 'ContainerResizePolicy represents resource resize policy for the container.' },
)

export const IoK8sApiCoreV1ResourceClaimSchema = t.Object(
  {
    name: t.String({
      description:
        'name must match the name of one entry in pod.spec.resourceClaims of the Pod where this field is used. It makes that resource available inside a container.',
      default: '',
    }),
    request: t.Optional(
      t.String({
        description:
          'request is the name chosen for a request in the referenced claim. If empty, everything from the claim is made available, otherwise only the result of this request.',
      }),
    ),
  },
  { description: 'ResourceClaim references one entry in PodSpec.ResourceClaims.' },
)

export const IoK8sApiCoreV1ResourceRequirementsSchema = t.Object(
  {
    claims: t.Optional(
      t.Array(IoK8sApiCoreV1ResourceClaimSchema, {
        description:
          'claims lists the names of resources, defined in spec.resourceClaims, that are used by this container.\n\nThis field is immutable. It can only be set for containers.',
      }),
    ),
    limits: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'limits describes the maximum amount of compute resources allowed. For kubelet cgroup enforcement: - cpu and memory: a limit of 0 is treated the same as an unspecified limit. If\n  neither the container nor the pod specifies a limit, the resource is not limited.\n- hugepages: an unspecified limit is treated the same as a limit of 0. More details: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      }),
    ),
    requests: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. Requests cannot exceed Limits. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      }),
    ),
  },
  { description: 'ResourceRequirements describes the compute resource requirements.' },
)

export const IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema = t.Object(
  {
    operator: t.String({
      description:
        'operator represents the relationship between the container exit code(s) and the specified values. Possible values are: - In: the requirement is satisfied if the container exit code is in the\n  set of specified values.\n- NotIn: the requirement is satisfied if the container exit code is\n  not in the set of specified values.',
    }),
    values: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description:
          'values specifies the set of values to check for container exit codes. At most 255 elements are allowed.',
      }),
    ),
  },
  {
    description:
      'ContainerRestartRuleOnExitCodes describes the condition for handling an exited container based on its exit codes.',
  },
)

export const IoK8sApiCoreV1ContainerRestartRuleSchema = t.Object(
  {
    action: t.String({
      description:
        'action specifies the action taken on a container exit if the requirements are satisfied. The only possible value is "Restart" to restart the container.',
    }),
    exitCodes: t.Optional(IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema),
  },
  { description: 'ContainerRestartRule describes how a container exit is handled.' },
)

export const IoK8sApiCoreV1SELinuxOptionsSchema = t.Object(
  {
    level: t.Optional(
      t.String({ description: 'level is SELinux level label that applies to the container.' }),
    ),
    role: t.Optional(
      t.String({ description: 'role is a SELinux role label that applies to the container.' }),
    ),
    type: t.Optional(
      t.String({ description: 'type is a SELinux type label that applies to the container.' }),
    ),
    user: t.Optional(
      t.String({ description: 'user is a SELinux user label that applies to the container.' }),
    ),
  },
  { description: 'SELinuxOptions are the labels to be applied to the container' },
)

export const IoK8sApiCoreV1SecurityProfileOCIBaseSchema = t.Object(
  {
    localhostProfile: t.Optional(
      t.String({
        description:
          'localhostProfile indicates a base profile defined in a file on the node should be used. The profile must be preconfigured on the node to work. Must be a non-empty descending path, relative to the kubelet\'s configured seccomp profile location, of at most 4096 characters. Must be set if type is "Localhost". Must NOT be set for any other type.',
      }),
    ),
    type: t.String({
      description:
        'type indicates which kind of base profile will be applied. Valid options are:\n\nLocalhost - a profile defined in a file on the node should be used. RuntimeDefault - the container runtime default profile should be used.',
      default: '',
    }),
  },
  { description: 'SecurityProfileOCIBase specifies the base profile of an OCI security profile.' },
)

export const IoK8sApiCoreV1SecurityProfileOCISchema = t.Object(
  {
    baseProfile: t.Optional(IoK8sApiCoreV1SecurityProfileOCIBaseSchema),
    ref: t.String({
      description:
        'ref is the OCI reference of the profile. It must be a digest-pinned reference in canonical form, registry/repository@<algorithm>:<digest>, with the registry spelled out (for example docker.io/library/profile, not profile or docker.io/profile). Tags are rejected. The digest algorithm must be sha256, sha384, or sha512. The maximum length is 1024 characters. Pull secrets are assembled in the same way as for the container image by looking up node credentials, service account image pull secrets, and pod spec image pull secrets.',
      default: '',
    }),
  },
  {
    description:
      'SecurityProfileOCI references a security profile stored as an artifact in an OCI registry, with an optional base profile.',
  },
)

export const IoK8sApiCoreV1SeccompProfileSchema = t.Object(
  {
    localhostProfile: t.Optional(
      t.String({
        description:
          'localhostProfile indicates a profile defined in a file on the node should be used. The profile must be preconfigured on the node to work. Must be a descending path, relative to the kubelet\'s configured seccomp profile location. Must be set if type is "Localhost". Must NOT be set for any other type.',
      }),
    ),
    oci: t.Optional(IoK8sApiCoreV1SecurityProfileOCISchema),
    type: t.String({
      description:
        'type indicates which kind of seccomp profile will be applied. Valid options are:\n\nLocalhost - a profile defined in a file on the node should be used. RuntimeDefault - the container runtime default profile should be used. Unconfined - no profile should be applied. OCI - a profile pulled from an OCI registry should be used, merged with a base profile (see oci.baseProfile). Privileged containers cannot use it, whether it is set on the container or inherited from the pod. This is an alpha value and requires enabling the SecurityProfileOCI feature gate.',
      default: '',
    }),
  },
  {
    description:
      "SeccompProfile defines a pod/container's seccomp profile settings. Only one profile source may be set.",
  },
)

export const IoK8sApiCoreV1WindowsSecurityContextOptionsSchema = t.Object(
  {
    gmsaCredentialSpec: t.Optional(
      t.String({
        description:
          'gmsaCredentialSpec is where the GMSA admission webhook (https://github.com/kubernetes-sigs/windows-gmsa) inlines the contents of the GMSA credential spec named by the GMSACredentialSpecName field.',
      }),
    ),
    gmsaCredentialSpecName: t.Optional(
      t.String({
        description: 'gmsaCredentialSpecName is the name of the GMSA credential spec to use.',
      }),
    ),
    hostProcess: t.Optional(
      t.Boolean({
        description:
          "hostProcess determines if a container should be run as a 'Host Process' container. All of a Pod's containers must have the same effective HostProcess value (it is not allowed to have a mix of HostProcess containers and non-HostProcess containers). In addition, if HostProcess is true then HostNetwork must also be set to true.",
      }),
    ),
    runAsUserName: t.Optional(
      t.String({
        description:
          'runAsUserName is the UserName in Windows to run the entrypoint of the container process. Defaults to the user specified in image metadata if unspecified. May also be set in PodSecurityContext. If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
      }),
    ),
  },
  {
    description: 'WindowsSecurityContextOptions contain Windows-specific options and credentials.',
  },
)

export const IoK8sApiCoreV1SecurityContextSchema = t.Object(
  {
    allowPrivilegeEscalation: t.Optional(
      t.Boolean({
        description:
          'allowPrivilegeEscalation controls whether a process can gain more privileges than its parent process. This bool directly controls if the no_new_privs flag will be set on the container process. AllowPrivilegeEscalation is true always when the container is: 1) run as Privileged 2) has CAP_SYS_ADMIN Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    appArmorProfile: t.Optional(IoK8sApiCoreV1AppArmorProfileSchema),
    capabilities: t.Optional(IoK8sApiCoreV1CapabilitiesSchema),
    cgroupOptions: t.Optional(IoK8sApiCoreV1CgroupOptionsSchema),
    privileged: t.Optional(
      t.Boolean({
        description:
          'privileged indicates whether to run container in privileged mode. Processes in privileged containers are essentially equivalent to root on the host. Defaults to false. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    procMount: t.Optional(
      t.String({
        description:
          'procMount denotes the type of proc mount to use for the containers. The default value is Default which uses the container runtime defaults for readonly paths and masked paths. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    readOnlyRootFilesystem: t.Optional(
      t.Boolean({
        description:
          'readOnlyRootFilesystem indicates whether this container has a read-only root filesystem. Default is false. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    runAsGroup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'runAsGroup is the GID to run the entrypoint of the container process. Uses runtime default if unset. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    runAsNonRoot: t.Optional(
      t.Boolean({
        description:
          'runAsNonRoot indicates that the container must run as a non-root user. If true, the Kubelet will validate the image at runtime to ensure that it does not run as UID 0 (root) and fail to start the container if it does. If unset or false, no such validation will be performed. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
      }),
    ),
    runAsUser: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'runAsUser is the UID to run the entrypoint of the container process. Defaults to user specified in image metadata if unspecified. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    seLinuxOptions: t.Optional(IoK8sApiCoreV1SELinuxOptionsSchema),
    seccompProfile: t.Optional(IoK8sApiCoreV1SeccompProfileSchema),
    windowsOptions: t.Optional(IoK8sApiCoreV1WindowsSecurityContextOptionsSchema),
  },
  {
    description:
      'SecurityContext holds security configuration that will be applied to a container. Some fields are present in both SecurityContext and PodSecurityContext.  When both are set, the values in SecurityContext take precedence.',
  },
)

export const IoK8sApiCoreV1VolumeDeviceSchema = t.Object(
  {
    devicePath: t.String({
      description:
        'devicePath is the path inside of the container that the device will be mapped to.',
      default: '',
    }),
    name: t.String({
      description: 'name must match the name of a persistentVolumeClaim in the pod',
      default: '',
    }),
  },
  { description: 'volumeDevice describes a mapping of a raw block device within a container.' },
)

export const IoK8sApiCoreV1VolumeMountSchema = t.Object(
  {
    bindMountOptions: t.Optional(
      t.Array(t.String(), {
        description:
          'bindMountOptions is the list of additional bind mount options to apply when mounting this volume into the container. Allowed values are noexec, nodev, and nosuid. These are Linux mount options and have no effect on Windows nodes. This field is not supported with image volumes. This is an alpha field and requires enabling the VolumeBindMountOptions feature gate.',
      }),
    ),
    mountPath: t.String({
      description:
        'mountPath is the path within the container at which the volume should be mounted.',
      default: '',
    }),
    mountPropagation: t.Optional(
      t.String({
        description:
          'mountPropagation determines how mounts are propagated from the host to container and the other way around. When not set, MountPropagationNone is used. This field is beta in 1.10. When RecursiveReadOnly is set to IfPossible or to Enabled, MountPropagation must be None or unspecified (which defaults to None).',
      }),
    ),
    name: t.String({ description: 'name must match the Name of a Volume.', default: '' }),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly mounted read-only if true, read-write otherwise (false or unspecified). Defaults to false.',
      }),
    ),
    recursiveReadOnly: t.Optional(
      t.String({
        description:
          'recursiveReadOnly specifies whether read-only mounts should be handled recursively.\n\nIf ReadOnly is false, this field has no meaning and must be unspecified.\n\nIf ReadOnly is true, and this field is set to Disabled, the mount is not made recursively read-only.  If this field is set to IfPossible, the mount is made recursively read-only, if it is supported by the container runtime.  If this field is set to Enabled, the mount is made recursively read-only if it is supported by the container runtime, otherwise the pod will not be started and an error will be generated to indicate the reason.\n\nIf this field is set to IfPossible or Enabled, MountPropagation must be set to None (or be unspecified, which defaults to None).\n\nIf this field is not specified, it is treated as an equivalent of Disabled.',
      }),
    ),
    subPath: t.Optional(
      t.String({
        description:
          'subPath is the path within the volume from which the container\'s volume should be mounted. Defaults to "" (volume\'s root).',
      }),
    ),
    subPathExpr: t.Optional(
      t.String({
        description:
          "subPathExpr is the expanded path within the volume from which the container's volume should be mounted. Behaves similarly to SubPath but environment variable references $(VAR_NAME) are expanded using the container's environment. Defaults to \"\" (volume's root). SubPathExpr and SubPath are mutually exclusive.",
      }),
    ),
  },
  { description: 'VolumeMount describes a mounting of a Volume within a container.' },
)

export const IoK8sApiCoreV1ContainerSchema = t.Object(
  {
    args: t.Optional(
      t.Array(t.String(), {
        description:
          'args are the arguments to the entrypoint. The container image\'s CMD is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      }),
    ),
    command: t.Optional(
      t.Array(t.String(), {
        description:
          'command is the entrypoint array. Not executed within a shell. The container image\'s ENTRYPOINT is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      }),
    ),
    env: t.Optional(
      t.Array(IoK8sApiCoreV1EnvVarSchema, {
        description:
          'env is the list of environment variables to set in the container. Cannot be updated.',
      }),
    ),
    envFrom: t.Optional(
      t.Array(IoK8sApiCoreV1EnvFromSourceSchema, {
        description:
          "envFrom is the list of sources to populate environment variables in the container. The keys defined within a source may consist of any printable ASCII characters except '='. When a key exists in multiple sources, the value associated with the last source will take precedence. Values defined by an Env with a duplicate key will take precedence. Cannot be updated.",
      }),
    ),
    hostCgroupNamespace: t.Optional(
      t.Boolean({
        description:
          "hostCgroupNamespace specifies whether the container uses the host's cgroup namespace. If true, the container shares the cgroup namespace with the host, so cgroups other than the container's own cgroup are visible to the container. If false, a new cgroup namespace rooted at the container's own cgroup is created for the container. If unset, the container runtime selects the behavior. Must not be set to true when the pod uses user namespaces (spec.hostUsers is false). Must not be set to true with securityContext.cgroupOptions.mountMode set to ReadWrite, unless securityContext.privileged is true. Must not be set when spec.os.name is windows. The runtime handler must support cgroup namespaces, otherwise the container will fail to start. Cannot be updated.",
      }),
    ),
    image: t.Optional(
      t.String({
        description:
          'image is the container image name. More info: https://kubernetes.io/docs/concepts/containers/images This field is optional to allow higher level config management to default or override container images in workload controllers like Deployments and StatefulSets.',
      }),
    ),
    imagePullPolicy: t.Optional(
      t.String({
        description:
          'imagePullPolicy is the image pull policy. One of Always, Never, IfNotPresent. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise. Cannot be updated. More info: https://kubernetes.io/docs/concepts/containers/images#updating-images',
      }),
    ),
    lifecycle: t.Optional(IoK8sApiCoreV1LifecycleSchema),
    livenessProbe: t.Optional(IoK8sApiCoreV1ProbeSchema),
    name: t.String({
      description:
        'name of the container specified as a DNS_LABEL. Each container in a pod must have a unique name (DNS_LABEL). Cannot be updated.',
      default: '',
    }),
    ports: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerPortSchema, {
        description:
          'ports is the list of ports to expose from the container. Not specifying a port here DOES NOT prevent that port from being exposed. Any port which is listening on the default "0.0.0.0" address inside a container will be accessible from the network. Modifying this array with strategic merge patch may corrupt the data. For more information See https://github.com/kubernetes/kubernetes/issues/108255. Cannot be updated.',
      }),
    ),
    readinessProbe: t.Optional(IoK8sApiCoreV1ProbeSchema),
    resizePolicy: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerResizePolicySchema, {
        description:
          'resizePolicy is the resize policy for the container. This field cannot be set on ephemeral containers.',
      }),
    ),
    resources: t.Optional(IoK8sApiCoreV1ResourceRequirementsSchema),
    restartPolicy: t.Optional(
      t.String({
        description:
          'restartPolicy defines the restart behavior of individual containers in a pod. This overrides the pod-level restart policy. When this field is not specified, the restart behavior is defined by the Pod\'s restart policy and the container type. Additionally, setting the RestartPolicy as "Always" for the init container will have the following effect: this init container will be continually restarted on exit until all regular containers have terminated. Once all regular containers have completed, all init containers with restartPolicy "Always" will be shut down. This lifecycle differs from normal init containers and is often referred to as a "sidecar" container. Although this init container still starts in the init container sequence, it does not wait for the container to complete before proceeding to the next init container. Instead, the next init container starts immediately after this init container is started, or after any startupProbe has successfully completed.',
      }),
    ),
    restartPolicyRules: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerRestartRuleSchema, {
        description:
          "restartPolicyRules represents a list of rules to be checked to determine if the container should be restarted on exit. The rules are evaluated in order. Once a rule matches a container exit condition, the remaining rules are ignored. If no rule matches the container exit condition, the Container-level restart policy determines the whether the container is restarted or not. Constraints on the rules: - At most 20 rules are allowed. - Rules can have the same action. - Identical rules are not forbidden in validations. When rules are specified, container MUST set RestartPolicy explicitly even it if matches the Pod's RestartPolicy.",
      }),
    ),
    securityContext: t.Optional(IoK8sApiCoreV1SecurityContextSchema),
    startupProbe: t.Optional(IoK8sApiCoreV1ProbeSchema),
    stdin: t.Optional(
      t.Boolean({
        description:
          'stdin indicates whether this container should allocate a buffer for stdin in the container runtime. If this is not set, reads from stdin in the container will always result in EOF. Default is false.',
      }),
    ),
    stdinOnce: t.Optional(
      t.Boolean({
        description:
          'stdinOnce indicates whether the container runtime should close the stdin channel after it has been opened by a single attach. When stdin is true the stdin stream will remain open across multiple attach sessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the first client attaches to stdin, and then remains open and accepts data until the client disconnects, at which time stdin is closed and remains closed until the container is restarted. If this flag is false, a container processes that reads from stdin will never receive an EOF. Default is false',
      }),
    ),
    terminationMessagePath: t.Optional(
      t.String({
        description:
          "terminationMessagePath is the optional path at which the file to which the container's termination message will be written is mounted into the container's filesystem. Message written is intended to be brief final status, such as an assertion failure message. Will be truncated by the node if greater than 4096 bytes. The total message length across all containers will be limited to 12kb. Defaults to /dev/termination-log. Cannot be updated.",
      }),
    ),
    terminationMessagePolicy: t.Optional(
      t.String({
        description:
          'terminationMessagePolicy indicates how the termination message should be populated. File will use the contents of terminationMessagePath to populate the container status message on both success and failure. FallbackToLogsOnError will use the last chunk of container log output if the termination message file is empty and the container exited with an error. The log output is limited to 2048 bytes or 80 lines, whichever is smaller. Defaults to File. Cannot be updated.',
      }),
    ),
    tty: t.Optional(
      t.Boolean({
        description:
          "tty indicates whether this container should allocate a TTY for itself, also requires 'stdin' to be true. Default is false.",
      }),
    ),
    volumeDevices: t.Optional(
      t.Array(IoK8sApiCoreV1VolumeDeviceSchema, {
        description: 'volumeDevices is the list of block devices to be used by the container.',
      }),
    ),
    volumeMounts: t.Optional(
      t.Array(IoK8sApiCoreV1VolumeMountSchema, {
        description:
          "volumeMounts are the pod volumes to mount into the container's filesystem. Cannot be updated.",
      }),
    ),
    workingDir: t.Optional(
      t.String({
        description:
          "workingDir is the Container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image. Cannot be updated.",
      }),
    ),
  },
  { description: 'A single application container that you want to run within a pod.' },
)

export const IoK8sApiCoreV1ContainerExtendedResourceRequestSchema = t.Object(
  {
    containerName: t.String({
      description: 'containerName is the name of the container requesting resources.',
      default: '',
    }),
    requestName: t.String({
      description:
        'requestName is the name of the request in the special ResourceClaim which corresponds to the extended resource.',
      default: '',
    }),
    resourceName: t.String({
      description:
        'resourceName is the name of the extended resource in that container which gets backed by DRA.',
      default: '',
    }),
  },
  {
    description:
      'ContainerExtendedResourceRequest has the mapping of container name, extended resource name to the device request name.',
  },
)

export const IoK8sApiCoreV1ContainerImageSchema = t.Object(
  {
    names: t.Optional(
      t.Array(t.String(), {
        description:
          'names by which this image is known. e.g. ["kubernetes.example/hyperkube:v1.0.7", "cloud-vendor.registry.example/cloud-vendor/hyperkube:v1.0.7"]',
      }),
    ),
    sizeBytes: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'sizeBytes is the size of the image in bytes.',
      }),
    ),
  },
  { description: 'Describe a container image' },
)

export const IoK8sApiCoreV1ContainerStateRunningSchema = t.Object(
  { startedAt: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema) },
  { description: 'ContainerStateRunning is a running state of a container.' },
)

export const IoK8sApiCoreV1ContainerStateTerminatedSchema = t.Object(
  {
    containerID: t.Optional(
      t.String({
        description: "containerID is the container's ID in the format '<type>://<container_id>'",
      }),
    ),
    exitCode: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'exitCode is the exit status from the last termination of the container',
      default: 0,
    }),
    finishedAt: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: t.Optional(
      t.String({ description: 'message regarding the last termination of the container' }),
    ),
    reason: t.Optional(
      t.String({ description: 'reason from the last termination of the container' }),
    ),
    signal: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'signal from the last termination of the container',
      }),
    ),
    startedAt: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
  },
  { description: 'ContainerStateTerminated is a terminated state of a container.' },
)

export const IoK8sApiCoreV1ContainerStateWaitingSchema = t.Object(
  {
    message: t.Optional(
      t.String({ description: 'message regarding why the container is not yet running.' }),
    ),
    reason: t.Optional(t.String({ description: 'reason the container is not yet running.' })),
  },
  { description: 'ContainerStateWaiting is a waiting state of a container.' },
)

export const IoK8sApiCoreV1ContainerStateSchema = t.Object(
  {
    running: t.Optional(IoK8sApiCoreV1ContainerStateRunningSchema),
    terminated: t.Optional(IoK8sApiCoreV1ContainerStateTerminatedSchema),
    waiting: t.Optional(IoK8sApiCoreV1ContainerStateWaitingSchema),
  },
  {
    description:
      'ContainerState holds a possible state of container. Only one of its members may be specified. If none of them is specified, the default one is ContainerStateWaiting.',
  },
)

export const IoK8sApiCoreV1ResourceHealthSchema = t.Object(
  {
    health: t.Optional(
      t.String({
        description:
          "health of the resource. can be one of:\n - Healthy: operates as normal\n - Unhealthy: reported unhealthy. We consider this a temporary health issue\n              since we do not have a mechanism today to distinguish\n              temporary and permanent issues.\n - Unknown: The status cannot be determined.\n            For example, Device Plugin got unregistered and hasn't been re-registered since.\n\nIn future we may want to introduce the PermanentlyUnhealthy Status.",
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'message provides human-readable context for Health (e.g. "ECC error count exceeded threshold"). This field is populated by the kubelet when ResourceHealthStatusMessage is enabled if the DRA plugin returns a message, and is null otherwise.',
      }),
    ),
    resourceID: t.String({
      description:
        'resourceID is the unique identifier of the resource. See the ResourceID type for more information.',
      default: '',
    }),
  },
  {
    description:
      'ResourceHealth represents the health of a resource. It has the latest device health information. This is a part of KEP https://kep.k8s.io/4680.',
  },
)

export const IoK8sApiCoreV1ResourceStatusSchema = t.Object(
  {
    name: t.String({
      description:
        'name of the resource. Must be unique within the pod and in case of non-DRA resource, match one of the resources from the pod spec. For DRA resources, the value must be "claim:<claim_name>/<request>" when container.resources.claims[*].request is set or "claim:<claim_name>" when container.resources.claims[*].request is empty. For DRA-backed extended resources, "claim:<claim_name>/<request>" is used when the claim name and request name are recorded in pod.status.extendedResourceClaimStatus. When this status is reported about a container, the "claim_name" and "request" must match one of the claims of this container.',
      default: '',
    }),
    resources: t.Optional(
      t.Array(IoK8sApiCoreV1ResourceHealthSchema, {
        description:
          'resources is the list of unique resources health. Each element in the list contains an unique resource ID and its health. At a minimum, for the lifetime of a Pod, resource ID must uniquely identify the resource allocated to the Pod on the Node. If other Pod on the same Node reports the status with the same resource ID, it must be the same resource they share. See ResourceID type definition for a specific format it has in various use cases.',
      }),
    ),
  },
  { description: 'ResourceStatus represents the status of a single resource allocated to a Pod.' },
)

export const IoK8sApiCoreV1LinuxContainerUserSchema = t.Object(
  {
    gid: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'gid is the primary gid initially attached to the first process in the container',
      default: 0,
    }),
    supplementalGroups: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          'supplementalGroups are the supplemental groups initially attached to the first process in the container',
      }),
    ),
    uid: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'uid is the primary uid initially attached to the first process in the container',
      default: 0,
    }),
  },
  { description: 'LinuxContainerUser represents user identity information in Linux containers' },
)

export const IoK8sApiCoreV1ContainerUserSchema = t.Object(
  { linux: t.Optional(IoK8sApiCoreV1LinuxContainerUserSchema) },
  { description: 'ContainerUser represents user identity information' },
)

export const IoK8sApiCoreV1ImageVolumeStatusSchema = t.Object(
  {
    imageRef: t.String({
      description:
        "imageRef is the digest of the image used for this volume. It should have a value that's similar to the pod's status.containerStatuses[i].imageID. The ImageRef length should not exceed 256 characters.",
    }),
  },
  { description: 'ImageVolumeStatus represents the image-based volume status.' },
)

export const IoK8sApiCoreV1VolumeStatusSchema = t.Object(
  { image: t.Optional(IoK8sApiCoreV1ImageVolumeStatusSchema) },
  {
    description:
      'VolumeStatus represents the status of a mounted volume. At most one of its members must be specified.',
  },
)

export const IoK8sApiCoreV1VolumeMountStatusSchema = t.Object(
  {
    mountPath: t.String({
      description: 'mountPath corresponds to the original VolumeMount.',
      default: '',
    }),
    name: t.String({
      description: 'name corresponds to the name of the original VolumeMount.',
      default: '',
    }),
    readOnly: t.Optional(
      t.Boolean({ description: 'readOnly corresponds to the original VolumeMount.' }),
    ),
    recursiveReadOnly: t.Optional(
      t.String({
        description:
          'recursiveReadOnly must be set to Disabled, Enabled, or unspecified (for non-readonly mounts). An IfPossible value in the original VolumeMount must be translated to Disabled or Enabled, depending on the mount result.',
      }),
    ),
    volumeStatus: t.Optional(IoK8sApiCoreV1VolumeStatusSchema),
  },
  { description: 'VolumeMountStatus shows status of volume mounts.' },
)

export const IoK8sApiCoreV1ContainerStatusSchema = t.Object(
  {
    allocatedResources: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'allocatedResources represents the compute resources allocated for this container by the node. Kubelet sets this value to Container.Resources.Requests upon successful pod admission and after successfully admitting desired pod resize.',
      }),
    ),
    allocatedResourcesStatus: t.Optional(
      t.Array(IoK8sApiCoreV1ResourceStatusSchema, {
        description:
          'allocatedResourcesStatus represents the status of various resources allocated for this Pod.',
      }),
    ),
    containerID: t.Optional(
      t.String({
        description:
          'containerID is the ID of the container in the format \'<type>://<container_id>\'. Where type is a container runtime identifier, returned from Version call of CRI API (for example "containerd").',
      }),
    ),
    image: t.String({
      description:
        'image is the name of container image that the container is running. The container image may not match the image used in the PodSpec, as it may have been resolved by the runtime. More info: https://kubernetes.io/docs/concepts/containers/images.',
      default: '',
    }),
    imageID: t.String({
      description:
        "imageID is the image ID of the container's image. The image ID may not match the image ID of the image used in the PodSpec, as it may have been resolved by the runtime.",
      default: '',
    }),
    lastState: t.Optional(IoK8sApiCoreV1ContainerStateSchema),
    name: t.String({
      description:
        'name is a DNS_LABEL representing the unique name of the container. Each container in a pod must have a unique name across all container types. Cannot be updated.',
      default: '',
    }),
    ready: t.Boolean({
      description:
        'ready specifies whether the container is currently passing its readiness check. The value will change as readiness probes keep executing. If no readiness probes are specified, this field defaults to true once the container is fully started (see Started field).\n\nThe value is typically used to determine whether a container is ready to accept traffic.',
      default: false,
    }),
    resources: t.Optional(IoK8sApiCoreV1ResourceRequirementsSchema),
    restartCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'restartCount holds the number of times the container has been restarted. Kubelet makes an effort to always increment the value, but there are cases when the state may be lost due to node restarts and then the value may be reset to 0. The value is never negative.',
      default: 0,
    }),
    started: t.Optional(
      t.Boolean({
        description:
          'started indicates whether the container has finished its postStart lifecycle hook and passed its startup probe. Initialized as false, becomes true after startupProbe is considered successful. Resets to false when the container is restarted, or if kubelet loses state temporarily. In both cases, startup probes will run again. Is always true when no startupProbe is defined and container is running and has passed the postStart lifecycle hook. The null value must be treated the same as false.',
      }),
    ),
    state: t.Optional(IoK8sApiCoreV1ContainerStateSchema),
    stopSignal: t.Optional(
      t.String({ description: 'stopSignal reports the effective stop signal for this container' }),
    ),
    user: t.Optional(IoK8sApiCoreV1ContainerUserSchema),
    volumeMounts: t.Optional(
      t.Array(IoK8sApiCoreV1VolumeMountStatusSchema, {
        description: 'volumeMounts represents the status of volume mounts.',
      }),
    ),
  },
  { description: 'ContainerStatus contains details for the current status of this container.' },
)

export const IoK8sApiCoreV1DaemonEndpointSchema = t.Object(
  {
    Port: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Port number of the given endpoint.',
      default: 0,
    }),
  },
  { description: 'DaemonEndpoint contains information about a single Daemon endpoint.' },
)

export const IoK8sApiCoreV1DownwardAPIVolumeFileSchema = t.Object(
  {
    fieldRef: t.Optional(IoK8sApiCoreV1ObjectFieldSelectorSchema),
    mode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'mode is optional: mode bits used to set permissions on this file, must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. If not specified, the volume defaultMode will be used. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    path: t.String({
      description:
        "path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'",
      default: '',
    }),
    resourceFieldRef: t.Optional(IoK8sApiCoreV1ResourceFieldSelectorSchema),
    user: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
  },
  {
    description:
      'DownwardAPIVolumeFile represents information to create the file containing the pod field',
  },
)

export const IoK8sApiCoreV1DownwardAPIProjectionSchema = t.Object(
  {
    items: t.Optional(
      t.Array(IoK8sApiCoreV1DownwardAPIVolumeFileSchema, {
        description: 'items is a list of DownwardAPIVolume file',
      }),
    ),
  },
  {
    description:
      'Represents downward API info for projecting into a projected volume. Note that this is identical to a downwardAPI volume source without the default mode.',
  },
)

export const IoK8sApiCoreV1DownwardAPIVolumeSourceSchema = t.Object(
  {
    defaultMode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'defaultMode is mode bits to use on created files by default. Must be a Optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    defaultUser: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
    items: t.Optional(
      t.Array(IoK8sApiCoreV1DownwardAPIVolumeFileSchema, {
        description: 'items is a list of downward API volume file',
      }),
    ),
  },
  {
    description:
      'DownwardAPIVolumeSource represents a volume containing downward API info. Downward API volumes support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1EmptyDirVolumeSourceSchema = t.Object(
  {
    medium: t.Optional(
      t.String({
        description:
          'medium represents what type of storage medium should back this directory. The default is "" which means to use the node\'s default medium. Must be an empty string (default) or Memory. More info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir',
      }),
    ),
    mode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'mode specifies the permission bits for the emptyDir directory, in numeric notation (e.g., 0755, 01777). Must be a value between 0000 and 01777. If not specified, defaults to 0777. This might be in conflict with other options that affect the file mode, like fsGroup. If fsGroup is specified, the fsGroup permissions will override the mode specified here. This field has no effect on Windows. This field is alpha and requires EmptyDirVolumeMode featuregate to be enabled.',
      }),
    ),
    sizeLimit: t.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
  },
  {
    description:
      'Represents an empty directory for a pod. Empty directory volumes support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1EndpointAddressSchema = t.Object(
  {
    hostname: t.Optional(t.String({ description: 'The Hostname of this endpoint' })),
    ip: t.String({
      description:
        'The IP of this endpoint. May not be loopback (127.0.0.0/8 or ::1), link-local (169.254.0.0/16 or fe80::/10), or link-local multicast (224.0.0.0/24 or ff02::/16).',
      default: '',
    }),
    nodeName: t.Optional(
      t.String({
        description:
          'Optional: Node hosting this endpoint. This can be used to determine endpoints local to a node.',
      }),
    ),
    targetRef: t.Optional(IoK8sApiCoreV1ObjectReferenceSchema),
  },
  { description: 'EndpointAddress is a tuple that describes single IP address.' },
)

export const IoK8sApiCoreV1EndpointPortSchema = t.Object(
  {
    appProtocol: t.Optional(
      t.String({
        description:
          "The application protocol for this port. This is used as a hint for implementations to offer richer behavior for protocols that they understand. This field follows standard Kubernetes label syntax. Valid values are either:\n\n* Un-prefixed protocol names - reserved for IANA standard service names (as per RFC-6335 and https://www.iana.org/assignments/service-names).\n\n* Kubernetes-defined prefixed names:\n  * 'kubernetes.io/h2c' - HTTP/2 prior knowledge over cleartext as described in https://www.rfc-editor.org/rfc/rfc9113.html#name-starting-http-2-with-prior-\n  * 'kubernetes.io/ws'  - WebSocket over cleartext as described in https://www.rfc-editor.org/rfc/rfc6455\n  * 'kubernetes.io/wss' - WebSocket over TLS as described in https://www.rfc-editor.org/rfc/rfc6455\n\n* Other protocols should use implementation-defined prefixed names such as mycompany.com/my-custom-protocol.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "The name of this port.  This must match the 'name' field in the corresponding ServicePort. Must be a DNS_LABEL. Optional only if one port is defined.",
      }),
    ),
    port: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The port number of the endpoint.',
      default: 0,
    }),
    protocol: t.Optional(
      t.String({
        description: 'The IP protocol for this port. Must be UDP, TCP, or SCTP. Default is TCP.',
      }),
    ),
  },
  { description: 'EndpointPort is a tuple that describes a single port.' },
)

export const IoK8sApiCoreV1EndpointSubsetSchema = t.Object(
  {
    addresses: t.Optional(
      t.Array(IoK8sApiCoreV1EndpointAddressSchema, {
        description:
          'IP addresses which offer the related ports that are marked as ready. These endpoints should be considered safe for load balancers and clients to utilize.',
      }),
    ),
    notReadyAddresses: t.Optional(
      t.Array(IoK8sApiCoreV1EndpointAddressSchema, {
        description:
          'IP addresses which offer the related ports but are not currently marked as ready because they have not yet finished starting, have recently failed a readiness check, or have recently failed a liveness check.',
      }),
    ),
    ports: t.Optional(
      t.Array(IoK8sApiCoreV1EndpointPortSchema, {
        description: 'Port numbers available on the related IP addresses.',
      }),
    ),
  },
  {
    description:
      'EndpointSubset is a group of addresses with a common set of ports. The expanded set of endpoints is the Cartesian product of Addresses x Ports. For example, given:\n\n\t{\n\t  Addresses: [{"ip": "10.10.1.1"}, {"ip": "10.10.2.2"}],\n\t  Ports:     [{"name": "a", "port": 8675}, {"name": "b", "port": 309}]\n\t}\n\nThe resulting set of endpoints can be viewed as:\n\n\ta: [ 10.10.1.1:8675, 10.10.2.2:8675 ],\n\tb: [ 10.10.1.1:309, 10.10.2.2:309 ]',
  },
)

export const IoK8sApiCoreV1EndpointsSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    subsets: t.Optional(
      t.Array(IoK8sApiCoreV1EndpointSubsetSchema, {
        description:
          'The set of all endpoints is the union of all subsets. Addresses are placed into subsets according to the IPs they share. A single address with multiple ports, some of which are ready and some of which are not (because they come from different containers) will result in the address being displayed in different subsets for the different ports. No address will appear in both Addresses and NotReadyAddresses in the same subset. Sets of addresses and ports that comprise a service.',
      }),
    ),
  },
  {
    description:
      'Endpoints is a collection of endpoints that implement the actual service. Example:\n\n\t Name: "mysvc",\n\t Subsets: [\n\t   {\n\t     Addresses: [{"ip": "10.10.1.1"}, {"ip": "10.10.2.2"}],\n\t     Ports: [{"name": "a", "port": 8675}, {"name": "b", "port": 309}]\n\t   },\n\t   {\n\t     Addresses: [{"ip": "10.10.3.3"}],\n\t     Ports: [{"name": "a", "port": 93}, {"name": "b", "port": 76}]\n\t   },\n\t]\n\nEndpoints is a legacy API and does not contain information about all Service features. Use discoveryv1.EndpointSlice for complete information about Service endpoints.',
  },
)

export const IoK8sApiCoreV1EndpointsListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1EndpointsSchema, { description: 'List of endpoints.' }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'EndpointsList is a list of endpoints.' },
)

export const IoK8sApiCoreV1EphemeralContainerSchema = t.Object(
  {
    args: t.Optional(
      t.Array(t.String(), {
        description:
          'args are the arguments to the entrypoint. The image\'s CMD is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      }),
    ),
    command: t.Optional(
      t.Array(t.String(), {
        description:
          'command is the entrypoint array. Not executed within a shell. The image\'s ENTRYPOINT is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
      }),
    ),
    env: t.Optional(
      t.Array(IoK8sApiCoreV1EnvVarSchema, {
        description:
          'env is the list of environment variables to set in the container. Cannot be updated.',
      }),
    ),
    envFrom: t.Optional(
      t.Array(IoK8sApiCoreV1EnvFromSourceSchema, {
        description:
          "envFrom is the list of sources to populate environment variables in the container. The keys defined within a source may consist of any printable ASCII characters except '='. When a key exists in multiple sources, the value associated with the last source will take precedence. Values defined by an Env with a duplicate key will take precedence. Cannot be updated.",
      }),
    ),
    hostCgroupNamespace: t.Optional(
      t.Boolean({ description: 'hostCgroupNamespace is not allowed for ephemeral containers.' }),
    ),
    image: t.Optional(
      t.String({
        description:
          'image is the container image name. More info: https://kubernetes.io/docs/concepts/containers/images',
      }),
    ),
    imagePullPolicy: t.Optional(
      t.String({
        description:
          'imagePullPolicy is the image pull policy. One of Always, Never, IfNotPresent. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise. Cannot be updated. More info: https://kubernetes.io/docs/concepts/containers/images#updating-images',
      }),
    ),
    lifecycle: t.Optional(IoK8sApiCoreV1LifecycleSchema),
    livenessProbe: t.Optional(IoK8sApiCoreV1ProbeSchema),
    name: t.String({
      description:
        'name of the ephemeral container specified as a DNS_LABEL. This name must be unique among all containers, init containers and ephemeral containers.',
      default: '',
    }),
    ports: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerPortSchema, {
        description: 'ports are not allowed for ephemeral containers.',
      }),
    ),
    readinessProbe: t.Optional(IoK8sApiCoreV1ProbeSchema),
    resizePolicy: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerResizePolicySchema, {
        description: 'resizePolicy is the resources resize policy for the container.',
      }),
    ),
    resources: t.Optional(IoK8sApiCoreV1ResourceRequirementsSchema),
    restartPolicy: t.Optional(
      t.String({
        description:
          'restartPolicy is the restart policy for the container to manage the restart behavior of each container within a pod. You cannot set this field on ephemeral containers.',
      }),
    ),
    restartPolicyRules: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerRestartRuleSchema, {
        description:
          'restartPolicyRules represents a list of rules to be checked to determine if the container should be restarted on exit. You cannot set this field on ephemeral containers.',
      }),
    ),
    securityContext: t.Optional(IoK8sApiCoreV1SecurityContextSchema),
    startupProbe: t.Optional(IoK8sApiCoreV1ProbeSchema),
    stdin: t.Optional(
      t.Boolean({
        description:
          'stdin indicates whether this container should allocate a buffer for stdin in the container runtime. If this is not set, reads from stdin in the container will always result in EOF. Default is false.',
      }),
    ),
    stdinOnce: t.Optional(
      t.Boolean({
        description:
          'stdinOnce indicates whether the container runtime should close the stdin channel after it has been opened by a single attach. When stdin is true the stdin stream will remain open across multiple attach sessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the first client attaches to stdin, and then remains open and accepts data until the client disconnects, at which time stdin is closed and remains closed until the container is restarted. If this flag is false, a container processes that reads from stdin will never receive an EOF. Default is false',
      }),
    ),
    targetContainerName: t.Optional(
      t.String({
        description:
          'targetContainerName if set, the name of the container from PodSpec that this ephemeral container targets. The ephemeral container will be run in the namespaces (IPC, PID, etc) of this container. If not set then the ephemeral container uses the namespaces configured in the Pod spec.\n\nThe container runtime must implement support for this feature. If the runtime does not support namespace targeting then the result of setting this field is undefined.',
      }),
    ),
    terminationMessagePath: t.Optional(
      t.String({
        description:
          "terminationMessagePath is the optional path at which the file to which the container's termination message will be written is mounted into the container's filesystem. Message written is intended to be brief final status, such as an assertion failure message. Will be truncated by the node if greater than 4096 bytes. The total message length across all containers will be limited to 12kb. Defaults to /dev/termination-log. Cannot be updated.",
      }),
    ),
    terminationMessagePolicy: t.Optional(
      t.String({
        description:
          'terminationMessagePolicy indicates how the termination message should be populated. File will use the contents of terminationMessagePath to populate the container status message on both success and failure. FallbackToLogsOnError will use the last chunk of container log output if the termination message file is empty and the container exited with an error. The log output is limited to 2048 bytes or 80 lines, whichever is smaller. Defaults to File. Cannot be updated.',
      }),
    ),
    tty: t.Optional(
      t.Boolean({
        description:
          "tty indicates whether this container should allocate a TTY for itself, also requires 'stdin' to be true. Default is false.",
      }),
    ),
    volumeDevices: t.Optional(
      t.Array(IoK8sApiCoreV1VolumeDeviceSchema, {
        description: 'volumeDevices is the list of block devices to be used by the container.',
      }),
    ),
    volumeMounts: t.Optional(
      t.Array(IoK8sApiCoreV1VolumeMountSchema, {
        description:
          "volumeMounts are the pod volumes to mount into the container's filesystem. Subpath mounts are not allowed for ephemeral containers. Cannot be updated.",
      }),
    ),
    workingDir: t.Optional(
      t.String({
        description:
          "workingDir is the container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image. Cannot be updated.",
      }),
    ),
  },
  {
    description:
      'An EphemeralContainer is a temporary container that you may add to an existing Pod for user-initiated activities such as debugging. Ephemeral containers have no resource or scheduling guarantees, and they will not be restarted when they exit or when a Pod is removed or restarted. The kubelet may evict a Pod if an ephemeral container causes the Pod to exceed its resource allocation.\n\nTo add an ephemeral container, use the ephemeralcontainers subresource of an existing Pod. Ephemeral containers may not be removed or restarted.',
  },
)

export const IoK8sApiCoreV1TypedLocalObjectReferenceSchema = t.Object(
  {
    apiGroup: t.Optional(
      t.String({
        description:
          'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
      }),
    ),
    kind: t.String({ description: 'kind is the type of resource being referenced', default: '' }),
    name: t.String({ description: 'name is the name of resource being referenced', default: '' }),
  },
  {
    description:
      'TypedLocalObjectReference contains enough information to let you locate the typed referenced object inside the same namespace.',
  },
)

export const IoK8sApiCoreV1TypedObjectReferenceSchema = t.Object(
  {
    apiGroup: t.Optional(
      t.String({
        description:
          'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
      }),
    ),
    kind: t.String({ description: 'kind is the type of resource being referenced', default: '' }),
    name: t.String({ description: 'name is the name of resource being referenced', default: '' }),
    namespace: t.Optional(
      t.String({
        description:
          "namespace is the namespace of resource being referenced Note that when a namespace is specified, a gateway.networking.k8s.io/ReferenceGrant object is required in the referent namespace to allow that namespace's owner to accept the reference. See the ReferenceGrant documentation for details. (Alpha) This field requires the CrossNamespaceVolumeDataSource feature gate to be enabled.",
      }),
    ),
  },
  {
    description:
      'TypedObjectReference contains enough information to let you locate the typed referenced object',
  },
)

export const IoK8sApiCoreV1VolumeResourceRequirementsSchema = t.Object(
  {
    limits: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'limits describes the maximum amount of compute resources allowed. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      }),
    ),
    requests: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. Requests cannot exceed Limits. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
      }),
    ),
  },
  {
    description:
      'VolumeResourceRequirements describes the storage resource requirements for a volume.',
  },
)

export const IoK8sApiCoreV1PersistentVolumeClaimSpecSchema = t.Object(
  {
    accessModes: t.Optional(
      t.Array(t.String(), {
        description:
          'accessModes contains the desired access modes the volume should have. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1',
      }),
    ),
    dataSource: t.Optional(IoK8sApiCoreV1TypedLocalObjectReferenceSchema),
    dataSourceRef: t.Optional(IoK8sApiCoreV1TypedObjectReferenceSchema),
    resources: t.Optional(IoK8sApiCoreV1VolumeResourceRequirementsSchema),
    selector: t.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    storageClassName: t.Optional(
      t.String({
        description:
          'storageClassName is the name of the StorageClass required by the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1',
      }),
    ),
    volumeAttributesClassName: t.Optional(
      t.String({
        description:
          'volumeAttributesClassName may be used to set the VolumeAttributesClass used by this claim. If specified, the CSI driver will create or update the volume with the attributes defined in the corresponding VolumeAttributesClass. This has a different purpose than storageClassName, it can be changed after the claim is created. An empty string or nil value indicates that no VolumeAttributesClass will be applied to the claim. If the claim enters an Infeasible error state, this field can be reset to its previous value (including nil) to cancel the modification. If the resource referred to by volumeAttributesClass does not exist, this PersistentVolumeClaim will be set to a Pending state, as reflected by the modifyVolumeStatus field, until such as a resource exists. More info: https://kubernetes.io/docs/concepts/storage/volume-attributes-classes/',
      }),
    ),
    volumeMode: t.Optional(
      t.String({
        description:
          'volumeMode defines what type of volume is required by the claim. Value of Filesystem is implied when not included in claim spec.',
      }),
    ),
    volumeName: t.Optional(
      t.String({
        description:
          'volumeName is the binding reference to the PersistentVolume backing this claim.',
      }),
    ),
  },
  {
    description:
      'PersistentVolumeClaimSpec describes the common attributes of storage devices and allows a Source for provider-specific attributes',
  },
)

export const IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema = t.Object(
  {
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: IoK8sApiCoreV1PersistentVolumeClaimSpecSchema,
  },
  {
    description:
      'PersistentVolumeClaimTemplate is used to produce PersistentVolumeClaim objects as part of an EphemeralVolumeSource.',
  },
)

export const IoK8sApiCoreV1EphemeralVolumeSourceSchema = t.Object(
  { volumeClaimTemplate: IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema },
  { description: 'Represents an ephemeral volume that is handled by a normal storage driver.' },
)

export const IoK8sApimachineryPkgApisMetaV1MicroTimeSchema = t.Date({
  description: 'MicroTime is version of Time with microsecond level precision.',
})

export const IoK8sApiCoreV1EventSeriesSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'count is the number of occurrences in this series up to the last heartbeat time',
      }),
    ),
    lastObservedTime: t.Optional(IoK8sApimachineryPkgApisMetaV1MicroTimeSchema),
  },
  {
    description:
      'EventSeries contain information on series of events, i.e. thing that was/is happening continuously for some time.',
  },
)

export const IoK8sApiCoreV1EventSourceSchema = t.Object(
  {
    component: t.Optional(
      t.String({ description: 'component from which the event is generated.' }),
    ),
    host: t.Optional(t.String({ description: 'host name on which the event is generated.' })),
  },
  { description: 'EventSource contains information for an event.' },
)

export const IoK8sApiCoreV1EventSchema = t.Object(
  {
    action: t.Optional(
      t.String({
        description: 'action is what action was taken/failed regarding to the Regarding object.',
      }),
    ),
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'count is the number of times this event has occurred.',
      }),
    ),
    eventTime: t.Optional(IoK8sApimachineryPkgApisMetaV1MicroTimeSchema),
    firstTimestamp: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    involvedObject: IoK8sApiCoreV1ObjectReferenceSchema,
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    lastTimestamp: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: t.Optional(
      t.String({
        description: 'message is a human-readable description of the status of this operation.',
      }),
    ),
    metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema,
    reason: t.Optional(
      t.String({
        description:
          "reason is a short, machine understandable string that gives the reason for the transition into the object's current status.",
      }),
    ),
    related: t.Optional(IoK8sApiCoreV1ObjectReferenceSchema),
    reportingComponent: t.Optional(
      t.String({
        description:
          'reportingComponent is the name of the controller that emitted this Event, e.g. `kubernetes.io/kubelet`.',
        default: '',
      }),
    ),
    reportingInstance: t.Optional(
      t.String({
        description: 'reportingInstance is the ID of the controller instance, e.g. `kubelet-xyzf`.',
        default: '',
      }),
    ),
    series: t.Optional(IoK8sApiCoreV1EventSeriesSchema),
    source: t.Optional(IoK8sApiCoreV1EventSourceSchema),
    type: t.Optional(
      t.String({
        description:
          'type is the type of this event (Normal, Warning), new types could be added in the future',
      }),
    ),
  },
  {
    description:
      'Event is a report of an event somewhere in the cluster.  Events have a limited retention time and triggers and messages may evolve with time.  Event consumers should not rely on the timing of an event with a given Reason reflecting a consistent underlying trigger, or the continued existence of events with that Reason.  Events should be treated as informative, best-effort, supplemental data.',
  },
)

export const IoK8sApiCoreV1EventListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1EventSchema, { description: 'List of events' }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'EventList is a list of events.' },
)

export const IoK8sApiCoreV1EvictionResponderSchema = t.Object(
  {
    name: t.String({
      description:
        'name allows you to identify the responder responding to the Eviction.\n\nIt must be a valid domain-prefixed key (such as "acme.io/foo"). Domain names *.k8s.io and *.kubernetes.io are reserved. This field must be unique for each responder. This field is required.',
      default: '',
    }),
    priority: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'priority for this responder. Higher priorities are selected first by the evictionrequest-controller. If there are responders with the same priority, the responder whose domain name comes first in the alphabetical higher domain order, will be picked. This means that the top domain labels are compared alphabetically first, followed by the lower domain labels. The key is compared last.\n\nThe responder that is the managing controller of the pod should set the value of this field to 10000 to allow both for preemption or fallback registration by other responders.\n\nThe minimum value is 0 and the maximum value is 100000. The interval 0-999 is reserved for responders with *.k8s.io suffix. This field is required.',
    }),
  },
  {
    description:
      'EvictionResponder allows you to specify the responder reacting to an Eviction. Responders should observe and communicate through the Eviction Resource API to help with the graceful eviction of a target (e.g. termination of a pod).',
  },
)

export const IoK8sApiCoreV1ExtraNodeAllocatableResourceSchema = t.Object(
  {
    containerName: t.String({
      description:
        'containerName is the name of the init or regular container that these resources are added to. An empty name marks the pod entry, whose requests and limits apply to the entire pod.',
      default: '',
    }),
    limits: t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
      description:
        "limits are added to the limits of the pod or container, as described in containerName. The kubelet applies them as follows: - Pod cgroup: the limits of the pod entry are added to the aggregate of the containers' spec\n  limits when they are set, unless the pod level resources (`spec.resources`) set the resource.\n  That value is then used as is and must already include the extra resources.\n- Container cgroup: the limits of the container entry are added to the container's spec limits.\n  For cpu and memory only when the container spec sets a limit; for hugepages also when it does\n  not, unless the pod level resources (`spec.resources`) set a hugepages limit.\n- Ephemeral-storage is not enforced through cgroups. The limits are added to the container's\n  and the pod's limits that kubelet eviction uses, when the spec sets one.",
    }),
    requests: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          "requests are added to the requests of the pod or container, as described in containerName. A resource that is missing from requests counts as zero; it is not defaulted from limits. The kubelet applies them as follows: - Pod cgroup: the requests of the pod entry are added to the aggregate of the containers'\n  spec requests, unless the pod level resources (`spec.resources`) set the resource. That value\n  is then used as is and must already include the extra resources.\n- Container cgroup: the requests of the container entry are added to the container's spec\n  requests.",
      }),
    ),
  },
  {
    description:
      "ExtraNodeAllocatableResource describes node allocatable resources that are added to the resources of a pod or of one of its containers.\n\nA list that is not empty must satisfy:\n  - It has exactly one pod entry (empty containerName).\n  - Each container entry names an init or regular container.\n  - No two entries have the same containerName.\n  - In each entry, requests must not exceed limits for the resources that have both.\n  - The sum of the requests of the regular and sidecar container entries must not exceed the\n    pod entry's requests.\n  - The limits of each regular and sidecar container entry must not exceed the pod entry's limits\n    for the resources that the pod entry limits.\n\nNon-restartable init container entries are not checked against the pod entry, because the spec of the containers that run after them may already cover them.\n\nFor DRA, the scheduler fills the entries from the `nodeAllocatableResources` of the devices allocated to the pod's claims:\n  - Each container entry, summed over the devices that the container uses:\n    `overhead.perContainer` in requests, and `mapping` + `overhead.perPod` +\n    `overhead.perContainer` in limits.\n  - The pod entry: `mapping` + `overhead.perPod`, summed over all devices, plus what the\n    container entries' requests add to the peak of the spec requests and limits.\n\nA container can use all the resources of its devices, while the pod entry caps the extra resources that the containers use together.",
  },
)

export const IoK8sApiCoreV1FCVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    lun: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'lun is Optional: FC target lun number',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    targetWWNs: t.Optional(
      t.Array(t.String(), {
        description: 'targetWWNs is Optional: FC target worldwide names (WWNs)',
      }),
    ),
    wwids: t.Optional(
      t.Array(t.String(), {
        description:
          'wwids Optional: FC volume world wide identifiers (wwids) Either wwids or combination of targetWWNs and lun must be set, but not both simultaneously.',
      }),
    ),
  },
  {
    description:
      'Represents a Fibre Channel volume. Fibre Channel volumes can only be mounted as read/write once. Fibre Channel volumes support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1FlexPersistentVolumeSourceSchema = t.Object(
  {
    driver: t.String({
      description: 'driver is the name of the driver to use for this volume.',
      default: '',
    }),
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the Filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.',
      }),
    ),
    options: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'options is Optional: this field holds extra command options if any.',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly is Optional: defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
  },
  {
    description:
      'FlexPersistentVolumeSource represents a generic persistent volume resource that is provisioned/attached using an exec based plugin.',
  },
)

export const IoK8sApiCoreV1FlexVolumeSourceSchema = t.Object(
  {
    driver: t.String({
      description: 'driver is the name of the driver to use for this volume.',
      default: '',
    }),
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.',
      }),
    ),
    options: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'options is Optional: this field holds extra command options if any.',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly is Optional: defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
  },
  {
    description:
      'FlexVolume represents a generic volume resource that is provisioned/attached using an exec based plugin.',
  },
)

export const IoK8sApiCoreV1FlockerVolumeSourceSchema = t.Object(
  {
    datasetName: t.Optional(
      t.String({
        description:
          'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker should be considered as deprecated',
      }),
    ),
    datasetUUID: t.Optional(
      t.String({
        description:
          'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset',
      }),
    ),
  },
  {
    description:
      'Represents a Flocker volume mounted by the Flocker agent. One and only one of datasetName and datasetUUID should be set. Flocker volumes do not support ownership management or SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    ),
    partition: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty). More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    ),
    pdName: t.String({
      description:
        'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      default: '',
    }),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
      }),
    ),
  },
  {
    description:
      'Represents a Persistent Disk resource in Google Compute Engine.\n\nA GCE PD must exist before mounting to a container. The disk must also be in the same GCE project and zone as the kubelet. A GCE PD can only be mounted as read/write once or read-only many times. GCE PDs support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1GitRepoVolumeSourceSchema = t.Object(
  {
    directory: t.Optional(
      t.String({
        description:
          "directory is the target directory name. Must not contain or start with '..'.  If '.' is supplied, the volume directory will be the git repository.  Otherwise, if specified, the volume will contain the git repository in the subdirectory with the given name.",
      }),
    ),
    repository: t.String({ description: 'repository is the URL', default: '' }),
    revision: t.Optional(
      t.String({ description: 'revision is the commit hash for the specified revision.' }),
    ),
  },
  {
    description:
      "Represents a volume that is populated with the contents of a git repository. Git repo volumes do not support ownership management. Git repo volumes support SELinux relabeling.\n\nDeprecated: GitRepo is deprecated. To provision a container with a git repo, mount an EmptyDir into an InitContainer that clones the repo using git, then mount the EmptyDir into the Pod's container.",
  },
)

export const IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema = t.Object(
  {
    endpoints: t.String({
      description:
        'endpoints is the endpoint name that details Glusterfs topology. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      default: '',
    }),
    endpointsNamespace: t.Optional(
      t.String({
        description:
          'endpointsNamespace is the namespace that contains Glusterfs endpoint. If this field is empty, the EndpointNamespace defaults to the same namespace as the bound PVC. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      }),
    ),
    path: t.String({
      description:
        'path is the Glusterfs volume path. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      default: '',
    }),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly here will force the Glusterfs volume to be mounted with read-only permissions. Defaults to false. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      }),
    ),
  },
  {
    description:
      'Represents a Glusterfs mount that lasts the lifetime of a pod. Glusterfs volumes do not support ownership management or SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1GlusterfsVolumeSourceSchema = t.Object(
  {
    endpoints: t.String({
      description: 'endpoints is the endpoint name that details Glusterfs topology.',
      default: '',
    }),
    path: t.String({
      description:
        'path is the Glusterfs volume path. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      default: '',
    }),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly here will force the Glusterfs volume to be mounted with read-only permissions. Defaults to false. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
      }),
    ),
  },
  {
    description:
      'Represents a Glusterfs mount that lasts the lifetime of a pod. Glusterfs volumes do not support ownership management or SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1HostAliasSchema = t.Object(
  {
    hostnames: t.Optional(
      t.Array(t.String(), { description: 'hostnames for the above IP address.' }),
    ),
    ip: t.String({ description: 'ip address of the host file entry.', default: '' }),
  },
  {
    description:
      "HostAlias holds the mapping between IP and hostnames that will be injected as an entry in the pod's hosts file.",
  },
)

export const IoK8sApiCoreV1HostIPSchema = t.Object(
  { ip: t.String({ description: 'ip is the IP address assigned to the host', default: '' }) },
  { description: 'HostIP represents a single IP address allocated to the host.' },
)

export const IoK8sApiCoreV1HostPathVolumeSourceSchema = t.Object(
  {
    path: t.String({
      description:
        'path of the directory on the host. If the path is a symlink, it will follow the link to the real path. More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
      default: '',
    }),
    type: t.Optional(
      t.String({
        description:
          'type for HostPath Volume Defaults to "" More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
      }),
    ),
  },
  {
    description:
      'Represents a host path mapped into a pod. Host path volumes do not support ownership management or SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema = t.Object(
  {
    chapAuthDiscovery: t.Optional(
      t.Boolean({
        description:
          'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication',
      }),
    ),
    chapAuthSession: t.Optional(
      t.Boolean({
        description: 'chapAuthSession defines whether support iSCSI Session CHAP authentication',
      }),
    ),
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi',
      }),
    ),
    initiatorName: t.Optional(
      t.String({
        description:
          'initiatorName is the custom iSCSI Initiator Name. If initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface <target portal>:<volume name> will be created for the connection.',
      }),
    ),
    iqn: t.String({ description: 'iqn is Target iSCSI Qualified Name.', default: '' }),
    iscsiInterface: t.Optional(
      t.String({
        description:
          "iscsiInterface is the interface Name that uses an iSCSI transport. Defaults to 'default' (tcp).",
        default: 'default',
      }),
    ),
    lun: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'lun is iSCSI Target Lun number.',
        default: 0,
      }),
    ),
    portals: t.Optional(
      t.Array(t.String(), {
        description:
          'portals is the iSCSI Target Portal List. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false.',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    targetPortal: t.String({
      description:
        'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
      default: '',
    }),
  },
  {
    description:
      'ISCSIPersistentVolumeSource represents an ISCSI disk. ISCSI volumes can only be mounted as read/write once. ISCSI volumes support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1ISCSIVolumeSourceSchema = t.Object(
  {
    chapAuthDiscovery: t.Optional(
      t.Boolean({
        description:
          'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication',
      }),
    ),
    chapAuthSession: t.Optional(
      t.Boolean({
        description: 'chapAuthSession defines whether support iSCSI Session CHAP authentication',
      }),
    ),
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi',
      }),
    ),
    initiatorName: t.Optional(
      t.String({
        description:
          'initiatorName is the custom iSCSI Initiator Name. If initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface <target portal>:<volume name> will be created for the connection.',
      }),
    ),
    iqn: t.String({ description: 'iqn is the target iSCSI Qualified Name.', default: '' }),
    iscsiInterface: t.Optional(
      t.String({
        description:
          "iscsiInterface is the interface Name that uses an iSCSI transport. Defaults to 'default' (tcp).",
        default: 'default',
      }),
    ),
    lun: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'lun represents iSCSI Target Lun number.',
        default: 0,
      }),
    ),
    portals: t.Optional(
      t.Array(t.String(), {
        description:
          'portals is the iSCSI Target Portal List. The portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false.',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    targetPortal: t.String({
      description:
        'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
      default: '',
    }),
  },
  {
    description:
      'Represents an ISCSI disk. ISCSI volumes can only be mounted as read/write once. ISCSI volumes support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1ImageVolumeSourceSchema = t.Object(
  {
    pullPolicy: t.Optional(
      t.String({
        description:
          "pullPolicy is the policy for pulling OCI objects. Possible values are: Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails. Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present. IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise.",
      }),
    ),
    reference: t.Optional(
      t.String({
        description:
          'reference is required: Image or artifact reference to be used. Behaves in the same way as pod.spec.containers[*].image. Pull secrets will be assembled in the same way as for the container image by looking up node credentials, SA image pull secrets, and pod spec image pull secrets. More info: https://kubernetes.io/docs/concepts/containers/images This field is optional to allow higher level config management to default or override container images in workload controllers like Deployments and StatefulSets.',
      }),
    ),
  },
  { description: 'ImageVolumeSource represents a image volume resource.' },
)

export const IoK8sApiCoreV1LimitRangeItemSchema = t.Object(
  {
    default: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'default specifies resource limit values by resource name. These are applied to containers which do not specify their own limits for those resources.',
      }),
    ),
    defaultRequest: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'defaultRequest specifies resource request values by resource name. These are applied to containers which do not specify their own requests for those resources.',
      }),
    ),
    max: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description: 'max usage constraints on this kind by resource name.',
      }),
    ),
    maxLimitRequestRatio: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'maxLimitRequestRatio if specified, the named resource must have a request and limit that are both non-zero where limit divided by request is less than or equal to the enumerated value; this represents the max burst for the named resource.',
      }),
    ),
    min: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description: 'min usage constraints on this kind by resource name.',
      }),
    ),
    type: t.String({ description: 'type of resource that this limit applies to.', default: '' }),
  },
  {
    description:
      'LimitRangeItem defines a min/max usage limit for any resource that matches on kind.',
  },
)

export const IoK8sApiCoreV1LimitRangeSpecSchema = t.Object(
  {
    limits: t.Array(IoK8sApiCoreV1LimitRangeItemSchema, {
      description: 'limits is the list of LimitRangeItem objects that are enforced.',
    }),
  },
  { description: 'LimitRangeSpec defines a min/max usage limit for resources that match on kind.' },
)

export const IoK8sApiCoreV1LimitRangeSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiCoreV1LimitRangeSpecSchema),
  },
  {
    description: 'LimitRange sets resource usage limits for each kind of resource in a Namespace.',
  },
)

export const IoK8sApiCoreV1LimitRangeListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1LimitRangeSchema, {
      description:
        'Items is a list of LimitRange objects. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'LimitRangeList is a list of LimitRange items.' },
)

export const IoK8sApiCoreV1PortStatusSchema = t.Object(
  {
    error: t.Optional(
      t.String({
        description:
          'error is to record the problem with the service port The format of the error shall comply with the following rules: - built-in error values shall be specified in this file and those shall use\n  CamelCase names\n- cloud provider specific error values must have names that comply with the\n  format foo.example.com/CamelCase.',
      }),
    ),
    port: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'port is the port number of the service port of which status is recorded here',
      default: 0,
    }),
    protocol: t.String({
      description:
        'protocol is the protocol of the service port of which status is recorded here The supported values are: "TCP", "UDP", "SCTP"',
      default: '',
    }),
  },
  { description: 'PortStatus represents the error condition of a service port' },
)

export const IoK8sApiCoreV1LoadBalancerIngressSchema = t.Object(
  {
    hostname: t.Optional(
      t.String({
        description:
          'hostname is set for load-balancer ingress points that are DNS based (typically AWS load-balancers)',
      }),
    ),
    ip: t.Optional(
      t.String({
        description:
          'ip is set for load-balancer ingress points that are IP based (typically GCE or OpenStack load-balancers)',
      }),
    ),
    ipMode: t.Optional(
      t.String({
        description:
          'ipMode specifies how the load-balancer IP behaves, and may only be specified when the ip field is specified. Setting this to "VIP" indicates that traffic is delivered to the node with the destination set to the load-balancer\'s IP and port. Setting this to "Proxy" indicates that traffic is delivered to the node or pod with the destination set to the node\'s IP and node port or the pod\'s IP and port. Service implementations may use this information to adjust traffic routing.',
      }),
    ),
    ports: t.Optional(
      t.Array(IoK8sApiCoreV1PortStatusSchema, {
        description:
          'ports is a list of records of service ports If used, every port defined in the service should have an entry in it',
      }),
    ),
  },
  {
    description:
      'LoadBalancerIngress represents the status of a load-balancer ingress point: traffic intended for the service should be sent to an ingress point.',
  },
)

export const IoK8sApiCoreV1LoadBalancerStatusSchema = t.Object(
  {
    ingress: t.Optional(
      t.Array(IoK8sApiCoreV1LoadBalancerIngressSchema, {
        description:
          'ingress is a list containing ingress points for the load-balancer. Traffic intended for the service should be sent to these ingress points.',
      }),
    ),
  },
  { description: 'LoadBalancerStatus represents the status of a load-balancer.' },
)

export const IoK8sApiCoreV1LocalVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type to mount. It applies only when the Path is a block device. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default value is to auto-select a filesystem if unspecified.',
      }),
    ),
    path: t.String({
      description:
        'path of the full path to the volume on the node. It can be either a directory or block device (disk, partition, ...).',
      default: '',
    }),
  },
  { description: 'Local represents directly-attached storage with node affinity' },
)

export const IoK8sApiCoreV1ModifyVolumeStatusSchema = t.Object(
  {
    status: t.Optional(
      t.String({
        description:
          'status is the status of the ControllerModifyVolume operation. It can be in any of following states:\n - Pending\n   Pending indicates that the PersistentVolumeClaim cannot be modified due to unmet requirements, such as\n   the specified VolumeAttributesClass not existing.\n - InProgress\n   InProgress indicates that the volume is being modified.\n - Infeasible\n  Infeasible indicates that the request has been rejected as invalid by the CSI driver. To\n\t  resolve the error, a valid VolumeAttributesClass needs to be specified.\nNote: New statuses can be added in the future. Consumers should check for unknown statuses and fail appropriately.',
        default: '',
      }),
    ),
    targetVolumeAttributesClassName: t.Optional(
      t.String({
        description:
          'targetVolumeAttributesClassName is the name of the VolumeAttributesClass the PVC currently being reconciled',
      }),
    ),
  },
  {
    description:
      'ModifyVolumeStatus represents the status object of ControllerModifyVolume operation',
  },
)

export const IoK8sApiCoreV1NFSVolumeSourceSchema = t.Object(
  {
    path: t.String({
      description:
        'path that is exported by the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      default: '',
    }),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly here will force the NFS export to be mounted with read-only permissions. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      }),
    ),
    server: t.String({
      description:
        'server is the hostname or IP address of the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
      default: '',
    }),
  },
  {
    description:
      'Represents an NFS mount that lasts the lifetime of a pod. NFS volumes do not support ownership management or SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1NamespaceSpecSchema = t.Object(
  {
    finalizers: t.Optional(
      t.Array(t.String(), {
        description:
          'finalizers is an opaque list of values that must be empty to permanently remove object from storage. More info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/',
      }),
    ),
  },
  { description: 'NamespaceSpec describes the attributes on a Namespace.' },
)

export const IoK8sApiCoreV1NamespaceConditionSchema = t.Object(
  {
    lastTransitionTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: t.Optional(
      t.String({
        description:
          'message is a human-readable message indicating details about last transition.',
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          "reason is the unique, one-word, CamelCase reason for the condition's last transition.",
      }),
    ),
    status: t.String({
      description: 'status of the condition, one of True, False, Unknown.',
      default: '',
    }),
    type: t.String({ description: 'type of namespace controller condition.', default: '' }),
  },
  { description: 'NamespaceCondition contains details about state of namespace.' },
)

export const IoK8sApiCoreV1NamespaceStatusSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(IoK8sApiCoreV1NamespaceConditionSchema, {
        description: "Represents the latest available observations of a namespace's current state.",
      }),
    ),
    phase: t.Optional(
      t.String({
        description:
          'Phase is the current lifecycle phase of the namespace. More info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/',
      }),
    ),
  },
  { description: 'NamespaceStatus is information about the current status of a Namespace.' },
)

export const IoK8sApiCoreV1NamespaceSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiCoreV1NamespaceSpecSchema),
    status: t.Optional(IoK8sApiCoreV1NamespaceStatusSchema),
  },
  { description: 'Namespace provides a scope for Names. Use of multiple namespaces is optional.' },
)

export const IoK8sApiCoreV1NamespaceListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1NamespaceSchema, {
      description:
        'Items is the list of Namespace objects in the list. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'NamespaceList is a list of Namespaces.' },
)

export const IoK8sApiCoreV1NodeConfigSourceSchema = t.Object(
  { configMap: t.Optional(IoK8sApiCoreV1ConfigMapNodeConfigSourceSchema) },
  {
    description:
      'NodeConfigSource specifies a source of node configuration. Exactly one subfield (excluding metadata) must be non-nil. This API is deprecated since 1.22',
  },
)

export const IoK8sApiCoreV1NodePodPreemptionPolicySchema = t.Object(
  {
    disableResizePreemption: t.Optional(
      t.Array(t.String(), {
        description:
          'disableResizePreemption lists the owners (e.g., autoscalers, operators, administrators) that have requested to disable scheduler and Kubelet preemption for in-place pod resize on this node. If this list is non-empty, resize-induced preemption is disabled on this node. This is a beta field and requires the InPlacePodVerticalScalingSchedulerPreemption feature gate to be enabled (enabled by default).',
      }),
    ),
  },
  {
    description:
      'NodePodPreemptionPolicy defines the node-level policies governing preemption for pods on this node.',
  },
)

export const IoK8sApiCoreV1TaintSchema = t.Object(
  {
    effect: t.String({
      description:
        'effect is the effect of the taint on pods that do not tolerate the taint. Required. Valid effects are NoSchedule, PreferNoSchedule and NoExecute.',
      default: '',
    }),
    key: t.String({
      description:
        'key is the taint key to be applied to a node. Required. The taint key to be applied to a node.',
      default: '',
    }),
    timeAdded: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    value: t.Optional(
      t.String({ description: 'value is the taint value corresponding to the taint key.' }),
    ),
  },
  {
    description:
      'The node this Taint is attached to has the "effect" on any pod that does not tolerate the Taint.',
  },
)

export const IoK8sApiCoreV1NodeSpecSchema = t.Object(
  {
    configSource: t.Optional(IoK8sApiCoreV1NodeConfigSourceSchema),
    externalID: t.Optional(
      t.String({
        description:
          'externalID is deprecated. Not all kubelets will set this field. Remove field after 1.13. see: https://issues.k8s.io/61966',
      }),
    ),
    podCIDR: t.Optional(
      t.String({ description: 'podCIDR represents the pod IP range assigned to the node.' }),
    ),
    podCIDRs: t.Optional(
      t.Array(t.String(), {
        description:
          'podCIDRs represents the IP ranges assigned to the node for usage by Pods on that node. If this field is specified, the 0th entry must match the podCIDR field. It may contain at most 1 value for each of IPv4 and IPv6.',
      }),
    ),
    podPreemptionPolicy: t.Optional(IoK8sApiCoreV1NodePodPreemptionPolicySchema),
    providerID: t.Optional(
      t.String({
        description:
          'providerID is the ID of the node assigned by the cloud provider in the format: <ProviderName>://<ProviderSpecificNodeID>',
      }),
    ),
    taints: t.Optional(
      t.Array(IoK8sApiCoreV1TaintSchema, {
        description: "taints if specified, is the node's taints.",
      }),
    ),
    unschedulable: t.Optional(
      t.Boolean({
        description:
          'unschedulable controls node schedulability of new pods. By default, node is schedulable. More info: https://kubernetes.io/docs/concepts/nodes/node/#manual-node-administration',
      }),
    ),
  },
  { description: 'NodeSpec describes the attributes that a node is created with.' },
)

export const IoK8sApiCoreV1NodeAddressSchema = t.Object(
  {
    address: t.String({ description: 'address is the node address.', default: '' }),
    type: t.String({
      description: 'type is the node address type, one of Hostname, ExternalIP or InternalIP.',
      default: '',
    }),
  },
  { description: "NodeAddress contains information for the node's address." },
)

export const IoK8sApiCoreV1NodeConditionSchema = t.Object(
  {
    lastHeartbeatTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    lastTransitionTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: t.Optional(
      t.String({
        description:
          'message is a human readable message indicating details about last transition.',
      }),
    ),
    reason: t.Optional(
      t.String({
        description: "reason is the (brief) reason for the condition's last transition.",
      }),
    ),
    status: t.String({
      description: 'status is the status of the condition, one of True, False, Unknown.',
      default: '',
    }),
    type: t.String({ description: 'type is the type of node condition.', default: '' }),
  },
  { description: 'NodeCondition contains condition information for a node.' },
)

export const IoK8sApiCoreV1NodeConfigStatusSchema = t.Object(
  {
    active: t.Optional(IoK8sApiCoreV1NodeConfigSourceSchema),
    assigned: t.Optional(IoK8sApiCoreV1NodeConfigSourceSchema),
    error: t.Optional(
      t.String({
        description:
          'error describes any problems reconciling the Spec.ConfigSource to the Active config. Errors may occur, for example, attempting to checkpoint Spec.ConfigSource to the local Assigned record, attempting to checkpoint the payload associated with Spec.ConfigSource, attempting to load or validate the Assigned config, etc. Errors may occur at different points while syncing config. Earlier errors (e.g. download or checkpointing errors) will not result in a rollback to LastKnownGood, and may resolve across Kubelet retries. Later errors (e.g. loading or validating a checkpointed config) will result in a rollback to LastKnownGood. In the latter case, it is usually possible to resolve the error by fixing the config assigned in Spec.ConfigSource. You can find additional information for debugging by searching the error message in the Kubelet log. Error is a human-readable description of the error state; machines can check whether or not Error is empty, but should not rely on the stability of the Error text across Kubelet versions.',
      }),
    ),
    lastKnownGood: t.Optional(IoK8sApiCoreV1NodeConfigSourceSchema),
  },
  {
    description:
      'NodeConfigStatus describes the status of the config assigned by Node.Spec.ConfigSource.',
  },
)

export const IoK8sApiCoreV1NodeDaemonEndpointsSchema = t.Object(
  { kubeletEndpoint: t.Optional(IoK8sApiCoreV1DaemonEndpointSchema) },
  { description: 'NodeDaemonEndpoints lists ports opened by daemons running on the Node.' },
)

export const IoK8sApiCoreV1NodeFeaturesSchema = t.Object(
  {
    supplementalGroupsPolicy: t.Optional(
      t.Boolean({
        description:
          'supplementalGroupsPolicy is set to true if the runtime supports SupplementalGroupsPolicy and ContainerUser.',
      }),
    ),
  },
  {
    description:
      'NodeFeatures describes the set of features implemented by the CRI implementation. The features contained in the NodeFeatures should depend only on the cri implementation independent of runtime handlers.',
  },
)

export const IoK8sApiCoreV1NodeSwapStatusSchema = t.Object(
  {
    capacity: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'capacity is the total amount of swap memory in bytes.',
      }),
    ),
  },
  { description: 'NodeSwapStatus represents swap memory information.' },
)

export const IoK8sApiCoreV1NodeSystemInfoSchema = t.Object(
  {
    architecture: t.String({ description: 'architecture reported by the node.', default: '' }),
    bootID: t.String({ description: 'bootID reported by the node.', default: '' }),
    containerRuntimeVersion: t.String({
      description:
        'containerRuntimeVersion reported by the node through runtime remote API (e.g. containerd://1.4.2).',
      default: '',
    }),
    kernelVersion: t.String({
      description:
        "kernelVersion is kernel Version reported by the node from 'uname -r' (e.g. 3.16.0-0.bpo.4-amd64).",
      default: '',
    }),
    kubeProxyVersion: t.String({
      description: 'kubeProxyVersion reported by the node, deprecated.',
      default: '',
    }),
    kubeletVersion: t.String({ description: 'kubeletVersion reported by the node.', default: '' }),
    machineID: t.String({
      description:
        'machineID reported by the node. For unique machine identification in the cluster this field is preferred. Learn more from man(5) machine-id: http://man7.org/linux/man-pages/man5/machine-id.5.html',
      default: '',
    }),
    operatingSystem: t.String({
      description: 'operatingSystem reported by the node.',
      default: '',
    }),
    osImage: t.String({
      description:
        'osImage reported by the node from /etc/os-release (e.g. Debian GNU/Linux 7 (wheezy)).',
      default: '',
    }),
    runningInUserNamespace: t.Optional(
      t.Boolean({
        description:
          'runningInUserNamespace indicates whether the node is running in a user namespace.',
      }),
    ),
    swap: t.Optional(IoK8sApiCoreV1NodeSwapStatusSchema),
    systemUUID: t.String({
      description:
        'systemUUID reported by the node. For unique machine identification MachineID is preferred. This field is specific to Red Hat hosts https://access.redhat.com/documentation/en-us/red_hat_subscription_management/1/html/rhsm/uuid',
      default: '',
    }),
  },
  { description: 'NodeSystemInfo is a set of ids/uuids to uniquely identify the node.' },
)

export const IoK8sApiCoreV1NodeRuntimeHandlerFeaturesSchema = t.Object(
  {
    cgroupNamespaces: t.Optional(
      t.Boolean({
        description:
          'cgroupNamespaces is set to true if the runtime handler supports specifying whether to use the host cgroup namespace for privileged and non-privileged containers.',
      }),
    ),
    recursiveReadOnlyMounts: t.Optional(
      t.Boolean({
        description:
          'recursiveReadOnlyMounts is set to true if the runtime handler supports RecursiveReadOnlyMounts.',
      }),
    ),
    userNamespaces: t.Optional(
      t.Boolean({
        description:
          'userNamespaces is set to true if the runtime handler supports UserNamespaces, including for volumes.',
      }),
    ),
  },
  {
    description:
      'NodeRuntimeHandlerFeatures is a set of features implemented by the runtime handler.',
  },
)

export const IoK8sApiCoreV1NodeRuntimeHandlerSchema = t.Object(
  {
    features: t.Optional(IoK8sApiCoreV1NodeRuntimeHandlerFeaturesSchema),
    name: t.Optional(
      t.String({
        description: 'name is the runtime handler name. Empty for the default runtime handler.',
        default: '',
      }),
    ),
  },
  { description: 'NodeRuntimeHandler is a set of runtime handler information.' },
)

export const IoK8sApiCoreV1NodeStatusSchema = t.Object(
  {
    addresses: t.Optional(
      t.Array(IoK8sApiCoreV1NodeAddressSchema, {
        description:
          "List of addresses reachable to the node. Queried from cloud provider, if available. More info: https://kubernetes.io/docs/reference/node/node-status/#addresses Note: This field is declared as mergeable, but the merge key is not sufficiently unique, which can cause data corruption when it is merged. Callers should instead use a full-replacement patch. See https://pr.k8s.io/79391 for an example. Consumers should assume that addresses can change during the lifetime of a Node. However, there are some exceptions where this may not be possible, such as Pods that inherit a Node's address in its own status or consumers of the downward API (status.hostIP).",
      }),
    ),
    allocatable: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'Allocatable represents the resources of a node that are available for scheduling. Defaults to Capacity.',
      }),
    ),
    capacity: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'Capacity represents the total resources of a node. More info: https://kubernetes.io/docs/reference/node/node-status/#capacity',
      }),
    ),
    conditions: t.Optional(
      t.Array(IoK8sApiCoreV1NodeConditionSchema, {
        description:
          'Conditions is an array of current observed node conditions. More info: https://kubernetes.io/docs/reference/node/node-status/#condition',
      }),
    ),
    config: t.Optional(IoK8sApiCoreV1NodeConfigStatusSchema),
    daemonEndpoints: t.Optional(IoK8sApiCoreV1NodeDaemonEndpointsSchema),
    declaredFeatures: t.Optional(
      t.Array(t.String(), {
        description:
          'DeclaredFeatures represents the features related to feature gates that are declared by the node.',
      }),
    ),
    features: t.Optional(IoK8sApiCoreV1NodeFeaturesSchema),
    images: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerImageSchema, {
        description: 'List of container images on this node',
      }),
    ),
    nodeInfo: t.Optional(IoK8sApiCoreV1NodeSystemInfoSchema),
    phase: t.Optional(
      t.String({
        description:
          'NodePhase is the recently observed lifecycle phase of the node. More info: https://kubernetes.io/docs/concepts/nodes/node/#phase The field is never populated, and now is deprecated.',
      }),
    ),
    runtimeHandlers: t.Optional(
      t.Array(IoK8sApiCoreV1NodeRuntimeHandlerSchema, {
        description: 'The available runtime handlers.',
      }),
    ),
    volumesAttached: t.Optional(
      t.Array(IoK8sApiCoreV1AttachedVolumeSchema, {
        description: 'List of volumes that are attached to the node.',
      }),
    ),
    volumesInUse: t.Optional(
      t.Array(t.String(), {
        description: 'List of attachable volumes in use (mounted) by the node.',
      }),
    ),
  },
  { description: 'NodeStatus is information about the current status of a node.' },
)

export const IoK8sApiCoreV1NodeSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiCoreV1NodeSpecSchema),
    status: t.Optional(IoK8sApiCoreV1NodeStatusSchema),
  },
  {
    description:
      'Node is a worker node in Kubernetes. Each node will have a unique identifier in the cache (i.e. in etcd).',
  },
)

export const IoK8sApiCoreV1NodeListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1NodeSchema, { description: 'List of nodes' }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  {
    description: 'NodeList is the whole list of all Nodes which have been registered with master.',
  },
)

export const IoK8sApiCoreV1VolumeNodeAffinitySchema = t.Object(
  { required: IoK8sApiCoreV1NodeSelectorSchema },
  {
    description:
      'VolumeNodeAffinity defines constraints that limit what nodes this volume can be accessed from.',
  },
)

export const IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    pdID: t.String({
      description: 'pdID is the ID that identifies Photon Controller persistent disk',
      default: '',
    }),
  },
  { description: 'Represents a Photon Controller persistent disk resource.' },
)

export const IoK8sApiCoreV1PortworxVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType represents the filesystem type to mount Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    volumeID: t.String({
      description: 'volumeID uniquely identifies a Portworx volume',
      default: '',
    }),
  },
  { description: 'PortworxVolumeSource represents a Portworx volume resource.' },
)

export const IoK8sApiCoreV1QuobyteVolumeSourceSchema = t.Object(
  {
    group: t.Optional(
      t.String({ description: 'group to map volume access to Default is no group' }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly here will force the Quobyte volume to be mounted with read-only permissions. Defaults to false.',
      }),
    ),
    registry: t.String({
      description:
        'registry represents a single or multiple Quobyte Registry services specified as a string as host:port pair (multiple entries are separated with commas) which acts as the central registry for volumes',
      default: '',
    }),
    tenant: t.Optional(
      t.String({
        description:
          'tenant owning the given Quobyte volume in the Backend Used with dynamically provisioned Quobyte volumes, value is set by the plugin',
      }),
    ),
    user: t.Optional(
      t.String({ description: 'user to map volume access to Defaults to serivceaccount user' }),
    ),
    volume: t.String({
      description: 'volume is a string that references an already created Quobyte volume by name.',
      default: '',
    }),
  },
  {
    description:
      'Represents a Quobyte mount that lasts the lifetime of a pod. Quobyte volumes do not support ownership management or SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1RBDPersistentVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#rbd',
      }),
    ),
    image: t.String({
      description:
        'image is the rados image name. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      default: '',
    }),
    keyring: t.Optional(
      t.String({
        description:
          'keyring is the path to key ring for RBDUser. Default is /etc/ceph/keyring. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: '/etc/ceph/keyring',
      }),
    ),
    monitors: t.Array(t.String(), {
      description:
        'monitors is a collection of Ceph monitors. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
    }),
    pool: t.Optional(
      t.String({
        description:
          'pool is the rados pool name. Default is rbd. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: 'rbd',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    user: t.Optional(
      t.String({
        description:
          'user is the rados user name. Default is admin. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: 'admin',
      }),
    ),
  },
  {
    description:
      'Represents a Rados Block Device mount that lasts the lifetime of a pod. RBD volumes support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Default is "xfs"',
        default: 'xfs',
      }),
    ),
    gateway: t.String({
      description: 'gateway is the host address of the ScaleIO API Gateway.',
      default: '',
    }),
    protectionDomain: t.Optional(
      t.String({
        description:
          'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1SecretReferenceSchema),
    sslEnabled: t.Optional(
      t.Boolean({
        description:
          'sslEnabled is the flag to enable/disable SSL communication with Gateway, default false',
      }),
    ),
    storageMode: t.Optional(
      t.String({
        description:
          'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned. Default is ThinProvisioned.',
        default: 'ThinProvisioned',
      }),
    ),
    storagePool: t.Optional(
      t.String({
        description:
          'storagePool is the ScaleIO Storage Pool associated with the protection domain.',
      }),
    ),
    system: t.String({
      description: 'system is the name of the storage system as configured in ScaleIO.',
      default: '',
    }),
    volumeName: t.String({
      description:
        'volumeName is the name of a volume already created in the ScaleIO system that is associated with this volume source.',
    }),
  },
  { description: 'ScaleIOPersistentVolumeSource represents a persistent ScaleIO volume' },
)

export const IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1ObjectReferenceSchema),
    volumeName: t.String({
      description:
        'volumeName is the human-readable name of the StorageOS volume.  Volume names are only unique within a namespace.',
    }),
    volumeNamespace: t.Optional(
      t.String({
        description:
          'volumeNamespace specifies the scope of the volume within StorageOS.  If no namespace is specified then the Pod\'s namespace will be used.  This allows the Kubernetes name scoping to be mirrored within StorageOS for tighter integration. Set VolumeName to any name to override the default behaviour. Set to "default" if you are not using namespaces within StorageOS. Namespaces that do not pre-exist within StorageOS will be created.',
      }),
    ),
  },
  { description: 'Represents a StorageOS persistent volume resource.' },
)

export const IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    storagePolicyID: t.Optional(
      t.String({
        description:
          'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.',
      }),
    ),
    storagePolicyName: t.Optional(
      t.String({
        description:
          'storagePolicyName is the storage Policy Based Management (SPBM) profile name.',
      }),
    ),
    volumePath: t.String({
      description: 'volumePath is the path that identifies vSphere volume vmdk',
      default: '',
    }),
  },
  { description: 'Represents a vSphere volume resource.' },
)

export const IoK8sApiCoreV1PersistentVolumeSpecSchema = t.Object(
  {
    accessModes: t.Optional(
      t.Array(t.String(), {
        description:
          'accessModes contains all ways the volume can be mounted. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes',
      }),
    ),
    awsElasticBlockStore: t.Optional(IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema),
    azureDisk: t.Optional(IoK8sApiCoreV1AzureDiskVolumeSourceSchema),
    azureFile: t.Optional(IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema),
    capacity: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          "capacity is the description of the persistent volume's resources and capacity. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#capacity",
      }),
    ),
    cephfs: t.Optional(IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema),
    cinder: t.Optional(IoK8sApiCoreV1CinderPersistentVolumeSourceSchema),
    claimRef: t.Optional(IoK8sApiCoreV1ObjectReferenceSchema),
    csi: t.Optional(IoK8sApiCoreV1CSIPersistentVolumeSourceSchema),
    fc: t.Optional(IoK8sApiCoreV1FCVolumeSourceSchema),
    flexVolume: t.Optional(IoK8sApiCoreV1FlexPersistentVolumeSourceSchema),
    flocker: t.Optional(IoK8sApiCoreV1FlockerVolumeSourceSchema),
    gcePersistentDisk: t.Optional(IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema),
    glusterfs: t.Optional(IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema),
    hostPath: t.Optional(IoK8sApiCoreV1HostPathVolumeSourceSchema),
    iscsi: t.Optional(IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema),
    local: t.Optional(IoK8sApiCoreV1LocalVolumeSourceSchema),
    mountOptions: t.Optional(
      t.Array(t.String(), {
        description:
          'mountOptions is the list of mount options, e.g. ["ro", "soft"]. Not validated - mount will simply fail if one is invalid. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes/#mount-options',
      }),
    ),
    nfs: t.Optional(IoK8sApiCoreV1NFSVolumeSourceSchema),
    nodeAffinity: t.Optional(IoK8sApiCoreV1VolumeNodeAffinitySchema),
    persistentVolumeReclaimPolicy: t.Optional(
      t.String({
        description:
          'persistentVolumeReclaimPolicy defines what happens to a persistent volume when released from its claim. Valid options are Retain (default for manually created PersistentVolumes), Delete (default for dynamically provisioned PersistentVolumes), and Recycle (deprecated). Recycle must be supported by the volume plugin underlying this PersistentVolume. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#reclaiming',
      }),
    ),
    photonPersistentDisk: t.Optional(IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema),
    portworxVolume: t.Optional(IoK8sApiCoreV1PortworxVolumeSourceSchema),
    quobyte: t.Optional(IoK8sApiCoreV1QuobyteVolumeSourceSchema),
    rbd: t.Optional(IoK8sApiCoreV1RBDPersistentVolumeSourceSchema),
    scaleIO: t.Optional(IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema),
    storageClassName: t.Optional(
      t.String({
        description:
          'storageClassName is the name of StorageClass to which this persistent volume belongs. Empty value means that this volume does not belong to any StorageClass.',
      }),
    ),
    storageos: t.Optional(IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema),
    volumeAttributesClassName: t.Optional(
      t.String({
        description:
          'volumeAttributesClassName is the name of VolumeAttributesClass to which this persistent volume belongs. Empty value is not allowed. When this field is not set, it indicates that this volume does not belong to any VolumeAttributesClass. This field is mutable and can be changed by the CSI driver after a volume has been updated successfully to a new class. For an unbound PersistentVolume, the volumeAttributesClassName will be matched with unbound PersistentVolumeClaims during the binding process.',
      }),
    ),
    volumeMode: t.Optional(
      t.String({
        description:
          'volumeMode defines if a volume is intended to be used with a formatted filesystem or to remain in raw block state. Value of Filesystem is implied when not included in spec.',
      }),
    ),
    vsphereVolume: t.Optional(IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema),
  },
  { description: 'PersistentVolumeSpec is the specification of a persistent volume.' },
)

export const IoK8sApiCoreV1PersistentVolumeStatusSchema = t.Object(
  {
    lastPhaseTransitionTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: t.Optional(
      t.String({
        description:
          'message is a human-readable message indicating details about why the volume is in this state.',
      }),
    ),
    phase: t.Optional(
      t.String({
        description:
          'phase indicates if a volume is available, bound to a claim, or released by a claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#phase',
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          'reason is a brief CamelCase string that describes any failure and is meant for machine parsing and tidy display in the CLI.',
      }),
    ),
  },
  { description: 'PersistentVolumeStatus is the current status of a persistent volume.' },
)

export const IoK8sApiCoreV1PersistentVolumeSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiCoreV1PersistentVolumeSpecSchema),
    status: t.Optional(IoK8sApiCoreV1PersistentVolumeStatusSchema),
  },
  {
    description:
      'PersistentVolume (PV) is a storage resource provisioned by an administrator. It is analogous to a node. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes',
  },
)

export const IoK8sApiCoreV1PersistentVolumeClaimConditionSchema = t.Object(
  {
    lastProbeTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    lastTransitionTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: t.Optional(
      t.String({
        description:
          'message is the human-readable message indicating details about last transition.',
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          'reason is a unique, this should be a short, machine understandable string that gives the reason for condition\'s last transition. If it reports "Resizing" that means the underlying persistent volume is being resized.',
      }),
    ),
    status: t.String({
      description:
        'status is the status of the condition. Can be True, False, Unknown. More info: https://kubernetes.io/docs/reference/kubernetes-api/config-and-storage-resources/persistent-volume-claim-v1/#:~:text=state%20of%20pvc-,conditions.status,-(string)%2C%20required',
      default: '',
    }),
    type: t.String({
      description:
        'type is the type of the condition. More info: https://kubernetes.io/docs/reference/kubernetes-api/config-and-storage-resources/persistent-volume-claim-v1/#:~:text=set%20to%20%27ResizeStarted%27.-,PersistentVolumeClaimCondition,-contains%20details%20about',
      default: '',
    }),
  },
  { description: 'PersistentVolumeClaimCondition contains details about state of pvc' },
)

export const IoK8sApiCoreV1VolumeHealthConditionSchema = t.Object(
  {
    message: t.Optional(
      t.String({
        description:
          'message is a human-readable description. Maximum permitted length of a message is 1024 bytes.',
      }),
    ),
    reason: t.String({
      description:
        'reason is a brief CamelCase machine-parseable reason. Together with status it forms the unique identity of a condition entry. Maximum permitted length of a reason is 256 bytes.',
      default: '',
    }),
    status: t.String({
      description:
        'status is the machine-parseable health category. Possible values are: - "Unknown": the driver reported an unknown health status, or a status Kubernetes does not recognize. The volume must not be considered healthy. - "Inaccessible": the volume cannot be accessed. - "DataLoss": data loss has been detected on the volume. - "Degraded": the volume is functioning with reduced capability. - "Healthy": the volume is healthy.\n\nThis field allows additional enum values to be added to VolumeHealthStatusType via CSI spec change. A future version of a CSI driver may emit health conditions that Kubernetes components are not aware of.\n\nA writer which does not know how to handle incoming new VolumeHealthStatusType may classify the status as unknown.\n\nA reader which does not know how to handle new VolumeHealthStatusType MUST only use it for health reporting purposes.',
      default: '',
    }),
  },
  {
    description:
      'VolumeHealthCondition represents a health condition reported for a volume. Both pod and PVC reuse this type to report volume health in their status fields.',
  },
)

export const IoK8sApiCoreV1VolumeHealthStatusSchema = t.Object(
  {
    healthConditions: t.Optional(
      t.Array(IoK8sApiCoreV1VolumeHealthConditionSchema, {
        description:
          'healthConditions is the set of health conditions reported by a CSI plugin. At most 16 conditions may be reported. An empty list means the CSI driver either does not support volume health or has not reported it yet. If the driver supports volume health and the volume is healthy, a Healthy condition is reported.',
      }),
    ),
    lastTransitionTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
  },
  {
    description:
      'VolumeHealthStatus contains health information for a volume reported by a CSI controller or node plugin.',
  },
)

export const IoK8sApiCoreV1PersistentVolumeClaimStatusSchema = t.Object(
  {
    accessModes: t.Optional(
      t.Array(t.String(), {
        description:
          'accessModes contains the actual access modes the volume backing the PVC has. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1',
      }),
    ),
    allocatedResourceStatuses: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'allocatedResourceStatuses stores status of resource being resized for the given PVC. Key names follow standard Kubernetes label syntax. Valid values are either:\n\t* Un-prefixed keys:\n\t\t- storage - the capacity of the volume.\n\t* Custom resources must use implementation-defined prefixed names such as "example.com/my-custom-resource"\nApart from above values - keys that are unprefixed or have kubernetes.io prefix are considered reserved and hence may not be used.\n\nClaimResourceStatus can be in any of following states:\n\t- ControllerResizeInProgress:\n\t\tState set when resize controller starts resizing the volume in control-plane.\n\t- ControllerResizeFailed:\n\t\tState set when resize has failed in resize controller with a terminal error.\n\t- NodeResizePending:\n\t\tState set when resize controller has finished resizing the volume but further resizing of\n\t\tvolume is needed on the node.\n\t- NodeResizeInProgress:\n\t\tState set when kubelet starts resizing the volume.\n\t- NodeResizeFailed:\n\t\tState set when resizing has failed in kubelet with a terminal error. Transient errors don\'t set\n\t\tNodeResizeFailed.\nFor example: if expanding a PVC for more capacity - this field can be one of the following states:\n\t- pvc.status.allocatedResourceStatus[\'storage\'] = "ControllerResizeInProgress"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "ControllerResizeFailed"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizePending"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizeInProgress"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizeFailed"\nWhen this field is not set, it means that no resize operation is in progress for the given PVC.\n\nA controller that receives PVC update with previously unknown resourceName or ClaimResourceStatus should ignore the update for the purpose it was designed. For example - a controller that only is responsible for resizing capacity of the volume, should ignore PVC updates that change other valid resources associated with PVC.',
      }),
    ),
    allocatedResources: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'allocatedResources tracks the resources allocated to a PVC including its capacity. Key names follow standard Kubernetes label syntax. Valid values are either:\n\t* Un-prefixed keys:\n\t\t- storage - the capacity of the volume.\n\t* Custom resources must use implementation-defined prefixed names such as "example.com/my-custom-resource"\nApart from above values - keys that are unprefixed or have kubernetes.io prefix are considered reserved and hence may not be used.\n\nCapacity reported here may be larger than the actual capacity when a volume expansion operation is requested. For storage quota, the larger value from allocatedResources and PVC.spec.resources is used. If allocatedResources is not set, PVC.spec.resources alone is used for quota calculation. If a volume expansion capacity request is lowered, allocatedResources is only lowered if there are no expansion operations in progress and if the actual volume capacity is equal or lower than the requested capacity.\n\nA controller that receives PVC update with previously unknown resourceName should ignore the update for the purpose it was designed. For example - a controller that only is responsible for resizing capacity of the volume, should ignore PVC updates that change other valid resources associated with PVC.',
      }),
    ),
    capacity: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description: 'capacity represents the actual resources of the underlying volume.',
      }),
    ),
    conditions: t.Optional(
      t.Array(IoK8sApiCoreV1PersistentVolumeClaimConditionSchema, {
        description:
          "conditions is the current Condition of persistent volume claim. If underlying persistent volume is being resized then the Condition will be set to 'Resizing'.",
      }),
    ),
    currentVolumeAttributesClassName: t.Optional(
      t.String({
        description:
          'currentVolumeAttributesClassName is the current name of the VolumeAttributesClass the PVC is using. When unset, there is no VolumeAttributeClass applied to this PersistentVolumeClaim',
      }),
    ),
    healthStatus: t.Optional(IoK8sApiCoreV1VolumeHealthStatusSchema),
    modifyVolumeStatus: t.Optional(IoK8sApiCoreV1ModifyVolumeStatusSchema),
    phase: t.Optional(
      t.String({ description: 'phase represents the current phase of PersistentVolumeClaim.' }),
    ),
  },
  {
    description: 'PersistentVolumeClaimStatus is the current status of a persistent volume claim.',
  },
)

export const IoK8sApiCoreV1PersistentVolumeClaimSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiCoreV1PersistentVolumeClaimSpecSchema),
    status: t.Optional(IoK8sApiCoreV1PersistentVolumeClaimStatusSchema),
  },
  { description: "PersistentVolumeClaim is a user's request for and claim to a persistent volume" },
)

export const IoK8sApiCoreV1PersistentVolumeClaimListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1PersistentVolumeClaimSchema, {
      description:
        'items is a list of persistent volume claims. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'PersistentVolumeClaimList is a list of PersistentVolumeClaim items.' },
)

export const IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema = t.Object(
  {
    claimName: t.String({
      description:
        'claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
      default: '',
    }),
    readOnly: t.Optional(
      t.Boolean({
        description: 'readOnly Will force the ReadOnly setting in VolumeMounts. Default false.',
      }),
    ),
  },
  {
    description:
      "PersistentVolumeClaimVolumeSource references the user's PVC in the same namespace. This volume finds the bound PV and mounts that volume for the pod. A PersistentVolumeClaimVolumeSource is, essentially, a wrapper around another type of volume that is owned by someone else (the system).",
  },
)

export const IoK8sApiCoreV1PersistentVolumeListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1PersistentVolumeSchema, {
      description:
        'items is a list of persistent volumes. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'PersistentVolumeList is a list of PersistentVolume items.' },
)

export const IoK8sApiCoreV1PodDNSConfigOptionSchema = t.Object(
  {
    name: t.Optional(
      t.String({ description: "name is this DNS resolver option's name. Required." }),
    ),
    value: t.Optional(t.String({ description: "value is this DNS resolver option's value." })),
  },
  { description: 'PodDNSConfigOption defines DNS resolver options of a pod.' },
)

export const IoK8sApiCoreV1PodDNSConfigSchema = t.Object(
  {
    nameservers: t.Optional(
      t.Array(t.String(), {
        description:
          'nameservers is a list of DNS name server IP addresses. This will be appended to the base nameservers generated from DNSPolicy. Duplicated nameservers will be removed.',
      }),
    ),
    options: t.Optional(
      t.Array(IoK8sApiCoreV1PodDNSConfigOptionSchema, {
        description:
          'options is a list of DNS resolver options. This will be merged with the base options generated from DNSPolicy. Duplicated entries will be removed. Resolution options given in Options will override those that appear in the base DNSPolicy.',
      }),
    ),
    searches: t.Optional(
      t.Array(t.String(), {
        description:
          'searches is a list of DNS search domains for host-name lookup. This will be appended to the base search paths generated from DNSPolicy. Duplicated search paths will be removed.',
      }),
    ),
  },
  {
    description:
      'PodDNSConfig defines the DNS parameters of a pod in addition to those generated from DNSPolicy.',
  },
)

export const IoK8sApiCoreV1PodOSSchema = t.Object(
  {
    name: t.String({
      description:
        'name is the name of the operating system. The currently supported values are linux and windows. Additional value may be defined in future and can be one of: https://github.com/opencontainers/runtime-spec/blob/master/config.md#platform-specific-configuration Clients should expect to handle additional values and treat unrecognized values in this field as os: null',
      default: '',
    }),
  },
  { description: 'PodOS defines the OS parameters of a pod.' },
)

export const IoK8sApiCoreV1PodReadinessGateSchema = t.Object(
  {
    conditionType: t.String({
      description:
        "conditionType refers to a condition in the pod's condition list with matching type.",
      default: '',
    }),
  },
  { description: 'PodReadinessGate contains the reference to a pod condition' },
)

export const IoK8sApiCoreV1PodResourceClaimSchema = t.Object(
  {
    name: t.String({
      description:
        'name uniquely identifies this resource claim inside the pod. This must be a DNS_LABEL.',
      default: '',
    }),
    resourceClaimName: t.Optional(
      t.String({
        description:
          'resourceClaimName is the name of a ResourceClaim object in the same namespace as this pod.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must be set.',
      }),
    ),
    resourceClaimTemplateName: t.Optional(
      t.String({
        description:
          "resourceClaimTemplateName is the name of a ResourceClaimTemplate object in the same namespace as this pod.\n\nThe template will be used to create a new ResourceClaim, which will be bound to this pod. When this pod is deleted, the ResourceClaim will also be deleted. The pod name and resource name, along with a generated component, will be used to form a unique name for the ResourceClaim, which will be recorded in pod.status.resourceClaimStatuses.\n\nWhen the DRAWorkloadResourceClaims feature gate is enabled and the pod belongs to a PodGroup that defines a PodGroupResourceClaim with the same Name and ResourceClaimTemplateName, this PodResourceClaim resolves to the ResourceClaim generated for the PodGroup. All pods in the group that define an equivalent PodResourceClaim matching the PodGroupResourceClaim's Name and ResourceClaimTemplateName share the same generated ResourceClaim. ResourceClaims generated for a PodGroup are owned by the PodGroup and their lifecycles are tied to the PodGroup instead of any individual pod.\n\nThis field is immutable and no changes will be made to the corresponding ResourceClaim by the control plane after creating the ResourceClaim.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must be set.",
      }),
    ),
  },
  {
    description:
      'PodResourceClaim references exactly one ResourceClaim, either directly or by naming a ResourceClaimTemplate which is then turned into a ResourceClaim for the pod.\n\nIt adds a name to it that uniquely identifies the ResourceClaim inside the Pod. Containers that need access to the ResourceClaim reference it with this name.\n\nWhen the DRAWorkloadResourceClaims feature gate is enabled and this Pod belongs to a PodGroup, a PodResourceClaim is matched to a PodGroupResourceClaim if all of their fields are equal (Name, ResourceClaimName, and ResourceClaimTemplateName). A matched claim references a single ResourceClaim shared across all Pods in the PodGroup, reserved for the PodGroup in ResourceClaimStatus.ReservedFor rather than for individual Pods.',
  },
)

export const IoK8sApiCoreV1PodSchedulingGateSchema = t.Object(
  {
    name: t.String({
      description:
        'name of the scheduling gate. Each scheduling gate must have a unique name field.',
      default: '',
    }),
  },
  { description: 'PodSchedulingGate is associated to a Pod to guard its scheduling.' },
)

export const IoK8sApiCoreV1PodSchedulingGroupSchema = t.Object(
  {
    podGroupName: t.Optional(
      t.String({
        description:
          'podGroupName specifies the name of the standalone PodGroup object that represents the runtime instance of this group. Must be a DNS subdomain.',
      }),
    ),
  },
  {
    description:
      'PodSchedulingGroup identifies the runtime scheduling group instance that a Pod belongs to. The scheduler uses this information to apply workload-aware scheduling semantics. Exactly one field must be specified.',
  },
)

export const IoK8sApiCoreV1SysctlSchema = t.Object(
  {
    name: t.String({ description: 'name of a property to set', default: '' }),
    value: t.String({ description: 'value of a property to set', default: '' }),
  },
  { description: 'Sysctl defines a kernel parameter to be set' },
)

export const IoK8sApiCoreV1PodSecurityContextSchema = t.Object(
  {
    appArmorProfile: t.Optional(IoK8sApiCoreV1AppArmorProfileSchema),
    fsGroup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          "fsGroup is a special supplemental group that applies to all containers in a pod. Some volume types allow the Kubelet to change the ownership of that volume to be owned by the pod:\n\n1. The owning GID will be the FSGroup 2. The setgid bit is set (new files created in the volume will be owned by FSGroup) 3. The permission bits are OR'd with rw-rw----\n\nIf unset, the Kubelet will not modify the ownership and permissions of any volume. Note that this field cannot be set when spec.os.name is windows.",
      }),
    ),
    fsGroupChangePolicy: t.Optional(
      t.String({
        description:
          'fsGroupChangePolicy defines behavior of changing ownership and permission of the volume before being exposed inside Pod. This field will only apply to volume types which support fsGroup based ownership(and permissions). It will have no effect on ephemeral volume types such as: secret, configmaps and emptydir. Valid values are "OnRootMismatch" and "Always". If not specified, "Always" is used. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    runAsGroup: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'runAsGroup is the GID to run the entrypoint of the container process. Uses runtime default if unset. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence for that container. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    runAsNonRoot: t.Optional(
      t.Boolean({
        description:
          'runAsNonRoot indicates that the container must run as a non-root user. If true, the Kubelet will validate the image at runtime to ensure that it does not run as UID 0 (root) and fail to start the container if it does. If unset or false, no such validation will be performed. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
      }),
    ),
    runAsUser: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'runAsUser is the UID to run the entrypoint of the container process. Defaults to user specified in image metadata if unspecified. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence for that container. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    seLinuxChangePolicy: t.Optional(
      t.String({
        description:
          'seLinuxChangePolicy defines how the container\'s SELinux label is applied to all volumes used by the Pod. It has no effect on nodes that do not support SELinux or to volumes does not support SELinux. Valid values are "MountOption" and "Recursive".\n\n"Recursive" means relabeling of all files on all Pod volumes by the container runtime. This may be slow for large volumes, but allows mixing privileged and unprivileged Pods sharing the same volume on the same node.\n\n"MountOption" mounts all eligible Pod volumes with `-o context` mount option. This requires all Pods that share the same volume to use the same SELinux label. It is not possible to share the same volume among privileged and unprivileged Pods. Eligible volumes are in-tree FibreChannel and iSCSI volumes, and all CSI volumes whose CSI driver announces SELinux support by setting spec.seLinuxMount: true in their CSIDriver instance. Other volumes are always re-labelled recursively.\n\nIf not specified, "MountOption" is used.\n\nThis field affects only Pods that have SELinux label set, either in PodSecurityContext or in SecurityContext of all containers.\n\nAll Pods that use the same volume should use the same seLinuxChangePolicy, otherwise some pods can get stuck in ContainerCreating state. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    seLinuxOptions: t.Optional(IoK8sApiCoreV1SELinuxOptionsSchema),
    seccompProfile: t.Optional(IoK8sApiCoreV1SeccompProfileSchema),
    supplementalGroups: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
        description:
          "supplementalGroups is a list of groups applied to the first process run in each container, in addition to the container's primary GID and fsGroup (if specified).  If the SupplementalGroupsPolicy feature is enabled, the supplementalGroupsPolicy field determines whether these are in addition to or instead of any group memberships defined in the container image. If unspecified, no additional groups are added, though group memberships defined in the container image may still be used, depending on the supplementalGroupsPolicy field. Note that this field cannot be set when spec.os.name is windows.",
      }),
    ),
    supplementalGroupsPolicy: t.Optional(
      t.String({
        description:
          'supplementalGroupsPolicy defines how supplemental groups of the first container processes are calculated. Valid values are "Merge" and "Strict". If not specified, "Merge" is used. The container runtime must implement support for this feature. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    sysctls: t.Optional(
      t.Array(IoK8sApiCoreV1SysctlSchema, {
        description:
          'sysctls hold a list of namespaced sysctls used for the pod. Pods with unsupported sysctls (by the container runtime) might fail to launch. Note that this field cannot be set when spec.os.name is windows.',
      }),
    ),
    windowsOptions: t.Optional(IoK8sApiCoreV1WindowsSecurityContextOptionsSchema),
  },
  {
    description:
      'PodSecurityContext holds pod-level security attributes and common container settings. Some fields are also present in container.securityContext.  Field values of container.securityContext take precedence over field values of PodSecurityContext.',
  },
)

export const IoK8sApiCoreV1TolerationSchema = t.Object(
  {
    effect: t.Optional(
      t.String({
        description:
          'effect indicates the taint effect to match. Empty means match all taint effects. When specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'key is the taint key that the toleration applies to. Empty means match all taint keys. If the key is empty, operator must be Exists; this combination means to match all values and all keys.',
      }),
    ),
    operator: t.Optional(
      t.String({
        description:
          "operator represents a key's relationship to the value. Valid operators are Exists, Equal, Lt, and Gt. Defaults to Equal. Exists is equivalent to wildcard for value, so that a pod can tolerate all taints of a particular category. Lt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).",
      }),
    ),
    tolerationSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'tolerationSeconds represents the period of time the toleration (which must be of effect NoExecute, otherwise this field is ignored) tolerates the taint. By default, it is not set, which means tolerate the taint forever (do not evict). Zero and negative values will be treated as 0 (evict immediately) by the system.',
      }),
    ),
    value: t.Optional(
      t.String({
        description:
          'value is the taint value the toleration matches to. If the operator is Exists, the value should be empty, otherwise just a regular string.',
      }),
    ),
  },
  {
    description:
      'The pod this Toleration is attached to tolerates any taint that matches the triple <key,value,effect> using the matching operator <operator>.',
  },
)

export const IoK8sApiCoreV1TopologySpreadConstraintSchema = t.Object(
  {
    labelSelector: t.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    matchLabelKeys: t.Optional(
      t.Array(t.String(), {
        description:
          "matchLabelKeys is a set of pod label keys to select the pods over which spreading will be calculated. The keys are used to lookup values from the incoming pod labels, those key-value labels are ANDed with labelSelector to select the group of existing pods over which spreading will be calculated for the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector. MatchLabelKeys cannot be set when LabelSelector isn't set. Keys that don't exist in the incoming pod labels will be ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default).",
      }),
    ),
    maxSkew: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        "maxSkew describes the degree to which pods may be unevenly distributed. When `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference between the number of matching pods in the target topology and the global minimum. The global minimum is the minimum number of matching pods in an eligible domain or zero if the number of eligible domains is less than MinDomains. For example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same labelSelector spread as 2/2/1: In this case, the global minimum is 1. | zone1 | zone2 | zone3 | |  P P  |  P P  |   P   | - if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2; scheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2) violate MaxSkew(1). - if MaxSkew is 2, incoming pod can be scheduled onto any zone. When `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence to topologies that satisfy it. It's a required field. Default value is 1 and 0 is not allowed.",
      default: 0,
    }),
    minDomains: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'minDomains indicates a minimum number of eligible domains. When the number of eligible domains with matching topology keys is less than minDomains, Pod Topology Spread treats "global minimum" as 0, and then the calculation of Skew is performed. And when the number of eligible domains with matching topology keys equals or greater than minDomains, this value has no effect on scheduling. As a result, when the number of eligible domains is less than minDomains, scheduler won\'t schedule more than maxSkew Pods to those domains. If value is nil, the constraint behaves as if MinDomains is equal to 1. Valid values are integers greater than 0. When value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same labelSelector spread as 2/2/2: | zone1 | zone2 | zone3 | |  P P  |  P P  |  P P  | The number of domains is less than 5(MinDomains), so "global minimum" is treated as 0. In this situation, new pod with the same labelSelector cannot be scheduled, because computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones, it will violate MaxSkew.',
      }),
    ),
    nodeAffinityPolicy: t.Optional(
      t.String({
        description:
          "nodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector when calculating pod topology spread skew. Options are: - Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations. - Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy.",
      }),
    ),
    nodeTaintsPolicy: t.Optional(
      t.String({
        description:
          'nodeTaintsPolicy indicates how we will treat node taints when calculating pod topology spread skew. Options are: - Honor: nodes without taints, along with tainted nodes for which the incoming pod has a toleration, are included. - Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy.',
      }),
    ),
    topologyKey: t.String({
      description:
        'topologyKey is the key of node labels. Nodes that have a label with this key and identical values are considered to be in the same topology. We consider each <key, value> as a "bucket", and try to put balanced number of pods into each bucket. We define a domain as a particular instance of a topology. Also, we define an eligible domain as a domain whose nodes meet the requirements of nodeAffinityPolicy and nodeTaintsPolicy. e.g. If TopologyKey is "kubernetes.io/hostname", each Node is a domain of that topology. And, if TopologyKey is "topology.kubernetes.io/zone", each zone is a domain of that topology. It\'s a required field.',
      default: '',
    }),
    whenUnsatisfiable: t.String({
      description:
        'whenUnsatisfiable indicates how to deal with a pod if it doesn\'t satisfy the spread constraint. - DoNotSchedule (default) tells the scheduler not to schedule it. - ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered "Unsatisfiable" for an incoming pod if and only if every possible node assignment for that pod would violate "MaxSkew" on some topology. For example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same labelSelector spread as 3/1/1: | zone1 | zone2 | zone3 | | P P P |   P   |   P   | If WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled to zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies MaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler won\'t make it *more* imbalanced. It\'s a required field.',
      default: '',
    }),
  },
  {
    description:
      'TopologySpreadConstraint specifies how to spread matching pods among the given topology.',
  },
)

export const IoK8sApiCoreV1PodCertificateProjectionSchema = t.Object(
  {
    certificateChainPath: t.Optional(
      t.String({
        description:
          'certificateChainPath is the path to write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath and certificateChainPath, your application needs to check that the key and leaf certificate are consistent, because it is possible to read the files mid-rotation.',
      }),
    ),
    credentialBundlePath: t.Optional(
      t.String({
        description:
          "credentialBundlePath is the path to write the credential bundle at in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks. The first PEM block is a PRIVATE KEY block, containing a PKCS#8 private key.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued certificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single atomic read that retrieves a consistent key and certificate chain.  If you project them to separate files, your application code will need to additionally check that the leaf certificate was issued to the key.",
      }),
    ),
    keyPath: t.Optional(
      t.String({
        description:
          'keyPath is the path to write the key at in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath and certificateChainPath, your application needs to check that the key and leaf certificate are consistent, because it is possible to read the files mid-rotation.',
      }),
    ),
    keyType: t.String({
      description:
        'keyType is the type of keypair Kubelet will generate for the pod.\n\nValid values are "RSA3072", "RSA4096", "ECDSAP256", "ECDSAP384", "ECDSAP521", "ED25519", "MLDSA44", "MLDSA65", and "MLDSA87".\n\nMLDSA key types are only allowed when the PodCertificateMLDSA feature gate is enabled.',
    }),
    maxExpirationSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'maxExpirationSeconds is the maximum lifetime permitted for the certificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it generates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver will reject values shorter than 3600 (1 hour).  The maximum allowable value is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any lifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600 seconds (1 hour).  This constraint is enforced by kube-apiserver. `kubernetes.io` signers will never issue certificates with a lifetime longer than 24 hours.',
      }),
    ),
    signerName: t.String({
      description:
        "signerName is the name of the signer. Kubelet's generated CSRs will be addressed to this signer.",
    }),
    user: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
    userAnnotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'userAnnotations allow pod authors to pass additional information to the signer implementation.  Kubernetes does not restrict or validate this metadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of the PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations, with the addition that all keys must be domain-prefixed. No restrictions are placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should deny requests that contain keys they do not recognize.',
      }),
    ),
  },
  {
    description:
      'PodCertificateProjection provides a private key and X.509 certificate in the pod filesystem.',
  },
)

export const IoK8sApiCoreV1SecretProjectionSchema = t.Object(
  {
    items: t.Optional(
      t.Array(IoK8sApiCoreV1KeyToPathSchema, {
        description:
          "items if unspecified, each key-value pair in the Data field of the referenced Secret will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the Secret, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
        default: '',
      }),
    ),
    optional: t.Optional(
      t.Boolean({
        description: 'optional field specify whether the Secret or its key must be defined',
      }),
    ),
  },
  {
    description:
      "Adapts a secret into a projected volume.\n\nThe contents of the target Secret's Data field will be presented in a projected volume as files using the keys in the Data field as the file names. Note that this is identical to a secret volume source without the default mode.",
  },
)

export const IoK8sApiCoreV1ServiceAccountTokenProjectionSchema = t.Object(
  {
    audience: t.Optional(
      t.String({
        description:
          'audience is the intended audience of the token. A recipient of a token must identify itself with an identifier specified in the audience of the token, and otherwise should reject the token. The audience defaults to the identifier of the apiserver.',
      }),
    ),
    expirationSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'expirationSeconds is the requested duration of validity of the service account token. As the token approaches expiration, the kubelet volume plugin will proactively rotate the service account token. The kubelet will start trying to rotate the token if the token is older than 80 percent of its time to live or if the token is older than 24 hours.Defaults to 1 hour and must be at least 10 minutes.',
      }),
    ),
    path: t.String({
      description:
        'path is the path relative to the mount point of the file to project the token into.',
      default: '',
    }),
    user: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
  },
  {
    description:
      'ServiceAccountTokenProjection represents a projected service account token volume. This projection can be used to insert a service account token into the pods runtime filesystem for use against APIs (Kubernetes API Server or otherwise).',
  },
)

export const IoK8sApiCoreV1VolumeProjectionSchema = t.Object(
  {
    clusterTrustBundle: t.Optional(IoK8sApiCoreV1ClusterTrustBundleProjectionSchema),
    configMap: t.Optional(IoK8sApiCoreV1ConfigMapProjectionSchema),
    downwardAPI: t.Optional(IoK8sApiCoreV1DownwardAPIProjectionSchema),
    podCertificate: t.Optional(IoK8sApiCoreV1PodCertificateProjectionSchema),
    secret: t.Optional(IoK8sApiCoreV1SecretProjectionSchema),
    serviceAccountToken: t.Optional(IoK8sApiCoreV1ServiceAccountTokenProjectionSchema),
  },
  {
    description:
      'Projection that may be projected along with other supported volume types. Exactly one of these fields must be set.',
  },
)

export const IoK8sApiCoreV1ProjectedVolumeSourceSchema = t.Object(
  {
    defaultMode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'defaultMode are the mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    defaultUser: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
    sources: t.Optional(
      t.Array(IoK8sApiCoreV1VolumeProjectionSchema, {
        description:
          'sources is the list of volume projections. Each entry in this list handles one source.',
      }),
    ),
  },
  { description: 'Represents a projected volume source' },
)

export const IoK8sApiCoreV1RBDVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#rbd',
      }),
    ),
    image: t.String({
      description:
        'image is the rados image name. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      default: '',
    }),
    keyring: t.Optional(
      t.String({
        description:
          'keyring is the path to key ring for RBDUser. Default is /etc/ceph/keyring. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: '/etc/ceph/keyring',
      }),
    ),
    monitors: t.Array(t.String(), {
      description:
        'monitors is a collection of Ceph monitors. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
    }),
    pool: t.Optional(
      t.String({
        description:
          'pool is the rados pool name. Default is rbd. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: 'rbd',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    user: t.Optional(
      t.String({
        description:
          'user is the rados user name. Default is admin. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
        default: 'admin',
      }),
    ),
  },
  {
    description:
      'Represents a Rados Block Device mount that lasts the lifetime of a pod. RBD volumes support ownership management and SELinux relabeling.',
  },
)

export const IoK8sApiCoreV1ScaleIOVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Default is "xfs".',
        default: 'xfs',
      }),
    ),
    gateway: t.String({
      description: 'gateway is the host address of the ScaleIO API Gateway.',
      default: '',
    }),
    protectionDomain: t.Optional(
      t.String({
        description:
          'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    sslEnabled: t.Optional(
      t.Boolean({
        description: 'sslEnabled Flag enable/disable SSL communication with Gateway, default false',
      }),
    ),
    storageMode: t.Optional(
      t.String({
        description:
          'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned. Default is ThinProvisioned.',
        default: 'ThinProvisioned',
      }),
    ),
    storagePool: t.Optional(
      t.String({
        description:
          'storagePool is the ScaleIO Storage Pool associated with the protection domain.',
      }),
    ),
    system: t.String({
      description: 'system is the name of the storage system as configured in ScaleIO.',
      default: '',
    }),
    volumeName: t.String({
      description:
        'volumeName is the name of a volume already created in the ScaleIO system that is associated with this volume source.',
    }),
  },
  { description: 'ScaleIOVolumeSource represents a persistent ScaleIO volume' },
)

export const IoK8sApiCoreV1SecretVolumeSourceSchema = t.Object(
  {
    defaultMode: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'defaultMode is Optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
      }),
    ),
    defaultUser: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
      }),
    ),
    items: t.Optional(
      t.Array(IoK8sApiCoreV1KeyToPathSchema, {
        description:
          "items If unspecified, each key-value pair in the Data field of the referenced Secret will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the Secret, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
      }),
    ),
    optional: t.Optional(
      t.Boolean({
        description: 'optional field specify whether the Secret or its keys must be defined',
      }),
    ),
    secretName: t.Optional(
      t.String({
        description:
          "secretName is the name of the secret in the pod's namespace to use. More info: https://kubernetes.io/docs/concepts/storage/volumes#secret",
      }),
    ),
  },
  {
    description:
      "Adapts a Secret into a volume.\n\nThe contents of the target Secret's Data field will be presented in a volume as files using the keys in the Data field as the file names. Secret volumes support ownership management and SELinux relabeling.",
  },
)

export const IoK8sApiCoreV1StorageOSVolumeSourceSchema = t.Object(
  {
    fsType: t.Optional(
      t.String({
        description:
          'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
      }),
    ),
    readOnly: t.Optional(
      t.Boolean({
        description:
          'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
      }),
    ),
    secretRef: t.Optional(IoK8sApiCoreV1LocalObjectReferenceSchema),
    volumeName: t.String({
      description:
        'volumeName is the human-readable name of the StorageOS volume.  Volume names are only unique within a namespace.',
    }),
    volumeNamespace: t.Optional(
      t.String({
        description:
          'volumeNamespace specifies the scope of the volume within StorageOS.  If no namespace is specified then the Pod\'s namespace will be used.  This allows the Kubernetes name scoping to be mirrored within StorageOS for tighter integration. Set VolumeName to any name to override the default behaviour. Set to "default" if you are not using namespaces within StorageOS. Namespaces that do not pre-exist within StorageOS will be created.',
      }),
    ),
  },
  { description: 'Represents a StorageOS persistent volume resource.' },
)

export const IoK8sApiCoreV1VolumeSchema = t.Object(
  {
    awsElasticBlockStore: t.Optional(IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema),
    azureDisk: t.Optional(IoK8sApiCoreV1AzureDiskVolumeSourceSchema),
    azureFile: t.Optional(IoK8sApiCoreV1AzureFileVolumeSourceSchema),
    cephfs: t.Optional(IoK8sApiCoreV1CephFSVolumeSourceSchema),
    cinder: t.Optional(IoK8sApiCoreV1CinderVolumeSourceSchema),
    configMap: t.Optional(IoK8sApiCoreV1ConfigMapVolumeSourceSchema),
    csi: t.Optional(IoK8sApiCoreV1CSIVolumeSourceSchema),
    downwardAPI: t.Optional(IoK8sApiCoreV1DownwardAPIVolumeSourceSchema),
    emptyDir: t.Optional(IoK8sApiCoreV1EmptyDirVolumeSourceSchema),
    ephemeral: t.Optional(IoK8sApiCoreV1EphemeralVolumeSourceSchema),
    fc: t.Optional(IoK8sApiCoreV1FCVolumeSourceSchema),
    flexVolume: t.Optional(IoK8sApiCoreV1FlexVolumeSourceSchema),
    flocker: t.Optional(IoK8sApiCoreV1FlockerVolumeSourceSchema),
    gcePersistentDisk: t.Optional(IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema),
    gitRepo: t.Optional(IoK8sApiCoreV1GitRepoVolumeSourceSchema),
    glusterfs: t.Optional(IoK8sApiCoreV1GlusterfsVolumeSourceSchema),
    hostPath: t.Optional(IoK8sApiCoreV1HostPathVolumeSourceSchema),
    image: t.Optional(IoK8sApiCoreV1ImageVolumeSourceSchema),
    iscsi: t.Optional(IoK8sApiCoreV1ISCSIVolumeSourceSchema),
    name: t.String({
      description:
        'name of the volume. Must be a DNS_LABEL and unique within the pod. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      default: '',
    }),
    nfs: t.Optional(IoK8sApiCoreV1NFSVolumeSourceSchema),
    persistentVolumeClaim: t.Optional(IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema),
    photonPersistentDisk: t.Optional(IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema),
    portworxVolume: t.Optional(IoK8sApiCoreV1PortworxVolumeSourceSchema),
    projected: t.Optional(IoK8sApiCoreV1ProjectedVolumeSourceSchema),
    quobyte: t.Optional(IoK8sApiCoreV1QuobyteVolumeSourceSchema),
    rbd: t.Optional(IoK8sApiCoreV1RBDVolumeSourceSchema),
    scaleIO: t.Optional(IoK8sApiCoreV1ScaleIOVolumeSourceSchema),
    secret: t.Optional(IoK8sApiCoreV1SecretVolumeSourceSchema),
    storageos: t.Optional(IoK8sApiCoreV1StorageOSVolumeSourceSchema),
    vsphereVolume: t.Optional(IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema),
  },
  {
    description:
      'Volume represents a named volume in a pod that may be accessed by any container in the pod.',
  },
)

export const IoK8sApiCoreV1PodSpecSchema = t.Object(
  {
    activeDeadlineSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'activeDeadlineSeconds is the optional duration in seconds the pod may be active on the node relative to StartTime before the system will actively try to mark it failed and kill associated containers. Value must be a positive integer.',
      }),
    ),
    affinity: t.Optional(IoK8sApiCoreV1AffinitySchema),
    automountServiceAccountToken: t.Optional(
      t.Boolean({
        description:
          'automountServiceAccountToken indicates whether a service account token should be automatically mounted.',
      }),
    ),
    containers: t.Array(IoK8sApiCoreV1ContainerSchema, {
      description:
        'containers is the list of containers belonging to the pod. Containers cannot currently be added or removed. There must be at least one container in a Pod. Cannot be updated.',
    }),
    dnsConfig: t.Optional(IoK8sApiCoreV1PodDNSConfigSchema),
    dnsPolicy: t.Optional(
      t.String({
        description:
          "dnsPolicy sets the DNS policy for the pod. Defaults to \"ClusterFirst\". Valid values are 'ClusterFirstWithHostNet', 'ClusterFirst', 'Default' or 'None'. DNS parameters given in DNSConfig will be merged with the policy selected with DNSPolicy. To have DNS options set along with hostNetwork, you have to specify DNS policy explicitly to 'ClusterFirstWithHostNet'.",
      }),
    ),
    enableServiceLinks: t.Optional(
      t.Boolean({
        description:
          "enableServiceLinks indicates whether information about services should be injected into pod's environment variables, matching the syntax of Docker links. Optional: Defaults to true.",
      }),
    ),
    ephemeralContainers: t.Optional(
      t.Array(IoK8sApiCoreV1EphemeralContainerSchema, {
        description:
          "ephemeralContainers is the list of ephemeral containers run in this pod. Ephemeral containers may be run in an existing pod to perform user-initiated actions such as debugging. This list cannot be specified when creating a pod, and it cannot be modified by updating the pod spec. In order to add an ephemeral container to an existing pod, use the pod's ephemeralcontainers subresource.",
      }),
    ),
    evictionResponders: t.Optional(
      t.Array(IoK8sApiCoreV1EvictionResponderSchema, {
        description:
          'evictionResponders reference responders that react to Evictions based on EvictionRequests. Responders should observe and communicate through the Eviction Resource API to help with the graceful termination of a pod. The responders are selected sequentially, according to their specified priority.\n\nResponders should periodically report on an eviction progress by updating the .status.responders[].heartbeatTime field of the Eviction object. If this field is not updated within the heartbeat deadline defined by the Eviction API (currently 20 minutes), the eviction is passed over to the next responder with a lower priority. If there is no other responder, the last default imperative-eviction.k8s.io/evictor responder with a priority of 100 will evict the pod using the imperative Eviction API (pods/<name>/eviction subresource).\n\nThe maximum length of the responders list is 10. Responders are not supported when the pod is part of a PodGroup (.spec.schedulingGroup is set). This field can only be set on creation and is immutable afterwards.',
      }),
    ),
    hostAliases: t.Optional(
      t.Array(IoK8sApiCoreV1HostAliasSchema, {
        description:
          "hostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts file if specified.",
      }),
    ),
    hostIPC: t.Optional(
      t.Boolean({
        description: "hostIPC uses the host's ipc namespace. Optional: Default to false.",
      }),
    ),
    hostNetwork: t.Optional(
      t.Boolean({
        description:
          "hostNetwork indicates that the pod should use the host's network namespace. When using hostNetwork you should specify ports so the scheduler is aware. When `hostNetwork` is true, specified `hostPort` fields in port definitions must match `containerPort`, and unspecified `hostPort` fields in port definitions are defaulted to match `containerPort`. Default to false. When true, podNetwork may not be set: the pod has no network namespace of its own.",
      }),
    ),
    hostPID: t.Optional(
      t.Boolean({
        description: "hostPID uses the host's pid namespace. Optional: Default to false.",
      }),
    ),
    hostUsers: t.Optional(
      t.Boolean({
        description:
          "hostUsers specifies whether to use the host's user namespace. Optional: Default to true. If set to true or not present, the pod will be run in the host user namespace, useful for when the pod needs a feature only available to the host user namespace, such as loading a kernel module with CAP_SYS_MODULE. When set to false, a new userns is created for the pod. Setting false is useful for mitigating container breakout vulnerabilities even allowing users to run their containers as root without actually having root privileges on the host.",
      }),
    ),
    hostname: t.Optional(
      t.String({
        description:
          "hostname specifies the hostname of the Pod If not specified, the pod's hostname will be set to a system-defined value.",
      }),
    ),
    hostnameOverride: t.Optional(
      t.String({
        description:
          "hostnameOverride specifies an explicit override for the pod's hostname as perceived by the pod. This field only specifies the pod's hostname and does not affect its DNS records. When this field is set to a non-empty string: - It takes precedence over the values set in `hostname` and `subdomain`. - The Pod's hostname will be set to this value. - `setHostnameAsFQDN` must be nil or set to false. - `hostNetwork` must be set to false.\n\nThis field must be a valid DNS subdomain as defined in RFC 1123 and contain at most 64 characters.",
      }),
    ),
    imagePullSecrets: t.Optional(
      t.Array(IoK8sApiCoreV1LocalObjectReferenceSchema, {
        description:
          'imagePullSecrets is an optional list of references to secrets in the same namespace to use for pulling any of the images used by this PodSpec. If specified, these secrets will be passed to individual puller implementations for them to use. More info: https://kubernetes.io/docs/concepts/containers/images#specifying-imagepullsecrets-on-a-pod',
      }),
    ),
    initContainers: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerSchema, {
        description:
          'initContainers is the list of initialization containers belonging to the pod. Init containers are executed in order prior to containers being started. If any init container fails, the pod is considered to have failed and is handled according to its restartPolicy. The name for an init container or normal container must be unique among all containers. Init containers may not have Lifecycle actions, Readiness probes, Liveness probes, or Startup probes. The resourceRequirements of an init container are taken into account during scheduling by finding the highest request/limit for each resource type, and then using the max of that value or the sum of the normal containers. Limits are applied to init containers in a similar fashion. Init containers cannot currently be added or removed. Cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/',
      }),
    ),
    nodeName: t.Optional(
      t.String({
        description:
          'nodeName indicates in which node this pod is scheduled. If empty, this pod is a candidate for scheduling by the scheduler defined in schedulerName. Once this field is set, the kubelet for this node becomes responsible for the lifecycle of this pod. This field should not be used to express a desire for the pod to be scheduled on a specific node. https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodename',
      }),
    ),
    nodeSelector: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          "nodeSelector is a selector which must be true for the pod to fit on a node. Selector which must match a node's labels for the pod to be scheduled on that node. More info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/",
      }),
    ),
    os: t.Optional(IoK8sApiCoreV1PodOSSchema),
    overhead: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'overhead represents the resource overhead associated with running a pod for a given RuntimeClass. This field will be autopopulated at admission time by the RuntimeClass admission controller. If the RuntimeClass admission controller is enabled, overhead must not be set in Pod create requests. The RuntimeClass admission controller will reject Pod create requests which have the overhead already set. If RuntimeClass is configured and selected in the PodSpec, Overhead will be set to the value defined in the corresponding RuntimeClass, otherwise it will remain unset and treated as zero. More info: https://git.k8s.io/enhancements/keps/sig-node/688-pod-overhead/README.md',
      }),
    ),
    podNetwork: t.Optional(
      t.String({
        description:
          'podNetwork selects whether a non-hostNetwork pod is attached to the pod network. "Default" attaches the pod to the pod network. "Isolated" gives the pod an isolated network namespace with only the loopback interface configured, not attached to the pod network. This field must be unset if hostNetwork is true. For non-hostNetwork pods, this behaves as if it was set to "Default" if it is not set. If a pod is "Isolated", hostPort and network-based probes and lifecycle handlers are not allowed. This field is immutable on Pods.',
      }),
    ),
    preemptionPolicy: t.Optional(
      t.String({
        description:
          'preemptionPolicy is the Policy for preempting pods with lower priority. One of Never, PreemptLowerPriority. When Priority Admission Controller is enabled, it prevents users from setting this field. The admission controller populates this field from PriorityClassName. Defaults to PreemptLowerPriority if unset.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'priority specifies the priority value. Various system components use this field to find the priority of the pod. When Priority Admission Controller is enabled, it prevents users from setting this field. The admission controller populates this field from PriorityClassName. The higher the value, the higher the priority.',
      }),
    ),
    priorityClassName: t.Optional(
      t.String({
        description:
          'priorityClassName if specified, indicates the pod\'s priority. "system-node-critical" and "system-cluster-critical" are two special keywords which indicate the highest priorities with the former being the highest priority. Any other name must be defined by creating a PriorityClass object with that name. If not specified, the pod priority will be default or zero if there is no default.',
      }),
    ),
    readinessGates: t.Optional(
      t.Array(IoK8sApiCoreV1PodReadinessGateSchema, {
        description:
          'readinessGates if specified, all readiness gates will be evaluated for pod readiness. A pod is ready when all its containers are ready AND all conditions specified in the readiness gates have status equal to "True" More info: https://git.k8s.io/enhancements/keps/sig-network/580-pod-readiness-gates',
      }),
    ),
    resourceClaims: t.Optional(
      t.Array(IoK8sApiCoreV1PodResourceClaimSchema, {
        description:
          'resourceClaims defines which ResourceClaims must be allocated and reserved before the Pod is allowed to start. The resources will be made available to those containers which consume them by name. This field is immutable.',
      }),
    ),
    resources: t.Optional(IoK8sApiCoreV1ResourceRequirementsSchema),
    restartPolicy: t.Optional(
      t.String({
        description:
          'restartPolicy is the restart policy for all containers within the pod. One of Always, OnFailure, Never. In some contexts, only a subset of those values may be permitted. Default to Always. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#restart-policy',
      }),
    ),
    runtimeClassName: t.Optional(
      t.String({
        description:
          'runtimeClassName refers to a RuntimeClass object in the node.k8s.io group, which should be used to run this pod.  If no RuntimeClass resource matches the named class, the pod will not be run. If unset or empty, the "legacy" RuntimeClass will be used, which is an implicit class with an empty definition that uses the default runtime handler. More info: https://git.k8s.io/enhancements/keps/sig-node/585-runtime-class',
      }),
    ),
    schedulerName: t.Optional(
      t.String({
        description:
          'schedulerName specifies the scheduler to dispatch the pod. If not specified, the pod will be dispatched by default scheduler.',
      }),
    ),
    schedulingGates: t.Optional(
      t.Array(IoK8sApiCoreV1PodSchedulingGateSchema, {
        description:
          'schedulingGates is an opaque list of values that if specified will block scheduling the pod. If schedulingGates is not empty, the pod will stay in the SchedulingGated state and the scheduler will not attempt to schedule the pod.\n\nSchedulingGates can only be set at pod creation time, and be removed only afterwards.',
      }),
    ),
    schedulingGroup: t.Optional(IoK8sApiCoreV1PodSchedulingGroupSchema),
    securityContext: t.Optional(IoK8sApiCoreV1PodSecurityContextSchema),
    serviceAccount: t.Optional(
      t.String({
        description:
          'serviceAccount is a deprecated alias for ServiceAccountName.\n\nDeprecated: Use serviceAccountName instead.',
      }),
    ),
    serviceAccountName: t.Optional(
      t.String({
        description:
          'serviceAccountName is the name of the ServiceAccount to use to run this pod. More info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/',
      }),
    ),
    setHostnameAsFQDN: t.Optional(
      t.Boolean({
        description:
          "setHostnameAsFQDN if true the pod's hostname will be configured as the pod's FQDN, rather than the leaf name (the default). In Linux containers, this means setting the FQDN in the hostname field of the kernel (the nodename field of struct utsname). In Windows containers, this means setting the registry value of hostname for the registry key HKEY_LOCAL_MACHINE\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters to FQDN. If a pod does not have FQDN, this has no effect. Default to false.",
      }),
    ),
    shareProcessNamespace: t.Optional(
      t.Boolean({
        description:
          'shareProcessNamespace indicates whether to share a single process namespace between all of the containers in a pod. When this is set containers will be able to view and signal processes from other containers in the same pod, and the first process in each container will not be assigned PID 1. HostPID and ShareProcessNamespace cannot both be set. Optional: Default to false.',
      }),
    ),
    subdomain: t.Optional(
      t.String({
        description:
          'subdomain specifies the subdomain of the Pod. If specified, the fully qualified Pod hostname will be "<hostname>.<subdomain>.<pod namespace>.svc.<cluster domain>". If not specified, the pod will not have a domainname at all.',
      }),
    ),
    terminationGracePeriodSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'terminationGracePeriodSeconds is the optional duration in seconds the pod needs to terminate gracefully. May be decreased in delete request. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). If this value is nil, the default grace period will be used instead. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. Defaults to 30 seconds.',
      }),
    ),
    tolerations: t.Optional(
      t.Array(IoK8sApiCoreV1TolerationSchema, {
        description: "tolerations specifies the pod's tolerations.",
      }),
    ),
    topologySpreadConstraints: t.Optional(
      t.Array(IoK8sApiCoreV1TopologySpreadConstraintSchema, {
        description:
          'topologySpreadConstraints describes how a group of pods ought to spread across topology domains. Scheduler will schedule pods in a way which abides by the constraints. All topologySpreadConstraints are ANDed.',
      }),
    ),
    volumes: t.Optional(
      t.Array(IoK8sApiCoreV1VolumeSchema, {
        description:
          'volumes is the list of volumes that can be mounted by containers belonging to the pod. More info: https://kubernetes.io/docs/concepts/storage/volumes',
      }),
    ),
  },
  { description: 'PodSpec is a description of a pod.' },
)

export const IoK8sApiCoreV1PodConditionSchema = t.Object(
  {
    lastProbeTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    lastTransitionTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: t.Optional(
      t.String({
        description:
          'message is a human-readable message indicating details about last transition.',
      }),
    ),
    observedGeneration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'observedGeneration if set, this represents the .metadata.generation that the pod condition was set based upon.',
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          "reason is the unique, one-word, CamelCase reason for the condition's last transition.",
      }),
    ),
    status: t.String({
      description:
        'status is the status of the condition. Can be True, False, Unknown. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
      default: '',
    }),
    type: t.String({
      description:
        'type is the type of the condition. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
      default: '',
    }),
  },
  { description: 'PodCondition contains details for the current condition of this pod.' },
)

export const IoK8sApiCoreV1PodExtendedResourceClaimStatusSchema = t.Object(
  {
    requestMappings: t.Array(IoK8sApiCoreV1ContainerExtendedResourceRequestSchema, {
      description:
        'requestMappings identifies the mapping of <container, extended resource backed by DRA> to  device request in the generated ResourceClaim.',
    }),
    resourceClaimName: t.String({
      description:
        'resourceClaimName is the name of the ResourceClaim that was generated for the Pod in the namespace of the Pod.',
      default: '',
    }),
  },
  {
    description:
      'PodExtendedResourceClaimStatus is stored in the PodStatus for the extended resource requests backed by DRA. It stores the generated name for the corresponding special ResourceClaim created by the scheduler.',
  },
)

export const IoK8sApiCoreV1PodIPSchema = t.Object(
  { ip: t.String({ description: 'ip is the IP address assigned to the pod', default: '' }) },
  { description: 'PodIP represents a single IP address allocated to the pod.' },
)

export const IoK8sApiCoreV1PodResourceClaimStatusSchema = t.Object(
  {
    name: t.String({
      description:
        'name uniquely identifies this resource claim inside the pod. This must match the name of an entry in pod.spec.resourceClaims, which implies that the string must be a DNS_LABEL.',
      default: '',
    }),
    resourceClaimName: t.Optional(
      t.String({
        description:
          "resourceClaimName is the name of the ResourceClaim that was generated for the Pod in the namespace of the Pod.\n\nWhen the DRAWorkloadResourceClaims feature is enabled and the corresponding PodResourceClaim matches a PodGroupResourceClaim made by the Pod's PodGroup, then this is the name of the ResourceClaim generated and reserved for the PodGroup.\n\nIf this is unset, then generating a ResourceClaim was not necessary. The pod.spec.resourceClaims entry can be ignored in this case.",
      }),
    ),
  },
  {
    description:
      'PodResourceClaimStatus is stored in the PodStatus for each PodResourceClaim which references a ResourceClaimTemplate. It stores the generated name for the corresponding ResourceClaim.',
  },
)

export const IoK8sApiCoreV1PodVolumeStatusSchema = t.Object(
  {
    healthStatus: t.Optional(IoK8sApiCoreV1VolumeHealthStatusSchema),
    hostPhase: t.Optional(
      t.String({
        description:
          'hostPhase represents the host-level preparation phase of the volume: Pending, HostMounted, Unmounting. Currently populated only for node-local ephemeral volume types supported for dynamic updates (configMap, secret, projected, emptyDir, and image). This is an alpha field and requires enabling the DynamicNodeLocalEphemeralVolumes feature gate.',
      }),
    ),
    name: t.String({
      description:
        'name matches an entry in pod.spec.volumes, or the name of a dynamically removed volume that is still unmounting on the node.',
      default: '',
    }),
  },
  { description: 'PodVolumeStatus represents the status of an individual volume used by a pod.' },
)

export const IoK8sApiCoreV1PodStatusSchema = t.Object(
  {
    allocatedResources: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'AllocatedResources is the total requests allocated for this pod by the node, including pod.spec.overhead. If pod-level requests are not set, this will be the total requests aggregated across containers in the pod, plus pod.spec.overhead if specified.',
      }),
    ),
    conditions: t.Optional(
      t.Array(IoK8sApiCoreV1PodConditionSchema, {
        description:
          'Current service state of pod. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
      }),
    ),
    containerStatuses: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerStatusSchema, {
        description:
          'Statuses of containers in this pod. Each container in the pod should have at most one status in this list, and all statuses should be for containers in the pod. However this is not enforced. If a status for a non-existent container is present in the list, or the list has duplicate names, the behavior of various Kubernetes components is not defined and those statuses might be ignored. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status',
      }),
    ),
    ephemeralContainerStatuses: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerStatusSchema, {
        description:
          'Statuses for any ephemeral containers that have run in this pod. Each ephemeral container in the pod should have at most one status in this list, and all statuses should be for containers in the pod. However this is not enforced. If a status for a non-existent container is present in the list, or the list has duplicate names, the behavior of various Kubernetes components is not defined and those statuses might be ignored. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status',
      }),
    ),
    extendedResourceClaimStatus: t.Optional(IoK8sApiCoreV1PodExtendedResourceClaimStatusSchema),
    extraNodeAllocatableResources: t.Optional(
      t.Array(IoK8sApiCoreV1ExtraNodeAllocatableResourceSchema, {
        description:
          'extraNodeAllocatableResources lists node allocatable resources that the pod and its containers use in addition to their spec, for example for the devices allocated to the pod\'s DRA claims. The scheduler sets them before it binds the pod. Allowed are the resources that v1.Node reports in `status.allocatable` that are not extended resources (see https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#extended-resources), such as "cpu", "memory", "ephemeral-storage", and "hugepages-<size>".\n\nThe list has one pod entry, with an empty containerName, and at most one entry for each init or regular container. The pod\'s total footprint is its spec plus the pod entry, so the pod entry must cover what the container entries add to the peak of the spec, across the init, sidecar, and regular containers. For resources that the pod level resources (`spec.resources`) set, that value is the footprint and must already include the extra resources.',
      }),
    ),
    hostIP: t.Optional(
      t.String({
        description:
          'hostIP holds the IP address of the host to which the pod is assigned. Empty if the pod has not started yet. A pod can be assigned to a node that has a problem in kubelet which in turns mean that HostIP will not be updated even if there is a node is assigned to pod',
      }),
    ),
    hostIPs: t.Optional(
      t.Array(IoK8sApiCoreV1HostIPSchema, {
        description:
          'hostIPs holds the IP addresses allocated to the host. If this field is specified, the first entry must match the hostIP field. This list is empty if the pod has not started yet. A pod can be assigned to a node that has a problem in kubelet which in turns means that HostIPs will not be updated even if there is a node is assigned to this pod.',
      }),
    ),
    initContainerStatuses: t.Optional(
      t.Array(IoK8sApiCoreV1ContainerStatusSchema, {
        description:
          'Statuses of init containers in this pod. The most recent successful non-restartable init container will have ready = true, the most recently started container will have startTime set. Each init container in the pod should have at most one status in this list, and all statuses should be for containers in the pod. However this is not enforced. If a status for a non-existent container is present in the list, or the list has duplicate names, the behavior of various Kubernetes components is not defined and those statuses might be ignored. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-and-container-status',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A human readable message indicating details about why the pod is in this condition.',
      }),
    ),
    nominatedNodeName: t.Optional(
      t.String({
        description:
          'nominatedNodeName is set only when this pod preempts other pods on the node, but it cannot be scheduled right away as preemption victims receive their graceful termination periods. This field does not guarantee that the pod will be scheduled on this node. Scheduler may decide to place the pod elsewhere if other nodes become available sooner. Scheduler may also decide to give the resources on this node to a higher priority pod that is created after preemption. As a result, this field may be different than PodSpec.nodeName when the pod is scheduled.',
      }),
    ),
    observedGeneration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'If set, this represents the .metadata.generation that the pod status was set based upon. The PodObservedGenerationTracking feature gate must be enabled to use this field.',
      }),
    ),
    phase: t.Optional(
      t.String({
        description:
          "The phase of a Pod is a simple, high-level summary of where the Pod is in its lifecycle. The conditions array, the reason and message fields, and the individual container status arrays contain more detail about the pod's status. There are five possible phase values:\n\nPending: The pod has been accepted by the Kubernetes system, but one or more of the container images has not been created. This includes time before being scheduled as well as time spent downloading images over the network, which could take a while. Running: The pod has been bound to a node, and all of the containers have been created. At least one container is still running, or is in the process of starting or restarting. Succeeded: All containers in the pod have terminated in success, and will not be restarted. Failed: All containers in the pod have terminated, and at least one container has terminated in failure. The container either exited with non-zero status or was terminated by the system. Unknown: For some reason the state of the pod could not be obtained, typically due to an error in communicating with the host of the pod.\n\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-phase",
      }),
    ),
    podIP: t.Optional(
      t.String({
        description:
          'podIP address allocated to the pod. Routable at least within the cluster. Empty if not yet allocated.',
      }),
    ),
    podIPs: t.Optional(
      t.Array(IoK8sApiCoreV1PodIPSchema, {
        description:
          'podIPs holds the IP addresses allocated to the pod. If this field is specified, the 0th entry must match the podIP field. Pods may be allocated at most 1 value for each of IPv4 and IPv6. This list is empty if no IPs have been allocated yet.',
      }),
    ),
    qosClass: t.Optional(
      t.String({
        description:
          'The Quality of Service (QOS) classification assigned to the pod based on resource requirements See PodQOSClass type for available QOS classes More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/#quality-of-service-classes',
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          "A brief CamelCase message indicating details about why the pod is in this state. e.g. 'Evicted'",
      }),
    ),
    resize: t.Optional(
      t.String({
        description:
          'Status of resources resize desired for pod\'s containers. It is empty if no resources resize is pending. Any changes to container resources will automatically set this to "Proposed"\n\nDeprecated: Resize status is moved to two pod conditions PodResizePending and PodResizeInProgress. PodResizePending will track states where the spec has been resized, but the Kubelet has not yet allocated the resources. PodResizeInProgress will track in-progress resizes, and should be present whenever allocated resources != acknowledged resources.',
      }),
    ),
    resourceClaimStatuses: t.Optional(
      t.Array(IoK8sApiCoreV1PodResourceClaimStatusSchema, {
        description: 'Status of resource claims.',
      }),
    ),
    resources: t.Optional(IoK8sApiCoreV1ResourceRequirementsSchema),
    startTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    volumeStatuses: t.Optional(
      t.Array(IoK8sApiCoreV1PodVolumeStatusSchema, {
        description:
          'VolumeStatuses contains the status of individual volumes used by this pod. This is an alpha field and requires enabling the CSIVolumeHealth or DynamicNodeLocalEphemeralVolumes feature gate.',
      }),
    ),
  },
  {
    description:
      'PodStatus represents information about the status of a pod. Status may trail the actual state of a system, especially if the node that hosts the pod cannot contact the control plane.',
  },
)

export const IoK8sApiCoreV1PodSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiCoreV1PodSpecSchema),
    status: t.Optional(IoK8sApiCoreV1PodStatusSchema),
  },
  {
    description:
      'Pod is a collection of containers that can run on a host. This resource is created by clients and scheduled onto hosts.',
  },
)

export const IoK8sApiCoreV1PodListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1PodSchema, {
      description:
        'List of pods. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'PodList is a list of Pods.' },
)

export const IoK8sApiCoreV1PodTemplateSpecSchema = t.Object(
  {
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiCoreV1PodSpecSchema),
  },
  {
    description:
      'PodTemplateSpec describes the data a pod should have when created from a template',
  },
)

export const IoK8sApiCoreV1PodTemplateSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    template: t.Optional(IoK8sApiCoreV1PodTemplateSpecSchema),
  },
  { description: 'PodTemplate describes a template for creating copies of a predefined pod.' },
)

export const IoK8sApiCoreV1PodTemplateListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1PodTemplateSchema, { description: 'List of pod templates' }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'PodTemplateList is a list of PodTemplates.' },
)

export const IoK8sApiCoreV1ReplicationControllerSpecSchema = t.Object(
  {
    minReadySeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'minReadySeconds is the minimum number of seconds for which a newly created pod should be ready without any of its container crashing, for it to be considered available. Defaults to 0 (pod will be considered available as soon as it is ready)',
        default: 0,
      }),
    ),
    replicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'replicas is the number of desired replicas. This is a pointer to distinguish between explicit zero and unspecified. Defaults to 1. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicationcontroller#what-is-a-replicationcontroller',
        default: 1,
      }),
    ),
    selector: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'selector is a label query over pods that should match the Replicas count. If Selector is empty, it is defaulted to the labels present on the Pod template. Label keys and values that must match in order to be controlled by this replication controller, if empty defaulted to labels on Pod template. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors',
      }),
    ),
    template: t.Optional(IoK8sApiCoreV1PodTemplateSpecSchema),
  },
  { description: 'ReplicationControllerSpec is the specification of a replication controller.' },
)

export const IoK8sApiCoreV1ReplicationControllerConditionSchema = t.Object(
  {
    lastTransitionTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: t.Optional(
      t.String({
        description: 'message is a human readable message indicating details about the transition.',
      }),
    ),
    reason: t.Optional(
      t.String({ description: "reason is the reason for the condition's last transition." }),
    ),
    status: t.String({
      description: 'status of the condition, one of True, False, Unknown.',
      default: '',
    }),
    type: t.String({
      description: 'type is the type of replication controller condition.',
      default: '',
    }),
  },
  {
    description:
      'ReplicationControllerCondition describes the state of a replication controller at a certain point.',
  },
)

export const IoK8sApiCoreV1ReplicationControllerStatusSchema = t.Object(
  {
    availableReplicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of available replicas (ready for at least minReadySeconds) for this replication controller.',
      }),
    ),
    conditions: t.Optional(
      t.Array(IoK8sApiCoreV1ReplicationControllerConditionSchema, {
        description:
          "Represents the latest available observations of a replication controller's current state.",
      }),
    ),
    fullyLabeledReplicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of pods that have labels matching the labels of the pod template of the replication controller.',
      }),
    ),
    observedGeneration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'ObservedGeneration reflects the generation of the most recently observed replication controller.',
      }),
    ),
    readyReplicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of ready replicas for this replication controller.',
      }),
    ),
    replicas: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Replicas is the most recently observed number of replicas. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicationcontroller#what-is-a-replicationcontroller',
      default: 0,
    }),
  },
  {
    description:
      'ReplicationControllerStatus represents the current status of a replication controller.',
  },
)

export const IoK8sApiCoreV1ReplicationControllerSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiCoreV1ReplicationControllerSpecSchema),
    status: t.Optional(IoK8sApiCoreV1ReplicationControllerStatusSchema),
  },
  {
    description: 'ReplicationController represents the configuration of a replication controller.',
  },
)

export const IoK8sApiCoreV1ReplicationControllerListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1ReplicationControllerSchema, {
      description:
        'List of replication controllers. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicationcontroller',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'ReplicationControllerList is a collection of replication controllers.' },
)

export const IoK8sApiCoreV1ScopedResourceSelectorRequirementSchema = t.Object(
  {
    operator: t.String({
      description:
        "operator represents a scope's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist.",
      default: '',
    }),
    scopeName: t.String({
      description: 'scopeName is the name of the scope that the selector applies to.',
      default: '',
    }),
    values: t.Optional(
      t.Array(t.String(), {
        description:
          'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
      }),
    ),
  },
  {
    description:
      'A scoped-resource selector requirement is a selector that contains values, a scope name, and an operator that relates the scope name and values.',
  },
)

export const IoK8sApiCoreV1ScopeSelectorSchema = t.Object(
  {
    matchExpressions: t.Optional(
      t.Array(IoK8sApiCoreV1ScopedResourceSelectorRequirementSchema, {
        description:
          'matchExpressions is a list of scope selector requirements by scope of the resources.',
      }),
    ),
  },
  {
    description:
      'A scope selector represents the AND of the selectors represented by the scoped-resource selector requirements.',
  },
)

export const IoK8sApiCoreV1ResourceQuotaSpecSchema = t.Object(
  {
    hard: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'hard is the set of desired hard limits for each named resource. More info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
      }),
    ),
    scopeSelector: t.Optional(IoK8sApiCoreV1ScopeSelectorSchema),
    scopes: t.Optional(
      t.Array(t.String(), {
        description:
          'scopes is a collection of filters that must match each object tracked by a quota. If not specified, the quota matches all objects.',
      }),
    ),
  },
  { description: 'ResourceQuotaSpec defines the desired hard limits to enforce for Quota.' },
)

export const IoK8sApiCoreV1ResourceQuotaStatusSchema = t.Object(
  {
    hard: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description:
          'hard is the set of enforced hard limits for each named resource. More info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
      }),
    ),
    used: t.Optional(
      t.Record(t.String(), IoK8sApimachineryPkgApiResourceQuantitySchema, {
        description: 'used is the current observed total usage of the resource in the namespace.',
      }),
    ),
  },
  { description: 'ResourceQuotaStatus defines the enforced hard limits and observed use.' },
)

export const IoK8sApiCoreV1ResourceQuotaSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiCoreV1ResourceQuotaSpecSchema),
    status: t.Optional(IoK8sApiCoreV1ResourceQuotaStatusSchema),
  },
  { description: 'ResourceQuota sets aggregate quota restrictions enforced per namespace' },
)

export const IoK8sApiCoreV1ResourceQuotaListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1ResourceQuotaSchema, {
      description:
        'Items is a list of ResourceQuota objects. More info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'ResourceQuotaList is a list of ResourceQuota items.' },
)

export const IoK8sApiCoreV1SecretSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    data: t.Optional(
      t.Record(t.String(), t.String({ format: 'byte' }), {
        description:
          "data contains the secret data. Each key must consist of alphanumeric characters, '-', '_' or '.'. The serialized form of the secret data is a base64 encoded string, representing the arbitrary (possibly non-string) data value here. Described in https://tools.ietf.org/html/rfc4648#section-4",
      }),
    ),
    immutable: t.Optional(
      t.Boolean({
        description:
          'immutable if set to true, ensures that data stored in the Secret cannot be updated (only object metadata can be modified). If not set to true, the field can be modified at any time. Defaulted to nil.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    stringData: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'stringData allows specifying non-binary secret data in string form. It is provided as a write-only input field for convenience. All keys and values are merged into the data field on write, overwriting any existing values. The stringData field is never output when reading from the API.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'type is used to facilitate programmatic handling of secret data. More info: https://kubernetes.io/docs/concepts/configuration/secret/#secret-types',
      }),
    ),
  },
  {
    description:
      'Secret holds secret data of a certain type. The total bytes of the values in the Data field must be less than MaxSecretSize bytes.',
  },
)

export const IoK8sApiCoreV1SecretListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1SecretSchema, {
      description:
        'Items is a list of secret objects. More info: https://kubernetes.io/docs/concepts/configuration/secret',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'SecretList is a list of Secret.' },
)

export const IoK8sApiCoreV1ServicePortSchema = t.Object(
  {
    appProtocol: t.Optional(
      t.String({
        description:
          "appProtocol is the application protocol for this port. This is used as a hint for implementations to offer richer behavior for protocols that they understand. This field follows standard Kubernetes label syntax. Valid values are either:\n\n* Un-prefixed protocol names - reserved for IANA standard service names (as per RFC-6335 and https://www.iana.org/assignments/service-names).\n\n* Kubernetes-defined prefixed names:\n  * 'kubernetes.io/h2c' - HTTP/2 prior knowledge over cleartext as described in https://www.rfc-editor.org/rfc/rfc9113.html#name-starting-http-2-with-prior-\n  * 'kubernetes.io/ws'  - WebSocket over cleartext as described in https://www.rfc-editor.org/rfc/rfc6455\n  * 'kubernetes.io/wss' - WebSocket over TLS as described in https://www.rfc-editor.org/rfc/rfc6455\n\n* Other protocols should use implementation-defined prefixed names such as mycompany.com/my-custom-protocol.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          "name is the name of this port within the service. This must be a DNS_LABEL. All ports within a ServiceSpec must have unique names. When considering the endpoints for a Service, this must match the 'name' field in the EndpointPort. Optional if only one ServicePort is defined on this service.",
      }),
    ),
    nodePort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'nodePort is the port on each node on which this service is exposed when type is NodePort or LoadBalancer.  Usually assigned by the system. If a value is specified, in-range, and not in use it will be used, otherwise the operation will fail.  If not specified, a port will be allocated if this Service requires one.  If this field is specified when creating a Service which does not need it, creation will fail. This field will be wiped when updating a Service to no longer need it (e.g. changing type from NodePort to ClusterIP). More info: https://kubernetes.io/docs/concepts/services-networking/service/#type-nodeport',
      }),
    ),
    port: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'port is the port that will be exposed by this service.',
      default: 0,
    }),
    protocol: t.Optional(
      t.String({
        description:
          'protocol is the IP protocol for this port. Supports "TCP", "UDP", and "SCTP". Default is TCP.',
        default: 'TCP',
      }),
    ),
    targetPort: t.Optional(IoK8sApimachineryPkgUtilIntstrIntOrStringSchema),
  },
  { description: "ServicePort contains information on service's port." },
)

export const IoK8sApiCoreV1SessionAffinityConfigSchema = t.Object(
  { clientIP: t.Optional(IoK8sApiCoreV1ClientIPConfigSchema) },
  { description: 'SessionAffinityConfig represents the configurations of session affinity.' },
)

export const IoK8sApiCoreV1ServiceSpecSchema = t.Object(
  {
    allocateLoadBalancerNodePorts: t.Optional(
      t.Boolean({
        description:
          'allocateLoadBalancerNodePorts defines if NodePorts will be automatically allocated for services with type LoadBalancer.  Default is "true". It may be set to "false" if the cluster load-balancer does not rely on NodePorts.  If the caller requests specific NodePorts (by specifying a value), those requests will be respected, regardless of this field. This field may only be set for services with type LoadBalancer and will be cleared if the type is changed to any other type.',
      }),
    ),
    clusterIP: t.Optional(
      t.String({
        description:
          'clusterIP is the IP address of the service and is usually assigned randomly. If an address is specified manually, is in-range (as per system configuration), and is not in use, it will be allocated to the service; otherwise creation of the service will fail. This field may not be changed through updates unless the type field is also being changed to ExternalName (which requires this field to be blank) or the type field is being changed from ExternalName (in which case this field may optionally be specified, as describe above).  Valid values are "None", empty string (""), or a valid IP address. Setting this to "None" makes a "headless service" (no virtual IP), which is useful when direct endpoint connections are preferred and proxying is not required.  Only applies to types ClusterIP, NodePort, and LoadBalancer. If this field is specified when creating a Service of type ExternalName, creation will fail. This field will be wiped when updating a Service to type ExternalName. More info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies',
      }),
    ),
    clusterIPs: t.Optional(
      t.Array(t.String(), {
        description:
          'clusterIPs is a list of IP addresses assigned to this service, and are usually assigned randomly.  If an address is specified manually, is in-range (as per system configuration), and is not in use, it will be allocated to the service; otherwise creation of the service will fail. This field may not be changed through updates unless the type field is also being changed to ExternalName (which requires this field to be empty) or the type field is being changed from ExternalName (in which case this field may optionally be specified, as describe above).  Valid values are "None", empty string (""), or a valid IP address.  Setting this to "None" makes a "headless service" (no virtual IP), which is useful when direct endpoint connections are preferred and proxying is not required.  Only applies to types ClusterIP, NodePort, and LoadBalancer. If this field is specified when creating a Service of type ExternalName, creation will fail. This field will be wiped when updating a Service to type ExternalName.  If this field is not specified, it will be initialized from the clusterIP field.  If this field is specified, clients must ensure that clusterIPs[0] and clusterIP have the same value.\n\nThis field may hold a maximum of two entries (dual-stack IPs, in either order). These IPs must correspond to the values of the ipFamilies field. Both clusterIPs and ipFamilies are governed by the ipFamilyPolicy field. More info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies',
      }),
    ),
    externalIPs: t.Optional(
      t.Array(t.String(), {
        description:
          'externalIPs is a list of IP addresses for which nodes in the cluster will also accept traffic for this service.  These IPs are not managed by Kubernetes.  The user is responsible for ensuring that traffic arrives at a node with this IP.  A common example is external load-balancers that are not part of the Kubernetes system.',
      }),
    ),
    externalName: t.Optional(
      t.String({
        description:
          'externalName is the external reference that discovery mechanisms will return as an alias for this service (e.g. a DNS CNAME record). No proxying will be involved.  Must be a lowercase RFC-1123 hostname (https://tools.ietf.org/html/rfc1123) and requires `type` to be "ExternalName".',
      }),
    ),
    externalTrafficPolicy: t.Optional(
      t.String({
        description:
          'externalTrafficPolicy describes how nodes distribute service traffic they receive on one of the Service\'s "externally-facing" addresses (NodePorts, ExternalIPs, and LoadBalancer IPs). If set to "Local", the proxy will configure the service in a way that assumes that external load balancers will take care of balancing the service traffic between nodes, and so each node will deliver traffic only to the node-local endpoints of the service, without masquerading the client source IP. (Traffic mistakenly sent to a node with no endpoints will be dropped.) The default value, "Cluster", uses the standard behavior of routing to all endpoints evenly (possibly modified by topology and other features). Note that traffic sent to an External IP or LoadBalancer IP from within the cluster will always get "Cluster" semantics, but clients sending to a NodePort from within the cluster may need to take traffic policy into account when picking a node.',
      }),
    ),
    healthCheckNodePort: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'healthCheckNodePort specifies the healthcheck nodePort for the service. This only applies when type is set to LoadBalancer and externalTrafficPolicy is set to Local. If a value is specified, is in-range, and is not in use, it will be used.  If not specified, a value will be automatically allocated.  External systems (e.g. load-balancers) can use this port to determine if a given node holds endpoints for this service or not.  If this field is specified when creating a Service which does not need it, creation will fail. This field will be wiped when updating a Service to no longer need it (e.g. changing type). This field cannot be updated once set.',
      }),
    ),
    internalTrafficPolicy: t.Optional(
      t.String({
        description:
          'internalTrafficPolicy describes how nodes distribute service traffic they receive on the ClusterIP. If set to "Local", the proxy will assume that pods only want to talk to endpoints of the service on the same node as the pod, dropping the traffic if there are no local endpoints. The default value, "Cluster", uses the standard behavior of routing to all endpoints evenly (possibly modified by topology and other features).',
      }),
    ),
    ipFamilies: t.Optional(
      t.Array(t.String(), {
        description:
          'ipFamilies is a list of IP families (e.g. IPv4, IPv6) assigned to this service. This field is usually assigned automatically based on cluster configuration and the ipFamilyPolicy field. If this field is specified manually, the requested family is available in the cluster, and ipFamilyPolicy allows it, it will be used; otherwise creation of the service will fail. This field is conditionally mutable: it allows for adding or removing a secondary IP family, but it does not allow changing the primary IP family of the Service. Valid values are "IPv4" and "IPv6".  This field only applies to Services of types ClusterIP, NodePort, and LoadBalancer, and does apply to "headless" services. This field will be wiped when updating a Service to type ExternalName.\n\nThis field may hold a maximum of two entries (dual-stack families, in either order).  These families must correspond to the values of the clusterIPs field, if specified. Both clusterIPs and ipFamilies are governed by the ipFamilyPolicy field.',
      }),
    ),
    ipFamilyPolicy: t.Optional(
      t.String({
        description:
          'ipFamilyPolicy represents the dual-stack-ness requested or required by this Service. If there is no value provided, then this field will be set to SingleStack. Services can be "SingleStack" (a single IP family), "PreferDualStack" (two IP families on dual-stack configured clusters or a single IP family on single-stack clusters), or "RequireDualStack" (two IP families on dual-stack configured clusters, otherwise fail). The ipFamilies and clusterIPs fields depend on the value of this field. This field will be wiped when updating a service to type ExternalName.',
      }),
    ),
    loadBalancerClass: t.Optional(
      t.String({
        description:
          "loadBalancerClass is the class of the load balancer implementation this Service belongs to. If specified, the value of this field must be a label-style identifier, with an optional prefix, e.g. \"internal-vip\" or \"example.com/internal-vip\". Unprefixed names are reserved for end-users. This field can only be set when the Service type is 'LoadBalancer'. If not set, the default load balancer implementation is used, today this is typically done through the cloud provider integration, but should apply for any default implementation. If set, it is assumed that a load balancer implementation is watching for Services with a matching class. Any default load balancer implementation (e.g. cloud providers) should ignore Services that set this field. This field can only be set when creating or updating a Service to type 'LoadBalancer'. Once set, it can not be changed. This field will be wiped when a service is updated to a non 'LoadBalancer' type.",
      }),
    ),
    loadBalancerIP: t.Optional(
      t.String({
        description:
          'loadBalancerIP only applies to Service Type: LoadBalancer. This feature depends on whether the underlying cloud-provider supports specifying the loadBalancerIP when a load balancer is created. This field will be ignored if the cloud-provider does not support the feature.\n\nDeprecated: This field was under-specified and its meaning varies across implementations. Using it is non-portable and it may not support dual-stack. Users are encouraged to use implementation-specific annotations when available.',
      }),
    ),
    loadBalancerSourceRanges: t.Optional(
      t.Array(t.String(), {
        description:
          'loadBalancerSourceRanges If specified and supported by the platform, this will restrict traffic through the cloud-provider load-balancer will be restricted to the specified client IPs. This field will be ignored if the cloud-provider does not support the feature." More info: https://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/',
      }),
    ),
    ports: t.Optional(
      t.Array(IoK8sApiCoreV1ServicePortSchema, {
        description:
          'ports is the list of ports that are exposed by this service. More info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies',
      }),
    ),
    publishNotReadyAddresses: t.Optional(
      t.Boolean({
        description:
          'publishNotReadyAddresses indicates that any agent which deals with endpoints for this Service should disregard any indications of ready/not-ready. The primary use case for setting this field is for a StatefulSet\'s Headless Service to propagate SRV DNS records for its Pods for the purpose of peer discovery. The Kubernetes controllers that generate Endpoints and EndpointSlice resources for Services interpret this to mean that all endpoints are considered "ready" even if the Pods themselves are not. Agents which consume only Kubernetes generated endpoints through the Endpoints or EndpointSlice resources can safely assume this behavior.',
      }),
    ),
    selector: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'selector routes service traffic to pods with label keys and values matching this selector. If empty or not present, the service is assumed to have an external process managing its endpoints, which Kubernetes will not modify. Only applies to types ClusterIP, NodePort, and LoadBalancer. Ignored if type is ExternalName. More info: https://kubernetes.io/docs/concepts/services-networking/service/',
      }),
    ),
    sessionAffinity: t.Optional(
      t.String({
        description:
          'sessionAffinity supports "ClientIP" and "None". Used to maintain session affinity. Enable client IP based session affinity. Must be ClientIP or None. Defaults to None. More info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies',
      }),
    ),
    sessionAffinityConfig: t.Optional(IoK8sApiCoreV1SessionAffinityConfigSchema),
    trafficDistribution: t.Optional(
      t.String({
        description:
          'trafficDistribution offers a way to express preferences for how traffic is distributed to Service endpoints. Implementations can use this field as a hint, but are not required to guarantee strict adherence. If the field is not set, the implementation will apply its default routing strategy. If set to "PreferClose", implementations should prioritize endpoints that are in the same zone.',
      }),
    ),
    type: t.Optional(
      t.String({
        description:
          'type determines how the Service is exposed. Defaults to ClusterIP. Valid options are ExternalName, ClusterIP, NodePort, and LoadBalancer. "ClusterIP" allocates a cluster-internal IP address for load-balancing to endpoints. Endpoints are determined by the selector or if that is not specified, by manual construction of an Endpoints object or EndpointSlice objects. If clusterIP is "None", no virtual IP is allocated and the endpoints are published as a set of endpoints rather than a virtual IP. "NodePort" builds on ClusterIP and allocates a port on every node which routes to the same endpoints as the clusterIP. "LoadBalancer" builds on NodePort and creates an external load-balancer (if supported in the current cloud) which routes to the same endpoints as the clusterIP. "ExternalName" aliases this service to the specified externalName. Several other fields do not apply to ExternalName services. More info: https://kubernetes.io/docs/concepts/services-networking/service/#publishing-services-service-types',
      }),
    ),
  },
  { description: 'ServiceSpec describes the attributes that a user creates on a service.' },
)

export const IoK8sApimachineryPkgApisMetaV1ConditionSchema = t.Object(
  {
    lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema,
    message: t.Optional(
      t.String({
        description:
          'message is a human readable message indicating details about the transition. This may be an empty string.',
        default: '',
      }),
    ),
    observedGeneration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance.',
      }),
    ),
    reason: t.String({
      description:
        "reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty.",
      default: '',
    }),
    status: t.String({
      description: 'status of the condition, one of True, False, Unknown.',
      default: '',
    }),
    type: t.String({
      description: 'type of condition in CamelCase or in foo.example.com/CamelCase.',
      default: '',
    }),
  },
  {
    description:
      'Condition contains details for one aspect of the current state of this API Resource.',
  },
)

export const IoK8sApiCoreV1ServiceStatusSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(IoK8sApimachineryPkgApisMetaV1ConditionSchema, {
        description: 'Current service state',
      }),
    ),
    loadBalancer: t.Optional(IoK8sApiCoreV1LoadBalancerStatusSchema),
  },
  { description: 'ServiceStatus represents the current status of a service.' },
)

export const IoK8sApiCoreV1ServiceSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: t.Optional(IoK8sApiCoreV1ServiceSpecSchema),
    status: t.Optional(IoK8sApiCoreV1ServiceStatusSchema),
  },
  {
    description:
      'Service is a named abstraction of software service (for example, mysql) consisting of local port (for example 3306) that the proxy listens on, and the selector that determines which pods will answer requests sent through the proxy.',
  },
)

export const IoK8sApiCoreV1ServiceAccountSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    automountServiceAccountToken: t.Optional(
      t.Boolean({
        description:
          'automountServiceAccountToken indicates whether pods running as this service account should have an API token automatically mounted. Can be overridden at the pod level.',
      }),
    ),
    imagePullSecrets: t.Optional(
      t.Array(IoK8sApiCoreV1LocalObjectReferenceSchema, {
        description:
          'imagePullSecrets is a list of references to secrets in the same namespace to use for pulling any images in pods that reference this ServiceAccount. ImagePullSecrets are distinct from Secrets because Secrets can be mounted in the pod, but ImagePullSecrets are only accessed by the kubelet. More info: https://kubernetes.io/docs/concepts/containers/images/#specifying-imagepullsecrets-on-a-pod',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    secrets: t.Optional(
      t.Array(IoK8sApiCoreV1ObjectReferenceSchema, {
        description:
          'secrets is a list of the secrets in the same namespace that pods running using this ServiceAccount are allowed to use. Pods are only limited to this list if this service account has a "kubernetes.io/enforce-mountable-secrets" annotation set to "true". The "kubernetes.io/enforce-mountable-secrets" annotation is deprecated since v1.32. Prefer separate namespaces to isolate access to mounted secrets. This field should not be used to find auto-generated service account token secrets for use outside of pods. Instead, tokens can be requested directly using the TokenRequest API, or service account token secrets can be manually created. More info: https://kubernetes.io/docs/concepts/configuration/secret',
      }),
    ),
  },
  {
    description:
      'ServiceAccount binds together: * a name, understood by users, and perhaps by peripheral systems, for an identity * a principal that can be authenticated and authorized * a set of secrets',
  },
)

export const IoK8sApiCoreV1ServiceAccountListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1ServiceAccountSchema, {
      description:
        'List of ServiceAccounts. More info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'ServiceAccountList is a list of ServiceAccount objects' },
)

export const IoK8sApiCoreV1ServiceListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiCoreV1ServiceSchema, { description: 'List of services' }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'ServiceList holds a list of services.' },
)

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = t.Object(
  {
    resourceVersion: t.Optional(t.String({ description: 'Specifies the target ResourceVersion' })),
    uid: t.Optional(t.String({ description: 'Specifies the target UID.' })),
  },
  {
    description:
      'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    dryRun: t.Optional(
      t.Array(t.String(), {
        description:
          'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
      }),
    ),
    gracePeriodSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
      }),
    ),
    ignoreStoreReadErrorWithClusterBreakingPotential: t.Optional(
      t.Boolean({
        description:
          'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    orphanDependents: t.Optional(
      t.Boolean({
        description:
          'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
      }),
    ),
    preconditions: t.Optional(IoK8sApimachineryPkgApisMetaV1PreconditionsSchema),
    propagationPolicy: t.Optional(
      t.String({
        description:
          "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
      }),
    ),
  },
  { description: 'DeleteOptions may be provided when deleting an API object.' },
)

export const IoK8sApiPolicyV1EvictionSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    deleteOptions: t.Optional(IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
  },
  {
    description:
      'Eviction evicts a pod from its node subject to certain policies and safety constraints. This is a subresource of Pod.  A request to cause such an eviction is created by POSTing to .../pods/<pod name>/evictions.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(t.String(), {
        description:
          "categories is a list of the grouped resources this resource belongs to (e.g. 'all')",
      }),
    ),
    group: t.Optional(
      t.String({
        description:
          'group is the preferred group of the resource.  Empty implies the group of the containing resource list. For subresources, this may have a different value, for example: Scale".',
      }),
    ),
    kind: t.String({
      description:
        "kind is the kind for the resource (e.g. 'Foo' is the kind for a resource 'foo')",
      default: '',
    }),
    name: t.String({ description: 'name is the plural name of the resource.', default: '' }),
    namespaced: t.Boolean({
      description: 'namespaced indicates if a resource is namespaced or not.',
      default: false,
    }),
    shortNames: t.Optional(
      t.Array(t.String(), {
        description: 'shortNames is a list of suggested short names of the resource.',
      }),
    ),
    singularName: t.String({
      description:
        'singularName is the singular name of the resource.  This allows clients to handle plural and singular opaquely. The singularName is more correct for reporting status on a single item and both singular and plural are allowed from the kubectl CLI interface.',
      default: '',
    }),
    storageVersionHash: t.Optional(
      t.String({
        description:
          'The hash value of the storage version, the version this resource is converted to when written to the data store. Value must be treated as opaque by clients. Only equality comparison on the value is valid. This is an alpha feature and may change or be removed in the future. The field is populated by the apiserver only if the StorageVersionHash feature gate is enabled. This field will remain optional even if it graduates.',
      }),
    ),
    verbs: t.Array(t.String(), {
      description:
        'verbs is a list of supported kube verbs (this includes get, list, watch, create, update, patch, delete, deletecollection, and proxy)',
    }),
    version: t.Optional(
      t.String({
        description:
          'version is the preferred version of the resource.  Empty implies the version of the containing resource list For subresources, this may have a different value, for example: v1 (while inside a v1beta1 version of the core resource\'s group)".',
      }),
    ),
  },
  { description: 'APIResource specifies the name of a resource and whether it is namespaced.' },
)

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    groupVersion: t.String({
      description: 'groupVersion is the group and version this APIResourceList is for.',
      default: '',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    resources: t.Array(IoK8sApimachineryPkgApisMetaV1APIResourceSchema, {
      description: 'resources contains the name of the resources and if they are namespaced.',
    }),
  },
  {
    description:
      'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = t.Object(
  {},
  {
    description:
      'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
      }),
    ),
  },
  {
    description:
      'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = t.Object(
  {
    causes: t.Optional(
      t.Array(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema, {
        description:
          'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
      }),
    ),
    group: t.Optional(
      t.String({
        description: 'The group attribute of the resource associated with the status StatusReason.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
      }),
    ),
    retryAfterSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      }),
    ),
  },
  {
    description:
      'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Suggested HTTP return code for this status, 0 if not set.',
      }),
    ),
    details: t.Optional(IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    message: t.Optional(
      t.String({ description: 'A human-readable description of the status of this operation.' }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
    reason: t.Optional(
      t.String({
        description:
          'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  { description: "Status is a return value for calls that don't return other objects." },
)

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = t.Object(
  {},
  {
    description:
      'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
  },
)

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = t.Object(
  { object: IoK8sApimachineryPkgRuntimeRawExtensionSchema, type: t.String({ default: '' }) },
  { description: 'Event represents a single event to a watched resource.' },
)
