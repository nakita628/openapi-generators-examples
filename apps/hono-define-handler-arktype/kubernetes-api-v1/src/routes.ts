import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const IoK8sApiAuthenticationV1BoundObjectReferenceSchema = type({
  'apiVersion?': type('string').describe('apiVersion is API version of the referent.'),
  'kind?': type('string').describe(
    "kind of the referent. Valid kinds are 'Pod', 'Secret', 'Node', 'ValidatingWebhookConfiguration', and 'MutatingWebhookConfiguration'.",
  ),
  'name?': type('string').describe('name of the referent.'),
  'uid?': type('string').describe('uid of the referent.'),
}).describe('BoundObjectReference is a reference to an object that a token is bound to.')

export type IoK8sApiAuthenticationV1BoundObjectReference =
  typeof IoK8sApiAuthenticationV1BoundObjectReferenceSchema.infer

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
)

export type IoK8sApimachineryPkgApisMetaV1Time =
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema.infer

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = type({}).describe(
  "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
)

export type IoK8sApimachineryPkgApisMetaV1FieldsV1 =
  typeof IoK8sApimachineryPkgApisMetaV1FieldsV1Schema.infer

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.',
  ),
  'fieldsType?': type('string').describe(
    'FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"',
  ),
  'fieldsV1?': IoK8sApimachineryPkgApisMetaV1FieldsV1Schema.describe(
    'FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.',
  ),
  'manager?': type('string').describe(
    'Manager is an identifier of the workflow managing these fields.',
  ),
  'operation?': type('string').describe(
    "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.",
  ),
  'subresource?': type('string').describe(
    'Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource.',
  ),
  'time?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'Time is the timestamp of when the ManagedFields entry was added. The timestamp will also be updated if a field is added, the manager changes any of the owned fields value or removes a field. The timestamp does not update when a field is removed from the entry because another manager took it over.',
  ),
}).describe(
  'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
)

export type IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry =
  typeof IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema.infer

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = type({
  apiVersion: type('string').describe('API version of the referent.'),
  'blockOwnerDeletion?': type('boolean').describe(
    'If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.',
  ),
  'controller?': type('boolean').describe(
    'If true, this reference points to the managing controller.',
  ),
  kind: type('string').describe(
    'Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  name: type('string').describe(
    'Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
  ),
  uid: type('string').describe(
    'UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
  ),
}).describe(
  'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
)

export type IoK8sApimachineryPkgApisMetaV1OwnerReference =
  typeof IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema.infer

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations',
  ),
  'creationTimestamp?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'CreationTimestamp is a timestamp representing the server time when this object was created. It is not guaranteed to be set in happens-before order across separate operations. Clients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system. Read-only. Null for lists. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  'deletionGracePeriodSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.',
    ),
  'deletionTimestamp?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This field is set by the server when a graceful deletion is requested by the user, and is not directly settable by a client. The resource is expected to be deleted (no longer visible from resource lists, and not reachable by name) after the time in this field, once the finalizers list is empty. As long as the finalizers list contains items, deletion is blocked. Once the deletionTimestamp is set, this value may not be unset or be set further into the future, although it may be shortened or the resource may be deleted prior to this time. For example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react by sending a graceful termination signal to the containers in the pod. After that 30 seconds, the Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup, remove the pod from the API. In the presence of network partitions, this object may still exist after this timestamp, until an administrator or automated process can determine the resource is fully terminated. If not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  'finalizers?': type('string[]').describe(
    'Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.',
  ),
  'generateName?': type('string').describe(
    'GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency',
  ),
  'generation?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.',
    ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels',
  ),
  'managedFields?': type(IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema)
    .array()
    .describe(
      "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object.",
    ),
  'name?': type('string').describe(
    'Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
  ),
  'namespace?': type('string').describe(
    'Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces',
  ),
  'ownerReferences?': type(IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema)
    .array()
    .describe(
      'List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.',
    ),
  'resourceVersion?': type('string').describe(
    'An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
  ),
  'selfLink?': type('string').describe(
    'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
  ),
  'uid?': type('string').describe(
    'UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
  ),
}).describe(
  'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
)

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta =
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.infer

export const IoK8sApiAuthenticationV1TokenRequestSpecSchema = type({
  'attestations?': type({ '[string]': 'string[]' }).describe(
    'attestations is a map of well-known keys to string-slice values. The values for each key have a specific semantic meaning, which is documented on the key definition. Requesters of tokens may ask the Kubernetes API Server to attest to certain claims. The API Server may perform authorization checks depending on the key of this map.',
  ),
  'audiences?': type('string[]').describe(
    'audiences are the intendend audiences of the token. A recipient of a token must identify themself with an identifier in the list of audiences of the token, and otherwise should reject the token. A token issued for multiple audiences may be used to authenticate against any of the audiences listed but implies a high degree of trust between the target audiences.',
  ),
  'boundObjectRef?': IoK8sApiAuthenticationV1BoundObjectReferenceSchema.describe(
    "boundObjectRef is a reference to an object that the token will be bound to. The token will only be valid for as long as the bound object exists. NOTE: The API server's TokenReview endpoint will validate the BoundObjectRef, but other audiences may not. Keep ExpirationSeconds small if you want prompt revocation.",
  ),
  'expirationSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "expirationSeconds is the requested duration of validity of the request. The token issuer may return a token with a different validity duration so a client needs to check the 'expiration' field in a response.",
    ),
}).describe('TokenRequestSpec contains client provided parameters of a token request.')

export type IoK8sApiAuthenticationV1TokenRequestSpec =
  typeof IoK8sApiAuthenticationV1TokenRequestSpecSchema.infer

export const IoK8sApiAuthenticationV1TokenRequestStatusSchema = type({
  'expirationTimestamp?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'expirationTimestamp is the time of expiration of the returned token.',
  ),
  'token?': type('string').describe('token is the opaque bearer token.'),
}).describe('TokenRequestStatus is the result of a token request.')

export type IoK8sApiAuthenticationV1TokenRequestStatus =
  typeof IoK8sApiAuthenticationV1TokenRequestStatusSchema.infer

export const IoK8sApiAuthenticationV1TokenRequestSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'spec?': IoK8sApiAuthenticationV1TokenRequestSpecSchema.describe(
    'spec holds information about the request being evaluated',
  ),
  'status?': IoK8sApiAuthenticationV1TokenRequestStatusSchema.describe(
    'status is filled in by the server and indicates whether the token can be authenticated.',
  ),
}).describe('TokenRequest requests a token for a given service account.')

export type IoK8sApiAuthenticationV1TokenRequest =
  typeof IoK8sApiAuthenticationV1TokenRequestSchema.infer

export const IoK8sApiAutoscalingV1ScaleSpecSchema = type({
  'replicas?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'replicas is the desired number of instances for the scaled object.',
  ),
}).describe('ScaleSpec describes the attributes of a scale subresource.')

export type IoK8sApiAutoscalingV1ScaleSpec = typeof IoK8sApiAutoscalingV1ScaleSpecSchema.infer

export const IoK8sApiAutoscalingV1ScaleStatusSchema = type({
  replicas: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'replicas is the actual number of observed instances of the scaled object.',
  ),
  'selector?': type('string').describe(
    'selector is the label query over pods that should match the replicas count. This is same as the label selector but in the string format to avoid introspection by clients. The string will be in the same format as the query-param syntax. More info about label selectors: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/',
  ),
}).describe('ScaleStatus represents the current status of a scale subresource.')

export type IoK8sApiAutoscalingV1ScaleStatus = typeof IoK8sApiAutoscalingV1ScaleStatusSchema.infer

export const IoK8sApiAutoscalingV1ScaleSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard object metadata; More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata.',
  ),
  'spec?': IoK8sApiAutoscalingV1ScaleSpecSchema.describe(
    'spec defines the behavior of the scale. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status.',
  ),
  'status?': IoK8sApiAutoscalingV1ScaleStatusSchema.describe(
    'status is the current status of the scale. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status. Read-only.',
  ),
}).describe('Scale represents a scaling request for a resource.')

export type IoK8sApiAutoscalingV1Scale = typeof IoK8sApiAutoscalingV1ScaleSchema.infer

export const IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
  ),
  'partition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty).',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly value true will force the readOnly setting in VolumeMounts. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
  ),
  volumeID: type('string').describe(
    'volumeID is unique ID of the persistent disk resource in AWS (Amazon EBS volume). More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore',
  ),
}).describe(
  'Represents a Persistent Disk resource in AWS.\n\nAn AWS EBS disk must exist before mounting to a container. The disk must also be in the same AWS zone as the kubelet. An AWS EBS disk can only be mounted as read/write once. AWS EBS volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1AWSElasticBlockStoreVolumeSource =
  typeof IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema.infer

export const IoK8sApiCoreV1NodeSelectorRequirementSchema = type({
  key: type('string').describe('key is the label key that the selector applies to.'),
  operator: type('string').describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
  ),
  'values?': type('string[]').describe(
    'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. If the operator is Gt or Lt, the values array must have a single element, which will be interpreted as an integer. This array is replaced during a strategic merge patch.',
  ),
}).describe(
  'A node selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
)

export type IoK8sApiCoreV1NodeSelectorRequirement =
  typeof IoK8sApiCoreV1NodeSelectorRequirementSchema.infer

export const IoK8sApiCoreV1NodeSelectorTermSchema = type({
  'matchExpressions?': type(IoK8sApiCoreV1NodeSelectorRequirementSchema)
    .array()
    .describe("matchExpressions is a list of node selector requirements by node's labels."),
  'matchFields?': type(IoK8sApiCoreV1NodeSelectorRequirementSchema)
    .array()
    .describe("matchFields is a list of node selector requirements by node's fields."),
}).describe(
  'A null or empty node selector term matches no objects. The requirements of them are ANDed. The TopologySelectorTerm type implements a subset of the NodeSelectorTerm.',
)

export type IoK8sApiCoreV1NodeSelectorTerm = typeof IoK8sApiCoreV1NodeSelectorTermSchema.infer

export const IoK8sApiCoreV1PreferredSchedulingTermSchema = type({
  preference: IoK8sApiCoreV1NodeSelectorTermSchema.describe(
    'preference is a node selector term, associated with the corresponding weight.',
  ),
  weight: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'weight is the weight associated with matching the corresponding nodeSelectorTerm, in the range 1-100.',
  ),
}).describe(
  "An empty preferred scheduling term matches all objects with implicit weight 0 (i.e. it's a no-op). A null preferred scheduling term matches no objects (i.e. is also a no-op).",
)

export type IoK8sApiCoreV1PreferredSchedulingTerm =
  typeof IoK8sApiCoreV1PreferredSchedulingTermSchema.infer

export const IoK8sApiCoreV1NodeSelectorSchema = type({
  nodeSelectorTerms: type(IoK8sApiCoreV1NodeSelectorTermSchema)
    .array()
    .describe(
      'nodeSelectorTerms is a list of node selector terms. The terms are ORed. Required. A list of node selector terms. The terms are ORed.',
    ),
}).describe(
  'A node selector represents the union of the results of one or more label queries over a set of nodes; that is, it represents the OR of the selectors represented by the node selector terms.',
)

export type IoK8sApiCoreV1NodeSelector = typeof IoK8sApiCoreV1NodeSelectorSchema.infer

export const IoK8sApiCoreV1NodeAffinitySchema = type({
  'preferredDuringSchedulingIgnoredDuringExecution?': type(
    IoK8sApiCoreV1PreferredSchedulingTermSchema,
  )
    .array()
    .describe(
      'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling affinity expressions, etc.), compute a sum by iterating through the elements of this field and adding "weight" to the sum if the node matches the corresponding matchExpressions; the node(s) with the highest sum are the most preferred.',
    ),
  'requiredDuringSchedulingIgnoredDuringExecution?': IoK8sApiCoreV1NodeSelectorSchema.describe(
    'requiredDuringSchedulingIgnoredDuringExecution specifies that if the affinity requirements specified by this field are not met at scheduling time, the pod will not be scheduled onto the node. If the affinity requirements specified by this field cease to be met at some point during pod execution (e.g. due to an update), the system may or may not try to eventually evict the pod from its node.',
  ),
}).describe('Node affinity is a group of node affinity scheduling rules.')

export type IoK8sApiCoreV1NodeAffinity = typeof IoK8sApiCoreV1NodeAffinitySchema.infer

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = type({
  key: type('string').describe('key is the label key that the selector applies to.'),
  operator: type('string').describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
  ),
  'values?': type('string[]').describe(
    'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
  ),
}).describe(
  'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement =
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema.infer

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema = type({
  'matchExpressions?': type(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema)
    .array()
    .describe(
      'matchExpressions is a list of label selector requirements. The requirements are ANDed.',
    ),
  'matchLabels?': type({ '[string]': 'string' }).describe(
    'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
  ),
}).describe(
  'A label selector is a label query over a set of resources. The result of matchLabels and matchExpressions are ANDed. An empty label selector matches all objects. A null label selector matches no objects.',
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelector =
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.infer

export const IoK8sApiCoreV1PodAffinityTermSchema = type({
  'labelSelector?': IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.describe(
    "labelSelector is a label query over a set of resources, in this case pods. If it's null, this PodAffinityTerm matches with no Pods.",
  ),
  'matchLabelKeys?': type('string[]').describe(
    "matchLabelKeys is a set of pod label keys to select which pods will be taken into consideration. The keys are used to lookup values from the incoming pod labels, those key-value labels are merged with `labelSelector` as `key in (value)` to select the group of existing pods which pods will be taken into consideration for the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming pod labels will be ignored. The default value is empty. The same key is forbidden to exist in both matchLabelKeys and labelSelector. Also, matchLabelKeys cannot be set when labelSelector isn't set.",
  ),
  'mismatchLabelKeys?': type('string[]').describe(
    "mismatchLabelKeys is a set of pod label keys to select which pods will be taken into consideration. The keys are used to lookup values from the incoming pod labels, those key-value labels are merged with `labelSelector` as `key notin (value)` to select the group of existing pods which pods will be taken into consideration for the incoming pod's pod (anti) affinity. Keys that don't exist in the incoming pod labels will be ignored. The default value is empty. The same key is forbidden to exist in both mismatchLabelKeys and labelSelector. Also, mismatchLabelKeys cannot be set when labelSelector isn't set.",
  ),
  'namespaceSelector?': IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.describe(
    'namespaceSelector is a label query over the set of namespaces that the term applies to. The term is applied to the union of the namespaces selected by this field and the ones listed in the namespaces field. null selector and null or empty namespaces list means "this pod\'s namespace". An empty selector ({}) matches all namespaces.',
  ),
  'namespaces?': type('string[]').describe(
    'namespaces specifies a static list of namespace names that the term applies to. The term is applied to the union of the namespaces listed in this field and the ones selected by namespaceSelector. null or empty namespaces list and null namespaceSelector means "this pod\'s namespace".',
  ),
  topologyKey: type('string').describe(
    'topologyKey is the key of the node label that the system uses to denote such a topology domain. This pod should be co-located (affinity) or not co-located (anti-affinity) with the pods matching the labelSelector in the specified namespaces, where co-located is defined as running on a node whose value of the label with key topologyKey matches that of any node on which any of the selected pods is running. Empty topologyKey is not allowed.',
  ),
}).describe(
  'Defines a set of pods (namely those matching the labelSelector relative to the given namespace(s)) that this pod should be co-located (affinity) or not co-located (anti-affinity) with, where co-located is defined as running on a node whose value of the label with key <topologyKey> matches that of any node on which a pod of the set of pods is running',
)

export type IoK8sApiCoreV1PodAffinityTerm = typeof IoK8sApiCoreV1PodAffinityTermSchema.infer

export const IoK8sApiCoreV1WeightedPodAffinityTermSchema = type({
  podAffinityTerm: IoK8sApiCoreV1PodAffinityTermSchema.describe(
    'podAffinityTerm is a pod affinity term, associated with the corresponding weight. required.',
  ),
  weight: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'weight associated with matching the corresponding podAffinityTerm, in the range 1-100.',
  ),
}).describe(
  'The weights of all of the matched WeightedPodAffinityTerm fields are added per-node to find the most preferred node(s)',
)

export type IoK8sApiCoreV1WeightedPodAffinityTerm =
  typeof IoK8sApiCoreV1WeightedPodAffinityTermSchema.infer

export const IoK8sApiCoreV1PodAffinitySchema = type({
  'preferredDuringSchedulingIgnoredDuringExecution?': type(
    IoK8sApiCoreV1WeightedPodAffinityTermSchema,
  )
    .array()
    .describe(
      'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling affinity expressions, etc.), compute a sum by iterating through the elements of this field and adding "weight" to the sum if the node has pods which matches the corresponding podAffinityTerm; the node(s) with the highest sum are the most preferred.',
    ),
  'requiredDuringSchedulingIgnoredDuringExecution?': type(IoK8sApiCoreV1PodAffinityTermSchema)
    .array()
    .describe(
      'requiredDuringSchedulingIgnoredDuringExecution specifies that if the affinity requirements specified by this field are not met at scheduling time, the pod will not be scheduled onto the node. If the affinity requirements specified by this field cease to be met at some point during pod execution (e.g. due to a pod label update), the system may or may not try to eventually evict the pod from its node. When there are multiple elements, the lists of nodes corresponding to each podAffinityTerm are intersected, i.e. all terms must be satisfied.',
    ),
}).describe('Pod affinity is a group of inter pod affinity scheduling rules.')

export type IoK8sApiCoreV1PodAffinity = typeof IoK8sApiCoreV1PodAffinitySchema.infer

export const IoK8sApiCoreV1PodAntiAffinitySchema = type({
  'preferredDuringSchedulingIgnoredDuringExecution?': type(
    IoK8sApiCoreV1WeightedPodAffinityTermSchema,
  )
    .array()
    .describe(
      'preferredDuringSchedulingIgnoredDuringExecution specifies that the scheduler will prefer to schedule pods to nodes that satisfy the anti-affinity expressions specified by this field, but it may choose a node that violates one or more of the expressions. The node that is most preferred is the one with the greatest sum of weights, i.e. for each node that meets all of the scheduling requirements (resource request, requiredDuringScheduling anti-affinity expressions, etc.), compute a sum by iterating through the elements of this field and subtracting "weight" from the sum if the node has pods which matches the corresponding podAffinityTerm; the node(s) with the highest sum are the most preferred.',
    ),
  'requiredDuringSchedulingIgnoredDuringExecution?': type(IoK8sApiCoreV1PodAffinityTermSchema)
    .array()
    .describe(
      'requiredDuringSchedulingIgnoredDuringExecution specifies that if the anti-affinity requirements specified by this field are not met at scheduling time, the pod will not be scheduled onto the node. If the anti-affinity requirements specified by this field cease to be met at some point during pod execution (e.g. due to a pod label update), the system may or may not try to eventually evict the pod from its node. When there are multiple elements, the lists of nodes corresponding to each podAffinityTerm are intersected, i.e. all terms must be satisfied.',
    ),
}).describe('Pod anti affinity is a group of inter pod anti affinity scheduling rules.')

export type IoK8sApiCoreV1PodAntiAffinity = typeof IoK8sApiCoreV1PodAntiAffinitySchema.infer

export const IoK8sApiCoreV1AffinitySchema = type({
  'nodeAffinity?': IoK8sApiCoreV1NodeAffinitySchema.describe(
    'nodeAffinity describes node affinity scheduling rules for the pod.',
  ),
  'podAffinity?': IoK8sApiCoreV1PodAffinitySchema.describe(
    'podAffinity describes pod affinity scheduling rules (e.g. co-locate this pod in the same node, zone, etc. as some other pod(s)).',
  ),
  'podAntiAffinity?': IoK8sApiCoreV1PodAntiAffinitySchema.describe(
    'podAntiAffinity describes pod anti-affinity scheduling rules (e.g. avoid putting this pod in the same node, zone, etc. as some other pod(s)).',
  ),
}).describe('Affinity is a group of affinity scheduling rules.')

export type IoK8sApiCoreV1Affinity = typeof IoK8sApiCoreV1AffinitySchema.infer

export const IoK8sApiCoreV1AppArmorProfileSchema = type({
  'localhostProfile?': type('string').describe(
    'localhostProfile indicates a profile loaded on the node that should be used. The profile must be preconfigured on the node to work. Must match the loaded name of the profile. Must be set if and only if type is "Localhost".',
  ),
  type: type('string').describe(
    "type indicates which kind of AppArmor profile will be applied. Valid options are:\n  Localhost - a profile pre-loaded on the node.\n  RuntimeDefault - the container runtime's default profile.\n  Unconfined - no AppArmor enforcement.",
  ),
}).describe("AppArmorProfile defines a pod or container's AppArmor settings.")

export type IoK8sApiCoreV1AppArmorProfile = typeof IoK8sApiCoreV1AppArmorProfileSchema.infer

export const IoK8sApiCoreV1AttachedVolumeSchema = type({
  devicePath: type('string').describe(
    'devicePath represents the path where the attached volume is available on the node. On Linux nodes, this is the host block-device node (e.g. /dev/xvdX) that the kubelet uses to mount and format the volume. On Windows nodes there is no /dev device tree, so this carries the CSI VolumeID (the attach identity reported by the CSI driver) instead of a device path.',
  ),
  name: type('string').describe('name of the attached volume'),
}).describe('AttachedVolume describes a volume attached to a node')

export type IoK8sApiCoreV1AttachedVolume = typeof IoK8sApiCoreV1AttachedVolumeSchema.infer

export const IoK8sApiCoreV1AzureDiskVolumeSourceSchema = type({
  'cachingMode?': type('string').describe(
    'cachingMode is the Host Caching mode: None, Read Only, Read Write.',
  ),
  diskName: type('string').describe('diskName is the Name of the data disk in the blob storage'),
  diskURI: type('string').describe('diskURI is the URI of data disk in the blob storage'),
  'fsType?': type('string').describe(
    'fsType is Filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'kind?': type('string').describe(
    'kind expected values are Shared: multiple blob disks per storage account  Dedicated: single blob disk per storage account  Managed: azure managed data disk (only in managed availability set). defaults to shared',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
}).describe('AzureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.')

export type IoK8sApiCoreV1AzureDiskVolumeSource =
  typeof IoK8sApiCoreV1AzureDiskVolumeSourceSchema.infer

export const IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema = type({
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  secretName: type('string').describe(
    'secretName is the name of secret that contains Azure Storage Account Name and Key',
  ),
  'secretNamespace?': type('string').describe(
    'secretNamespace is the namespace of the secret that contains Azure Storage Account Name and Key default is the same as the Pod',
  ),
  shareName: type('string').describe('shareName is the azure Share Name'),
}).describe(
  'AzureFile represents an Azure File Service mount on the host and bind mount to the pod.',
)

export type IoK8sApiCoreV1AzureFilePersistentVolumeSource =
  typeof IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1AzureFileVolumeSourceSchema = type({
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  secretName: type('string').describe(
    'secretName is the  name of secret that contains Azure Storage Account Name and Key',
  ),
  shareName: type('string').describe('shareName is the azure share Name'),
}).describe(
  'AzureFile represents an Azure File Service mount on the host and bind mount to the pod.',
)

export type IoK8sApiCoreV1AzureFileVolumeSource =
  typeof IoK8sApiCoreV1AzureFileVolumeSourceSchema.infer

export const IoK8sApiCoreV1ObjectReferenceSchema = type({
  'apiVersion?': type('string').describe('apiVersion is API version of the referent.'),
  'fieldPath?': type('string').describe(
    'fieldPath if referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object.',
  ),
  'kind?': type('string').describe(
    'kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'name?': type('string').describe(
    'name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'namespace?': type('string').describe(
    'namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/',
  ),
  'resourceVersion?': type('string').describe(
    'resourceVersion is the specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
  ),
  'uid?': type('string').describe(
    'uid of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids',
  ),
}).describe(
  'ObjectReference contains enough information to let you inspect or modify the referred object.',
)

export type IoK8sApiCoreV1ObjectReference = typeof IoK8sApiCoreV1ObjectReferenceSchema.infer

export const IoK8sApiCoreV1BindingSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  target: IoK8sApiCoreV1ObjectReferenceSchema.describe(
    'target is the node that you want to bind the pod to.',
  ),
}).describe('Binding assigns a pod to a node.')

export type IoK8sApiCoreV1Binding = typeof IoK8sApiCoreV1BindingSchema.infer

export const IoK8sApiCoreV1SecretReferenceSchema = type({
  'name?': type('string').describe(
    'name is unique within a namespace to reference a secret resource.',
  ),
  'namespace?': type('string').describe(
    'namespace defines the space within which the secret name must be unique.',
  ),
}).describe(
  'SecretReference represents a Secret Reference. It has enough information to retrieve secret in any namespace',
)

export type IoK8sApiCoreV1SecretReference = typeof IoK8sApiCoreV1SecretReferenceSchema.infer

export const IoK8sApiCoreV1CSIPersistentVolumeSourceSchema = type({
  'controllerExpandSecretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'controllerExpandSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI ControllerExpandVolume call. This field is optional, and may be empty if no secret is required. If the secret object contains more than one secret, all secrets are passed.',
  ),
  'controllerPublishSecretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'controllerPublishSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI ControllerPublishVolume and ControllerUnpublishVolume calls. This field is optional, and may be empty if no secret is required. If the secret object contains more than one secret, all secrets are passed.',
  ),
  driver: type('string').describe(
    'driver is the name of the driver to use for this volume. Required.',
  ),
  'fsType?': type('string').describe(
    'fsType to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs".',
  ),
  'nodeExpandSecretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'nodeExpandSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI NodeExpandVolume call. This field is optional, may be omitted if no secret is required. If the secret object contains more than one secret, all secrets are passed.',
  ),
  'nodePublishSecretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'nodePublishSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI NodePublishVolume and NodeUnpublishVolume calls. This field is optional, and may be empty if no secret is required. If the secret object contains more than one secret, all secrets are passed.',
  ),
  'nodeStageSecretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'nodeStageSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI NodeStageVolume and NodeStageVolume and NodeUnstageVolume calls. This field is optional, and may be empty if no secret is required. If the secret object contains more than one secret, all secrets are passed.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly value to pass to ControllerPublishVolumeRequest. Defaults to false (read/write).',
  ),
  'volumeAttributes?': type({ '[string]': 'string' }).describe(
    'volumeAttributes of the volume to publish.',
  ),
  volumeHandle: type('string').describe(
    'volumeHandle is the unique volume name returned by the CSI volume plugin’s CreateVolume to refer to the volume on all subsequent calls. Required.',
  ),
}).describe('Represents storage that is managed by an external CSI volume driver')

export type IoK8sApiCoreV1CSIPersistentVolumeSource =
  typeof IoK8sApiCoreV1CSIPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1LocalObjectReferenceSchema = type({
  'name?': type('string').describe(
    'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
}).describe(
  'LocalObjectReference contains enough information to let you locate the referenced object inside the same namespace.',
)

export type IoK8sApiCoreV1LocalObjectReference =
  typeof IoK8sApiCoreV1LocalObjectReferenceSchema.infer

export const IoK8sApiCoreV1CSIVolumeSourceSchema = type({
  driver: type('string').describe(
    'driver is the name of the CSI driver that handles this volume. Consult with your admin for the correct name as registered in the cluster.',
  ),
  'fsType?': type('string').describe(
    'fsType to mount. Ex. "ext4", "xfs", "ntfs". If not provided, the empty value is passed to the associated CSI driver which will determine the default filesystem to apply.',
  ),
  'nodePublishSecretRef?': IoK8sApiCoreV1LocalObjectReferenceSchema.describe(
    'nodePublishSecretRef is a reference to the secret object containing sensitive information to pass to the CSI driver to complete the CSI NodePublishVolume and NodeUnpublishVolume calls. This field is optional, and  may be empty if no secret is required. If the secret object contains more than one secret, all secret references are passed.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly specifies a read-only configuration for the volume. Defaults to false (read/write).',
  ),
  'volumeAttributes?': type({ '[string]': 'string' }).describe(
    "volumeAttributes stores driver-specific properties that are passed to the CSI driver. Consult your driver's documentation for supported values.",
  ),
}).describe('Represents a source location of a volume to mount, managed by an external CSI driver')

export type IoK8sApiCoreV1CSIVolumeSource = typeof IoK8sApiCoreV1CSIVolumeSourceSchema.infer

export const IoK8sApiCoreV1CapabilitiesSchema = type({
  'add?': type('string[]').describe('add lists the capabilities to add to the container.'),
  'drop?': type('string[]').describe('drop lists the capabilities to remove from the container.'),
}).describe('Adds and removes POSIX capabilities from running containers.')

export type IoK8sApiCoreV1Capabilities = typeof IoK8sApiCoreV1CapabilitiesSchema.infer

export const IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema = type({
  monitors: type('string[]').describe(
    'monitors is Required: Monitors is a collection of Ceph monitors More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'path?': type('string').describe(
    'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'secretFile?': type('string').describe(
    'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef is Optional: SecretRef is reference to the authentication secret for User, default is empty. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'user?': type('string').describe(
    'user is Optional: User is the rados user name, default is admin More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
}).describe(
  'Represents a Ceph Filesystem mount that lasts the lifetime of a pod Cephfs volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1CephFSPersistentVolumeSource =
  typeof IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1CephFSVolumeSourceSchema = type({
  monitors: type('string[]').describe(
    'monitors is Required: Monitors is a collection of Ceph monitors More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'path?': type('string').describe(
    'path is Optional: Used as the mounted root, rather than the full Ceph tree, default is /',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'secretFile?': type('string').describe(
    'secretFile is Optional: SecretFile is the path to key ring for User, default is /etc/ceph/user.secret More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'secretRef?': IoK8sApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef is Optional: SecretRef is reference to the authentication secret for User, default is empty. More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
  'user?': type('string').describe(
    'user is optional: User is the rados user name, default is admin More info: https://examples.k8s.io/volumes/cephfs/README.md#how-to-use-it',
  ),
}).describe(
  'Represents a Ceph Filesystem mount that lasts the lifetime of a pod Cephfs volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1CephFSVolumeSource = typeof IoK8sApiCoreV1CephFSVolumeSourceSchema.infer

export const IoK8sApiCoreV1CgroupOptionsSchema = type({
  'mountMode?': type('string').describe(
    'mountMode controls how the cgroup filesystem is mounted in the container. Valid values are "ReadOnly" and "ReadWrite". If not specified, the container runtime\'s default mount mode is used. The kubelet refuses to create a container with an unrecognized value. "ReadOnly" cannot be set when the container\'s privileged field is true. "ReadWrite" cannot be set when spec.hostNetwork is true and spec.hostUsers is false.',
  ),
}).describe('CgroupOptions defines options for cgroup filesystem access.')

export type IoK8sApiCoreV1CgroupOptions = typeof IoK8sApiCoreV1CgroupOptionsSchema.infer

export const IoK8sApiCoreV1CinderPersistentVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType Filesystem type to mount. Must be a filesystem type supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef is Optional: points to a secret object containing parameters used to connect to OpenStack.',
  ),
  volumeID: type('string').describe(
    'volumeID used to identify the volume in cinder. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
}).describe(
  'Represents a cinder volume resource in Openstack. A Cinder volume must exist before mounting to a container. The volume must also be in the same region as the kubelet. Cinder volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1CinderPersistentVolumeSource =
  typeof IoK8sApiCoreV1CinderPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1CinderVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
  'secretRef?': IoK8sApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef is optional: points to a secret object containing parameters used to connect to OpenStack.',
  ),
  volumeID: type('string').describe(
    'volumeID used to identify the volume in cinder. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
}).describe(
  'Represents a cinder volume resource in Openstack. A Cinder volume must exist before mounting to a container. The volume must also be in the same region as the kubelet. Cinder volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1CinderVolumeSource = typeof IoK8sApiCoreV1CinderVolumeSourceSchema.infer

export const IoK8sApiCoreV1ClientIPConfigSchema = type({
  'timeoutSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'timeoutSeconds specifies the seconds of ClientIP type session sticky time. The value must be >0 && <=86400(for 1 day) if ServiceAffinity == "ClientIP". Default value is 10800(for 3 hours).',
  ),
}).describe('ClientIPConfig represents the configurations of Client IP based session affinity.')

export type IoK8sApiCoreV1ClientIPConfig = typeof IoK8sApiCoreV1ClientIPConfigSchema.infer

export const IoK8sApiCoreV1ClusterTrustBundleProjectionSchema = type({
  'labelSelector?': IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.describe(
    'labelSelector selects all ClusterTrustBundles that match this label selector.  Only has effect if signerName is set.  Mutually-exclusive with name.  If unset, interpreted as "match nothing".  If set but empty, interpreted as "match everything".',
  ),
  'name?': type('string').describe(
    'name selects a single ClusterTrustBundle by object name.  Mutually-exclusive with signerName and labelSelector.',
  ),
  'optional?': type('boolean').describe(
    "optional indicates that if true, don't block pod startup if the referenced ClusterTrustBundle(s) aren't available.  If using name, then the named ClusterTrustBundle is allowed not to exist.  If using signerName, then the combination of signerName and labelSelector is allowed to match zero ClusterTrustBundles.",
  ),
  path: type('string').describe(
    'path is the relative path from the volume root to write the bundle.',
  ),
  'signerName?': type('string').describe(
    'signerName selects all ClusterTrustBundles that match this signer name. Mutually-exclusive with name.  The contents of all selected ClusterTrustBundles will be unified and deduplicated.',
  ),
  'user?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
    ),
}).describe(
  'ClusterTrustBundleProjection describes how to select a set of ClusterTrustBundle objects and project their contents into the pod filesystem.',
)

export type IoK8sApiCoreV1ClusterTrustBundleProjection =
  typeof IoK8sApiCoreV1ClusterTrustBundleProjectionSchema.infer

export const IoK8sApiCoreV1ComponentConditionSchema = type({
  'error?': type('string').describe(
    'error is the condition error code for a component. For example, a health check error code.',
  ),
  'message?': type('string').describe(
    'message about the condition for a component. For example, information about a health check.',
  ),
  status: type('string').describe(
    'status of the condition for a component. Valid values for "Healthy": "True", "False", or "Unknown".',
  ),
  type: type('string').describe('type of condition for a component. Valid value: "Healthy"'),
}).describe('Information about the condition of a component.')

export type IoK8sApiCoreV1ComponentCondition = typeof IoK8sApiCoreV1ComponentConditionSchema.infer

export const IoK8sApiCoreV1ComponentStatusSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'conditions?': type(IoK8sApiCoreV1ComponentConditionSchema)
    .array()
    .describe('List of component conditions observed'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "Standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
}).describe('ComponentStatus (and ComponentStatusList) holds the cluster validation info.')

export type IoK8sApiCoreV1ComponentStatus = typeof IoK8sApiCoreV1ComponentStatusSchema.infer

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = type({
  selector: type('string').describe(
    'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
  ),
}).describe(
  'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
)

export type IoK8sApimachineryPkgApisMetaV1ShardInfo =
  typeof IoK8sApimachineryPkgApisMetaV1ShardInfoSchema.infer

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = type({
  'continue?': type('string').describe(
    'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
  ),
  'remainingItemCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
    ),
  'resourceVersion?': type('string').describe(
    "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
  ),
  'selfLink?': type('string').describe(
    'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
  ),
  'shardInfo?': IoK8sApimachineryPkgApisMetaV1ShardInfoSchema.describe(
    'shardInfo is set when the list is a filtered subset of the full collection, as selected by a shard selector on the request. It echoes back the selector so clients can verify which shard they received and merge sharded responses. Clients should not cache sharded list responses as a full representation of the collection.\n\nThis is a beta field and is enabled by default via the ShardedListAndWatch feature gate.',
  ),
}).describe(
  'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
)

export type IoK8sApimachineryPkgApisMetaV1ListMeta =
  typeof IoK8sApimachineryPkgApisMetaV1ListMetaSchema.infer

export const IoK8sApiCoreV1ComponentStatusListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1ComponentStatusSchema)
    .array()
    .describe('List of ComponentStatus objects.'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('Status of all the conditions for the component as a list of ComponentStatus objects.')

export type IoK8sApiCoreV1ComponentStatusList = typeof IoK8sApiCoreV1ComponentStatusListSchema.infer

export const IoK8sApiCoreV1ConfigMapSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'binaryData?': type({ '[string]': 'string' }).describe(
    "binaryData contains the binary data. Each key must consist of alphanumeric characters, '-', '_' or '.'. BinaryData can contain byte sequences that are not in the UTF-8 range. The keys stored in BinaryData must not overlap with the ones in the Data field, this is enforced during validation process. Using this field will require 1.10+ apiserver and kubelet. Note: BinaryData keys are not currently propagated to container env vars via ConfigMapKeyRef or ConfigMapRef env sources; only Data keys are used.",
  ),
  'data?': type({ '[string]': 'string' }).describe(
    "data contains the configuration data. Each key must consist of alphanumeric characters, '-', '_' or '.'. Values with non-UTF-8 byte sequences must use the BinaryData field. The keys stored in Data must not overlap with the keys in the BinaryData field, this is enforced during validation process.",
  ),
  'immutable?': type('boolean').describe(
    'immutable if set to true, ensures that data stored in the ConfigMap cannot be updated (only object metadata can be modified). If not set to true, the field can be modified at any time. Defaulted to nil.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
}).describe('ConfigMap holds configuration data for pods to consume.')

export type IoK8sApiCoreV1ConfigMap = typeof IoK8sApiCoreV1ConfigMapSchema.infer

export const IoK8sApiCoreV1ConfigMapEnvSourceSchema = type({
  'name?': type('string').describe(
    'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'optional?': type('boolean').describe('optional specifies whether the ConfigMap must be defined'),
}).describe(
  "ConfigMapEnvSource selects a ConfigMap to populate the environment variables with.\n\nThe contents of the target ConfigMap's Data field will represent the key-value pairs as environment variables. Keys in the BinaryData field are not currently propagated to container env vars.",
)

export type IoK8sApiCoreV1ConfigMapEnvSource = typeof IoK8sApiCoreV1ConfigMapEnvSourceSchema.infer

export const IoK8sApiCoreV1ConfigMapKeySelectorSchema = type({
  key: type('string').describe(
    "key is the key to select from the ConfigMap's Data field. Keys in the BinaryData field are not currently propagated to container env vars.",
  ),
  'name?': type('string').describe(
    'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'optional?': type('boolean').describe(
    'optional specifies whether the ConfigMap or its key must be defined',
  ),
}).describe('Selects a key from a ConfigMap.')

export type IoK8sApiCoreV1ConfigMapKeySelector =
  typeof IoK8sApiCoreV1ConfigMapKeySelectorSchema.infer

export const IoK8sApiCoreV1ConfigMapListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1ConfigMapSchema).array().describe('Items is the list of ConfigMaps.'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
}).describe('ConfigMapList is a resource containing a list of ConfigMap objects.')

export type IoK8sApiCoreV1ConfigMapList = typeof IoK8sApiCoreV1ConfigMapListSchema.infer

export const IoK8sApiCoreV1ConfigMapNodeConfigSourceSchema = type({
  kubeletConfigKey: type('string').describe(
    'kubeletConfigKey declares which key of the referenced ConfigMap corresponds to the KubeletConfiguration structure This field is required in all cases.',
  ),
  name: type('string').describe(
    'name is the metadata.name of the referenced ConfigMap. This field is required in all cases.',
  ),
  namespace: type('string').describe(
    'namespace is the metadata.namespace of the referenced ConfigMap. This field is required in all cases.',
  ),
  'resourceVersion?': type('string').describe(
    'resourceVersion is the metadata.ResourceVersion of the referenced ConfigMap. This field is forbidden in Node.Spec, and required in Node.Status.',
  ),
  'uid?': type('string').describe(
    'uid is the metadata.UID of the referenced ConfigMap. This field is forbidden in Node.Spec, and required in Node.Status.',
  ),
}).describe(
  'ConfigMapNodeConfigSource contains the information to reference a ConfigMap as a config source for the Node. This API is deprecated since 1.22: https://git.k8s.io/enhancements/keps/sig-node/281-dynamic-kubelet-configuration',
)

export type IoK8sApiCoreV1ConfigMapNodeConfigSource =
  typeof IoK8sApiCoreV1ConfigMapNodeConfigSourceSchema.infer

export const IoK8sApiCoreV1KeyToPathSchema = type({
  key: type('string').describe('key is the key to project.'),
  'mode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'mode is Optional: mode bits used to set permissions on this file. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. If not specified, the volume defaultMode will be used. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
  ),
  path: type('string').describe(
    "path is the relative path of the file to map the key to. May not be an absolute path. May not contain the path element '..'. May not start with the string '..'.",
  ),
  'user?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
    ),
}).describe('Maps a string key to a path within a volume.')

export type IoK8sApiCoreV1KeyToPath = typeof IoK8sApiCoreV1KeyToPathSchema.infer

export const IoK8sApiCoreV1ConfigMapProjectionSchema = type({
  'items?': type(IoK8sApiCoreV1KeyToPathSchema)
    .array()
    .describe(
      "items if unspecified, each key-value pair in the Data field of the referenced ConfigMap will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the ConfigMap, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
    ),
  'name?': type('string').describe(
    'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'optional?': type('boolean').describe(
    'optional specify whether the ConfigMap or its keys must be defined',
  ),
}).describe(
  "Adapts a ConfigMap into a projected volume.\n\nThe contents of the target ConfigMap's Data field will be presented in a projected volume as files using the keys in the Data field as the file names, unless the items element is populated with specific mappings of keys to paths. Note that this is identical to a configmap volume source without the default mode.",
)

export type IoK8sApiCoreV1ConfigMapProjection = typeof IoK8sApiCoreV1ConfigMapProjectionSchema.infer

export const IoK8sApiCoreV1ConfigMapVolumeSourceSchema = type({
  'defaultMode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'defaultMode is optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
  ),
  'defaultUser?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
    ),
  'items?': type(IoK8sApiCoreV1KeyToPathSchema)
    .array()
    .describe(
      "items if unspecified, each key-value pair in the Data field of the referenced ConfigMap will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the ConfigMap, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
    ),
  'name?': type('string').describe(
    'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'optional?': type('boolean').describe(
    'optional specify whether the ConfigMap or its keys must be defined',
  ),
}).describe(
  "Adapts a ConfigMap into a volume.\n\nThe contents of the target ConfigMap's Data field will be presented in a volume as files using the keys in the Data field as the file names, unless the items element is populated with specific mappings of keys to paths. ConfigMap volumes support ownership management and SELinux relabeling.",
)

export type IoK8sApiCoreV1ConfigMapVolumeSource =
  typeof IoK8sApiCoreV1ConfigMapVolumeSourceSchema.infer

export const IoK8sApiCoreV1ObjectFieldSelectorSchema = type({
  'apiVersion?': type('string').describe(
    'apiVersion is the version of the schema the FieldPath is written in terms of, defaults to "v1".',
  ),
  fieldPath: type('string').describe(
    'fieldPath is the path of the field to select in the specified API version.',
  ),
}).describe('ObjectFieldSelector selects an APIVersioned field of an object.')

export type IoK8sApiCoreV1ObjectFieldSelector = typeof IoK8sApiCoreV1ObjectFieldSelectorSchema.infer

export const IoK8sApiCoreV1FileKeySelectorSchema = type({
  key: type('string').describe(
    "key is the key within the env file. An invalid key will prevent the pod from starting. The keys defined within a source may consist of any printable ASCII characters except '='. During Alpha stage of the EnvFiles feature gate, the key size is limited to 128 characters.",
  ),
  'optional?': type('boolean').describe(
    "optional specifies whether the file or its key must be defined. If the file or key does not exist, then the env var is not published. If optional is set to true and the specified key does not exist, the environment variable will not be set in the Pod's containers.\n\nIf optional is set to false and the specified key does not exist, an error will be returned during Pod creation.",
  ),
  path: type('string').describe(
    "path is the path within the volume from which to select the file. Must be relative and may not contain the '..' path or start with '..'.",
  ),
  volumeName: type('string').describe(
    'volumeName is the name of the volume mount containing the env file.',
  ),
}).describe('FileKeySelector selects a key of the env file.')

export type IoK8sApiCoreV1FileKeySelector = typeof IoK8sApiCoreV1FileKeySelectorSchema.infer

export const IoK8sApimachineryPkgApiResourceQuantitySchema = type('string | number').describe(
  'Quantity is a fixed-point representation of a number. It provides convenient marshaling/unmarshaling in JSON and YAML, in addition to String() and AsInt64() accessors.\n\nThe serialization format is:\n\n- `<quantity>`: `<signedNumber><suffix>`\n\n- `<digit>`: `0 | 1 | ... | 9`\n\n- `<digits>`: `<digit> | <digit><digits>`\n\n- `<number>`: `<digits> | <digits>.<digits> | <digits>. | .<digits>`\n\n- `<sign>`: `"+" | "-"`\n\n- `<signedNumber>`: `<number> | <sign><number>`\n\n- `<signedDigits>`: `<digits> | <sign><digits>`\n\n- `<suffix>`: `<binarySI> | <decimalExponent> | <decimalSI>`\n\n- `<binarySI>`: `Ki | Mi | Gi | Ti | Pi | Ei`\n\n- `<decimalSI>`: `n | u | m | "" | k | M | G | T | P | E`\n\n- `<decimalExponent>`: `"e" <signedDigits> | "E" <signedDigits>`\n\nNote that `<suffix>` may be empty, from the `""` case in `<decimalSI>`. For `<binarySI>`, 1024 = 1Ki but 1000 = 1k; I didn\'t choose the capitalization. See http://physics.nist.gov/cuu/Units/binary.html.\n\nA decimal quantity is not capped at 2^63-1 in magnitude, and no quantity is limited to three decimal places: "18446744073709551616" keeps its value, and "1.2345" keeps its precision (String reports it as "1234500u"). Parsing does cap a binarySI quantity, silently, at 2^63-1: "8Ei" parses as 2^63-1. Parsing keeps at most 29 significant digits, enough for any int64 value at nano precision, and rounds any precision beyond this away from zero. Parsing also preserves a value only down to nano, rounding a finer non-zero value away from zero, so "0.9n" becomes "1n". Parsing saturates the exponent to [-2147483647, 2147483647] after accounting for any digits after the decimal point, so "0.01e2147483649" keeps its value but "1e4294967297" parses as 1e2147483647. The int64 accessors round and may overflow on top of that: see Value, MilliValue and ScaledValue.\n\nWhen a Quantity is parsed from a string, it will remember the type of suffix it had, and will use the same type again when it is serialized.\n\nBefore serializing, Quantity will be put in "canonical form". This means that Exponent/suffix will be adjusted up or down (with a corresponding increase or decrease in Mantissa) such that:\n\n- No precision is lost\n\n- No fractional digits will be emitted\n\n- The exponent (or suffix) is as large as possible.\n\nThe sign will be omitted unless the number is negative.\n\nExamples:\n\n- 1.5 will be serialized as "1500m"\n\n- 1.5Gi will be serialized as "1536Mi"\n\nNote that the quantity will NEVER be internally represented by a floating point number. That is the whole point of this exercise.\n\nNon-canonical values will still parse as long as they are well formed, but will be re-emitted in their canonical form. (So always use canonical form, or don\'t diff.)\n\nThis format is intended to make it difficult to use these numbers without writing some sort of special handling code in the hopes that that will cause implementors to also use a fixed point implementation.',
)

export type IoK8sApimachineryPkgApiResourceQuantity =
  typeof IoK8sApimachineryPkgApiResourceQuantitySchema.infer

export const IoK8sApiCoreV1ResourceFieldSelectorSchema = type({
  'containerName?': type('string').describe(
    'containerName is the name of the container: required for volumes, optional for env vars',
  ),
  'divisor?': IoK8sApimachineryPkgApiResourceQuantitySchema.describe(
    'divisor optionally indicates how the resource from the container should be scaled. If unset or 0, the resource is not scaled (divisor is treated as 1).',
  ),
  resource: type('string').describe('resource is the resource to select'),
}).describe(
  'ResourceFieldSelector represents container resources (cpu, memory) and their output format',
)

export type IoK8sApiCoreV1ResourceFieldSelector =
  typeof IoK8sApiCoreV1ResourceFieldSelectorSchema.infer

export const IoK8sApiCoreV1SecretKeySelectorSchema = type({
  key: type('string').describe(
    'key is the key of the secret to select from.  Must be a valid secret key.',
  ),
  'name?': type('string').describe(
    'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'optional?': type('boolean').describe(
    'optional specifies whether the Secret or its key must be defined',
  ),
}).describe('SecretKeySelector selects a key of a Secret.')

export type IoK8sApiCoreV1SecretKeySelector = typeof IoK8sApiCoreV1SecretKeySelectorSchema.infer

export const IoK8sApiCoreV1EnvVarSourceSchema = type({
  'configMapKeyRef?': IoK8sApiCoreV1ConfigMapKeySelectorSchema.describe(
    'configMapKeyRef selects a key of a ConfigMap.',
  ),
  'fieldRef?': IoK8sApiCoreV1ObjectFieldSelectorSchema.describe(
    "fieldRef selects a field of the pod: supports metadata.name, metadata.namespace, `metadata.labels['<KEY>']`, `metadata.annotations['<KEY>']`, spec.nodeName, spec.serviceAccountName, status.hostIP, status.podIP, status.podIPs.",
  ),
  'fileKeyRef?': IoK8sApiCoreV1FileKeySelectorSchema.describe(
    'fileKeyRef selects a key of the env file. Requires the EnvFiles feature gate to be enabled.',
  ),
  'resourceFieldRef?': IoK8sApiCoreV1ResourceFieldSelectorSchema.describe(
    'resourceFieldRef selects a resource of the container: only resources limits and requests (limits.cpu, limits.memory, limits.ephemeral-storage, requests.cpu, requests.memory and requests.ephemeral-storage) are currently supported.',
  ),
  'secretKeyRef?': IoK8sApiCoreV1SecretKeySelectorSchema.describe(
    "secretKeyRef selects a key of a secret in the pod's namespace",
  ),
}).describe('EnvVarSource represents a source for the value of an EnvVar.')

export type IoK8sApiCoreV1EnvVarSource = typeof IoK8sApiCoreV1EnvVarSourceSchema.infer

export const IoK8sApiCoreV1EnvVarSchema = type({
  name: type('string').describe(
    "name is the name of the environment variable. May consist of any printable ASCII characters except '='.",
  ),
  'value?': type('string').describe(
    'value is the value of the environment variable. Variable references $(VAR_NAME) are expanded using the previously defined environment variables in the container and any service environment variables. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Defaults to "".',
  ),
  'valueFrom?': IoK8sApiCoreV1EnvVarSourceSchema.describe(
    "valueFrom is the source for the environment variable's value. Cannot be used if value is not empty.",
  ),
}).describe('EnvVar represents an environment variable present in a Container.')

export type IoK8sApiCoreV1EnvVar = typeof IoK8sApiCoreV1EnvVarSchema.infer

export const IoK8sApiCoreV1SecretEnvSourceSchema = type({
  'name?': type('string').describe(
    'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'optional?': type('boolean').describe('optional specifies whether the Secret must be defined'),
}).describe(
  "SecretEnvSource selects a Secret to populate the environment variables with.\n\nThe contents of the target Secret's Data field will represent the key-value pairs as environment variables.",
)

export type IoK8sApiCoreV1SecretEnvSource = typeof IoK8sApiCoreV1SecretEnvSourceSchema.infer

export const IoK8sApiCoreV1EnvFromSourceSchema = type({
  'configMapRef?': IoK8sApiCoreV1ConfigMapEnvSourceSchema.describe(
    'configMapRef is the ConfigMap to select from',
  ),
  'prefix?': type('string').describe(
    "prefix is the text to prepend to the name of each environment variable. May consist of any printable ASCII characters except '='.",
  ),
  'secretRef?': IoK8sApiCoreV1SecretEnvSourceSchema.describe(
    'secretRef is the Secret to select from',
  ),
}).describe('EnvFromSource represents the source of a set of ConfigMaps or Secrets')

export type IoK8sApiCoreV1EnvFromSource = typeof IoK8sApiCoreV1EnvFromSourceSchema.infer

export const IoK8sApiCoreV1ExecActionSchema = type({
  'command?': type('string[]').describe(
    "command is the command line to execute inside the container, the working directory for the command  is root ('/') in the container's filesystem. The command is simply exec'd, it is not run inside a shell, so traditional shell instructions ('|', etc) won't work. To use a shell, you need to explicitly call out to that shell. Exit status of 0 is treated as live/healthy and non-zero is unhealthy.",
  ),
}).describe('ExecAction describes a "run in container" action.')

export type IoK8sApiCoreV1ExecAction = typeof IoK8sApiCoreV1ExecActionSchema.infer

export const IoK8sApiCoreV1HTTPHeaderSchema = type({
  name: type('string').describe(
    'name is the header field name. This will be canonicalized upon output, so case-variant names will be understood as the same header.',
  ),
  value: type('string').describe('value is the header field value'),
}).describe('HTTPHeader describes a custom header to be used in HTTP probes')

export type IoK8sApiCoreV1HTTPHeader = typeof IoK8sApiCoreV1HTTPHeaderSchema.infer

export const IoK8sApimachineryPkgUtilIntstrIntOrStringSchema = type(
  'number.integer | string',
).describe(
  'IntOrString is a type that can hold an int32 or a string.  When used in JSON or YAML marshalling and unmarshalling, it produces or consumes the inner type.  This allows you to have, for example, a JSON field that can accept a name or number.',
)

export type IoK8sApimachineryPkgUtilIntstrIntOrString =
  typeof IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.infer

export const IoK8sApiCoreV1HTTPGetActionSchema = type({
  'host?': type('string').describe(
    'host is the host name to connect to, defaults to the pod IP. You probably want to set "Host" in httpHeaders instead.',
  ),
  'httpHeaders?': type(IoK8sApiCoreV1HTTPHeaderSchema)
    .array()
    .describe(
      'httpHeaders are the custom headers to set in the request. HTTP allows repeated headers.',
    ),
  'path?': type('string').describe('path is the path to access on the HTTP server.'),
  port: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.describe(
    'port is the name or number of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.',
  ),
  'protocol?': type('string').describe(
    'protocol selects the wire protocol for the probe connection. Nil defaults to HTTP/1.1.',
  ),
  'scheme?': type('string').describe(
    'scheme is the scheme to use for connecting to the host. Defaults to HTTP.',
  ),
}).describe('HTTPGetAction describes an action based on HTTP Get requests.')

export type IoK8sApiCoreV1HTTPGetAction = typeof IoK8sApiCoreV1HTTPGetActionSchema.infer

export const IoK8sApiCoreV1SleepActionSchema = type({
  seconds: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('seconds is the number of seconds to sleep.'),
}).describe('SleepAction describes a "sleep" action.')

export type IoK8sApiCoreV1SleepAction = typeof IoK8sApiCoreV1SleepActionSchema.infer

export const IoK8sApiCoreV1TCPSocketActionSchema = type({
  'host?': type('string').describe(
    'host is the optional host name to connect to, defaults to the pod IP.',
  ),
  port: IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.describe(
    'port is the number or name of the port to access on the container. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME.',
  ),
}).describe('TCPSocketAction describes an action based on opening a socket')

export type IoK8sApiCoreV1TCPSocketAction = typeof IoK8sApiCoreV1TCPSocketActionSchema.infer

export const IoK8sApiCoreV1LifecycleHandlerSchema = type({
  'exec?': IoK8sApiCoreV1ExecActionSchema.describe(
    'exec specifies a command to execute in the container.',
  ),
  'httpGet?': IoK8sApiCoreV1HTTPGetActionSchema.describe(
    'httpGet specifies an HTTP GET request to perform.',
  ),
  'sleep?': IoK8sApiCoreV1SleepActionSchema.describe(
    'sleep represents a duration that the container should sleep.',
  ),
  'tcpSocket?': IoK8sApiCoreV1TCPSocketActionSchema.describe(
    'tcpSocket is NOT supported as a LifecycleHandler and kept for backward compatibility. There is no validation of this field and lifecycle hooks will fail at runtime when it is specified. Deprecated.',
  ),
}).describe(
  'LifecycleHandler defines a specific action that should be taken in a lifecycle hook. One and only one of the fields, except TCPSocket must be specified.',
)

export type IoK8sApiCoreV1LifecycleHandler = typeof IoK8sApiCoreV1LifecycleHandlerSchema.infer

export const IoK8sApiCoreV1LifecycleSchema = type({
  'postStart?': IoK8sApiCoreV1LifecycleHandlerSchema.describe(
    'postStart is called immediately after a container is created. If the handler fails, the container is terminated and restarted according to its restart policy. Other management of the container blocks until the hook completes. More info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks',
  ),
  'preStop?': IoK8sApiCoreV1LifecycleHandlerSchema.describe(
    "preStop is called immediately before a container is terminated due to an API request or management event such as liveness/startup probe failure, preemption, resource contention, etc. The handler is not called if the container crashes or exits. The Pod's termination grace period countdown begins before the PreStop hook is executed. Regardless of the outcome of the handler, the container will eventually terminate within the Pod's termination grace period (unless delayed by finalizers). Other management of the container blocks until the hook completes or until the termination grace period is reached. More info: https://kubernetes.io/docs/concepts/containers/container-lifecycle-hooks/#container-hooks",
  ),
  'stopSignal?': type('string').describe(
    'stopSignal defines which signal will be sent to a container when it is being stopped. If not specified, the default is defined by the container runtime in use. StopSignal can only be set for Pods with a non-empty .spec.os.name',
  ),
}).describe(
  'Lifecycle describes actions that the management system should take in response to container lifecycle events. For the PostStart and PreStop lifecycle handlers, management of the container blocks until the action is complete, unless the container process fails, in which case the handler is aborted.',
)

export type IoK8sApiCoreV1Lifecycle = typeof IoK8sApiCoreV1LifecycleSchema.infer

export const IoK8sApiCoreV1GRPCActionSchema = type({
  'mode?': type('string').describe(
    'mode specifies the connection mode for the gRPC health probe. Set to "TLS" to use TLS without certificate verification. Set to "Plaintext" to use a plaintext (insecure) connection explicitly. If not specified, the probe uses a plaintext (insecure) connection.',
  ),
  port: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'port is the number of the gRPC service. Number must be in the range 1 to 65535.',
  ),
  'service?': type('string').describe(
    'service is the name of the service to place in the gRPC HealthCheckRequest (see https://github.com/grpc/grpc/blob/master/doc/health-checking.md).\n\nIf this is not specified, the default behavior is defined by gRPC.',
  ),
}).describe('GRPCAction specifies an action involving a GRPC service.')

export type IoK8sApiCoreV1GRPCAction = typeof IoK8sApiCoreV1GRPCActionSchema.infer

export const IoK8sApiCoreV1ProbeSchema = type({
  'exec?': IoK8sApiCoreV1ExecActionSchema.describe(
    'exec specifies a command to execute in the container.',
  ),
  'failureThreshold?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'failureThreshold is the minimum consecutive failures for the probe to be considered failed after having succeeded. Defaults to 3. Minimum value is 1.',
  ),
  'grpc?': IoK8sApiCoreV1GRPCActionSchema.describe('grpc specifies a GRPC HealthCheckRequest.'),
  'httpGet?': IoK8sApiCoreV1HTTPGetActionSchema.describe(
    'httpGet specifies an HTTP GET request to perform.',
  ),
  'initialDelaySeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'initialDelaySeconds is the number of seconds after the container has started before liveness probes are initiated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
  ),
  'periodSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'periodSeconds is how often (in seconds) to perform the probe. Default to 10 seconds. Minimum value is 1.',
  ),
  'successThreshold?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'successThreshold is the minimum consecutive successes for the probe to be considered successful after having failed. Defaults to 1. Must be 1 for liveness and startup. Minimum value is 1.',
  ),
  'tcpSocket?': IoK8sApiCoreV1TCPSocketActionSchema.describe(
    'tcpSocket specifies a connection to a TCP port.',
  ),
  'terminationGracePeriodSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "terminationGracePeriodSeconds is the optional duration in seconds the pod needs to terminate gracefully upon probe failure. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. If this value is nil, the pod's terminationGracePeriodSeconds will be used. Otherwise, this value overrides the value provided by the pod spec. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). This is a beta field and requires enabling ProbeTerminationGracePeriod feature gate. Minimum value is 1. spec.terminationGracePeriodSeconds is used if unset.",
    ),
  'timeoutSeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'timeoutSeconds is the number of seconds after which the probe times out. Defaults to 1 second. Minimum value is 1. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
  ),
}).describe(
  'Probe describes a health check to be performed against a container to determine whether it is alive or ready to receive traffic.',
)

export type IoK8sApiCoreV1Probe = typeof IoK8sApiCoreV1ProbeSchema.infer

export const IoK8sApiCoreV1ContainerPortSchema = type({
  containerPort: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "containerPort is the number of port to expose on the pod's IP address. This must be a valid port number, 0 < x < 65536.",
  ),
  'hostIP?': type('string').describe('hostIP is the host IP to bind the external port to.'),
  'hostPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'hostPort is the number of port to expose on the host. If specified, this must be a valid port number, 0 < x < 65536. If HostNetwork is specified, this must match ContainerPort. Most containers do not need this.',
  ),
  'name?': type('string').describe(
    'name is the name of the port. If specified, this must be an IANA_SVC_NAME and unique within the pod. Each named port in a pod must have a unique name. Name for the port that can be referred to by services.',
  ),
  'protocol?': type('string').describe(
    'protocol is the protocol for port. Must be UDP, TCP, or SCTP. Defaults to "TCP".',
  ),
}).describe('ContainerPort represents a network port in a single container.')

export type IoK8sApiCoreV1ContainerPort = typeof IoK8sApiCoreV1ContainerPortSchema.infer

export const IoK8sApiCoreV1ContainerResizePolicySchema = type({
  resourceName: type('string').describe(
    'resourceName is the name of the resource to which this resource resize policy applies. Supported values: cpu, memory.',
  ),
  restartPolicy: type('string').describe(
    'restartPolicy is the restart policy to apply when specified resource is resized. If not specified, it defaults to NotRequired.',
  ),
}).describe('ContainerResizePolicy represents resource resize policy for the container.')

export type IoK8sApiCoreV1ContainerResizePolicy =
  typeof IoK8sApiCoreV1ContainerResizePolicySchema.infer

export const IoK8sApiCoreV1ResourceClaimSchema = type({
  name: type('string').describe(
    'name must match the name of one entry in pod.spec.resourceClaims of the Pod where this field is used. It makes that resource available inside a container.',
  ),
  'request?': type('string').describe(
    'request is the name chosen for a request in the referenced claim. If empty, everything from the claim is made available, otherwise only the result of this request.',
  ),
}).describe('ResourceClaim references one entry in PodSpec.ResourceClaims.')

export type IoK8sApiCoreV1ResourceClaim = typeof IoK8sApiCoreV1ResourceClaimSchema.infer

export const IoK8sApiCoreV1ResourceRequirementsSchema = type({
  'claims?': type(IoK8sApiCoreV1ResourceClaimSchema)
    .array()
    .describe(
      'claims lists the names of resources, defined in spec.resourceClaims, that are used by this container.\n\nThis field is immutable. It can only be set for containers.',
    ),
  'limits?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'limits describes the maximum amount of compute resources allowed. For kubelet cgroup enforcement: - cpu and memory: a limit of 0 is treated the same as an unspecified limit. If\n  neither the container nor the pod specifies a limit, the resource is not limited.\n- hugepages: an unspecified limit is treated the same as a limit of 0. More details: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
  ),
  'requests?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. Requests cannot exceed Limits. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
  ),
}).describe('ResourceRequirements describes the compute resource requirements.')

export type IoK8sApiCoreV1ResourceRequirements =
  typeof IoK8sApiCoreV1ResourceRequirementsSchema.infer

export const IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema = type({
  operator: type('string').describe(
    'operator represents the relationship between the container exit code(s) and the specified values. Possible values are: - In: the requirement is satisfied if the container exit code is in the\n  set of specified values.\n- NotIn: the requirement is satisfied if the container exit code is\n  not in the set of specified values.',
  ),
  'values?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'values specifies the set of values to check for container exit codes. At most 255 elements are allowed.',
    ),
}).describe(
  'ContainerRestartRuleOnExitCodes describes the condition for handling an exited container based on its exit codes.',
)

export type IoK8sApiCoreV1ContainerRestartRuleOnExitCodes =
  typeof IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema.infer

export const IoK8sApiCoreV1ContainerRestartRuleSchema = type({
  action: type('string').describe(
    'action specifies the action taken on a container exit if the requirements are satisfied. The only possible value is "Restart" to restart the container.',
  ),
  'exitCodes?': IoK8sApiCoreV1ContainerRestartRuleOnExitCodesSchema.describe(
    'exitCodes represents the exit codes to check on container exits.',
  ),
}).describe('ContainerRestartRule describes how a container exit is handled.')

export type IoK8sApiCoreV1ContainerRestartRule =
  typeof IoK8sApiCoreV1ContainerRestartRuleSchema.infer

export const IoK8sApiCoreV1SELinuxOptionsSchema = type({
  'level?': type('string').describe('level is SELinux level label that applies to the container.'),
  'role?': type('string').describe('role is a SELinux role label that applies to the container.'),
  'type?': type('string').describe('type is a SELinux type label that applies to the container.'),
  'user?': type('string').describe('user is a SELinux user label that applies to the container.'),
}).describe('SELinuxOptions are the labels to be applied to the container')

export type IoK8sApiCoreV1SELinuxOptions = typeof IoK8sApiCoreV1SELinuxOptionsSchema.infer

export const IoK8sApiCoreV1SecurityProfileOCIBaseSchema = type({
  'localhostProfile?': type('string').describe(
    'localhostProfile indicates a base profile defined in a file on the node should be used. The profile must be preconfigured on the node to work. Must be a non-empty descending path, relative to the kubelet\'s configured seccomp profile location, of at most 4096 characters. Must be set if type is "Localhost". Must NOT be set for any other type.',
  ),
  type: type('string').describe(
    'type indicates which kind of base profile will be applied. Valid options are:\n\nLocalhost - a profile defined in a file on the node should be used. RuntimeDefault - the container runtime default profile should be used.',
  ),
}).describe('SecurityProfileOCIBase specifies the base profile of an OCI security profile.')

export type IoK8sApiCoreV1SecurityProfileOCIBase =
  typeof IoK8sApiCoreV1SecurityProfileOCIBaseSchema.infer

export const IoK8sApiCoreV1SecurityProfileOCISchema = type({
  'baseProfile?': IoK8sApiCoreV1SecurityProfileOCIBaseSchema.describe(
    'baseProfile optionally specifies the base profile that the container runtime merges with the OCI profile. The effective profile permits an operation only if both permit it. When omitted, the container runtime default profile is the base; a Localhost base profile takes its place.',
  ),
  ref: type('string').describe(
    'ref is the OCI reference of the profile. It must be a digest-pinned reference in canonical form, registry/repository@<algorithm>:<digest>, with the registry spelled out (for example docker.io/library/profile, not profile or docker.io/profile). Tags are rejected. The digest algorithm must be sha256, sha384, or sha512. The maximum length is 1024 characters. Pull secrets are assembled in the same way as for the container image by looking up node credentials, service account image pull secrets, and pod spec image pull secrets.',
  ),
}).describe(
  'SecurityProfileOCI references a security profile stored as an artifact in an OCI registry, with an optional base profile.',
)

export type IoK8sApiCoreV1SecurityProfileOCI = typeof IoK8sApiCoreV1SecurityProfileOCISchema.infer

export const IoK8sApiCoreV1SeccompProfileSchema = type({
  'localhostProfile?': type('string').describe(
    'localhostProfile indicates a profile defined in a file on the node should be used. The profile must be preconfigured on the node to work. Must be a descending path, relative to the kubelet\'s configured seccomp profile location. Must be set if type is "Localhost". Must NOT be set for any other type.',
  ),
  'oci?': IoK8sApiCoreV1SecurityProfileOCISchema.describe(
    'oci specifies a seccomp profile stored as an artifact in an OCI registry. The container runtime merges the profile with a base profile, so the effective profile permits an operation only if both permit it. Must be set if type is "OCI". Must NOT be set for any other type. This is an alpha field and requires enabling the SecurityProfileOCI feature gate.',
  ),
  type: type('string').describe(
    'type indicates which kind of seccomp profile will be applied. Valid options are:\n\nLocalhost - a profile defined in a file on the node should be used. RuntimeDefault - the container runtime default profile should be used. Unconfined - no profile should be applied. OCI - a profile pulled from an OCI registry should be used, merged with a base profile (see oci.baseProfile). Privileged containers cannot use it, whether it is set on the container or inherited from the pod. This is an alpha value and requires enabling the SecurityProfileOCI feature gate.',
  ),
}).describe(
  "SeccompProfile defines a pod/container's seccomp profile settings. Only one profile source may be set.",
)

export type IoK8sApiCoreV1SeccompProfile = typeof IoK8sApiCoreV1SeccompProfileSchema.infer

export const IoK8sApiCoreV1WindowsSecurityContextOptionsSchema = type({
  'gmsaCredentialSpec?': type('string').describe(
    'gmsaCredentialSpec is where the GMSA admission webhook (https://github.com/kubernetes-sigs/windows-gmsa) inlines the contents of the GMSA credential spec named by the GMSACredentialSpecName field.',
  ),
  'gmsaCredentialSpecName?': type('string').describe(
    'gmsaCredentialSpecName is the name of the GMSA credential spec to use.',
  ),
  'hostProcess?': type('boolean').describe(
    "hostProcess determines if a container should be run as a 'Host Process' container. All of a Pod's containers must have the same effective HostProcess value (it is not allowed to have a mix of HostProcess containers and non-HostProcess containers). In addition, if HostProcess is true then HostNetwork must also be set to true.",
  ),
  'runAsUserName?': type('string').describe(
    'runAsUserName is the UserName in Windows to run the entrypoint of the container process. Defaults to the user specified in image metadata if unspecified. May also be set in PodSecurityContext. If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
  ),
}).describe('WindowsSecurityContextOptions contain Windows-specific options and credentials.')

export type IoK8sApiCoreV1WindowsSecurityContextOptions =
  typeof IoK8sApiCoreV1WindowsSecurityContextOptionsSchema.infer

export const IoK8sApiCoreV1SecurityContextSchema = type({
  'allowPrivilegeEscalation?': type('boolean').describe(
    'allowPrivilegeEscalation controls whether a process can gain more privileges than its parent process. This bool directly controls if the no_new_privs flag will be set on the container process. AllowPrivilegeEscalation is true always when the container is: 1) run as Privileged 2) has CAP_SYS_ADMIN Note that this field cannot be set when spec.os.name is windows.',
  ),
  'appArmorProfile?': IoK8sApiCoreV1AppArmorProfileSchema.describe(
    "appArmorProfile is the AppArmor options to use by this container. If set, this profile overrides the pod's appArmorProfile. Note that this field cannot be set when spec.os.name is windows.",
  ),
  'capabilities?': IoK8sApiCoreV1CapabilitiesSchema.describe(
    'capabilities is the capabilities to add/drop when running containers. Defaults to the default set of capabilities granted by the container runtime. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'cgroupOptions?': IoK8sApiCoreV1CgroupOptionsSchema.describe(
    'cgroupOptions holds the cgroup options for this container. If mountMode is specified, the scheduler only places the pod on a node whose status.declaredFeatures includes CgroupOptions. (Alpha) This field requires the CgroupOptions feature gate to be enabled. This field cannot be set for ephemeral containers or when spec.os.name is windows.',
  ),
  'privileged?': type('boolean').describe(
    'privileged indicates whether to run container in privileged mode. Processes in privileged containers are essentially equivalent to root on the host. Defaults to false. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'procMount?': type('string').describe(
    'procMount denotes the type of proc mount to use for the containers. The default value is Default which uses the container runtime defaults for readonly paths and masked paths. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'readOnlyRootFilesystem?': type('boolean').describe(
    'readOnlyRootFilesystem indicates whether this container has a read-only root filesystem. Default is false. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'runAsGroup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'runAsGroup is the GID to run the entrypoint of the container process. Uses runtime default if unset. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is windows.',
    ),
  'runAsNonRoot?': type('boolean').describe(
    'runAsNonRoot indicates that the container must run as a non-root user. If true, the Kubelet will validate the image at runtime to ensure that it does not run as UID 0 (root) and fail to start the container if it does. If unset or false, no such validation will be performed. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
  ),
  'runAsUser?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'runAsUser is the UID to run the entrypoint of the container process. Defaults to user specified in image metadata if unspecified. May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is windows.',
    ),
  'seLinuxOptions?': IoK8sApiCoreV1SELinuxOptionsSchema.describe(
    'seLinuxOptions is the SELinux context to be applied to the container. If unspecified, the container runtime will allocate a random SELinux context for each container.  May also be set in PodSecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'seccompProfile?': IoK8sApiCoreV1SeccompProfileSchema.describe(
    'seccompProfile is the seccomp options to use by this container. If seccomp options are provided at both the pod & container level, the container options override the pod options. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'windowsOptions?': IoK8sApiCoreV1WindowsSecurityContextOptionsSchema.describe(
    'windowsOptions is the Windows specific settings applied to all containers. If unspecified, the options from the PodSecurityContext will be used. If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is linux.',
  ),
}).describe(
  'SecurityContext holds security configuration that will be applied to a container. Some fields are present in both SecurityContext and PodSecurityContext.  When both are set, the values in SecurityContext take precedence.',
)

export type IoK8sApiCoreV1SecurityContext = typeof IoK8sApiCoreV1SecurityContextSchema.infer

export const IoK8sApiCoreV1VolumeDeviceSchema = type({
  devicePath: type('string').describe(
    'devicePath is the path inside of the container that the device will be mapped to.',
  ),
  name: type('string').describe('name must match the name of a persistentVolumeClaim in the pod'),
}).describe('volumeDevice describes a mapping of a raw block device within a container.')

export type IoK8sApiCoreV1VolumeDevice = typeof IoK8sApiCoreV1VolumeDeviceSchema.infer

export const IoK8sApiCoreV1VolumeMountSchema = type({
  'bindMountOptions?': type('string[]').describe(
    'bindMountOptions is the list of additional bind mount options to apply when mounting this volume into the container. Allowed values are noexec, nodev, and nosuid. These are Linux mount options and have no effect on Windows nodes. This field is not supported with image volumes. This is an alpha field and requires enabling the VolumeBindMountOptions feature gate.',
  ),
  mountPath: type('string').describe(
    'mountPath is the path within the container at which the volume should be mounted.',
  ),
  'mountPropagation?': type('string').describe(
    'mountPropagation determines how mounts are propagated from the host to container and the other way around. When not set, MountPropagationNone is used. This field is beta in 1.10. When RecursiveReadOnly is set to IfPossible or to Enabled, MountPropagation must be None or unspecified (which defaults to None).',
  ),
  name: type('string').describe('name must match the Name of a Volume.'),
  'readOnly?': type('boolean').describe(
    'readOnly mounted read-only if true, read-write otherwise (false or unspecified). Defaults to false.',
  ),
  'recursiveReadOnly?': type('string').describe(
    'recursiveReadOnly specifies whether read-only mounts should be handled recursively.\n\nIf ReadOnly is false, this field has no meaning and must be unspecified.\n\nIf ReadOnly is true, and this field is set to Disabled, the mount is not made recursively read-only.  If this field is set to IfPossible, the mount is made recursively read-only, if it is supported by the container runtime.  If this field is set to Enabled, the mount is made recursively read-only if it is supported by the container runtime, otherwise the pod will not be started and an error will be generated to indicate the reason.\n\nIf this field is set to IfPossible or Enabled, MountPropagation must be set to None (or be unspecified, which defaults to None).\n\nIf this field is not specified, it is treated as an equivalent of Disabled.',
  ),
  'subPath?': type('string').describe(
    'subPath is the path within the volume from which the container\'s volume should be mounted. Defaults to "" (volume\'s root).',
  ),
  'subPathExpr?': type('string').describe(
    "subPathExpr is the expanded path within the volume from which the container's volume should be mounted. Behaves similarly to SubPath but environment variable references $(VAR_NAME) are expanded using the container's environment. Defaults to \"\" (volume's root). SubPathExpr and SubPath are mutually exclusive.",
  ),
}).describe('VolumeMount describes a mounting of a Volume within a container.')

export type IoK8sApiCoreV1VolumeMount = typeof IoK8sApiCoreV1VolumeMountSchema.infer

export const IoK8sApiCoreV1ContainerSchema = type({
  'args?': type('string[]').describe(
    'args are the arguments to the entrypoint. The container image\'s CMD is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
  ),
  'command?': type('string[]').describe(
    'command is the entrypoint array. Not executed within a shell. The container image\'s ENTRYPOINT is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
  ),
  'env?': type(IoK8sApiCoreV1EnvVarSchema)
    .array()
    .describe(
      'env is the list of environment variables to set in the container. Cannot be updated.',
    ),
  'envFrom?': type(IoK8sApiCoreV1EnvFromSourceSchema)
    .array()
    .describe(
      "envFrom is the list of sources to populate environment variables in the container. The keys defined within a source may consist of any printable ASCII characters except '='. When a key exists in multiple sources, the value associated with the last source will take precedence. Values defined by an Env with a duplicate key will take precedence. Cannot be updated.",
    ),
  'hostCgroupNamespace?': type('boolean').describe(
    "hostCgroupNamespace specifies whether the container uses the host's cgroup namespace. If true, the container shares the cgroup namespace with the host, so cgroups other than the container's own cgroup are visible to the container. If false, a new cgroup namespace rooted at the container's own cgroup is created for the container. If unset, the container runtime selects the behavior. Must not be set to true when the pod uses user namespaces (spec.hostUsers is false). Must not be set to true with securityContext.cgroupOptions.mountMode set to ReadWrite, unless securityContext.privileged is true. Must not be set when spec.os.name is windows. The runtime handler must support cgroup namespaces, otherwise the container will fail to start. Cannot be updated.",
  ),
  'image?': type('string').describe(
    'image is the container image name. More info: https://kubernetes.io/docs/concepts/containers/images This field is optional to allow higher level config management to default or override container images in workload controllers like Deployments and StatefulSets.',
  ),
  'imagePullPolicy?': type('string').describe(
    'imagePullPolicy is the image pull policy. One of Always, Never, IfNotPresent. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise. Cannot be updated. More info: https://kubernetes.io/docs/concepts/containers/images#updating-images',
  ),
  'lifecycle?': IoK8sApiCoreV1LifecycleSchema.describe(
    'lifecycle are the actions that the management system should take in response to container lifecycle events. Cannot be updated.',
  ),
  'livenessProbe?': IoK8sApiCoreV1ProbeSchema.describe(
    'livenessProbe is the periodic probe of container liveness. Container will be restarted if the probe fails. Cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
  ),
  name: type('string').describe(
    'name of the container specified as a DNS_LABEL. Each container in a pod must have a unique name (DNS_LABEL). Cannot be updated.',
  ),
  'ports?': type(IoK8sApiCoreV1ContainerPortSchema)
    .array()
    .describe(
      'ports is the list of ports to expose from the container. Not specifying a port here DOES NOT prevent that port from being exposed. Any port which is listening on the default "0.0.0.0" address inside a container will be accessible from the network. Modifying this array with strategic merge patch may corrupt the data. For more information See https://github.com/kubernetes/kubernetes/issues/108255. Cannot be updated.',
    ),
  'readinessProbe?': IoK8sApiCoreV1ProbeSchema.describe(
    'readinessProbe is the periodic probe of container service readiness. Container will be removed from service endpoints if the probe fails. Cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes',
  ),
  'resizePolicy?': type(IoK8sApiCoreV1ContainerResizePolicySchema)
    .array()
    .describe(
      'resizePolicy is the resize policy for the container. This field cannot be set on ephemeral containers.',
    ),
  'resources?': IoK8sApiCoreV1ResourceRequirementsSchema.describe(
    'resources is the compute Resources required by this container. Cannot be updated. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
  ),
  'restartPolicy?': type('string').describe(
    'restartPolicy defines the restart behavior of individual containers in a pod. This overrides the pod-level restart policy. When this field is not specified, the restart behavior is defined by the Pod\'s restart policy and the container type. Additionally, setting the RestartPolicy as "Always" for the init container will have the following effect: this init container will be continually restarted on exit until all regular containers have terminated. Once all regular containers have completed, all init containers with restartPolicy "Always" will be shut down. This lifecycle differs from normal init containers and is often referred to as a "sidecar" container. Although this init container still starts in the init container sequence, it does not wait for the container to complete before proceeding to the next init container. Instead, the next init container starts immediately after this init container is started, or after any startupProbe has successfully completed.',
  ),
  'restartPolicyRules?': type(IoK8sApiCoreV1ContainerRestartRuleSchema)
    .array()
    .describe(
      "restartPolicyRules represents a list of rules to be checked to determine if the container should be restarted on exit. The rules are evaluated in order. Once a rule matches a container exit condition, the remaining rules are ignored. If no rule matches the container exit condition, the Container-level restart policy determines the whether the container is restarted or not. Constraints on the rules: - At most 20 rules are allowed. - Rules can have the same action. - Identical rules are not forbidden in validations. When rules are specified, container MUST set RestartPolicy explicitly even it if matches the Pod's RestartPolicy.",
    ),
  'securityContext?': IoK8sApiCoreV1SecurityContextSchema.describe(
    'securityContext defines the security options the container should be run with. If set, the fields of SecurityContext override the equivalent fields of PodSecurityContext. More info: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/',
  ),
  'startupProbe?': IoK8sApiCoreV1ProbeSchema.describe(
    "startupProbe indicates that the Pod has successfully initialized. If specified, no other probes are executed until this completes successfully. If this probe fails, the Pod will be restarted, just as if the livenessProbe failed. This can be used to provide different probe parameters at the beginning of a Pod's lifecycle, when it might take a long time to load data or warm a cache, than during steady-state operation. This cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes",
  ),
  'stdin?': type('boolean').describe(
    'stdin indicates whether this container should allocate a buffer for stdin in the container runtime. If this is not set, reads from stdin in the container will always result in EOF. Default is false.',
  ),
  'stdinOnce?': type('boolean').describe(
    'stdinOnce indicates whether the container runtime should close the stdin channel after it has been opened by a single attach. When stdin is true the stdin stream will remain open across multiple attach sessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the first client attaches to stdin, and then remains open and accepts data until the client disconnects, at which time stdin is closed and remains closed until the container is restarted. If this flag is false, a container processes that reads from stdin will never receive an EOF. Default is false',
  ),
  'terminationMessagePath?': type('string').describe(
    "terminationMessagePath is the optional path at which the file to which the container's termination message will be written is mounted into the container's filesystem. Message written is intended to be brief final status, such as an assertion failure message. Will be truncated by the node if greater than 4096 bytes. The total message length across all containers will be limited to 12kb. Defaults to /dev/termination-log. Cannot be updated.",
  ),
  'terminationMessagePolicy?': type('string').describe(
    'terminationMessagePolicy indicates how the termination message should be populated. File will use the contents of terminationMessagePath to populate the container status message on both success and failure. FallbackToLogsOnError will use the last chunk of container log output if the termination message file is empty and the container exited with an error. The log output is limited to 2048 bytes or 80 lines, whichever is smaller. Defaults to File. Cannot be updated.',
  ),
  'tty?': type('boolean').describe(
    "tty indicates whether this container should allocate a TTY for itself, also requires 'stdin' to be true. Default is false.",
  ),
  'volumeDevices?': type(IoK8sApiCoreV1VolumeDeviceSchema)
    .array()
    .describe('volumeDevices is the list of block devices to be used by the container.'),
  'volumeMounts?': type(IoK8sApiCoreV1VolumeMountSchema)
    .array()
    .describe(
      "volumeMounts are the pod volumes to mount into the container's filesystem. Cannot be updated.",
    ),
  'workingDir?': type('string').describe(
    "workingDir is the Container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image. Cannot be updated.",
  ),
}).describe('A single application container that you want to run within a pod.')

export type IoK8sApiCoreV1Container = typeof IoK8sApiCoreV1ContainerSchema.infer

export const IoK8sApiCoreV1ContainerExtendedResourceRequestSchema = type({
  containerName: type('string').describe(
    'containerName is the name of the container requesting resources.',
  ),
  requestName: type('string').describe(
    'requestName is the name of the request in the special ResourceClaim which corresponds to the extended resource.',
  ),
  resourceName: type('string').describe(
    'resourceName is the name of the extended resource in that container which gets backed by DRA.',
  ),
}).describe(
  'ContainerExtendedResourceRequest has the mapping of container name, extended resource name to the device request name.',
)

export type IoK8sApiCoreV1ContainerExtendedResourceRequest =
  typeof IoK8sApiCoreV1ContainerExtendedResourceRequestSchema.infer

export const IoK8sApiCoreV1ContainerImageSchema = type({
  'names?': type('string[]').describe(
    'names by which this image is known. e.g. ["kubernetes.example/hyperkube:v1.0.7", "cloud-vendor.registry.example/cloud-vendor/hyperkube:v1.0.7"]',
  ),
  'sizeBytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('sizeBytes is the size of the image in bytes.'),
}).describe('Describe a container image')

export type IoK8sApiCoreV1ContainerImage = typeof IoK8sApiCoreV1ContainerImageSchema.infer

export const IoK8sApiCoreV1ContainerStateRunningSchema = type({
  'startedAt?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'startedAt is the time at which the container was last (re-)started',
  ),
}).describe('ContainerStateRunning is a running state of a container.')

export type IoK8sApiCoreV1ContainerStateRunning =
  typeof IoK8sApiCoreV1ContainerStateRunningSchema.infer

export const IoK8sApiCoreV1ContainerStateTerminatedSchema = type({
  'containerID?': type('string').describe(
    "containerID is the container's ID in the format '<type>://<container_id>'",
  ),
  exitCode: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'exitCode is the exit status from the last termination of the container',
  ),
  'finishedAt?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'finishedAt is the time at which the container last terminated',
  ),
  'message?': type('string').describe('message regarding the last termination of the container'),
  'reason?': type('string').describe('reason from the last termination of the container'),
  'signal?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'signal from the last termination of the container',
  ),
  'startedAt?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'startedAt is the time at which previous execution of the container started',
  ),
}).describe('ContainerStateTerminated is a terminated state of a container.')

export type IoK8sApiCoreV1ContainerStateTerminated =
  typeof IoK8sApiCoreV1ContainerStateTerminatedSchema.infer

export const IoK8sApiCoreV1ContainerStateWaitingSchema = type({
  'message?': type('string').describe('message regarding why the container is not yet running.'),
  'reason?': type('string').describe('reason the container is not yet running.'),
}).describe('ContainerStateWaiting is a waiting state of a container.')

export type IoK8sApiCoreV1ContainerStateWaiting =
  typeof IoK8sApiCoreV1ContainerStateWaitingSchema.infer

export const IoK8sApiCoreV1ContainerStateSchema = type({
  'running?': IoK8sApiCoreV1ContainerStateRunningSchema.describe(
    'running is details about a running container',
  ),
  'terminated?': IoK8sApiCoreV1ContainerStateTerminatedSchema.describe(
    'terminated is details about a terminated container',
  ),
  'waiting?': IoK8sApiCoreV1ContainerStateWaitingSchema.describe(
    'waiting is details about a waiting container',
  ),
}).describe(
  'ContainerState holds a possible state of container. Only one of its members may be specified. If none of them is specified, the default one is ContainerStateWaiting.',
)

export type IoK8sApiCoreV1ContainerState = typeof IoK8sApiCoreV1ContainerStateSchema.infer

export const IoK8sApiCoreV1ResourceHealthSchema = type({
  'health?': type('string').describe(
    "health of the resource. can be one of:\n - Healthy: operates as normal\n - Unhealthy: reported unhealthy. We consider this a temporary health issue\n              since we do not have a mechanism today to distinguish\n              temporary and permanent issues.\n - Unknown: The status cannot be determined.\n            For example, Device Plugin got unregistered and hasn't been re-registered since.\n\nIn future we may want to introduce the PermanentlyUnhealthy Status.",
  ),
  'message?': type('string').describe(
    'message provides human-readable context for Health (e.g. "ECC error count exceeded threshold"). This field is populated by the kubelet when ResourceHealthStatusMessage is enabled if the DRA plugin returns a message, and is null otherwise.',
  ),
  resourceID: type('string').describe(
    'resourceID is the unique identifier of the resource. See the ResourceID type for more information.',
  ),
}).describe(
  'ResourceHealth represents the health of a resource. It has the latest device health information. This is a part of KEP https://kep.k8s.io/4680.',
)

export type IoK8sApiCoreV1ResourceHealth = typeof IoK8sApiCoreV1ResourceHealthSchema.infer

export const IoK8sApiCoreV1ResourceStatusSchema = type({
  name: type('string').describe(
    'name of the resource. Must be unique within the pod and in case of non-DRA resource, match one of the resources from the pod spec. For DRA resources, the value must be "claim:<claim_name>/<request>" when container.resources.claims[*].request is set or "claim:<claim_name>" when container.resources.claims[*].request is empty. For DRA-backed extended resources, "claim:<claim_name>/<request>" is used when the claim name and request name are recorded in pod.status.extendedResourceClaimStatus. When this status is reported about a container, the "claim_name" and "request" must match one of the claims of this container.',
  ),
  'resources?': type(IoK8sApiCoreV1ResourceHealthSchema)
    .array()
    .describe(
      'resources is the list of unique resources health. Each element in the list contains an unique resource ID and its health. At a minimum, for the lifetime of a Pod, resource ID must uniquely identify the resource allocated to the Pod on the Node. If other Pod on the same Node reports the status with the same resource ID, it must be the same resource they share. See ResourceID type definition for a specific format it has in various use cases.',
    ),
}).describe('ResourceStatus represents the status of a single resource allocated to a Pod.')

export type IoK8sApiCoreV1ResourceStatus = typeof IoK8sApiCoreV1ResourceStatusSchema.infer

export const IoK8sApiCoreV1LinuxContainerUserSchema = type({
  gid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('gid is the primary gid initially attached to the first process in the container'),
  'supplementalGroups?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'supplementalGroups are the supplemental groups initially attached to the first process in the container',
    ),
  uid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('uid is the primary uid initially attached to the first process in the container'),
}).describe('LinuxContainerUser represents user identity information in Linux containers')

export type IoK8sApiCoreV1LinuxContainerUser = typeof IoK8sApiCoreV1LinuxContainerUserSchema.infer

export const IoK8sApiCoreV1ContainerUserSchema = type({
  'linux?': IoK8sApiCoreV1LinuxContainerUserSchema.describe(
    'linux holds user identity information initially attached to the first process of the containers in Linux. Note that the actual running identity can be changed if the process has enough privilege to do so.',
  ),
}).describe('ContainerUser represents user identity information')

export type IoK8sApiCoreV1ContainerUser = typeof IoK8sApiCoreV1ContainerUserSchema.infer

export const IoK8sApiCoreV1ImageVolumeStatusSchema = type({
  imageRef: type('string').describe(
    "imageRef is the digest of the image used for this volume. It should have a value that's similar to the pod's status.containerStatuses[i].imageID. The ImageRef length should not exceed 256 characters.",
  ),
}).describe('ImageVolumeStatus represents the image-based volume status.')

export type IoK8sApiCoreV1ImageVolumeStatus = typeof IoK8sApiCoreV1ImageVolumeStatusSchema.infer

export const IoK8sApiCoreV1VolumeStatusSchema = type({
  'image?': IoK8sApiCoreV1ImageVolumeStatusSchema.describe(
    "image represents an OCI object (a container image or artifact) pulled and mounted on the kubelet's host machine.",
  ),
}).describe(
  'VolumeStatus represents the status of a mounted volume. At most one of its members must be specified.',
)

export type IoK8sApiCoreV1VolumeStatus = typeof IoK8sApiCoreV1VolumeStatusSchema.infer

export const IoK8sApiCoreV1VolumeMountStatusSchema = type({
  mountPath: type('string').describe('mountPath corresponds to the original VolumeMount.'),
  name: type('string').describe('name corresponds to the name of the original VolumeMount.'),
  'readOnly?': type('boolean').describe('readOnly corresponds to the original VolumeMount.'),
  'recursiveReadOnly?': type('string').describe(
    'recursiveReadOnly must be set to Disabled, Enabled, or unspecified (for non-readonly mounts). An IfPossible value in the original VolumeMount must be translated to Disabled or Enabled, depending on the mount result.',
  ),
  'volumeStatus?': IoK8sApiCoreV1VolumeStatusSchema.describe(
    'volumeStatus represents volume-type-specific status about the mounted volume.',
  ),
}).describe('VolumeMountStatus shows status of volume mounts.')

export type IoK8sApiCoreV1VolumeMountStatus = typeof IoK8sApiCoreV1VolumeMountStatusSchema.infer

export const IoK8sApiCoreV1ContainerStatusSchema = type({
  'allocatedResources?': type({
    '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema,
  }).describe(
    'allocatedResources represents the compute resources allocated for this container by the node. Kubelet sets this value to Container.Resources.Requests upon successful pod admission and after successfully admitting desired pod resize.',
  ),
  'allocatedResourcesStatus?': type(IoK8sApiCoreV1ResourceStatusSchema)
    .array()
    .describe(
      'allocatedResourcesStatus represents the status of various resources allocated for this Pod.',
    ),
  'containerID?': type('string').describe(
    'containerID is the ID of the container in the format \'<type>://<container_id>\'. Where type is a container runtime identifier, returned from Version call of CRI API (for example "containerd").',
  ),
  image: type('string').describe(
    'image is the name of container image that the container is running. The container image may not match the image used in the PodSpec, as it may have been resolved by the runtime. More info: https://kubernetes.io/docs/concepts/containers/images.',
  ),
  imageID: type('string').describe(
    "imageID is the image ID of the container's image. The image ID may not match the image ID of the image used in the PodSpec, as it may have been resolved by the runtime.",
  ),
  'lastState?': IoK8sApiCoreV1ContainerStateSchema.describe(
    'lastState holds the last termination state of the container to help debug container crashes and restarts. This field is not populated if the container is still running and RestartCount is 0.',
  ),
  name: type('string').describe(
    'name is a DNS_LABEL representing the unique name of the container. Each container in a pod must have a unique name across all container types. Cannot be updated.',
  ),
  ready: type('boolean').describe(
    'ready specifies whether the container is currently passing its readiness check. The value will change as readiness probes keep executing. If no readiness probes are specified, this field defaults to true once the container is fully started (see Started field).\n\nThe value is typically used to determine whether a container is ready to accept traffic.',
  ),
  'resources?': IoK8sApiCoreV1ResourceRequirementsSchema.describe(
    'resources represents the compute resource requests and limits that have been successfully enacted on the running container after it has been started or has been successfully resized.',
  ),
  restartCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'restartCount holds the number of times the container has been restarted. Kubelet makes an effort to always increment the value, but there are cases when the state may be lost due to node restarts and then the value may be reset to 0. The value is never negative.',
  ),
  'started?': type('boolean').describe(
    'started indicates whether the container has finished its postStart lifecycle hook and passed its startup probe. Initialized as false, becomes true after startupProbe is considered successful. Resets to false when the container is restarted, or if kubelet loses state temporarily. In both cases, startup probes will run again. Is always true when no startupProbe is defined and container is running and has passed the postStart lifecycle hook. The null value must be treated the same as false.',
  ),
  'state?': IoK8sApiCoreV1ContainerStateSchema.describe(
    "state holds details about the container's current condition.",
  ),
  'stopSignal?': type('string').describe(
    'stopSignal reports the effective stop signal for this container',
  ),
  'user?': IoK8sApiCoreV1ContainerUserSchema.describe(
    'user represents user identity information initially attached to the first process of the container',
  ),
  'volumeMounts?': type(IoK8sApiCoreV1VolumeMountStatusSchema)
    .array()
    .describe('volumeMounts represents the status of volume mounts.'),
}).describe('ContainerStatus contains details for the current status of this container.')

export type IoK8sApiCoreV1ContainerStatus = typeof IoK8sApiCoreV1ContainerStatusSchema.infer

export const IoK8sApiCoreV1DaemonEndpointSchema = type({
  Port: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Port number of the given endpoint.',
  ),
}).describe('DaemonEndpoint contains information about a single Daemon endpoint.')

export type IoK8sApiCoreV1DaemonEndpoint = typeof IoK8sApiCoreV1DaemonEndpointSchema.infer

export const IoK8sApiCoreV1DownwardAPIVolumeFileSchema = type({
  'fieldRef?': IoK8sApiCoreV1ObjectFieldSelectorSchema.describe(
    'fieldRef selects a field of the pod: only annotations, labels, name, namespace and uid are supported. Required.',
  ),
  'mode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'mode is optional: mode bits used to set permissions on this file, must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. If not specified, the volume defaultMode will be used. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
  ),
  path: type('string').describe(
    "path is  the relative path name of the file to be created. Must not be absolute or contain the '..' path. Must be utf-8 encoded. The first item of the relative path must not start with '..'",
  ),
  'resourceFieldRef?': IoK8sApiCoreV1ResourceFieldSelectorSchema.describe(
    'resourceFieldRef selects a resource of the container: only resources limits and requests (limits.cpu, limits.memory, requests.cpu and requests.memory) are currently supported.',
  ),
  'user?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
    ),
}).describe(
  'DownwardAPIVolumeFile represents information to create the file containing the pod field',
)

export type IoK8sApiCoreV1DownwardAPIVolumeFile =
  typeof IoK8sApiCoreV1DownwardAPIVolumeFileSchema.infer

export const IoK8sApiCoreV1DownwardAPIProjectionSchema = type({
  'items?': type(IoK8sApiCoreV1DownwardAPIVolumeFileSchema)
    .array()
    .describe('items is a list of DownwardAPIVolume file'),
}).describe(
  'Represents downward API info for projecting into a projected volume. Note that this is identical to a downwardAPI volume source without the default mode.',
)

export type IoK8sApiCoreV1DownwardAPIProjection =
  typeof IoK8sApiCoreV1DownwardAPIProjectionSchema.infer

export const IoK8sApiCoreV1DownwardAPIVolumeSourceSchema = type({
  'defaultMode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'defaultMode is mode bits to use on created files by default. Must be a Optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
  ),
  'defaultUser?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
    ),
  'items?': type(IoK8sApiCoreV1DownwardAPIVolumeFileSchema)
    .array()
    .describe('items is a list of downward API volume file'),
}).describe(
  'DownwardAPIVolumeSource represents a volume containing downward API info. Downward API volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1DownwardAPIVolumeSource =
  typeof IoK8sApiCoreV1DownwardAPIVolumeSourceSchema.infer

export const IoK8sApiCoreV1EmptyDirVolumeSourceSchema = type({
  'medium?': type('string').describe(
    'medium represents what type of storage medium should back this directory. The default is "" which means to use the node\'s default medium. Must be an empty string (default) or Memory. More info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir',
  ),
  'mode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'mode specifies the permission bits for the emptyDir directory, in numeric notation (e.g., 0755, 01777). Must be a value between 0000 and 01777. If not specified, defaults to 0777. This might be in conflict with other options that affect the file mode, like fsGroup. If fsGroup is specified, the fsGroup permissions will override the mode specified here. This field has no effect on Windows. This field is alpha and requires EmptyDirVolumeMode featuregate to be enabled.',
  ),
  'sizeLimit?': IoK8sApimachineryPkgApiResourceQuantitySchema.describe(
    'sizeLimit is the total amount of local storage required for this EmptyDir volume. The size limit is also applicable for memory medium. The maximum usage on memory medium EmptyDir would be the minimum value between the SizeLimit specified here and the sum of memory limits of all containers in a pod. The default is nil which means that the limit is undefined. More info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir',
  ),
}).describe(
  'Represents an empty directory for a pod. Empty directory volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1EmptyDirVolumeSource =
  typeof IoK8sApiCoreV1EmptyDirVolumeSourceSchema.infer

export const IoK8sApiCoreV1EndpointAddressSchema = type({
  'hostname?': type('string').describe('The Hostname of this endpoint'),
  ip: type('string').describe(
    'The IP of this endpoint. May not be loopback (127.0.0.0/8 or ::1), link-local (169.254.0.0/16 or fe80::/10), or link-local multicast (224.0.0.0/24 or ff02::/16).',
  ),
  'nodeName?': type('string').describe(
    'Optional: Node hosting this endpoint. This can be used to determine endpoints local to a node.',
  ),
  'targetRef?': IoK8sApiCoreV1ObjectReferenceSchema.describe(
    'Reference to object providing the endpoint.',
  ),
}).describe('EndpointAddress is a tuple that describes single IP address.')

export type IoK8sApiCoreV1EndpointAddress = typeof IoK8sApiCoreV1EndpointAddressSchema.infer

export const IoK8sApiCoreV1EndpointPortSchema = type({
  'appProtocol?': type('string').describe(
    "The application protocol for this port. This is used as a hint for implementations to offer richer behavior for protocols that they understand. This field follows standard Kubernetes label syntax. Valid values are either:\n\n* Un-prefixed protocol names - reserved for IANA standard service names (as per RFC-6335 and https://www.iana.org/assignments/service-names).\n\n* Kubernetes-defined prefixed names:\n  * 'kubernetes.io/h2c' - HTTP/2 prior knowledge over cleartext as described in https://www.rfc-editor.org/rfc/rfc9113.html#name-starting-http-2-with-prior-\n  * 'kubernetes.io/ws'  - WebSocket over cleartext as described in https://www.rfc-editor.org/rfc/rfc6455\n  * 'kubernetes.io/wss' - WebSocket over TLS as described in https://www.rfc-editor.org/rfc/rfc6455\n\n* Other protocols should use implementation-defined prefixed names such as mycompany.com/my-custom-protocol.",
  ),
  'name?': type('string').describe(
    "The name of this port.  This must match the 'name' field in the corresponding ServicePort. Must be a DNS_LABEL. Optional only if one port is defined.",
  ),
  port: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port number of the endpoint.',
  ),
  'protocol?': type('string').describe(
    'The IP protocol for this port. Must be UDP, TCP, or SCTP. Default is TCP.',
  ),
}).describe('EndpointPort is a tuple that describes a single port.')

export type IoK8sApiCoreV1EndpointPort = typeof IoK8sApiCoreV1EndpointPortSchema.infer

export const IoK8sApiCoreV1EndpointSubsetSchema = type({
  'addresses?': type(IoK8sApiCoreV1EndpointAddressSchema)
    .array()
    .describe(
      'IP addresses which offer the related ports that are marked as ready. These endpoints should be considered safe for load balancers and clients to utilize.',
    ),
  'notReadyAddresses?': type(IoK8sApiCoreV1EndpointAddressSchema)
    .array()
    .describe(
      'IP addresses which offer the related ports but are not currently marked as ready because they have not yet finished starting, have recently failed a readiness check, or have recently failed a liveness check.',
    ),
  'ports?': type(IoK8sApiCoreV1EndpointPortSchema)
    .array()
    .describe('Port numbers available on the related IP addresses.'),
}).describe(
  'EndpointSubset is a group of addresses with a common set of ports. The expanded set of endpoints is the Cartesian product of Addresses x Ports. For example, given:\n\n\t{\n\t  Addresses: [{"ip": "10.10.1.1"}, {"ip": "10.10.2.2"}],\n\t  Ports:     [{"name": "a", "port": 8675}, {"name": "b", "port": 309}]\n\t}\n\nThe resulting set of endpoints can be viewed as:\n\n\ta: [ 10.10.1.1:8675, 10.10.2.2:8675 ],\n\tb: [ 10.10.1.1:309, 10.10.2.2:309 ]',
)

export type IoK8sApiCoreV1EndpointSubset = typeof IoK8sApiCoreV1EndpointSubsetSchema.infer

export const IoK8sApiCoreV1EndpointsSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "Standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'subsets?': type(IoK8sApiCoreV1EndpointSubsetSchema)
    .array()
    .describe(
      'The set of all endpoints is the union of all subsets. Addresses are placed into subsets according to the IPs they share. A single address with multiple ports, some of which are ready and some of which are not (because they come from different containers) will result in the address being displayed in different subsets for the different ports. No address will appear in both Addresses and NotReadyAddresses in the same subset. Sets of addresses and ports that comprise a service.',
    ),
}).describe(
  'Endpoints is a collection of endpoints that implement the actual service. Example:\n\n\t Name: "mysvc",\n\t Subsets: [\n\t   {\n\t     Addresses: [{"ip": "10.10.1.1"}, {"ip": "10.10.2.2"}],\n\t     Ports: [{"name": "a", "port": 8675}, {"name": "b", "port": 309}]\n\t   },\n\t   {\n\t     Addresses: [{"ip": "10.10.3.3"}],\n\t     Ports: [{"name": "a", "port": 93}, {"name": "b", "port": 76}]\n\t   },\n\t]\n\nEndpoints is a legacy API and does not contain information about all Service features. Use discoveryv1.EndpointSlice for complete information about Service endpoints.',
)

export type IoK8sApiCoreV1Endpoints = typeof IoK8sApiCoreV1EndpointsSchema.infer

export const IoK8sApiCoreV1EndpointsListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1EndpointsSchema).array().describe('List of endpoints.'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('EndpointsList is a list of endpoints.')

export type IoK8sApiCoreV1EndpointsList = typeof IoK8sApiCoreV1EndpointsListSchema.infer

export const IoK8sApiCoreV1EphemeralContainerSchema = type({
  'args?': type('string[]').describe(
    'args are the arguments to the entrypoint. The image\'s CMD is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
  ),
  'command?': type('string[]').describe(
    'command is the entrypoint array. Not executed within a shell. The image\'s ENTRYPOINT is used if this is not provided. Variable references $(VAR_NAME) are expanded using the container\'s environment. If a variable cannot be resolved, the reference in the input string will be unchanged. Double $$ are reduced to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e. "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)". Escaped references will never be expanded, regardless of whether the variable exists or not. Cannot be updated. More info: https://kubernetes.io/docs/tasks/inject-data-application/define-command-argument-container/#running-a-command-in-a-shell',
  ),
  'env?': type(IoK8sApiCoreV1EnvVarSchema)
    .array()
    .describe(
      'env is the list of environment variables to set in the container. Cannot be updated.',
    ),
  'envFrom?': type(IoK8sApiCoreV1EnvFromSourceSchema)
    .array()
    .describe(
      "envFrom is the list of sources to populate environment variables in the container. The keys defined within a source may consist of any printable ASCII characters except '='. When a key exists in multiple sources, the value associated with the last source will take precedence. Values defined by an Env with a duplicate key will take precedence. Cannot be updated.",
    ),
  'hostCgroupNamespace?': type('boolean').describe(
    'hostCgroupNamespace is not allowed for ephemeral containers.',
  ),
  'image?': type('string').describe(
    'image is the container image name. More info: https://kubernetes.io/docs/concepts/containers/images',
  ),
  'imagePullPolicy?': type('string').describe(
    'imagePullPolicy is the image pull policy. One of Always, Never, IfNotPresent. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise. Cannot be updated. More info: https://kubernetes.io/docs/concepts/containers/images#updating-images',
  ),
  'lifecycle?': IoK8sApiCoreV1LifecycleSchema.describe(
    'lifecycle is not allowed for ephemeral containers.',
  ),
  'livenessProbe?': IoK8sApiCoreV1ProbeSchema.describe(
    'livenessProbe is not allowed for ephemeral containers.',
  ),
  name: type('string').describe(
    'name of the ephemeral container specified as a DNS_LABEL. This name must be unique among all containers, init containers and ephemeral containers.',
  ),
  'ports?': type(IoK8sApiCoreV1ContainerPortSchema)
    .array()
    .describe('ports are not allowed for ephemeral containers.'),
  'readinessProbe?': IoK8sApiCoreV1ProbeSchema.describe(
    'readinessProbe is not allowed for ephemeral containers.',
  ),
  'resizePolicy?': type(IoK8sApiCoreV1ContainerResizePolicySchema)
    .array()
    .describe('resizePolicy is the resources resize policy for the container.'),
  'resources?': IoK8sApiCoreV1ResourceRequirementsSchema.describe(
    'resources are not allowed for ephemeral containers. Ephemeral containers use spare resources already allocated to the pod.',
  ),
  'restartPolicy?': type('string').describe(
    'restartPolicy is the restart policy for the container to manage the restart behavior of each container within a pod. You cannot set this field on ephemeral containers.',
  ),
  'restartPolicyRules?': type(IoK8sApiCoreV1ContainerRestartRuleSchema)
    .array()
    .describe(
      'restartPolicyRules represents a list of rules to be checked to determine if the container should be restarted on exit. You cannot set this field on ephemeral containers.',
    ),
  'securityContext?': IoK8sApiCoreV1SecurityContextSchema.describe(
    'securityContext is optional: SecurityContext defines the security options the ephemeral container should be run with. If set, the fields of SecurityContext override the equivalent fields of PodSecurityContext.',
  ),
  'startupProbe?': IoK8sApiCoreV1ProbeSchema.describe(
    'startupProbe is not allowed for ephemeral containers.',
  ),
  'stdin?': type('boolean').describe(
    'stdin indicates whether this container should allocate a buffer for stdin in the container runtime. If this is not set, reads from stdin in the container will always result in EOF. Default is false.',
  ),
  'stdinOnce?': type('boolean').describe(
    'stdinOnce indicates whether the container runtime should close the stdin channel after it has been opened by a single attach. When stdin is true the stdin stream will remain open across multiple attach sessions. If stdinOnce is set to true, stdin is opened on container start, is empty until the first client attaches to stdin, and then remains open and accepts data until the client disconnects, at which time stdin is closed and remains closed until the container is restarted. If this flag is false, a container processes that reads from stdin will never receive an EOF. Default is false',
  ),
  'targetContainerName?': type('string').describe(
    'targetContainerName if set, the name of the container from PodSpec that this ephemeral container targets. The ephemeral container will be run in the namespaces (IPC, PID, etc) of this container. If not set then the ephemeral container uses the namespaces configured in the Pod spec.\n\nThe container runtime must implement support for this feature. If the runtime does not support namespace targeting then the result of setting this field is undefined.',
  ),
  'terminationMessagePath?': type('string').describe(
    "terminationMessagePath is the optional path at which the file to which the container's termination message will be written is mounted into the container's filesystem. Message written is intended to be brief final status, such as an assertion failure message. Will be truncated by the node if greater than 4096 bytes. The total message length across all containers will be limited to 12kb. Defaults to /dev/termination-log. Cannot be updated.",
  ),
  'terminationMessagePolicy?': type('string').describe(
    'terminationMessagePolicy indicates how the termination message should be populated. File will use the contents of terminationMessagePath to populate the container status message on both success and failure. FallbackToLogsOnError will use the last chunk of container log output if the termination message file is empty and the container exited with an error. The log output is limited to 2048 bytes or 80 lines, whichever is smaller. Defaults to File. Cannot be updated.',
  ),
  'tty?': type('boolean').describe(
    "tty indicates whether this container should allocate a TTY for itself, also requires 'stdin' to be true. Default is false.",
  ),
  'volumeDevices?': type(IoK8sApiCoreV1VolumeDeviceSchema)
    .array()
    .describe('volumeDevices is the list of block devices to be used by the container.'),
  'volumeMounts?': type(IoK8sApiCoreV1VolumeMountSchema)
    .array()
    .describe(
      "volumeMounts are the pod volumes to mount into the container's filesystem. Subpath mounts are not allowed for ephemeral containers. Cannot be updated.",
    ),
  'workingDir?': type('string').describe(
    "workingDir is the container's working directory. If not specified, the container runtime's default will be used, which might be configured in the container image. Cannot be updated.",
  ),
}).describe(
  'An EphemeralContainer is a temporary container that you may add to an existing Pod for user-initiated activities such as debugging. Ephemeral containers have no resource or scheduling guarantees, and they will not be restarted when they exit or when a Pod is removed or restarted. The kubelet may evict a Pod if an ephemeral container causes the Pod to exceed its resource allocation.\n\nTo add an ephemeral container, use the ephemeralcontainers subresource of an existing Pod. Ephemeral containers may not be removed or restarted.',
)

export type IoK8sApiCoreV1EphemeralContainer = typeof IoK8sApiCoreV1EphemeralContainerSchema.infer

export const IoK8sApiCoreV1TypedLocalObjectReferenceSchema = type({
  'apiGroup?': type('string').describe(
    'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
  ),
  kind: type('string').describe('kind is the type of resource being referenced'),
  name: type('string').describe('name is the name of resource being referenced'),
}).describe(
  'TypedLocalObjectReference contains enough information to let you locate the typed referenced object inside the same namespace.',
)

export type IoK8sApiCoreV1TypedLocalObjectReference =
  typeof IoK8sApiCoreV1TypedLocalObjectReferenceSchema.infer

export const IoK8sApiCoreV1TypedObjectReferenceSchema = type({
  'apiGroup?': type('string').describe(
    'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
  ),
  kind: type('string').describe('kind is the type of resource being referenced'),
  name: type('string').describe('name is the name of resource being referenced'),
  'namespace?': type('string').describe(
    "namespace is the namespace of resource being referenced Note that when a namespace is specified, a gateway.networking.k8s.io/ReferenceGrant object is required in the referent namespace to allow that namespace's owner to accept the reference. See the ReferenceGrant documentation for details. (Alpha) This field requires the CrossNamespaceVolumeDataSource feature gate to be enabled.",
  ),
}).describe(
  'TypedObjectReference contains enough information to let you locate the typed referenced object',
)

export type IoK8sApiCoreV1TypedObjectReference =
  typeof IoK8sApiCoreV1TypedObjectReferenceSchema.infer

export const IoK8sApiCoreV1VolumeResourceRequirementsSchema = type({
  'limits?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'limits describes the maximum amount of compute resources allowed. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
  ),
  'requests?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'requests describes the minimum amount of compute resources required. If Requests is omitted for a container, it defaults to Limits if that is explicitly specified, otherwise to an implementation-defined value. Requests cannot exceed Limits. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
  ),
}).describe('VolumeResourceRequirements describes the storage resource requirements for a volume.')

export type IoK8sApiCoreV1VolumeResourceRequirements =
  typeof IoK8sApiCoreV1VolumeResourceRequirementsSchema.infer

export const IoK8sApiCoreV1PersistentVolumeClaimSpecSchema = type({
  'accessModes?': type('string[]').describe(
    'accessModes contains the desired access modes the volume should have. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1',
  ),
  'dataSource?': IoK8sApiCoreV1TypedLocalObjectReferenceSchema.describe(
    'dataSource field can be used to specify either: * An existing VolumeSnapshot object (snapshot.storage.k8s.io/VolumeSnapshot) * An existing PVC (PersistentVolumeClaim) If the provisioner or an external controller can support the specified data source, it will create a new volume based on the contents of the specified data source. dataSource contents will be copied to dataSourceRef, and dataSourceRef contents will be copied to dataSource when dataSourceRef.namespace is not specified. If the namespace is specified, then dataSourceRef will not be copied to dataSource.',
  ),
  'dataSourceRef?': IoK8sApiCoreV1TypedObjectReferenceSchema.describe(
    "dataSourceRef specifies the object from which to populate the volume with data, if a non-empty volume is desired. This may be any object from a non-empty API group (non core object) or a PersistentVolumeClaim object. When this field is specified, volume binding will only succeed if the type of the specified object matches some installed volume populator or dynamic provisioner. This field will replace the functionality of the dataSource field and as such if both fields are non-empty, they must have the same value. For backwards compatibility, when namespace isn't specified in dataSourceRef, both fields (dataSource and dataSourceRef) will be set to the same value automatically if one of them is empty and the other is non-empty. When namespace is specified in dataSourceRef, dataSource isn't set to the same value and must be empty. There are three important differences between dataSource and dataSourceRef: * While dataSource only allows two specific types of objects, dataSourceRef\n  allows any non-core object, as well as PersistentVolumeClaim objects.\n* While dataSource ignores disallowed values (dropping them), dataSourceRef\n  preserves all values, and generates an error if a disallowed value is\n  specified.\n* While dataSource only allows local objects, dataSourceRef allows objects\n  in any namespaces.\n(Alpha) Using the namespace field of dataSourceRef requires the CrossNamespaceVolumeDataSource feature gate to be enabled.",
  ),
  'resources?': IoK8sApiCoreV1VolumeResourceRequirementsSchema.describe(
    'resources represents the minimum resources the volume should have. Users are allowed to specify resource requirements that are lower than previous value but must still be higher than capacity recorded in the status field of the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#resources',
  ),
  'selector?': IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.describe(
    'selector is a label query over volumes to consider for binding.',
  ),
  'storageClassName?': type('string').describe(
    'storageClassName is the name of the StorageClass required by the claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#class-1',
  ),
  'volumeAttributesClassName?': type('string').describe(
    'volumeAttributesClassName may be used to set the VolumeAttributesClass used by this claim. If specified, the CSI driver will create or update the volume with the attributes defined in the corresponding VolumeAttributesClass. This has a different purpose than storageClassName, it can be changed after the claim is created. An empty string or nil value indicates that no VolumeAttributesClass will be applied to the claim. If the claim enters an Infeasible error state, this field can be reset to its previous value (including nil) to cancel the modification. If the resource referred to by volumeAttributesClass does not exist, this PersistentVolumeClaim will be set to a Pending state, as reflected by the modifyVolumeStatus field, until such as a resource exists. More info: https://kubernetes.io/docs/concepts/storage/volume-attributes-classes/',
  ),
  'volumeMode?': type('string').describe(
    'volumeMode defines what type of volume is required by the claim. Value of Filesystem is implied when not included in claim spec.',
  ),
  'volumeName?': type('string').describe(
    'volumeName is the binding reference to the PersistentVolume backing this claim.',
  ),
}).describe(
  'PersistentVolumeClaimSpec describes the common attributes of storage devices and allows a Source for provider-specific attributes',
)

export type IoK8sApiCoreV1PersistentVolumeClaimSpec =
  typeof IoK8sApiCoreV1PersistentVolumeClaimSpecSchema.infer

export const IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema = type({
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata may contain labels and annotations that will be copied into the PVC when creating it. No other fields are allowed and will be rejected during validation.',
  ),
  spec: IoK8sApiCoreV1PersistentVolumeClaimSpecSchema.describe(
    'spec is the specification for the PersistentVolumeClaim. The entire content is copied unchanged into the PVC that gets created from this template. The same fields as in a PersistentVolumeClaim are also valid here.',
  ),
}).describe(
  'PersistentVolumeClaimTemplate is used to produce PersistentVolumeClaim objects as part of an EphemeralVolumeSource.',
)

export type IoK8sApiCoreV1PersistentVolumeClaimTemplate =
  typeof IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema.infer

export const IoK8sApiCoreV1EphemeralVolumeSourceSchema = type({
  volumeClaimTemplate: IoK8sApiCoreV1PersistentVolumeClaimTemplateSchema.describe(
    'volumeClaimTemplate will be used to create a stand-alone PVC to provision the volume. The pod in which this EphemeralVolumeSource is embedded will be the owner of the PVC, i.e. the PVC will be deleted together with the pod.  The name of the PVC will be `<pod name>-<volume name>` where `<volume name>` is the name from the `PodSpec.Volumes` array entry. Pod validation will reject the pod if the concatenated name is not valid for a PVC (for example, too long).\n\nAn existing PVC with that name that is not owned by the pod will *not* be used for the pod to avoid using an unrelated volume by mistake. Starting the pod is then blocked until the unrelated PVC is removed. If such a pre-created PVC is meant to be used by the pod, the PVC has to updated with an owner reference to the pod once the pod exists. Normally this should not be necessary, but it may be useful when manually reconstructing a broken cluster.\n\nThis field is read-only and no changes will be made by Kubernetes to the PVC after it has been created.\n\nRequired, must not be nil.',
  ),
}).describe('Represents an ephemeral volume that is handled by a normal storage driver.')

export type IoK8sApiCoreV1EphemeralVolumeSource =
  typeof IoK8sApiCoreV1EphemeralVolumeSourceSchema.infer

export const IoK8sApimachineryPkgApisMetaV1MicroTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('MicroTime is version of Time with microsecond level precision.')

export type IoK8sApimachineryPkgApisMetaV1MicroTime =
  typeof IoK8sApimachineryPkgApisMetaV1MicroTimeSchema.infer

export const IoK8sApiCoreV1EventSeriesSchema = type({
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'count is the number of occurrences in this series up to the last heartbeat time',
  ),
  'lastObservedTime?': IoK8sApimachineryPkgApisMetaV1MicroTimeSchema.describe(
    'lastObservedTime is the time of the last occurrence observed',
  ),
}).describe(
  'EventSeries contain information on series of events, i.e. thing that was/is happening continuously for some time.',
)

export type IoK8sApiCoreV1EventSeries = typeof IoK8sApiCoreV1EventSeriesSchema.infer

export const IoK8sApiCoreV1EventSourceSchema = type({
  'component?': type('string').describe('component from which the event is generated.'),
  'host?': type('string').describe('host name on which the event is generated.'),
}).describe('EventSource contains information for an event.')

export type IoK8sApiCoreV1EventSource = typeof IoK8sApiCoreV1EventSourceSchema.infer

export const IoK8sApiCoreV1EventSchema = type({
  'action?': type('string').describe(
    'action is what action was taken/failed regarding to the Regarding object.',
  ),
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'count is the number of times this event has occurred.',
  ),
  'eventTime?': IoK8sApimachineryPkgApisMetaV1MicroTimeSchema.describe(
    'eventTime is the time when this Event was first observed.',
  ),
  'firstTimestamp?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'firstTimestamp is the time at which the event was first recorded. (Time of server receipt is in TypeMeta.)',
  ),
  involvedObject: IoK8sApiCoreV1ObjectReferenceSchema.describe(
    'involvedObject is the object that this event is about.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'lastTimestamp?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastTimestamp is the time at which the most recent occurrence of this event was recorded.',
  ),
  'message?': type('string').describe(
    'message is a human-readable description of the status of this operation.',
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'reason?': type('string').describe(
    "reason is a short, machine understandable string that gives the reason for the transition into the object's current status.",
  ),
  'related?': IoK8sApiCoreV1ObjectReferenceSchema.describe(
    'related is an optional secondary object for more complex actions.',
  ),
  'reportingComponent?': type('string').describe(
    'reportingComponent is the name of the controller that emitted this Event, e.g. `kubernetes.io/kubelet`.',
  ),
  'reportingInstance?': type('string').describe(
    'reportingInstance is the ID of the controller instance, e.g. `kubelet-xyzf`.',
  ),
  'series?': IoK8sApiCoreV1EventSeriesSchema.describe(
    "series is data about the Event series this event represents or nil if it's a singleton Event.",
  ),
  'source?': IoK8sApiCoreV1EventSourceSchema.describe(
    'source is the component reporting this event. Should be a short machine understandable string.',
  ),
  'type?': type('string').describe(
    'type is the type of this event (Normal, Warning), new types could be added in the future',
  ),
}).describe(
  'Event is a report of an event somewhere in the cluster.  Events have a limited retention time and triggers and messages may evolve with time.  Event consumers should not rely on the timing of an event with a given Reason reflecting a consistent underlying trigger, or the continued existence of events with that Reason.  Events should be treated as informative, best-effort, supplemental data.',
)

export type IoK8sApiCoreV1Event = typeof IoK8sApiCoreV1EventSchema.infer

export const IoK8sApiCoreV1EventListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1EventSchema).array().describe('List of events'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('EventList is a list of events.')

export type IoK8sApiCoreV1EventList = typeof IoK8sApiCoreV1EventListSchema.infer

export const IoK8sApiCoreV1EvictionResponderSchema = type({
  name: type('string').describe(
    'name allows you to identify the responder responding to the Eviction.\n\nIt must be a valid domain-prefixed key (such as "acme.io/foo"). Domain names *.k8s.io and *.kubernetes.io are reserved. This field must be unique for each responder. This field is required.',
  ),
  priority: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'priority for this responder. Higher priorities are selected first by the evictionrequest-controller. If there are responders with the same priority, the responder whose domain name comes first in the alphabetical higher domain order, will be picked. This means that the top domain labels are compared alphabetically first, followed by the lower domain labels. The key is compared last.\n\nThe responder that is the managing controller of the pod should set the value of this field to 10000 to allow both for preemption or fallback registration by other responders.\n\nThe minimum value is 0 and the maximum value is 100000. The interval 0-999 is reserved for responders with *.k8s.io suffix. This field is required.',
  ),
}).describe(
  'EvictionResponder allows you to specify the responder reacting to an Eviction. Responders should observe and communicate through the Eviction Resource API to help with the graceful eviction of a target (e.g. termination of a pod).',
)

export type IoK8sApiCoreV1EvictionResponder = typeof IoK8sApiCoreV1EvictionResponderSchema.infer

export const IoK8sApiCoreV1ExtraNodeAllocatableResourceSchema = type({
  containerName: type('string').describe(
    'containerName is the name of the init or regular container that these resources are added to. An empty name marks the pod entry, whose requests and limits apply to the entire pod.',
  ),
  limits: type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    "limits are added to the limits of the pod or container, as described in containerName. The kubelet applies them as follows: - Pod cgroup: the limits of the pod entry are added to the aggregate of the containers' spec\n  limits when they are set, unless the pod level resources (`spec.resources`) set the resource.\n  That value is then used as is and must already include the extra resources.\n- Container cgroup: the limits of the container entry are added to the container's spec limits.\n  For cpu and memory only when the container spec sets a limit; for hugepages also when it does\n  not, unless the pod level resources (`spec.resources`) set a hugepages limit.\n- Ephemeral-storage is not enforced through cgroups. The limits are added to the container's\n  and the pod's limits that kubelet eviction uses, when the spec sets one.",
  ),
  'requests?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    "requests are added to the requests of the pod or container, as described in containerName. A resource that is missing from requests counts as zero; it is not defaulted from limits. The kubelet applies them as follows: - Pod cgroup: the requests of the pod entry are added to the aggregate of the containers'\n  spec requests, unless the pod level resources (`spec.resources`) set the resource. That value\n  is then used as is and must already include the extra resources.\n- Container cgroup: the requests of the container entry are added to the container's spec\n  requests.",
  ),
}).describe(
  "ExtraNodeAllocatableResource describes node allocatable resources that are added to the resources of a pod or of one of its containers.\n\nA list that is not empty must satisfy:\n  - It has exactly one pod entry (empty containerName).\n  - Each container entry names an init or regular container.\n  - No two entries have the same containerName.\n  - In each entry, requests must not exceed limits for the resources that have both.\n  - The sum of the requests of the regular and sidecar container entries must not exceed the\n    pod entry's requests.\n  - The limits of each regular and sidecar container entry must not exceed the pod entry's limits\n    for the resources that the pod entry limits.\n\nNon-restartable init container entries are not checked against the pod entry, because the spec of the containers that run after them may already cover them.\n\nFor DRA, the scheduler fills the entries from the `nodeAllocatableResources` of the devices allocated to the pod's claims:\n  - Each container entry, summed over the devices that the container uses:\n    `overhead.perContainer` in requests, and `mapping` + `overhead.perPod` +\n    `overhead.perContainer` in limits.\n  - The pod entry: `mapping` + `overhead.perPod`, summed over all devices, plus what the\n    container entries' requests add to the peak of the spec requests and limits.\n\nA container can use all the resources of its devices, while the pod entry caps the extra resources that the containers use together.",
)

export type IoK8sApiCoreV1ExtraNodeAllocatableResource =
  typeof IoK8sApiCoreV1ExtraNodeAllocatableResourceSchema.infer

export const IoK8sApiCoreV1FCVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'lun?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'lun is Optional: FC target lun number',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'targetWWNs?': type('string[]').describe(
    'targetWWNs is Optional: FC target worldwide names (WWNs)',
  ),
  'wwids?': type('string[]').describe(
    'wwids Optional: FC volume world wide identifiers (wwids) Either wwids or combination of targetWWNs and lun must be set, but not both simultaneously.',
  ),
}).describe(
  'Represents a Fibre Channel volume. Fibre Channel volumes can only be mounted as read/write once. Fibre Channel volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1FCVolumeSource = typeof IoK8sApiCoreV1FCVolumeSourceSchema.infer

export const IoK8sApiCoreV1FlexPersistentVolumeSourceSchema = type({
  driver: type('string').describe('driver is the name of the driver to use for this volume.'),
  'fsType?': type('string').describe(
    'fsType is the Filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.',
  ),
  'options?': type({ '[string]': 'string' }).describe(
    'options is Optional: this field holds extra command options if any.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef is Optional: SecretRef is reference to the secret object containing sensitive information to pass to the plugin scripts. This may be empty if no secret object is specified. If the secret object contains more than one secret, all secrets are passed to the plugin scripts.',
  ),
}).describe(
  'FlexPersistentVolumeSource represents a generic persistent volume resource that is provisioned/attached using an exec based plugin.',
)

export type IoK8sApiCoreV1FlexPersistentVolumeSource =
  typeof IoK8sApiCoreV1FlexPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1FlexVolumeSourceSchema = type({
  driver: type('string').describe('driver is the name of the driver to use for this volume.'),
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default filesystem depends on FlexVolume script.',
  ),
  'options?': type({ '[string]': 'string' }).describe(
    'options is Optional: this field holds extra command options if any.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly is Optional: defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'secretRef?': IoK8sApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef is Optional: secretRef is reference to the secret object containing sensitive information to pass to the plugin scripts. This may be empty if no secret object is specified. If the secret object contains more than one secret, all secrets are passed to the plugin scripts.',
  ),
}).describe(
  'FlexVolume represents a generic volume resource that is provisioned/attached using an exec based plugin.',
)

export type IoK8sApiCoreV1FlexVolumeSource = typeof IoK8sApiCoreV1FlexVolumeSourceSchema.infer

export const IoK8sApiCoreV1FlockerVolumeSourceSchema = type({
  'datasetName?': type('string').describe(
    'datasetName is Name of the dataset stored as metadata -> name on the dataset for Flocker should be considered as deprecated',
  ),
  'datasetUUID?': type('string').describe(
    'datasetUUID is the UUID of the dataset. This is unique identifier of a Flocker dataset',
  ),
}).describe(
  'Represents a Flocker volume mounted by the Flocker agent. One and only one of datasetName and datasetUUID should be set. Flocker volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1FlockerVolumeSource = typeof IoK8sApiCoreV1FlockerVolumeSourceSchema.infer

export const IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
  ),
  'partition?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'partition is the partition in the volume that you want to mount. If omitted, the default is to mount by volume name. Examples: For volume /dev/sda1, you specify the partition as "1". Similarly, the volume partition for /dev/sda is "0" (or you can leave the property empty). More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
  ),
  pdName: type('string').describe(
    'pdName is unique name of the PD resource in GCE. Used to identify the disk in GCE. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk',
  ),
}).describe(
  'Represents a Persistent Disk resource in Google Compute Engine.\n\nA GCE PD must exist before mounting to a container. The disk must also be in the same GCE project and zone as the kubelet. A GCE PD can only be mounted as read/write once or read-only many times. GCE PDs support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1GCEPersistentDiskVolumeSource =
  typeof IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema.infer

export const IoK8sApiCoreV1GitRepoVolumeSourceSchema = type({
  'directory?': type('string').describe(
    "directory is the target directory name. Must not contain or start with '..'.  If '.' is supplied, the volume directory will be the git repository.  Otherwise, if specified, the volume will contain the git repository in the subdirectory with the given name.",
  ),
  repository: type('string').describe('repository is the URL'),
  'revision?': type('string').describe('revision is the commit hash for the specified revision.'),
}).describe(
  "Represents a volume that is populated with the contents of a git repository. Git repo volumes do not support ownership management. Git repo volumes support SELinux relabeling.\n\nDeprecated: GitRepo is deprecated. To provision a container with a git repo, mount an EmptyDir into an InitContainer that clones the repo using git, then mount the EmptyDir into the Pod's container.",
)

export type IoK8sApiCoreV1GitRepoVolumeSource = typeof IoK8sApiCoreV1GitRepoVolumeSourceSchema.infer

export const IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema = type({
  endpoints: type('string').describe(
    'endpoints is the endpoint name that details Glusterfs topology. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
  'endpointsNamespace?': type('string').describe(
    'endpointsNamespace is the namespace that contains Glusterfs endpoint. If this field is empty, the EndpointNamespace defaults to the same namespace as the bound PVC. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
  path: type('string').describe(
    'path is the Glusterfs volume path. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the Glusterfs volume to be mounted with read-only permissions. Defaults to false. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
}).describe(
  'Represents a Glusterfs mount that lasts the lifetime of a pod. Glusterfs volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1GlusterfsPersistentVolumeSource =
  typeof IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1GlusterfsVolumeSourceSchema = type({
  endpoints: type('string').describe(
    'endpoints is the endpoint name that details Glusterfs topology.',
  ),
  path: type('string').describe(
    'path is the Glusterfs volume path. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the Glusterfs volume to be mounted with read-only permissions. Defaults to false. More info: https://examples.k8s.io/volumes/glusterfs/README.md#create-a-pod',
  ),
}).describe(
  'Represents a Glusterfs mount that lasts the lifetime of a pod. Glusterfs volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1GlusterfsVolumeSource =
  typeof IoK8sApiCoreV1GlusterfsVolumeSourceSchema.infer

export const IoK8sApiCoreV1HostAliasSchema = type({
  'hostnames?': type('string[]').describe('hostnames for the above IP address.'),
  ip: type('string').describe('ip address of the host file entry.'),
}).describe(
  "HostAlias holds the mapping between IP and hostnames that will be injected as an entry in the pod's hosts file.",
)

export type IoK8sApiCoreV1HostAlias = typeof IoK8sApiCoreV1HostAliasSchema.infer

export const IoK8sApiCoreV1HostIPSchema = type({
  ip: type('string').describe('ip is the IP address assigned to the host'),
}).describe('HostIP represents a single IP address allocated to the host.')

export type IoK8sApiCoreV1HostIP = typeof IoK8sApiCoreV1HostIPSchema.infer

export const IoK8sApiCoreV1HostPathVolumeSourceSchema = type({
  path: type('string').describe(
    'path of the directory on the host. If the path is a symlink, it will follow the link to the real path. More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
  ),
  'type?': type('string').describe(
    'type for HostPath Volume Defaults to "" More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
  ),
}).describe(
  'Represents a host path mapped into a pod. Host path volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1HostPathVolumeSource =
  typeof IoK8sApiCoreV1HostPathVolumeSourceSchema.infer

export const IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema = type({
  'chapAuthDiscovery?': type('boolean').describe(
    'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication',
  ),
  'chapAuthSession?': type('boolean').describe(
    'chapAuthSession defines whether support iSCSI Session CHAP authentication',
  ),
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi',
  ),
  'initiatorName?': type('string').describe(
    'initiatorName is the custom iSCSI Initiator Name. If initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface <target portal>:<volume name> will be created for the connection.',
  ),
  iqn: type('string').describe('iqn is Target iSCSI Qualified Name.'),
  'iscsiInterface?': type('string').describe(
    "iscsiInterface is the interface Name that uses an iSCSI transport. Defaults to 'default' (tcp).",
  ),
  'lun?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'lun is iSCSI Target Lun number.',
  ),
  'portals?': type('string[]').describe(
    'portals is the iSCSI Target Portal List. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false.',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef is the CHAP Secret for iSCSI target and initiator authentication',
  ),
  targetPortal: type('string').describe(
    'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
  ),
}).describe(
  'ISCSIPersistentVolumeSource represents an ISCSI disk. ISCSI volumes can only be mounted as read/write once. ISCSI volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1ISCSIPersistentVolumeSource =
  typeof IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1ISCSIVolumeSourceSchema = type({
  'chapAuthDiscovery?': type('boolean').describe(
    'chapAuthDiscovery defines whether support iSCSI Discovery CHAP authentication',
  ),
  'chapAuthSession?': type('boolean').describe(
    'chapAuthSession defines whether support iSCSI Session CHAP authentication',
  ),
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#iscsi',
  ),
  'initiatorName?': type('string').describe(
    'initiatorName is the custom iSCSI Initiator Name. If initiatorName is specified with iscsiInterface simultaneously, new iSCSI interface <target portal>:<volume name> will be created for the connection.',
  ),
  iqn: type('string').describe('iqn is the target iSCSI Qualified Name.'),
  'iscsiInterface?': type('string').describe(
    "iscsiInterface is the interface Name that uses an iSCSI transport. Defaults to 'default' (tcp).",
  ),
  'lun?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'lun represents iSCSI Target Lun number.',
  ),
  'portals?': type('string[]').describe(
    'portals is the iSCSI Target Portal List. The portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false.',
  ),
  'secretRef?': IoK8sApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef is the CHAP Secret for iSCSI target and initiator authentication',
  ),
  targetPortal: type('string').describe(
    'targetPortal is iSCSI Target Portal. The Portal is either an IP or ip_addr:port if the port is other than default (typically TCP ports 860 and 3260).',
  ),
}).describe(
  'Represents an ISCSI disk. ISCSI volumes can only be mounted as read/write once. ISCSI volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1ISCSIVolumeSource = typeof IoK8sApiCoreV1ISCSIVolumeSourceSchema.infer

export const IoK8sApiCoreV1ImageVolumeSourceSchema = type({
  'pullPolicy?': type('string').describe(
    "pullPolicy is the policy for pulling OCI objects. Possible values are: Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails. Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present. IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails. Defaults to Always if :latest tag is specified, or IfNotPresent otherwise.",
  ),
  'reference?': type('string').describe(
    'reference is required: Image or artifact reference to be used. Behaves in the same way as pod.spec.containers[*].image. Pull secrets will be assembled in the same way as for the container image by looking up node credentials, SA image pull secrets, and pod spec image pull secrets. More info: https://kubernetes.io/docs/concepts/containers/images This field is optional to allow higher level config management to default or override container images in workload controllers like Deployments and StatefulSets.',
  ),
}).describe('ImageVolumeSource represents a image volume resource.')

export type IoK8sApiCoreV1ImageVolumeSource = typeof IoK8sApiCoreV1ImageVolumeSourceSchema.infer

export const IoK8sApiCoreV1LimitRangeItemSchema = type({
  'default?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'default specifies resource limit values by resource name. These are applied to containers which do not specify their own limits for those resources.',
  ),
  'defaultRequest?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'defaultRequest specifies resource request values by resource name. These are applied to containers which do not specify their own requests for those resources.',
  ),
  'max?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'max usage constraints on this kind by resource name.',
  ),
  'maxLimitRequestRatio?': type({
    '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema,
  }).describe(
    'maxLimitRequestRatio if specified, the named resource must have a request and limit that are both non-zero where limit divided by request is less than or equal to the enumerated value; this represents the max burst for the named resource.',
  ),
  'min?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'min usage constraints on this kind by resource name.',
  ),
  type: type('string').describe('type of resource that this limit applies to.'),
}).describe('LimitRangeItem defines a min/max usage limit for any resource that matches on kind.')

export type IoK8sApiCoreV1LimitRangeItem = typeof IoK8sApiCoreV1LimitRangeItemSchema.infer

export const IoK8sApiCoreV1LimitRangeSpecSchema = type({
  limits: type(IoK8sApiCoreV1LimitRangeItemSchema)
    .array()
    .describe('limits is the list of LimitRangeItem objects that are enforced.'),
}).describe('LimitRangeSpec defines a min/max usage limit for resources that match on kind.')

export type IoK8sApiCoreV1LimitRangeSpec = typeof IoK8sApiCoreV1LimitRangeSpecSchema.infer

export const IoK8sApiCoreV1LimitRangeSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'spec?': IoK8sApiCoreV1LimitRangeSpecSchema.describe(
    'spec defines the limits enforced. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe('LimitRange sets resource usage limits for each kind of resource in a Namespace.')

export type IoK8sApiCoreV1LimitRange = typeof IoK8sApiCoreV1LimitRangeSchema.infer

export const IoK8sApiCoreV1LimitRangeListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1LimitRangeSchema)
    .array()
    .describe(
      'Items is a list of LimitRange objects. More info: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('LimitRangeList is a list of LimitRange items.')

export type IoK8sApiCoreV1LimitRangeList = typeof IoK8sApiCoreV1LimitRangeListSchema.infer

export const IoK8sApiCoreV1PortStatusSchema = type({
  'error?': type('string').describe(
    'error is to record the problem with the service port The format of the error shall comply with the following rules: - built-in error values shall be specified in this file and those shall use\n  CamelCase names\n- cloud provider specific error values must have names that comply with the\n  format foo.example.com/CamelCase.',
  ),
  port: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'port is the port number of the service port of which status is recorded here',
  ),
  protocol: type('string').describe(
    'protocol is the protocol of the service port of which status is recorded here The supported values are: "TCP", "UDP", "SCTP"',
  ),
}).describe('PortStatus represents the error condition of a service port')

export type IoK8sApiCoreV1PortStatus = typeof IoK8sApiCoreV1PortStatusSchema.infer

export const IoK8sApiCoreV1LoadBalancerIngressSchema = type({
  'hostname?': type('string').describe(
    'hostname is set for load-balancer ingress points that are DNS based (typically AWS load-balancers)',
  ),
  'ip?': type('string').describe(
    'ip is set for load-balancer ingress points that are IP based (typically GCE or OpenStack load-balancers)',
  ),
  'ipMode?': type('string').describe(
    'ipMode specifies how the load-balancer IP behaves, and may only be specified when the ip field is specified. Setting this to "VIP" indicates that traffic is delivered to the node with the destination set to the load-balancer\'s IP and port. Setting this to "Proxy" indicates that traffic is delivered to the node or pod with the destination set to the node\'s IP and node port or the pod\'s IP and port. Service implementations may use this information to adjust traffic routing.',
  ),
  'ports?': type(IoK8sApiCoreV1PortStatusSchema)
    .array()
    .describe(
      'ports is a list of records of service ports If used, every port defined in the service should have an entry in it',
    ),
}).describe(
  'LoadBalancerIngress represents the status of a load-balancer ingress point: traffic intended for the service should be sent to an ingress point.',
)

export type IoK8sApiCoreV1LoadBalancerIngress = typeof IoK8sApiCoreV1LoadBalancerIngressSchema.infer

export const IoK8sApiCoreV1LoadBalancerStatusSchema = type({
  'ingress?': type(IoK8sApiCoreV1LoadBalancerIngressSchema)
    .array()
    .describe(
      'ingress is a list containing ingress points for the load-balancer. Traffic intended for the service should be sent to these ingress points.',
    ),
}).describe('LoadBalancerStatus represents the status of a load-balancer.')

export type IoK8sApiCoreV1LoadBalancerStatus = typeof IoK8sApiCoreV1LoadBalancerStatusSchema.infer

export const IoK8sApiCoreV1LocalVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. It applies only when the Path is a block device. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". The default value is to auto-select a filesystem if unspecified.',
  ),
  path: type('string').describe(
    'path of the full path to the volume on the node. It can be either a directory or block device (disk, partition, ...).',
  ),
}).describe('Local represents directly-attached storage with node affinity')

export type IoK8sApiCoreV1LocalVolumeSource = typeof IoK8sApiCoreV1LocalVolumeSourceSchema.infer

export const IoK8sApiCoreV1ModifyVolumeStatusSchema = type({
  'status?': type('string').describe(
    'status is the status of the ControllerModifyVolume operation. It can be in any of following states:\n - Pending\n   Pending indicates that the PersistentVolumeClaim cannot be modified due to unmet requirements, such as\n   the specified VolumeAttributesClass not existing.\n - InProgress\n   InProgress indicates that the volume is being modified.\n - Infeasible\n  Infeasible indicates that the request has been rejected as invalid by the CSI driver. To\n\t  resolve the error, a valid VolumeAttributesClass needs to be specified.\nNote: New statuses can be added in the future. Consumers should check for unknown statuses and fail appropriately.',
  ),
  'targetVolumeAttributesClassName?': type('string').describe(
    'targetVolumeAttributesClassName is the name of the VolumeAttributesClass the PVC currently being reconciled',
  ),
}).describe('ModifyVolumeStatus represents the status object of ControllerModifyVolume operation')

export type IoK8sApiCoreV1ModifyVolumeStatus = typeof IoK8sApiCoreV1ModifyVolumeStatusSchema.infer

export const IoK8sApiCoreV1NFSVolumeSourceSchema = type({
  path: type('string').describe(
    'path that is exported by the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the NFS export to be mounted with read-only permissions. Defaults to false. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
  ),
  server: type('string').describe(
    'server is the hostname or IP address of the NFS server. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
  ),
}).describe(
  'Represents an NFS mount that lasts the lifetime of a pod. NFS volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1NFSVolumeSource = typeof IoK8sApiCoreV1NFSVolumeSourceSchema.infer

export const IoK8sApiCoreV1NamespaceSpecSchema = type({
  'finalizers?': type('string[]').describe(
    'finalizers is an opaque list of values that must be empty to permanently remove object from storage. More info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/',
  ),
}).describe('NamespaceSpec describes the attributes on a Namespace.')

export type IoK8sApiCoreV1NamespaceSpec = typeof IoK8sApiCoreV1NamespaceSpecSchema.infer

export const IoK8sApiCoreV1NamespaceConditionSchema = type({
  'lastTransitionTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastTransitionTime is the last time the condition transitioned from one status to another.',
  ),
  'message?': type('string').describe(
    'message is a human-readable message indicating details about last transition.',
  ),
  'reason?': type('string').describe(
    "reason is the unique, one-word, CamelCase reason for the condition's last transition.",
  ),
  status: type('string').describe('status of the condition, one of True, False, Unknown.'),
  type: type('string').describe('type of namespace controller condition.'),
}).describe('NamespaceCondition contains details about state of namespace.')

export type IoK8sApiCoreV1NamespaceCondition = typeof IoK8sApiCoreV1NamespaceConditionSchema.infer

export const IoK8sApiCoreV1NamespaceStatusSchema = type({
  'conditions?': type(IoK8sApiCoreV1NamespaceConditionSchema)
    .array()
    .describe("Represents the latest available observations of a namespace's current state."),
  'phase?': type('string').describe(
    'Phase is the current lifecycle phase of the namespace. More info: https://kubernetes.io/docs/tasks/administer-cluster/namespaces/',
  ),
}).describe('NamespaceStatus is information about the current status of a Namespace.')

export type IoK8sApiCoreV1NamespaceStatus = typeof IoK8sApiCoreV1NamespaceStatusSchema.infer

export const IoK8sApiCoreV1NamespaceSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'spec?': IoK8sApiCoreV1NamespaceSpecSchema.describe(
    'spec defines the behavior of the Namespace. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
  'status?': IoK8sApiCoreV1NamespaceStatusSchema.describe(
    'status describes the current status of a Namespace. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe('Namespace provides a scope for Names. Use of multiple namespaces is optional.')

export type IoK8sApiCoreV1Namespace = typeof IoK8sApiCoreV1NamespaceSchema.infer

export const IoK8sApiCoreV1NamespaceListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1NamespaceSchema)
    .array()
    .describe(
      'Items is the list of Namespace objects in the list. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('NamespaceList is a list of Namespaces.')

export type IoK8sApiCoreV1NamespaceList = typeof IoK8sApiCoreV1NamespaceListSchema.infer

export const IoK8sApiCoreV1NodeConfigSourceSchema = type({
  'configMap?': IoK8sApiCoreV1ConfigMapNodeConfigSourceSchema.describe(
    "configMap is a reference to a Node's ConfigMap",
  ),
}).describe(
  'NodeConfigSource specifies a source of node configuration. Exactly one subfield (excluding metadata) must be non-nil. This API is deprecated since 1.22',
)

export type IoK8sApiCoreV1NodeConfigSource = typeof IoK8sApiCoreV1NodeConfigSourceSchema.infer

export const IoK8sApiCoreV1NodePodPreemptionPolicySchema = type({
  'disableResizePreemption?': type('string[]').describe(
    'disableResizePreemption lists the owners (e.g., autoscalers, operators, administrators) that have requested to disable scheduler and Kubelet preemption for in-place pod resize on this node. If this list is non-empty, resize-induced preemption is disabled on this node. This is a beta field and requires the InPlacePodVerticalScalingSchedulerPreemption feature gate to be enabled (enabled by default).',
  ),
}).describe(
  'NodePodPreemptionPolicy defines the node-level policies governing preemption for pods on this node.',
)

export type IoK8sApiCoreV1NodePodPreemptionPolicy =
  typeof IoK8sApiCoreV1NodePodPreemptionPolicySchema.infer

export const IoK8sApiCoreV1TaintSchema = type({
  effect: type('string').describe(
    'effect is the effect of the taint on pods that do not tolerate the taint. Required. Valid effects are NoSchedule, PreferNoSchedule and NoExecute.',
  ),
  key: type('string').describe(
    'key is the taint key to be applied to a node. Required. The taint key to be applied to a node.',
  ),
  'timeAdded?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'timeAdded represents the time at which the taint was added.',
  ),
  'value?': type('string').describe('value is the taint value corresponding to the taint key.'),
}).describe(
  'The node this Taint is attached to has the "effect" on any pod that does not tolerate the Taint.',
)

export type IoK8sApiCoreV1Taint = typeof IoK8sApiCoreV1TaintSchema.infer

export const IoK8sApiCoreV1NodeSpecSchema = type({
  'configSource?': IoK8sApiCoreV1NodeConfigSourceSchema.describe(
    "configSource previously used to specify the source of the node's configuration for the DynamicKubeletConfig feature. Deprecated. This feature is removed.",
  ),
  'externalID?': type('string').describe(
    'externalID is deprecated. Not all kubelets will set this field. Remove field after 1.13. see: https://issues.k8s.io/61966',
  ),
  'podCIDR?': type('string').describe('podCIDR represents the pod IP range assigned to the node.'),
  'podCIDRs?': type('string[]').describe(
    'podCIDRs represents the IP ranges assigned to the node for usage by Pods on that node. If this field is specified, the 0th entry must match the podCIDR field. It may contain at most 1 value for each of IPv4 and IPv6.',
  ),
  'podPreemptionPolicy?': IoK8sApiCoreV1NodePodPreemptionPolicySchema.describe(
    'podPreemptionPolicy controls the node-level preemption behaviors for pods on this node. This is a beta field and requires the InPlacePodVerticalScalingSchedulerPreemption feature gate to be enabled (enabled by default).',
  ),
  'providerID?': type('string').describe(
    'providerID is the ID of the node assigned by the cloud provider in the format: <ProviderName>://<ProviderSpecificNodeID>',
  ),
  'taints?': type(IoK8sApiCoreV1TaintSchema)
    .array()
    .describe("taints if specified, is the node's taints."),
  'unschedulable?': type('boolean').describe(
    'unschedulable controls node schedulability of new pods. By default, node is schedulable. More info: https://kubernetes.io/docs/concepts/nodes/node/#manual-node-administration',
  ),
}).describe('NodeSpec describes the attributes that a node is created with.')

export type IoK8sApiCoreV1NodeSpec = typeof IoK8sApiCoreV1NodeSpecSchema.infer

export const IoK8sApiCoreV1NodeAddressSchema = type({
  address: type('string').describe('address is the node address.'),
  type: type('string').describe(
    'type is the node address type, one of Hostname, ExternalIP or InternalIP.',
  ),
}).describe("NodeAddress contains information for the node's address.")

export type IoK8sApiCoreV1NodeAddress = typeof IoK8sApiCoreV1NodeAddressSchema.infer

export const IoK8sApiCoreV1NodeConditionSchema = type({
  'lastHeartbeatTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastHeartbeatTime is the last time we got an update on a given condition.',
  ),
  'lastTransitionTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastTransitionTime is the last time the condition transit from one status to another.',
  ),
  'message?': type('string').describe(
    'message is a human readable message indicating details about last transition.',
  ),
  'reason?': type('string').describe(
    "reason is the (brief) reason for the condition's last transition.",
  ),
  status: type('string').describe(
    'status is the status of the condition, one of True, False, Unknown.',
  ),
  type: type('string').describe('type is the type of node condition.'),
}).describe('NodeCondition contains condition information for a node.')

export type IoK8sApiCoreV1NodeCondition = typeof IoK8sApiCoreV1NodeConditionSchema.infer

export const IoK8sApiCoreV1NodeConfigStatusSchema = type({
  'active?': IoK8sApiCoreV1NodeConfigSourceSchema.describe(
    'active reports the checkpointed config the node is actively using. Active will represent either the current version of the Assigned config, or the current LastKnownGood config, depending on whether attempting to use the Assigned config results in an error.',
  ),
  'assigned?': IoK8sApiCoreV1NodeConfigSourceSchema.describe(
    'assigned reports the checkpointed config the node will try to use. When Node.Spec.ConfigSource is updated, the node checkpoints the associated config payload to local disk, along with a record indicating intended config. The node refers to this record to choose its config checkpoint, and reports this record in Assigned. Assigned only updates in the status after the record has been checkpointed to disk. When the Kubelet is restarted, it tries to make the Assigned config the Active config by loading and validating the checkpointed payload identified by Assigned.',
  ),
  'error?': type('string').describe(
    'error describes any problems reconciling the Spec.ConfigSource to the Active config. Errors may occur, for example, attempting to checkpoint Spec.ConfigSource to the local Assigned record, attempting to checkpoint the payload associated with Spec.ConfigSource, attempting to load or validate the Assigned config, etc. Errors may occur at different points while syncing config. Earlier errors (e.g. download or checkpointing errors) will not result in a rollback to LastKnownGood, and may resolve across Kubelet retries. Later errors (e.g. loading or validating a checkpointed config) will result in a rollback to LastKnownGood. In the latter case, it is usually possible to resolve the error by fixing the config assigned in Spec.ConfigSource. You can find additional information for debugging by searching the error message in the Kubelet log. Error is a human-readable description of the error state; machines can check whether or not Error is empty, but should not rely on the stability of the Error text across Kubelet versions.',
  ),
  'lastKnownGood?': IoK8sApiCoreV1NodeConfigSourceSchema.describe(
    "lastKnownGood reports the checkpointed config the node will fall back to when it encounters an error attempting to use the Assigned config. The Assigned config becomes the LastKnownGood config when the node determines that the Assigned config is stable and correct. This is currently implemented as a 10-minute soak period starting when the local record of Assigned config is updated. If the Assigned config is Active at the end of this period, it becomes the LastKnownGood. Note that if Spec.ConfigSource is reset to nil (use local defaults), the LastKnownGood is also immediately reset to nil, because the local default config is always assumed good. You should not make assumptions about the node's method of determining config stability and correctness, as this may change or become configurable in the future.",
  ),
}).describe(
  'NodeConfigStatus describes the status of the config assigned by Node.Spec.ConfigSource.',
)

export type IoK8sApiCoreV1NodeConfigStatus = typeof IoK8sApiCoreV1NodeConfigStatusSchema.infer

export const IoK8sApiCoreV1NodeDaemonEndpointsSchema = type({
  'kubeletEndpoint?': IoK8sApiCoreV1DaemonEndpointSchema.describe(
    'Endpoint on which Kubelet is listening.',
  ),
}).describe('NodeDaemonEndpoints lists ports opened by daemons running on the Node.')

export type IoK8sApiCoreV1NodeDaemonEndpoints = typeof IoK8sApiCoreV1NodeDaemonEndpointsSchema.infer

export const IoK8sApiCoreV1NodeFeaturesSchema = type({
  'supplementalGroupsPolicy?': type('boolean').describe(
    'supplementalGroupsPolicy is set to true if the runtime supports SupplementalGroupsPolicy and ContainerUser.',
  ),
}).describe(
  'NodeFeatures describes the set of features implemented by the CRI implementation. The features contained in the NodeFeatures should depend only on the cri implementation independent of runtime handlers.',
)

export type IoK8sApiCoreV1NodeFeatures = typeof IoK8sApiCoreV1NodeFeaturesSchema.infer

export const IoK8sApiCoreV1NodeSwapStatusSchema = type({
  'capacity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('capacity is the total amount of swap memory in bytes.'),
}).describe('NodeSwapStatus represents swap memory information.')

export type IoK8sApiCoreV1NodeSwapStatus = typeof IoK8sApiCoreV1NodeSwapStatusSchema.infer

export const IoK8sApiCoreV1NodeSystemInfoSchema = type({
  architecture: type('string').describe('architecture reported by the node.'),
  bootID: type('string').describe('bootID reported by the node.'),
  containerRuntimeVersion: type('string').describe(
    'containerRuntimeVersion reported by the node through runtime remote API (e.g. containerd://1.4.2).',
  ),
  kernelVersion: type('string').describe(
    "kernelVersion is kernel Version reported by the node from 'uname -r' (e.g. 3.16.0-0.bpo.4-amd64).",
  ),
  kubeProxyVersion: type('string').describe('kubeProxyVersion reported by the node, deprecated.'),
  kubeletVersion: type('string').describe('kubeletVersion reported by the node.'),
  machineID: type('string').describe(
    'machineID reported by the node. For unique machine identification in the cluster this field is preferred. Learn more from man(5) machine-id: http://man7.org/linux/man-pages/man5/machine-id.5.html',
  ),
  operatingSystem: type('string').describe('operatingSystem reported by the node.'),
  osImage: type('string').describe(
    'osImage reported by the node from /etc/os-release (e.g. Debian GNU/Linux 7 (wheezy)).',
  ),
  'runningInUserNamespace?': type('boolean').describe(
    'runningInUserNamespace indicates whether the node is running in a user namespace.',
  ),
  'swap?': IoK8sApiCoreV1NodeSwapStatusSchema.describe('swap reported by the node.'),
  systemUUID: type('string').describe(
    'systemUUID reported by the node. For unique machine identification MachineID is preferred. This field is specific to Red Hat hosts https://access.redhat.com/documentation/en-us/red_hat_subscription_management/1/html/rhsm/uuid',
  ),
}).describe('NodeSystemInfo is a set of ids/uuids to uniquely identify the node.')

export type IoK8sApiCoreV1NodeSystemInfo = typeof IoK8sApiCoreV1NodeSystemInfoSchema.infer

export const IoK8sApiCoreV1NodeRuntimeHandlerFeaturesSchema = type({
  'cgroupNamespaces?': type('boolean').describe(
    'cgroupNamespaces is set to true if the runtime handler supports specifying whether to use the host cgroup namespace for privileged and non-privileged containers.',
  ),
  'recursiveReadOnlyMounts?': type('boolean').describe(
    'recursiveReadOnlyMounts is set to true if the runtime handler supports RecursiveReadOnlyMounts.',
  ),
  'userNamespaces?': type('boolean').describe(
    'userNamespaces is set to true if the runtime handler supports UserNamespaces, including for volumes.',
  ),
}).describe('NodeRuntimeHandlerFeatures is a set of features implemented by the runtime handler.')

export type IoK8sApiCoreV1NodeRuntimeHandlerFeatures =
  typeof IoK8sApiCoreV1NodeRuntimeHandlerFeaturesSchema.infer

export const IoK8sApiCoreV1NodeRuntimeHandlerSchema = type({
  'features?': IoK8sApiCoreV1NodeRuntimeHandlerFeaturesSchema.describe(
    'features is the set of supported features.',
  ),
  'name?': type('string').describe(
    'name is the runtime handler name. Empty for the default runtime handler.',
  ),
}).describe('NodeRuntimeHandler is a set of runtime handler information.')

export type IoK8sApiCoreV1NodeRuntimeHandler = typeof IoK8sApiCoreV1NodeRuntimeHandlerSchema.infer

export const IoK8sApiCoreV1NodeStatusSchema = type({
  'addresses?': type(IoK8sApiCoreV1NodeAddressSchema)
    .array()
    .describe(
      "List of addresses reachable to the node. Queried from cloud provider, if available. More info: https://kubernetes.io/docs/reference/node/node-status/#addresses Note: This field is declared as mergeable, but the merge key is not sufficiently unique, which can cause data corruption when it is merged. Callers should instead use a full-replacement patch. See https://pr.k8s.io/79391 for an example. Consumers should assume that addresses can change during the lifetime of a Node. However, there are some exceptions where this may not be possible, such as Pods that inherit a Node's address in its own status or consumers of the downward API (status.hostIP).",
    ),
  'allocatable?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'Allocatable represents the resources of a node that are available for scheduling. Defaults to Capacity.',
  ),
  'capacity?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'Capacity represents the total resources of a node. More info: https://kubernetes.io/docs/reference/node/node-status/#capacity',
  ),
  'conditions?': type(IoK8sApiCoreV1NodeConditionSchema)
    .array()
    .describe(
      'Conditions is an array of current observed node conditions. More info: https://kubernetes.io/docs/reference/node/node-status/#condition',
    ),
  'config?': IoK8sApiCoreV1NodeConfigStatusSchema.describe(
    'Status of the config assigned to the node via the dynamic Kubelet config feature.',
  ),
  'daemonEndpoints?': IoK8sApiCoreV1NodeDaemonEndpointsSchema.describe(
    'Endpoints of daemons running on the Node.',
  ),
  'declaredFeatures?': type('string[]').describe(
    'DeclaredFeatures represents the features related to feature gates that are declared by the node.',
  ),
  'features?': IoK8sApiCoreV1NodeFeaturesSchema.describe(
    'Features describes the set of features implemented by the CRI implementation.',
  ),
  'images?': type(IoK8sApiCoreV1ContainerImageSchema)
    .array()
    .describe('List of container images on this node'),
  'nodeInfo?': IoK8sApiCoreV1NodeSystemInfoSchema.describe(
    'Set of ids/uuids to uniquely identify the node. More info: https://kubernetes.io/docs/reference/node/node-status/#info',
  ),
  'phase?': type('string').describe(
    'NodePhase is the recently observed lifecycle phase of the node. More info: https://kubernetes.io/docs/concepts/nodes/node/#phase The field is never populated, and now is deprecated.',
  ),
  'runtimeHandlers?': type(IoK8sApiCoreV1NodeRuntimeHandlerSchema)
    .array()
    .describe('The available runtime handlers.'),
  'volumesAttached?': type(IoK8sApiCoreV1AttachedVolumeSchema)
    .array()
    .describe('List of volumes that are attached to the node.'),
  'volumesInUse?': type('string[]').describe(
    'List of attachable volumes in use (mounted) by the node.',
  ),
}).describe('NodeStatus is information about the current status of a node.')

export type IoK8sApiCoreV1NodeStatus = typeof IoK8sApiCoreV1NodeStatusSchema.infer

export const IoK8sApiCoreV1NodeSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'spec?': IoK8sApiCoreV1NodeSpecSchema.describe(
    'spec defines the behavior of a node. https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
  'status?': IoK8sApiCoreV1NodeStatusSchema.describe(
    'status is the most recently observed status of the node. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe(
  'Node is a worker node in Kubernetes. Each node will have a unique identifier in the cache (i.e. in etcd).',
)

export type IoK8sApiCoreV1Node = typeof IoK8sApiCoreV1NodeSchema.infer

export const IoK8sApiCoreV1NodeListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1NodeSchema).array().describe('List of nodes'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('NodeList is the whole list of all Nodes which have been registered with master.')

export type IoK8sApiCoreV1NodeList = typeof IoK8sApiCoreV1NodeListSchema.infer

export const IoK8sApiCoreV1VolumeNodeAffinitySchema = type({
  required: IoK8sApiCoreV1NodeSelectorSchema.describe(
    'required specifies hard node constraints that must be met.',
  ),
}).describe(
  'VolumeNodeAffinity defines constraints that limit what nodes this volume can be accessed from.',
)

export type IoK8sApiCoreV1VolumeNodeAffinity = typeof IoK8sApiCoreV1VolumeNodeAffinitySchema.infer

export const IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  pdID: type('string').describe('pdID is the ID that identifies Photon Controller persistent disk'),
}).describe('Represents a Photon Controller persistent disk resource.')

export type IoK8sApiCoreV1PhotonPersistentDiskVolumeSource =
  typeof IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema.infer

export const IoK8sApiCoreV1PortworxVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType represents the filesystem type to mount Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  volumeID: type('string').describe('volumeID uniquely identifies a Portworx volume'),
}).describe('PortworxVolumeSource represents a Portworx volume resource.')

export type IoK8sApiCoreV1PortworxVolumeSource =
  typeof IoK8sApiCoreV1PortworxVolumeSourceSchema.infer

export const IoK8sApiCoreV1QuobyteVolumeSourceSchema = type({
  'group?': type('string').describe('group to map volume access to Default is no group'),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the Quobyte volume to be mounted with read-only permissions. Defaults to false.',
  ),
  registry: type('string').describe(
    'registry represents a single or multiple Quobyte Registry services specified as a string as host:port pair (multiple entries are separated with commas) which acts as the central registry for volumes',
  ),
  'tenant?': type('string').describe(
    'tenant owning the given Quobyte volume in the Backend Used with dynamically provisioned Quobyte volumes, value is set by the plugin',
  ),
  'user?': type('string').describe('user to map volume access to Defaults to serivceaccount user'),
  volume: type('string').describe(
    'volume is a string that references an already created Quobyte volume by name.',
  ),
}).describe(
  'Represents a Quobyte mount that lasts the lifetime of a pod. Quobyte volumes do not support ownership management or SELinux relabeling.',
)

export type IoK8sApiCoreV1QuobyteVolumeSource = typeof IoK8sApiCoreV1QuobyteVolumeSourceSchema.infer

export const IoK8sApiCoreV1RBDPersistentVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#rbd',
  ),
  image: type('string').describe(
    'image is the rados image name. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'keyring?': type('string').describe(
    'keyring is the path to key ring for RBDUser. Default is /etc/ceph/keyring. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  monitors: type('string[]').describe(
    'monitors is a collection of Ceph monitors. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'pool?': type('string').describe(
    'pool is the rados pool name. Default is rbd. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef is name of the authentication secret for RBDUser. If provided overrides keyring. Default is nil. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'user?': type('string').describe(
    'user is the rados user name. Default is admin. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
}).describe(
  'Represents a Rados Block Device mount that lasts the lifetime of a pod. RBD volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1RBDPersistentVolumeSource =
  typeof IoK8sApiCoreV1RBDPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Default is "xfs"',
  ),
  gateway: type('string').describe('gateway is the host address of the ScaleIO API Gateway.'),
  'protectionDomain?': type('string').describe(
    'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'secretRef?': IoK8sApiCoreV1SecretReferenceSchema.describe(
    'secretRef references to the secret for ScaleIO user and other sensitive information. If this is not provided, Login operation will fail.',
  ),
  'sslEnabled?': type('boolean').describe(
    'sslEnabled is the flag to enable/disable SSL communication with Gateway, default false',
  ),
  'storageMode?': type('string').describe(
    'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned. Default is ThinProvisioned.',
  ),
  'storagePool?': type('string').describe(
    'storagePool is the ScaleIO Storage Pool associated with the protection domain.',
  ),
  system: type('string').describe(
    'system is the name of the storage system as configured in ScaleIO.',
  ),
  volumeName: type('string').describe(
    'volumeName is the name of a volume already created in the ScaleIO system that is associated with this volume source.',
  ),
}).describe('ScaleIOPersistentVolumeSource represents a persistent ScaleIO volume')

export type IoK8sApiCoreV1ScaleIOPersistentVolumeSource =
  typeof IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'secretRef?': IoK8sApiCoreV1ObjectReferenceSchema.describe(
    'secretRef specifies the secret to use for obtaining the StorageOS API credentials.  If not specified, default values will be attempted.',
  ),
  volumeName: type('string').describe(
    'volumeName is the human-readable name of the StorageOS volume.  Volume names are only unique within a namespace.',
  ),
  'volumeNamespace?': type('string').describe(
    'volumeNamespace specifies the scope of the volume within StorageOS.  If no namespace is specified then the Pod\'s namespace will be used.  This allows the Kubernetes name scoping to be mirrored within StorageOS for tighter integration. Set VolumeName to any name to override the default behaviour. Set to "default" if you are not using namespaces within StorageOS. Namespaces that do not pre-exist within StorageOS will be created.',
  ),
}).describe('Represents a StorageOS persistent volume resource.')

export type IoK8sApiCoreV1StorageOSPersistentVolumeSource =
  typeof IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema.infer

export const IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'storagePolicyID?': type('string').describe(
    'storagePolicyID is the storage Policy Based Management (SPBM) profile ID associated with the StoragePolicyName.',
  ),
  'storagePolicyName?': type('string').describe(
    'storagePolicyName is the storage Policy Based Management (SPBM) profile name.',
  ),
  volumePath: type('string').describe('volumePath is the path that identifies vSphere volume vmdk'),
}).describe('Represents a vSphere volume resource.')

export type IoK8sApiCoreV1VsphereVirtualDiskVolumeSource =
  typeof IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema.infer

export const IoK8sApiCoreV1PersistentVolumeSpecSchema = type({
  'accessModes?': type('string[]').describe(
    'accessModes contains all ways the volume can be mounted. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes',
  ),
  'awsElasticBlockStore?': IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema.describe(
    "awsElasticBlockStore represents an AWS Disk resource that is attached to a kubelet's host machine and then exposed to the pod.\n\nDeprecated: AWSElasticBlockStore is deprecated. All operations for the in-tree awsElasticBlockStore type are redirected to the ebs.csi.aws.com CSI driver. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore",
  ),
  'azureDisk?': IoK8sApiCoreV1AzureDiskVolumeSourceSchema.describe(
    'azureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.\n\nDeprecated: AzureDisk is deprecated. All operations for the in-tree azureDisk type are redirected to the disk.csi.azure.com CSI driver.',
  ),
  'azureFile?': IoK8sApiCoreV1AzureFilePersistentVolumeSourceSchema.describe(
    'azureFile represents an Azure File Service mount on the host and bind mount to the pod.\n\nDeprecated: AzureFile is deprecated. All operations for the in-tree azureFile type are redirected to the file.csi.azure.com CSI driver.',
  ),
  'capacity?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    "capacity is the description of the persistent volume's resources and capacity. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#capacity",
  ),
  'cephfs?': IoK8sApiCoreV1CephFSPersistentVolumeSourceSchema.describe(
    "cephfs represents a Ceph FS mount on the host that shares a pod's lifetime.\n\nDeprecated: CephFS is deprecated and the in-tree cephfs type is no longer supported.",
  ),
  'cinder?': IoK8sApiCoreV1CinderPersistentVolumeSourceSchema.describe(
    'cinder represents a cinder volume attached and mounted on kubelets host machine.\n\nDeprecated: Cinder is deprecated. All operations for the in-tree cinder type are redirected to the cinder.csi.openstack.org CSI driver. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
  'claimRef?': IoK8sApiCoreV1ObjectReferenceSchema.describe(
    'claimRef is part of a bi-directional binding between PersistentVolume and PersistentVolumeClaim. Expected to be non-nil when bound. claim.VolumeName is the authoritative bind between PV and PVC. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#binding',
  ),
  'csi?': IoK8sApiCoreV1CSIPersistentVolumeSourceSchema.describe(
    'csi represents storage that is handled by an external CSI driver.',
  ),
  'fc?': IoK8sApiCoreV1FCVolumeSourceSchema.describe(
    "fc represents a Fibre Channel resource that is attached to a kubelet's host machine and then exposed to the pod.",
  ),
  'flexVolume?': IoK8sApiCoreV1FlexPersistentVolumeSourceSchema.describe(
    'flexVolume represents a generic volume resource that is provisioned/attached using an exec based plugin.\n\nDeprecated: FlexVolume is deprecated. Consider using a CSIDriver instead.',
  ),
  'flocker?': IoK8sApiCoreV1FlockerVolumeSourceSchema.describe(
    "flocker represents a Flocker volume attached to a kubelet's host machine and exposed to the pod for its usage. This depends on the Flocker control service being running.\n\nDeprecated: Flocker is deprecated and the in-tree flocker type is no longer supported.",
  ),
  'gcePersistentDisk?': IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema.describe(
    "gcePersistentDisk represents a GCE Disk resource that is attached to a kubelet's host machine and then exposed to the pod. Provisioned by an admin.\n\nDeprecated: GCEPersistentDisk is deprecated. All operations for the in-tree gcePersistentDisk type are redirected to the pd.csi.storage.gke.io CSI driver. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk",
  ),
  'glusterfs?': IoK8sApiCoreV1GlusterfsPersistentVolumeSourceSchema.describe(
    'glusterfs represents a Glusterfs volume that is attached to a host and exposed to the pod. Provisioned by an admin.\n\nDeprecated: Glusterfs is deprecated and the in-tree glusterfs type is no longer supported. More info: https://examples.k8s.io/volumes/glusterfs/README.md',
  ),
  'hostPath?': IoK8sApiCoreV1HostPathVolumeSourceSchema.describe(
    'hostPath represents a directory on the host. Provisioned by a developer or tester. This is useful for single-node development and testing only! On-host storage is not supported in any way and WILL NOT WORK in a multi-node cluster. More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
  ),
  'iscsi?': IoK8sApiCoreV1ISCSIPersistentVolumeSourceSchema.describe(
    "iscsi represents an ISCSI Disk resource that is attached to a kubelet's host machine and then exposed to the pod. Provisioned by an admin.",
  ),
  'local?': IoK8sApiCoreV1LocalVolumeSourceSchema.describe(
    'local represents directly-attached storage with node affinity',
  ),
  'mountOptions?': type('string[]').describe(
    'mountOptions is the list of mount options, e.g. ["ro", "soft"]. Not validated - mount will simply fail if one is invalid. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes/#mount-options',
  ),
  'nfs?': IoK8sApiCoreV1NFSVolumeSourceSchema.describe(
    'nfs represents an NFS mount on the host. Provisioned by an admin. More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs',
  ),
  'nodeAffinity?': IoK8sApiCoreV1VolumeNodeAffinitySchema.describe(
    'nodeAffinity defines constraints that limit what nodes this volume can be accessed from. This field influences the scheduling of pods that use this volume. This field is mutable if MutablePVNodeAffinity feature gate is enabled.',
  ),
  'persistentVolumeReclaimPolicy?': type('string').describe(
    'persistentVolumeReclaimPolicy defines what happens to a persistent volume when released from its claim. Valid options are Retain (default for manually created PersistentVolumes), Delete (default for dynamically provisioned PersistentVolumes), and Recycle (deprecated). Recycle must be supported by the volume plugin underlying this PersistentVolume. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#reclaiming',
  ),
  'photonPersistentDisk?': IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema.describe(
    'photonPersistentDisk represents a PhotonController persistent disk attached and mounted on kubelets host machine.\n\nDeprecated: PhotonPersistentDisk is deprecated and the in-tree photonPersistentDisk type is no longer supported.',
  ),
  'portworxVolume?': IoK8sApiCoreV1PortworxVolumeSourceSchema.describe(
    'portworxVolume represents a portworx volume attached and mounted on kubelets host machine.\n\nDeprecated: PortworxVolume is deprecated. All operations for the in-tree portworxVolume type are redirected to the pxd.portworx.com CSI driver.',
  ),
  'quobyte?': IoK8sApiCoreV1QuobyteVolumeSourceSchema.describe(
    "quobyte represents a Quobyte mount on the host that shares a pod's lifetime.\n\nDeprecated: Quobyte is deprecated and the in-tree quobyte type is no longer supported.",
  ),
  'rbd?': IoK8sApiCoreV1RBDPersistentVolumeSourceSchema.describe(
    "rbd represents a Rados Block Device mount on the host that shares a pod's lifetime.\n\nDeprecated: RBD is deprecated and the in-tree rbd type is no longer supported. More info: https://examples.k8s.io/volumes/rbd/README.md",
  ),
  'scaleIO?': IoK8sApiCoreV1ScaleIOPersistentVolumeSourceSchema.describe(
    'scaleIO represents a ScaleIO persistent volume attached and mounted on Kubernetes nodes.\n\nDeprecated: ScaleIO is deprecated and the in-tree scaleIO type is no longer supported.',
  ),
  'storageClassName?': type('string').describe(
    'storageClassName is the name of StorageClass to which this persistent volume belongs. Empty value means that this volume does not belong to any StorageClass.',
  ),
  'storageos?': IoK8sApiCoreV1StorageOSPersistentVolumeSourceSchema.describe(
    "storageos represents a StorageOS volume that is attached to the kubelet's host machine and mounted into the pod.\n\nDeprecated: StorageOS is deprecated and the in-tree storageos type is no longer supported. More info: https://examples.k8s.io/volumes/storageos/README.md",
  ),
  'volumeAttributesClassName?': type('string').describe(
    'volumeAttributesClassName is the name of VolumeAttributesClass to which this persistent volume belongs. Empty value is not allowed. When this field is not set, it indicates that this volume does not belong to any VolumeAttributesClass. This field is mutable and can be changed by the CSI driver after a volume has been updated successfully to a new class. For an unbound PersistentVolume, the volumeAttributesClassName will be matched with unbound PersistentVolumeClaims during the binding process.',
  ),
  'volumeMode?': type('string').describe(
    'volumeMode defines if a volume is intended to be used with a formatted filesystem or to remain in raw block state. Value of Filesystem is implied when not included in spec.',
  ),
  'vsphereVolume?': IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema.describe(
    'vsphereVolume represents a vSphere volume attached and mounted on kubelets host machine.\n\nDeprecated: VsphereVolume is deprecated. All operations for the in-tree vsphereVolume type are redirected to the csi.vsphere.vmware.com CSI driver.',
  ),
}).describe('PersistentVolumeSpec is the specification of a persistent volume.')

export type IoK8sApiCoreV1PersistentVolumeSpec =
  typeof IoK8sApiCoreV1PersistentVolumeSpecSchema.infer

export const IoK8sApiCoreV1PersistentVolumeStatusSchema = type({
  'lastPhaseTransitionTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastPhaseTransitionTime is the time the phase transitioned from one to another and automatically resets to current time everytime a volume phase transitions.',
  ),
  'message?': type('string').describe(
    'message is a human-readable message indicating details about why the volume is in this state.',
  ),
  'phase?': type('string').describe(
    'phase indicates if a volume is available, bound to a claim, or released by a claim. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#phase',
  ),
  'reason?': type('string').describe(
    'reason is a brief CamelCase string that describes any failure and is meant for machine parsing and tidy display in the CLI.',
  ),
}).describe('PersistentVolumeStatus is the current status of a persistent volume.')

export type IoK8sApiCoreV1PersistentVolumeStatus =
  typeof IoK8sApiCoreV1PersistentVolumeStatusSchema.infer

export const IoK8sApiCoreV1PersistentVolumeSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  'spec?': IoK8sApiCoreV1PersistentVolumeSpecSchema.describe(
    'spec defines a specification of a persistent volume owned by the cluster. Provisioned by an administrator. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistent-volumes',
  ),
  'status?': IoK8sApiCoreV1PersistentVolumeStatusSchema.describe(
    'status represents the current information/status for the persistent volume. Populated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistent-volumes',
  ),
}).describe(
  'PersistentVolume (PV) is a storage resource provisioned by an administrator. It is analogous to a node. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes',
)

export type IoK8sApiCoreV1PersistentVolume = typeof IoK8sApiCoreV1PersistentVolumeSchema.infer

export const IoK8sApiCoreV1PersistentVolumeClaimConditionSchema = type({
  'lastProbeTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastProbeTime is the time we probed the condition.',
  ),
  'lastTransitionTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastTransitionTime is the time the condition transitioned from one status to another.',
  ),
  'message?': type('string').describe(
    'message is the human-readable message indicating details about last transition.',
  ),
  'reason?': type('string').describe(
    'reason is a unique, this should be a short, machine understandable string that gives the reason for condition\'s last transition. If it reports "Resizing" that means the underlying persistent volume is being resized.',
  ),
  status: type('string').describe(
    'status is the status of the condition. Can be True, False, Unknown. More info: https://kubernetes.io/docs/reference/kubernetes-api/config-and-storage-resources/persistent-volume-claim-v1/#:~:text=state%20of%20pvc-,conditions.status,-(string)%2C%20required',
  ),
  type: type('string').describe(
    'type is the type of the condition. More info: https://kubernetes.io/docs/reference/kubernetes-api/config-and-storage-resources/persistent-volume-claim-v1/#:~:text=set%20to%20%27ResizeStarted%27.-,PersistentVolumeClaimCondition,-contains%20details%20about',
  ),
}).describe('PersistentVolumeClaimCondition contains details about state of pvc')

export type IoK8sApiCoreV1PersistentVolumeClaimCondition =
  typeof IoK8sApiCoreV1PersistentVolumeClaimConditionSchema.infer

export const IoK8sApiCoreV1VolumeHealthConditionSchema = type({
  'message?': type('string').describe(
    'message is a human-readable description. Maximum permitted length of a message is 1024 bytes.',
  ),
  reason: type('string').describe(
    'reason is a brief CamelCase machine-parseable reason. Together with status it forms the unique identity of a condition entry. Maximum permitted length of a reason is 256 bytes.',
  ),
  status: type('string').describe(
    'status is the machine-parseable health category. Possible values are: - "Unknown": the driver reported an unknown health status, or a status Kubernetes does not recognize. The volume must not be considered healthy. - "Inaccessible": the volume cannot be accessed. - "DataLoss": data loss has been detected on the volume. - "Degraded": the volume is functioning with reduced capability. - "Healthy": the volume is healthy.\n\nThis field allows additional enum values to be added to VolumeHealthStatusType via CSI spec change. A future version of a CSI driver may emit health conditions that Kubernetes components are not aware of.\n\nA writer which does not know how to handle incoming new VolumeHealthStatusType may classify the status as unknown.\n\nA reader which does not know how to handle new VolumeHealthStatusType MUST only use it for health reporting purposes.',
  ),
}).describe(
  'VolumeHealthCondition represents a health condition reported for a volume. Both pod and PVC reuse this type to report volume health in their status fields.',
)

export type IoK8sApiCoreV1VolumeHealthCondition =
  typeof IoK8sApiCoreV1VolumeHealthConditionSchema.infer

export const IoK8sApiCoreV1VolumeHealthStatusSchema = type({
  'healthConditions?': type(IoK8sApiCoreV1VolumeHealthConditionSchema)
    .array()
    .describe(
      'healthConditions is the set of health conditions reported by a CSI plugin. At most 16 conditions may be reported. An empty list means the CSI driver either does not support volume health or has not reported it yet. If the driver supports volume health and the volume is healthy, a Healthy condition is reported.',
    ),
  'lastTransitionTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastTransitionTime is when the current set of (status, reason) pairs first appeared. lastTransitionTime remains unchanged when only message associated with healthConditions change.',
  ),
}).describe(
  'VolumeHealthStatus contains health information for a volume reported by a CSI controller or node plugin.',
)

export type IoK8sApiCoreV1VolumeHealthStatus = typeof IoK8sApiCoreV1VolumeHealthStatusSchema.infer

export const IoK8sApiCoreV1PersistentVolumeClaimStatusSchema = type({
  'accessModes?': type('string[]').describe(
    'accessModes contains the actual access modes the volume backing the PVC has. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#access-modes-1',
  ),
  'allocatedResourceStatuses?': type({ '[string]': 'string' }).describe(
    'allocatedResourceStatuses stores status of resource being resized for the given PVC. Key names follow standard Kubernetes label syntax. Valid values are either:\n\t* Un-prefixed keys:\n\t\t- storage - the capacity of the volume.\n\t* Custom resources must use implementation-defined prefixed names such as "example.com/my-custom-resource"\nApart from above values - keys that are unprefixed or have kubernetes.io prefix are considered reserved and hence may not be used.\n\nClaimResourceStatus can be in any of following states:\n\t- ControllerResizeInProgress:\n\t\tState set when resize controller starts resizing the volume in control-plane.\n\t- ControllerResizeFailed:\n\t\tState set when resize has failed in resize controller with a terminal error.\n\t- NodeResizePending:\n\t\tState set when resize controller has finished resizing the volume but further resizing of\n\t\tvolume is needed on the node.\n\t- NodeResizeInProgress:\n\t\tState set when kubelet starts resizing the volume.\n\t- NodeResizeFailed:\n\t\tState set when resizing has failed in kubelet with a terminal error. Transient errors don\'t set\n\t\tNodeResizeFailed.\nFor example: if expanding a PVC for more capacity - this field can be one of the following states:\n\t- pvc.status.allocatedResourceStatus[\'storage\'] = "ControllerResizeInProgress"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "ControllerResizeFailed"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizePending"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizeInProgress"\n     - pvc.status.allocatedResourceStatus[\'storage\'] = "NodeResizeFailed"\nWhen this field is not set, it means that no resize operation is in progress for the given PVC.\n\nA controller that receives PVC update with previously unknown resourceName or ClaimResourceStatus should ignore the update for the purpose it was designed. For example - a controller that only is responsible for resizing capacity of the volume, should ignore PVC updates that change other valid resources associated with PVC.',
  ),
  'allocatedResources?': type({
    '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema,
  }).describe(
    'allocatedResources tracks the resources allocated to a PVC including its capacity. Key names follow standard Kubernetes label syntax. Valid values are either:\n\t* Un-prefixed keys:\n\t\t- storage - the capacity of the volume.\n\t* Custom resources must use implementation-defined prefixed names such as "example.com/my-custom-resource"\nApart from above values - keys that are unprefixed or have kubernetes.io prefix are considered reserved and hence may not be used.\n\nCapacity reported here may be larger than the actual capacity when a volume expansion operation is requested. For storage quota, the larger value from allocatedResources and PVC.spec.resources is used. If allocatedResources is not set, PVC.spec.resources alone is used for quota calculation. If a volume expansion capacity request is lowered, allocatedResources is only lowered if there are no expansion operations in progress and if the actual volume capacity is equal or lower than the requested capacity.\n\nA controller that receives PVC update with previously unknown resourceName should ignore the update for the purpose it was designed. For example - a controller that only is responsible for resizing capacity of the volume, should ignore PVC updates that change other valid resources associated with PVC.',
  ),
  'capacity?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'capacity represents the actual resources of the underlying volume.',
  ),
  'conditions?': type(IoK8sApiCoreV1PersistentVolumeClaimConditionSchema)
    .array()
    .describe(
      "conditions is the current Condition of persistent volume claim. If underlying persistent volume is being resized then the Condition will be set to 'Resizing'.",
    ),
  'currentVolumeAttributesClassName?': type('string').describe(
    'currentVolumeAttributesClassName is the current name of the VolumeAttributesClass the PVC is using. When unset, there is no VolumeAttributeClass applied to this PersistentVolumeClaim',
  ),
  'healthStatus?': IoK8sApiCoreV1VolumeHealthStatusSchema.describe(
    'healthStatus contains the latest controller-reported health information for the volume bound to this claim. This is an alpha field and requires enabling the CSIVolumeHealth feature gate.',
  ),
  'modifyVolumeStatus?': IoK8sApiCoreV1ModifyVolumeStatusSchema.describe(
    'ModifyVolumeStatus represents the status object of ControllerModifyVolume operation. When this is unset, there is no ModifyVolume operation being attempted.',
  ),
  'phase?': type('string').describe('phase represents the current phase of PersistentVolumeClaim.'),
}).describe('PersistentVolumeClaimStatus is the current status of a persistent volume claim.')

export type IoK8sApiCoreV1PersistentVolumeClaimStatus =
  typeof IoK8sApiCoreV1PersistentVolumeClaimStatusSchema.infer

export const IoK8sApiCoreV1PersistentVolumeClaimSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  'spec?': IoK8sApiCoreV1PersistentVolumeClaimSpecSchema.describe(
    'spec defines the desired characteristics of a volume requested by a pod author. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
  ),
  'status?': IoK8sApiCoreV1PersistentVolumeClaimStatusSchema.describe(
    'status represents the current information/status of a persistent volume claim. Read-only. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
  ),
}).describe("PersistentVolumeClaim is a user's request for and claim to a persistent volume")

export type IoK8sApiCoreV1PersistentVolumeClaim =
  typeof IoK8sApiCoreV1PersistentVolumeClaimSchema.infer

export const IoK8sApiCoreV1PersistentVolumeClaimListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1PersistentVolumeClaimSchema)
    .array()
    .describe(
      'items is a list of persistent volume claims. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('PersistentVolumeClaimList is a list of PersistentVolumeClaim items.')

export type IoK8sApiCoreV1PersistentVolumeClaimList =
  typeof IoK8sApiCoreV1PersistentVolumeClaimListSchema.infer

export const IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema = type({
  claimName: type('string').describe(
    'claimName is the name of a PersistentVolumeClaim in the same namespace as the pod using this volume. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly Will force the ReadOnly setting in VolumeMounts. Default false.',
  ),
}).describe(
  "PersistentVolumeClaimVolumeSource references the user's PVC in the same namespace. This volume finds the bound PV and mounts that volume for the pod. A PersistentVolumeClaimVolumeSource is, essentially, a wrapper around another type of volume that is owned by someone else (the system).",
)

export type IoK8sApiCoreV1PersistentVolumeClaimVolumeSource =
  typeof IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema.infer

export const IoK8sApiCoreV1PersistentVolumeListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1PersistentVolumeSchema)
    .array()
    .describe(
      'items is a list of persistent volumes. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('PersistentVolumeList is a list of PersistentVolume items.')

export type IoK8sApiCoreV1PersistentVolumeList =
  typeof IoK8sApiCoreV1PersistentVolumeListSchema.infer

export const IoK8sApiCoreV1PodDNSConfigOptionSchema = type({
  'name?': type('string').describe("name is this DNS resolver option's name. Required."),
  'value?': type('string').describe("value is this DNS resolver option's value."),
}).describe('PodDNSConfigOption defines DNS resolver options of a pod.')

export type IoK8sApiCoreV1PodDNSConfigOption = typeof IoK8sApiCoreV1PodDNSConfigOptionSchema.infer

export const IoK8sApiCoreV1PodDNSConfigSchema = type({
  'nameservers?': type('string[]').describe(
    'nameservers is a list of DNS name server IP addresses. This will be appended to the base nameservers generated from DNSPolicy. Duplicated nameservers will be removed.',
  ),
  'options?': type(IoK8sApiCoreV1PodDNSConfigOptionSchema)
    .array()
    .describe(
      'options is a list of DNS resolver options. This will be merged with the base options generated from DNSPolicy. Duplicated entries will be removed. Resolution options given in Options will override those that appear in the base DNSPolicy.',
    ),
  'searches?': type('string[]').describe(
    'searches is a list of DNS search domains for host-name lookup. This will be appended to the base search paths generated from DNSPolicy. Duplicated search paths will be removed.',
  ),
}).describe(
  'PodDNSConfig defines the DNS parameters of a pod in addition to those generated from DNSPolicy.',
)

export type IoK8sApiCoreV1PodDNSConfig = typeof IoK8sApiCoreV1PodDNSConfigSchema.infer

export const IoK8sApiCoreV1PodOSSchema = type({
  name: type('string').describe(
    'name is the name of the operating system. The currently supported values are linux and windows. Additional value may be defined in future and can be one of: https://github.com/opencontainers/runtime-spec/blob/master/config.md#platform-specific-configuration Clients should expect to handle additional values and treat unrecognized values in this field as os: null',
  ),
}).describe('PodOS defines the OS parameters of a pod.')

export type IoK8sApiCoreV1PodOS = typeof IoK8sApiCoreV1PodOSSchema.infer

export const IoK8sApiCoreV1PodReadinessGateSchema = type({
  conditionType: type('string').describe(
    "conditionType refers to a condition in the pod's condition list with matching type.",
  ),
}).describe('PodReadinessGate contains the reference to a pod condition')

export type IoK8sApiCoreV1PodReadinessGate = typeof IoK8sApiCoreV1PodReadinessGateSchema.infer

export const IoK8sApiCoreV1PodResourceClaimSchema = type({
  name: type('string').describe(
    'name uniquely identifies this resource claim inside the pod. This must be a DNS_LABEL.',
  ),
  'resourceClaimName?': type('string').describe(
    'resourceClaimName is the name of a ResourceClaim object in the same namespace as this pod.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must be set.',
  ),
  'resourceClaimTemplateName?': type('string').describe(
    "resourceClaimTemplateName is the name of a ResourceClaimTemplate object in the same namespace as this pod.\n\nThe template will be used to create a new ResourceClaim, which will be bound to this pod. When this pod is deleted, the ResourceClaim will also be deleted. The pod name and resource name, along with a generated component, will be used to form a unique name for the ResourceClaim, which will be recorded in pod.status.resourceClaimStatuses.\n\nWhen the DRAWorkloadResourceClaims feature gate is enabled and the pod belongs to a PodGroup that defines a PodGroupResourceClaim with the same Name and ResourceClaimTemplateName, this PodResourceClaim resolves to the ResourceClaim generated for the PodGroup. All pods in the group that define an equivalent PodResourceClaim matching the PodGroupResourceClaim's Name and ResourceClaimTemplateName share the same generated ResourceClaim. ResourceClaims generated for a PodGroup are owned by the PodGroup and their lifecycles are tied to the PodGroup instead of any individual pod.\n\nThis field is immutable and no changes will be made to the corresponding ResourceClaim by the control plane after creating the ResourceClaim.\n\nExactly one of ResourceClaimName and ResourceClaimTemplateName must be set.",
  ),
}).describe(
  'PodResourceClaim references exactly one ResourceClaim, either directly or by naming a ResourceClaimTemplate which is then turned into a ResourceClaim for the pod.\n\nIt adds a name to it that uniquely identifies the ResourceClaim inside the Pod. Containers that need access to the ResourceClaim reference it with this name.\n\nWhen the DRAWorkloadResourceClaims feature gate is enabled and this Pod belongs to a PodGroup, a PodResourceClaim is matched to a PodGroupResourceClaim if all of their fields are equal (Name, ResourceClaimName, and ResourceClaimTemplateName). A matched claim references a single ResourceClaim shared across all Pods in the PodGroup, reserved for the PodGroup in ResourceClaimStatus.ReservedFor rather than for individual Pods.',
)

export type IoK8sApiCoreV1PodResourceClaim = typeof IoK8sApiCoreV1PodResourceClaimSchema.infer

export const IoK8sApiCoreV1PodSchedulingGateSchema = type({
  name: type('string').describe(
    'name of the scheduling gate. Each scheduling gate must have a unique name field.',
  ),
}).describe('PodSchedulingGate is associated to a Pod to guard its scheduling.')

export type IoK8sApiCoreV1PodSchedulingGate = typeof IoK8sApiCoreV1PodSchedulingGateSchema.infer

export const IoK8sApiCoreV1PodSchedulingGroupSchema = type({
  'podGroupName?': type('string').describe(
    'podGroupName specifies the name of the standalone PodGroup object that represents the runtime instance of this group. Must be a DNS subdomain.',
  ),
}).describe(
  'PodSchedulingGroup identifies the runtime scheduling group instance that a Pod belongs to. The scheduler uses this information to apply workload-aware scheduling semantics. Exactly one field must be specified.',
)

export type IoK8sApiCoreV1PodSchedulingGroup = typeof IoK8sApiCoreV1PodSchedulingGroupSchema.infer

export const IoK8sApiCoreV1SysctlSchema = type({
  name: type('string').describe('name of a property to set'),
  value: type('string').describe('value of a property to set'),
}).describe('Sysctl defines a kernel parameter to be set')

export type IoK8sApiCoreV1Sysctl = typeof IoK8sApiCoreV1SysctlSchema.infer

export const IoK8sApiCoreV1PodSecurityContextSchema = type({
  'appArmorProfile?': IoK8sApiCoreV1AppArmorProfileSchema.describe(
    'appArmorProfile is the AppArmor options to use by the containers in this pod. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'fsGroup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "fsGroup is a special supplemental group that applies to all containers in a pod. Some volume types allow the Kubelet to change the ownership of that volume to be owned by the pod:\n\n1. The owning GID will be the FSGroup 2. The setgid bit is set (new files created in the volume will be owned by FSGroup) 3. The permission bits are OR'd with rw-rw----\n\nIf unset, the Kubelet will not modify the ownership and permissions of any volume. Note that this field cannot be set when spec.os.name is windows.",
    ),
  'fsGroupChangePolicy?': type('string').describe(
    'fsGroupChangePolicy defines behavior of changing ownership and permission of the volume before being exposed inside Pod. This field will only apply to volume types which support fsGroup based ownership(and permissions). It will have no effect on ephemeral volume types such as: secret, configmaps and emptydir. Valid values are "OnRootMismatch" and "Always". If not specified, "Always" is used. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'runAsGroup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'runAsGroup is the GID to run the entrypoint of the container process. Uses runtime default if unset. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence for that container. Note that this field cannot be set when spec.os.name is windows.',
    ),
  'runAsNonRoot?': type('boolean').describe(
    'runAsNonRoot indicates that the container must run as a non-root user. If true, the Kubelet will validate the image at runtime to ensure that it does not run as UID 0 (root) and fail to start the container if it does. If unset or false, no such validation will be performed. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence.',
  ),
  'runAsUser?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'runAsUser is the UID to run the entrypoint of the container process. Defaults to user specified in image metadata if unspecified. May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence for that container. Note that this field cannot be set when spec.os.name is windows.',
    ),
  'seLinuxChangePolicy?': type('string').describe(
    'seLinuxChangePolicy defines how the container\'s SELinux label is applied to all volumes used by the Pod. It has no effect on nodes that do not support SELinux or to volumes does not support SELinux. Valid values are "MountOption" and "Recursive".\n\n"Recursive" means relabeling of all files on all Pod volumes by the container runtime. This may be slow for large volumes, but allows mixing privileged and unprivileged Pods sharing the same volume on the same node.\n\n"MountOption" mounts all eligible Pod volumes with `-o context` mount option. This requires all Pods that share the same volume to use the same SELinux label. It is not possible to share the same volume among privileged and unprivileged Pods. Eligible volumes are in-tree FibreChannel and iSCSI volumes, and all CSI volumes whose CSI driver announces SELinux support by setting spec.seLinuxMount: true in their CSIDriver instance. Other volumes are always re-labelled recursively.\n\nIf not specified, "MountOption" is used.\n\nThis field affects only Pods that have SELinux label set, either in PodSecurityContext or in SecurityContext of all containers.\n\nAll Pods that use the same volume should use the same seLinuxChangePolicy, otherwise some pods can get stuck in ContainerCreating state. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'seLinuxOptions?': IoK8sApiCoreV1SELinuxOptionsSchema.describe(
    'seLinuxOptions is the SELinux context to be applied to all containers. If unspecified, the container runtime will allocate a random SELinux context for each container.  May also be set in SecurityContext.  If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence for that container. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'seccompProfile?': IoK8sApiCoreV1SeccompProfileSchema.describe(
    'seccompProfile is the seccomp options to use by the containers in this pod. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'supplementalGroups?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      "supplementalGroups is a list of groups applied to the first process run in each container, in addition to the container's primary GID and fsGroup (if specified).  If the SupplementalGroupsPolicy feature is enabled, the supplementalGroupsPolicy field determines whether these are in addition to or instead of any group memberships defined in the container image. If unspecified, no additional groups are added, though group memberships defined in the container image may still be used, depending on the supplementalGroupsPolicy field. Note that this field cannot be set when spec.os.name is windows.",
    ),
  'supplementalGroupsPolicy?': type('string').describe(
    'supplementalGroupsPolicy defines how supplemental groups of the first container processes are calculated. Valid values are "Merge" and "Strict". If not specified, "Merge" is used. The container runtime must implement support for this feature. Note that this field cannot be set when spec.os.name is windows.',
  ),
  'sysctls?': type(IoK8sApiCoreV1SysctlSchema)
    .array()
    .describe(
      'sysctls hold a list of namespaced sysctls used for the pod. Pods with unsupported sysctls (by the container runtime) might fail to launch. Note that this field cannot be set when spec.os.name is windows.',
    ),
  'windowsOptions?': IoK8sApiCoreV1WindowsSecurityContextOptionsSchema.describe(
    "windowsOptions is the Windows specific settings applied to all containers. If unspecified, the options within a container's SecurityContext will be used. If set in both SecurityContext and PodSecurityContext, the value specified in SecurityContext takes precedence. Note that this field cannot be set when spec.os.name is linux.",
  ),
}).describe(
  'PodSecurityContext holds pod-level security attributes and common container settings. Some fields are also present in container.securityContext.  Field values of container.securityContext take precedence over field values of PodSecurityContext.',
)

export type IoK8sApiCoreV1PodSecurityContext = typeof IoK8sApiCoreV1PodSecurityContextSchema.infer

export const IoK8sApiCoreV1TolerationSchema = type({
  'effect?': type('string').describe(
    'effect indicates the taint effect to match. Empty means match all taint effects. When specified, allowed values are NoSchedule, PreferNoSchedule and NoExecute.',
  ),
  'key?': type('string').describe(
    'key is the taint key that the toleration applies to. Empty means match all taint keys. If the key is empty, operator must be Exists; this combination means to match all values and all keys.',
  ),
  'operator?': type('string').describe(
    "operator represents a key's relationship to the value. Valid operators are Exists, Equal, Lt, and Gt. Defaults to Equal. Exists is equivalent to wildcard for value, so that a pod can tolerate all taints of a particular category. Lt and Gt perform numeric comparisons (requires feature gate TaintTolerationComparisonOperators).",
  ),
  'tolerationSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'tolerationSeconds represents the period of time the toleration (which must be of effect NoExecute, otherwise this field is ignored) tolerates the taint. By default, it is not set, which means tolerate the taint forever (do not evict). Zero and negative values will be treated as 0 (evict immediately) by the system.',
    ),
  'value?': type('string').describe(
    'value is the taint value the toleration matches to. If the operator is Exists, the value should be empty, otherwise just a regular string.',
  ),
}).describe(
  'The pod this Toleration is attached to tolerates any taint that matches the triple <key,value,effect> using the matching operator <operator>.',
)

export type IoK8sApiCoreV1Toleration = typeof IoK8sApiCoreV1TolerationSchema.infer

export const IoK8sApiCoreV1TopologySpreadConstraintSchema = type({
  'labelSelector?': IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.describe(
    'labelSelector is used to find matching pods. Pods that match this label selector are counted to determine the number of pods in their corresponding topology domain.',
  ),
  'matchLabelKeys?': type('string[]').describe(
    "matchLabelKeys is a set of pod label keys to select the pods over which spreading will be calculated. The keys are used to lookup values from the incoming pod labels, those key-value labels are ANDed with labelSelector to select the group of existing pods over which spreading will be calculated for the incoming pod. The same key is forbidden to exist in both MatchLabelKeys and LabelSelector. MatchLabelKeys cannot be set when LabelSelector isn't set. Keys that don't exist in the incoming pod labels will be ignored. A null or empty list means only match against labelSelector.\n\nThis is a beta field and requires the MatchLabelKeysInPodTopologySpread feature gate to be enabled (enabled by default).",
  ),
  maxSkew: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "maxSkew describes the degree to which pods may be unevenly distributed. When `whenUnsatisfiable=DoNotSchedule`, it is the maximum permitted difference between the number of matching pods in the target topology and the global minimum. The global minimum is the minimum number of matching pods in an eligible domain or zero if the number of eligible domains is less than MinDomains. For example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same labelSelector spread as 2/2/1: In this case, the global minimum is 1. | zone1 | zone2 | zone3 | |  P P  |  P P  |   P   | - if MaxSkew is 1, incoming pod can only be scheduled to zone3 to become 2/2/2; scheduling it onto zone1(zone2) would make the ActualSkew(3-1) on zone1(zone2) violate MaxSkew(1). - if MaxSkew is 2, incoming pod can be scheduled onto any zone. When `whenUnsatisfiable=ScheduleAnyway`, it is used to give higher precedence to topologies that satisfy it. It's a required field. Default value is 1 and 0 is not allowed.",
  ),
  'minDomains?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'minDomains indicates a minimum number of eligible domains. When the number of eligible domains with matching topology keys is less than minDomains, Pod Topology Spread treats "global minimum" as 0, and then the calculation of Skew is performed. And when the number of eligible domains with matching topology keys equals or greater than minDomains, this value has no effect on scheduling. As a result, when the number of eligible domains is less than minDomains, scheduler won\'t schedule more than maxSkew Pods to those domains. If value is nil, the constraint behaves as if MinDomains is equal to 1. Valid values are integers greater than 0. When value is not nil, WhenUnsatisfiable must be DoNotSchedule.\n\nFor example, in a 3-zone cluster, MaxSkew is set to 2, MinDomains is set to 5 and pods with the same labelSelector spread as 2/2/2: | zone1 | zone2 | zone3 | |  P P  |  P P  |  P P  | The number of domains is less than 5(MinDomains), so "global minimum" is treated as 0. In this situation, new pod with the same labelSelector cannot be scheduled, because computed skew will be 3(3 - 0) if new Pod is scheduled to any of the three zones, it will violate MaxSkew.',
  ),
  'nodeAffinityPolicy?': type('string').describe(
    "nodeAffinityPolicy indicates how we will treat Pod's nodeAffinity/nodeSelector when calculating pod topology spread skew. Options are: - Honor: only nodes matching nodeAffinity/nodeSelector are included in the calculations. - Ignore: nodeAffinity/nodeSelector are ignored. All nodes are included in the calculations.\n\nIf this value is nil, the behavior is equivalent to the Honor policy.",
  ),
  'nodeTaintsPolicy?': type('string').describe(
    'nodeTaintsPolicy indicates how we will treat node taints when calculating pod topology spread skew. Options are: - Honor: nodes without taints, along with tainted nodes for which the incoming pod has a toleration, are included. - Ignore: node taints are ignored. All nodes are included.\n\nIf this value is nil, the behavior is equivalent to the Ignore policy.',
  ),
  topologyKey: type('string').describe(
    'topologyKey is the key of node labels. Nodes that have a label with this key and identical values are considered to be in the same topology. We consider each <key, value> as a "bucket", and try to put balanced number of pods into each bucket. We define a domain as a particular instance of a topology. Also, we define an eligible domain as a domain whose nodes meet the requirements of nodeAffinityPolicy and nodeTaintsPolicy. e.g. If TopologyKey is "kubernetes.io/hostname", each Node is a domain of that topology. And, if TopologyKey is "topology.kubernetes.io/zone", each zone is a domain of that topology. It\'s a required field.',
  ),
  whenUnsatisfiable: type('string').describe(
    'whenUnsatisfiable indicates how to deal with a pod if it doesn\'t satisfy the spread constraint. - DoNotSchedule (default) tells the scheduler not to schedule it. - ScheduleAnyway tells the scheduler to schedule the pod in any location,\n  but giving higher precedence to topologies that would help reduce the\n  skew.\nA constraint is considered "Unsatisfiable" for an incoming pod if and only if every possible node assignment for that pod would violate "MaxSkew" on some topology. For example, in a 3-zone cluster, MaxSkew is set to 1, and pods with the same labelSelector spread as 3/1/1: | zone1 | zone2 | zone3 | | P P P |   P   |   P   | If WhenUnsatisfiable is set to DoNotSchedule, incoming pod can only be scheduled to zone2(zone3) to become 3/2/1(3/1/2) as ActualSkew(2-1) on zone2(zone3) satisfies MaxSkew(1). In other words, the cluster can still be imbalanced, but scheduler won\'t make it *more* imbalanced. It\'s a required field.',
  ),
}).describe(
  'TopologySpreadConstraint specifies how to spread matching pods among the given topology.',
)

export type IoK8sApiCoreV1TopologySpreadConstraint =
  typeof IoK8sApiCoreV1TopologySpreadConstraintSchema.infer

export const IoK8sApiCoreV1PodCertificateProjectionSchema = type({
  'certificateChainPath?': type('string').describe(
    'certificateChainPath is the path to write the certificate chain at this path in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath and certificateChainPath, your application needs to check that the key and leaf certificate are consistent, because it is possible to read the files mid-rotation.',
  ),
  'credentialBundlePath?': type('string').describe(
    "credentialBundlePath is the path to write the credential bundle at in the projected volume.\n\nThe credential bundle is a single file that contains multiple PEM blocks. The first PEM block is a PRIVATE KEY block, containing a PKCS#8 private key.\n\nThe remaining blocks are CERTIFICATE blocks, containing the issued certificate chain from the signer (leaf and any intermediates).\n\nUsing credentialBundlePath lets your Pod's application code make a single atomic read that retrieves a consistent key and certificate chain.  If you project them to separate files, your application code will need to additionally check that the leaf certificate was issued to the key.",
  ),
  'keyPath?': type('string').describe(
    'keyPath is the path to write the key at in the projected volume.\n\nMost applications should use credentialBundlePath.  When using keyPath and certificateChainPath, your application needs to check that the key and leaf certificate are consistent, because it is possible to read the files mid-rotation.',
  ),
  keyType: type('string').describe(
    'keyType is the type of keypair Kubelet will generate for the pod.\n\nValid values are "RSA3072", "RSA4096", "ECDSAP256", "ECDSAP384", "ECDSAP521", "ED25519", "MLDSA44", "MLDSA65", and "MLDSA87".\n\nMLDSA key types are only allowed when the PodCertificateMLDSA feature gate is enabled.',
  ),
  'maxExpirationSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'maxExpirationSeconds is the maximum lifetime permitted for the certificate.\n\nKubelet copies this value verbatim into the PodCertificateRequests it generates for this projection.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver will reject values shorter than 3600 (1 hour).  The maximum allowable value is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any lifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600 seconds (1 hour).  This constraint is enforced by kube-apiserver. `kubernetes.io` signers will never issue certificates with a lifetime longer than 24 hours.',
  ),
  signerName: type('string').describe(
    "signerName is the name of the signer. Kubelet's generated CSRs will be addressed to this signer.",
  ),
  'user?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
    ),
  'userAnnotations?': type({ '[string]': 'string' }).describe(
    'userAnnotations allow pod authors to pass additional information to the signer implementation.  Kubernetes does not restrict or validate this metadata in any way.\n\nThese values are copied verbatim into the `spec.unverifiedUserAnnotations` field of the PodCertificateRequest objects that Kubelet creates.\n\nEntries are subject to the same validation as object metadata annotations, with the addition that all keys must be domain-prefixed. No restrictions are placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support. Signers should deny requests that contain keys they do not recognize.',
  ),
}).describe(
  'PodCertificateProjection provides a private key and X.509 certificate in the pod filesystem.',
)

export type IoK8sApiCoreV1PodCertificateProjection =
  typeof IoK8sApiCoreV1PodCertificateProjectionSchema.infer

export const IoK8sApiCoreV1SecretProjectionSchema = type({
  'items?': type(IoK8sApiCoreV1KeyToPathSchema)
    .array()
    .describe(
      "items if unspecified, each key-value pair in the Data field of the referenced Secret will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the Secret, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
    ),
  'name?': type('string').describe(
    'name of the referent. This field is effectively required, but due to backwards compatibility is allowed to be empty. Instances of this type with an empty value here are almost certainly wrong. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'optional?': type('boolean').describe(
    'optional field specify whether the Secret or its key must be defined',
  ),
}).describe(
  "Adapts a secret into a projected volume.\n\nThe contents of the target Secret's Data field will be presented in a projected volume as files using the keys in the Data field as the file names. Note that this is identical to a secret volume source without the default mode.",
)

export type IoK8sApiCoreV1SecretProjection = typeof IoK8sApiCoreV1SecretProjectionSchema.infer

export const IoK8sApiCoreV1ServiceAccountTokenProjectionSchema = type({
  'audience?': type('string').describe(
    'audience is the intended audience of the token. A recipient of a token must identify itself with an identifier specified in the audience of the token, and otherwise should reject the token. The audience defaults to the identifier of the apiserver.',
  ),
  'expirationSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'expirationSeconds is the requested duration of validity of the service account token. As the token approaches expiration, the kubelet volume plugin will proactively rotate the service account token. The kubelet will start trying to rotate the token if the token is older than 80 percent of its time to live or if the token is older than 24 hours.Defaults to 1 hour and must be at least 10 minutes.',
    ),
  path: type('string').describe(
    'path is the path relative to the mount point of the file to project the token into.',
  ),
  'user?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'user is Optional: The owner UID of the created file. If specified, the item-level user field takes precedence over defaultUser. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
    ),
}).describe(
  'ServiceAccountTokenProjection represents a projected service account token volume. This projection can be used to insert a service account token into the pods runtime filesystem for use against APIs (Kubernetes API Server or otherwise).',
)

export type IoK8sApiCoreV1ServiceAccountTokenProjection =
  typeof IoK8sApiCoreV1ServiceAccountTokenProjectionSchema.infer

export const IoK8sApiCoreV1VolumeProjectionSchema = type({
  'clusterTrustBundle?': IoK8sApiCoreV1ClusterTrustBundleProjectionSchema.describe(
    'clusterTrustBundle allows a pod to access the `.spec.trustBundle` field of ClusterTrustBundle objects in an auto-updating file.\n\nAlpha, gated by the ClusterTrustBundleProjection feature gate.\n\nClusterTrustBundle objects can either be selected by name, or by the combination of signer name and a label selector.\n\nKubelet performs aggressive normalization of the PEM contents written into the pod filesystem.  Esoteric PEM features such as inter-block comments and block headers are stripped.  Certificates are deduplicated. The ordering of certificates within the file is arbitrary, and Kubelet may change the order over time.',
  ),
  'configMap?': IoK8sApiCoreV1ConfigMapProjectionSchema.describe(
    'configMap information about the configMap data to project',
  ),
  'downwardAPI?': IoK8sApiCoreV1DownwardAPIProjectionSchema.describe(
    'downwardAPI information about the downwardAPI data to project',
  ),
  'podCertificate?': IoK8sApiCoreV1PodCertificateProjectionSchema.describe(
    "podCertificate projects an auto-rotating credential bundle (private key and certificate chain) that the pod can use either as a TLS client or server.\n\nKubelet generates a private key and uses it to send a PodCertificateRequest to the named signer.  Once the signer approves the request and issues a certificate chain, Kubelet writes the key and certificate chain to the pod filesystem.  The pod does not start until certificates have been issued for each podCertificate projected volume source in its spec.\n\nKubelet will begin trying to rotate the certificate at the time indicated by the signer using the PodCertificateRequest.Status.BeginRefreshAt timestamp.\n\nKubelet can write a single file, indicated by the credentialBundlePath field, or separate files, indicated by the keyPath and certificateChainPath fields.\n\nThe credential bundle is a single file in PEM format.  The first PEM entry is the private key (in PKCS#8 format), and the remaining PEM entries are the certificate chain issued by the signer (typically, signers will return their certificate chain in leaf-to-root order).\n\nPrefer using the credential bundle format, since your application code can read it atomically.  If you use keyPath and certificateChainPath, your application must make two separate file reads. If these coincide with a certificate rotation, it is possible that the private key and leaf certificate you read may not correspond to each other.  Your application will need to check for this condition, and re-read until they are consistent.\n\nThe named signer controls chooses the format of the certificate it issues; consult the signer implementation's documentation to learn how to use the certificates it issues.",
  ),
  'secret?': IoK8sApiCoreV1SecretProjectionSchema.describe(
    'secret information about the secret data to project',
  ),
  'serviceAccountToken?': IoK8sApiCoreV1ServiceAccountTokenProjectionSchema.describe(
    'serviceAccountToken is information about the serviceAccountToken data to project',
  ),
}).describe(
  'Projection that may be projected along with other supported volume types. Exactly one of these fields must be set.',
)

export type IoK8sApiCoreV1VolumeProjection = typeof IoK8sApiCoreV1VolumeProjectionSchema.infer

export const IoK8sApiCoreV1ProjectedVolumeSourceSchema = type({
  'defaultMode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'defaultMode are the mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
  ),
  'defaultUser?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
    ),
  'sources?': type(IoK8sApiCoreV1VolumeProjectionSchema)
    .array()
    .describe(
      'sources is the list of volume projections. Each entry in this list handles one source.',
    ),
}).describe('Represents a projected volume source')

export type IoK8sApiCoreV1ProjectedVolumeSource =
  typeof IoK8sApiCoreV1ProjectedVolumeSourceSchema.infer

export const IoK8sApiCoreV1RBDVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type of the volume that you want to mount. Tip: Ensure that the filesystem type is supported by the host operating system. Examples: "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified. More info: https://kubernetes.io/docs/concepts/storage/volumes#rbd',
  ),
  image: type('string').describe(
    'image is the rados image name. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'keyring?': type('string').describe(
    'keyring is the path to key ring for RBDUser. Default is /etc/ceph/keyring. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  monitors: type('string[]').describe(
    'monitors is a collection of Ceph monitors. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'pool?': type('string').describe(
    'pool is the rados pool name. Default is rbd. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly here will force the ReadOnly setting in VolumeMounts. Defaults to false. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'secretRef?': IoK8sApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef is name of the authentication secret for RBDUser. If provided overrides keyring. Default is nil. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
  'user?': type('string').describe(
    'user is the rados user name. Default is admin. More info: https://examples.k8s.io/volumes/rbd/README.md#how-to-use-it',
  ),
}).describe(
  'Represents a Rados Block Device mount that lasts the lifetime of a pod. RBD volumes support ownership management and SELinux relabeling.',
)

export type IoK8sApiCoreV1RBDVolumeSource = typeof IoK8sApiCoreV1RBDVolumeSourceSchema.infer

export const IoK8sApiCoreV1ScaleIOVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Default is "xfs".',
  ),
  gateway: type('string').describe('gateway is the host address of the ScaleIO API Gateway.'),
  'protectionDomain?': type('string').describe(
    'protectionDomain is the name of the ScaleIO Protection Domain for the configured storage.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly Defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'secretRef?': IoK8sApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef references to the secret for ScaleIO user and other sensitive information. If this is not provided, Login operation will fail.',
  ),
  'sslEnabled?': type('boolean').describe(
    'sslEnabled Flag enable/disable SSL communication with Gateway, default false',
  ),
  'storageMode?': type('string').describe(
    'storageMode indicates whether the storage for a volume should be ThickProvisioned or ThinProvisioned. Default is ThinProvisioned.',
  ),
  'storagePool?': type('string').describe(
    'storagePool is the ScaleIO Storage Pool associated with the protection domain.',
  ),
  system: type('string').describe(
    'system is the name of the storage system as configured in ScaleIO.',
  ),
  volumeName: type('string').describe(
    'volumeName is the name of a volume already created in the ScaleIO system that is associated with this volume source.',
  ),
}).describe('ScaleIOVolumeSource represents a persistent ScaleIO volume')

export type IoK8sApiCoreV1ScaleIOVolumeSource = typeof IoK8sApiCoreV1ScaleIOVolumeSourceSchema.infer

export const IoK8sApiCoreV1SecretVolumeSourceSchema = type({
  'defaultMode?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'defaultMode is Optional: mode bits used to set permissions on created files by default. Must be an octal value between 0000 and 0777 or a decimal value between 0 and 511. YAML accepts both octal and decimal values, JSON requires decimal values for mode bits. Defaults to 0644. Directories within the path are not affected by this setting. This might be in conflict with other options that affect the file mode, like fsGroup, and the result can be other mode bits set.',
  ),
  'defaultUser?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'defaultUser is Optional: The owner UID of the created files by default. The defaultUser field is only used as a fallback when the item-level user field is unset. (Beta) This field requires the AtomicWriteVolumeUserFields feature gate to be enabled.',
    ),
  'items?': type(IoK8sApiCoreV1KeyToPathSchema)
    .array()
    .describe(
      "items If unspecified, each key-value pair in the Data field of the referenced Secret will be projected into the volume as a file whose name is the key and content is the value. If specified, the listed keys will be projected into the specified paths, and unlisted keys will not be present. If a key is specified which is not present in the Secret, the volume setup will error unless it is marked optional. Paths must be relative and may not contain the '..' path or start with '..'.",
    ),
  'optional?': type('boolean').describe(
    'optional field specify whether the Secret or its keys must be defined',
  ),
  'secretName?': type('string').describe(
    "secretName is the name of the secret in the pod's namespace to use. More info: https://kubernetes.io/docs/concepts/storage/volumes#secret",
  ),
}).describe(
  "Adapts a Secret into a volume.\n\nThe contents of the target Secret's Data field will be presented in a volume as files using the keys in the Data field as the file names. Secret volumes support ownership management and SELinux relabeling.",
)

export type IoK8sApiCoreV1SecretVolumeSource = typeof IoK8sApiCoreV1SecretVolumeSourceSchema.infer

export const IoK8sApiCoreV1StorageOSVolumeSourceSchema = type({
  'fsType?': type('string').describe(
    'fsType is the filesystem type to mount. Must be a filesystem type supported by the host operating system. Ex. "ext4", "xfs", "ntfs". Implicitly inferred to be "ext4" if unspecified.',
  ),
  'readOnly?': type('boolean').describe(
    'readOnly defaults to false (read/write). ReadOnly here will force the ReadOnly setting in VolumeMounts.',
  ),
  'secretRef?': IoK8sApiCoreV1LocalObjectReferenceSchema.describe(
    'secretRef specifies the secret to use for obtaining the StorageOS API credentials.  If not specified, default values will be attempted.',
  ),
  volumeName: type('string').describe(
    'volumeName is the human-readable name of the StorageOS volume.  Volume names are only unique within a namespace.',
  ),
  'volumeNamespace?': type('string').describe(
    'volumeNamespace specifies the scope of the volume within StorageOS.  If no namespace is specified then the Pod\'s namespace will be used.  This allows the Kubernetes name scoping to be mirrored within StorageOS for tighter integration. Set VolumeName to any name to override the default behaviour. Set to "default" if you are not using namespaces within StorageOS. Namespaces that do not pre-exist within StorageOS will be created.',
  ),
}).describe('Represents a StorageOS persistent volume resource.')

export type IoK8sApiCoreV1StorageOSVolumeSource =
  typeof IoK8sApiCoreV1StorageOSVolumeSourceSchema.infer

export const IoK8sApiCoreV1VolumeSchema = type({
  'awsElasticBlockStore?': IoK8sApiCoreV1AWSElasticBlockStoreVolumeSourceSchema.describe(
    "awsElasticBlockStore represents an AWS Disk resource that is attached to a kubelet's host machine and then exposed to the pod.\n\nDeprecated: AWSElasticBlockStore is deprecated. All operations for the in-tree awsElasticBlockStore type are redirected to the ebs.csi.aws.com CSI driver. More info: https://kubernetes.io/docs/concepts/storage/volumes#awselasticblockstore",
  ),
  'azureDisk?': IoK8sApiCoreV1AzureDiskVolumeSourceSchema.describe(
    'azureDisk represents an Azure Data Disk mount on the host and bind mount to the pod.\n\nDeprecated: AzureDisk is deprecated. All operations for the in-tree azureDisk type are redirected to the disk.csi.azure.com CSI driver.',
  ),
  'azureFile?': IoK8sApiCoreV1AzureFileVolumeSourceSchema.describe(
    'azureFile represents an Azure File Service mount on the host and bind mount to the pod.\n\nDeprecated: AzureFile is deprecated. All operations for the in-tree azureFile type are redirected to the file.csi.azure.com CSI driver.',
  ),
  'cephfs?': IoK8sApiCoreV1CephFSVolumeSourceSchema.describe(
    "cephfs represents a Ceph FS mount on the host that shares a pod's lifetime.\n\nDeprecated: CephFS is deprecated and the in-tree cephfs type is no longer supported.",
  ),
  'cinder?': IoK8sApiCoreV1CinderVolumeSourceSchema.describe(
    'cinder represents a cinder volume attached and mounted on kubelets host machine.\n\nDeprecated: Cinder is deprecated. All operations for the in-tree cinder type are redirected to the cinder.csi.openstack.org CSI driver. More info: https://examples.k8s.io/mysql-cinder-pd/README.md',
  ),
  'configMap?': IoK8sApiCoreV1ConfigMapVolumeSourceSchema.describe(
    'configMap represents a configMap that should populate this volume',
  ),
  'csi?': IoK8sApiCoreV1CSIVolumeSourceSchema.describe(
    'csi (Container Storage Interface) represents ephemeral storage that is handled by certain external CSI drivers.',
  ),
  'downwardAPI?': IoK8sApiCoreV1DownwardAPIVolumeSourceSchema.describe(
    'downwardAPI represents downward API about the pod that should populate this volume',
  ),
  'emptyDir?': IoK8sApiCoreV1EmptyDirVolumeSourceSchema.describe(
    "emptyDir represents a temporary directory that shares a pod's lifetime. More info: https://kubernetes.io/docs/concepts/storage/volumes#emptydir",
  ),
  'ephemeral?': IoK8sApiCoreV1EphemeralVolumeSourceSchema.describe(
    "ephemeral represents a volume that is handled by a cluster storage driver. The volume's lifecycle is tied to the pod that defines it - it will be created before the pod starts, and deleted when the pod is removed.\n\nUse this if: a) the volume is only needed while the pod runs, b) features of normal volumes like restoring from snapshot or capacity\n   tracking are needed,\nc) the storage driver is specified through a storage class, and d) the storage driver supports dynamic volume provisioning through\n   a PersistentVolumeClaim (see EphemeralVolumeSource for more\n   information on the connection between this volume type\n   and PersistentVolumeClaim).\n\nUse PersistentVolumeClaim or one of the vendor-specific APIs for volumes that persist for longer than the lifecycle of an individual pod.\n\nUse CSI for light-weight local ephemeral volumes if the CSI driver is meant to be used that way - see the documentation of the driver for more information.\n\nA pod can use both types of ephemeral volumes and persistent volumes at the same time.",
  ),
  'fc?': IoK8sApiCoreV1FCVolumeSourceSchema.describe(
    "fc represents a Fibre Channel resource that is attached to a kubelet's host machine and then exposed to the pod.",
  ),
  'flexVolume?': IoK8sApiCoreV1FlexVolumeSourceSchema.describe(
    'flexVolume represents a generic volume resource that is provisioned/attached using an exec based plugin.\n\nDeprecated: FlexVolume is deprecated. Consider using a CSIDriver instead.',
  ),
  'flocker?': IoK8sApiCoreV1FlockerVolumeSourceSchema.describe(
    "flocker represents a Flocker volume attached to a kubelet's host machine. This depends on the Flocker control service being running.\n\nDeprecated: Flocker is deprecated and the in-tree flocker type is no longer supported.",
  ),
  'gcePersistentDisk?': IoK8sApiCoreV1GCEPersistentDiskVolumeSourceSchema.describe(
    "gcePersistentDisk represents a GCE Disk resource that is attached to a kubelet's host machine and then exposed to the pod.\n\nDeprecated: GCEPersistentDisk is deprecated. All operations for the in-tree gcePersistentDisk type are redirected to the pd.csi.storage.gke.io CSI driver. More info: https://kubernetes.io/docs/concepts/storage/volumes#gcepersistentdisk",
  ),
  'gitRepo?': IoK8sApiCoreV1GitRepoVolumeSourceSchema.describe(
    "gitRepo represents a git repository at a particular revision.\n\nDeprecated: GitRepo is deprecated. To provision a container with a git repo, mount an EmptyDir into an InitContainer that clones the repo using git, then mount the EmptyDir into the Pod's container.",
  ),
  'glusterfs?': IoK8sApiCoreV1GlusterfsVolumeSourceSchema.describe(
    "glusterfs represents a Glusterfs mount on the host that shares a pod's lifetime.\n\nDeprecated: Glusterfs is deprecated and the in-tree glusterfs type is no longer supported.",
  ),
  'hostPath?': IoK8sApiCoreV1HostPathVolumeSourceSchema.describe(
    'hostPath represents a pre-existing file or directory on the host machine that is directly exposed to the container. This is generally used for system agents or other privileged things that are allowed to see the host machine. Most containers will NOT need this. More info: https://kubernetes.io/docs/concepts/storage/volumes#hostpath',
  ),
  'image?': IoK8sApiCoreV1ImageVolumeSourceSchema.describe(
    "image represents an OCI object (a container image or artifact) pulled and mounted on the kubelet's host machine. The volume is resolved at pod startup depending on which PullPolicy value is provided:\n\n- Always: the kubelet always attempts to pull the reference. Container creation will fail If the pull fails. - Never: the kubelet never pulls the reference and only uses a local image or artifact. Container creation will fail if the reference isn't present. - IfNotPresent: the kubelet pulls if the reference isn't already present on disk. Container creation will fail if the reference isn't present and the pull fails.\n\nThe volume gets re-resolved if the pod gets deleted and recreated, which means that new remote content will become available on pod recreation. A failure to resolve or pull the image during pod startup will block containers from starting and may add significant latency. Failures will be retried using normal volume backoff and will be reported on the pod reason and message. The types of objects that may be mounted by this volume are defined by the container runtime implementation on a host machine and at minimum must include all valid types supported by the container image field. The OCI object gets mounted in a single directory (spec.containers[*].volumeMounts.mountPath) by merging the manifest layers in the same way as for container images. The volume will be mounted read-only (ro). Sub path mounts for containers are not supported (spec.containers[*].volumeMounts.subpath) before 1.33. The field spec.securityContext.fsGroupChangePolicy has no effect on this volume type.",
  ),
  'iscsi?': IoK8sApiCoreV1ISCSIVolumeSourceSchema.describe(
    "iscsi represents an ISCSI Disk resource that is attached to a kubelet's host machine and then exposed to the pod. More info: https://kubernetes.io/docs/concepts/storage/volumes/#iscsi",
  ),
  name: type('string').describe(
    'name of the volume. Must be a DNS_LABEL and unique within the pod. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
  'nfs?': IoK8sApiCoreV1NFSVolumeSourceSchema.describe(
    "nfs represents an NFS mount on the host that shares a pod's lifetime More info: https://kubernetes.io/docs/concepts/storage/volumes#nfs",
  ),
  'persistentVolumeClaim?': IoK8sApiCoreV1PersistentVolumeClaimVolumeSourceSchema.describe(
    'persistentVolumeClaim represents a reference to a PersistentVolumeClaim in the same namespace. More info: https://kubernetes.io/docs/concepts/storage/persistent-volumes#persistentvolumeclaims',
  ),
  'photonPersistentDisk?': IoK8sApiCoreV1PhotonPersistentDiskVolumeSourceSchema.describe(
    'photonPersistentDisk represents a PhotonController persistent disk attached and mounted on kubelets host machine.\n\nDeprecated: PhotonPersistentDisk is deprecated and the in-tree photonPersistentDisk type is no longer supported.',
  ),
  'portworxVolume?': IoK8sApiCoreV1PortworxVolumeSourceSchema.describe(
    'portworxVolume represents a portworx volume attached and mounted on kubelets host machine.\n\nDeprecated: PortworxVolume is deprecated. All operations for the in-tree portworxVolume type are redirected to the pxd.portworx.com CSI driver.',
  ),
  'projected?': IoK8sApiCoreV1ProjectedVolumeSourceSchema.describe(
    'projected items for all in one resources secrets, configmaps, and downward API',
  ),
  'quobyte?': IoK8sApiCoreV1QuobyteVolumeSourceSchema.describe(
    "quobyte represents a Quobyte mount on the host that shares a pod's lifetime.\n\nDeprecated: Quobyte is deprecated and the in-tree quobyte type is no longer supported.",
  ),
  'rbd?': IoK8sApiCoreV1RBDVolumeSourceSchema.describe(
    "rbd represents a Rados Block Device mount on the host that shares a pod's lifetime.\n\nDeprecated: RBD is deprecated and the in-tree rbd type is no longer supported.",
  ),
  'scaleIO?': IoK8sApiCoreV1ScaleIOVolumeSourceSchema.describe(
    'scaleIO represents a ScaleIO persistent volume attached and mounted on Kubernetes nodes.\n\nDeprecated: ScaleIO is deprecated and the in-tree scaleIO type is no longer supported.',
  ),
  'secret?': IoK8sApiCoreV1SecretVolumeSourceSchema.describe(
    'secret represents a secret that should populate this volume. More info: https://kubernetes.io/docs/concepts/storage/volumes#secret',
  ),
  'storageos?': IoK8sApiCoreV1StorageOSVolumeSourceSchema.describe(
    'storageos represents a StorageOS volume attached and mounted on Kubernetes nodes.\n\nDeprecated: StorageOS is deprecated and the in-tree storageos type is no longer supported.',
  ),
  'vsphereVolume?': IoK8sApiCoreV1VsphereVirtualDiskVolumeSourceSchema.describe(
    'vsphereVolume represents a vSphere volume attached and mounted on kubelets host machine.\n\nDeprecated: VsphereVolume is deprecated. All operations for the in-tree vsphereVolume type are redirected to the csi.vsphere.vmware.com CSI driver.',
  ),
}).describe(
  'Volume represents a named volume in a pod that may be accessed by any container in the pod.',
)

export type IoK8sApiCoreV1Volume = typeof IoK8sApiCoreV1VolumeSchema.infer

export const IoK8sApiCoreV1PodSpecSchema = type({
  'activeDeadlineSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'activeDeadlineSeconds is the optional duration in seconds the pod may be active on the node relative to StartTime before the system will actively try to mark it failed and kill associated containers. Value must be a positive integer.',
    ),
  'affinity?': IoK8sApiCoreV1AffinitySchema.describe(
    "affinity specifies the pod's scheduling constraints",
  ),
  'automountServiceAccountToken?': type('boolean').describe(
    'automountServiceAccountToken indicates whether a service account token should be automatically mounted.',
  ),
  containers: type(IoK8sApiCoreV1ContainerSchema)
    .array()
    .describe(
      'containers is the list of containers belonging to the pod. Containers cannot currently be added or removed. There must be at least one container in a Pod. Cannot be updated.',
    ),
  'dnsConfig?': IoK8sApiCoreV1PodDNSConfigSchema.describe(
    'dnsConfig specifies the DNS parameters of a pod. Parameters specified here will be merged to the generated DNS configuration based on DNSPolicy.',
  ),
  'dnsPolicy?': type('string').describe(
    "dnsPolicy sets the DNS policy for the pod. Defaults to \"ClusterFirst\". Valid values are 'ClusterFirstWithHostNet', 'ClusterFirst', 'Default' or 'None'. DNS parameters given in DNSConfig will be merged with the policy selected with DNSPolicy. To have DNS options set along with hostNetwork, you have to specify DNS policy explicitly to 'ClusterFirstWithHostNet'.",
  ),
  'enableServiceLinks?': type('boolean').describe(
    "enableServiceLinks indicates whether information about services should be injected into pod's environment variables, matching the syntax of Docker links. Optional: Defaults to true.",
  ),
  'ephemeralContainers?': type(IoK8sApiCoreV1EphemeralContainerSchema)
    .array()
    .describe(
      "ephemeralContainers is the list of ephemeral containers run in this pod. Ephemeral containers may be run in an existing pod to perform user-initiated actions such as debugging. This list cannot be specified when creating a pod, and it cannot be modified by updating the pod spec. In order to add an ephemeral container to an existing pod, use the pod's ephemeralcontainers subresource.",
    ),
  'evictionResponders?': type(IoK8sApiCoreV1EvictionResponderSchema)
    .array()
    .describe(
      'evictionResponders reference responders that react to Evictions based on EvictionRequests. Responders should observe and communicate through the Eviction Resource API to help with the graceful termination of a pod. The responders are selected sequentially, according to their specified priority.\n\nResponders should periodically report on an eviction progress by updating the .status.responders[].heartbeatTime field of the Eviction object. If this field is not updated within the heartbeat deadline defined by the Eviction API (currently 20 minutes), the eviction is passed over to the next responder with a lower priority. If there is no other responder, the last default imperative-eviction.k8s.io/evictor responder with a priority of 100 will evict the pod using the imperative Eviction API (pods/<name>/eviction subresource).\n\nThe maximum length of the responders list is 10. Responders are not supported when the pod is part of a PodGroup (.spec.schedulingGroup is set). This field can only be set on creation and is immutable afterwards.',
    ),
  'hostAliases?': type(IoK8sApiCoreV1HostAliasSchema)
    .array()
    .describe(
      "hostAliases is an optional list of hosts and IPs that will be injected into the pod's hosts file if specified.",
    ),
  'hostIPC?': type('boolean').describe(
    "hostIPC uses the host's ipc namespace. Optional: Default to false.",
  ),
  'hostNetwork?': type('boolean').describe(
    "hostNetwork indicates that the pod should use the host's network namespace. When using hostNetwork you should specify ports so the scheduler is aware. When `hostNetwork` is true, specified `hostPort` fields in port definitions must match `containerPort`, and unspecified `hostPort` fields in port definitions are defaulted to match `containerPort`. Default to false. When true, podNetwork may not be set: the pod has no network namespace of its own.",
  ),
  'hostPID?': type('boolean').describe(
    "hostPID uses the host's pid namespace. Optional: Default to false.",
  ),
  'hostUsers?': type('boolean').describe(
    "hostUsers specifies whether to use the host's user namespace. Optional: Default to true. If set to true or not present, the pod will be run in the host user namespace, useful for when the pod needs a feature only available to the host user namespace, such as loading a kernel module with CAP_SYS_MODULE. When set to false, a new userns is created for the pod. Setting false is useful for mitigating container breakout vulnerabilities even allowing users to run their containers as root without actually having root privileges on the host.",
  ),
  'hostname?': type('string').describe(
    "hostname specifies the hostname of the Pod If not specified, the pod's hostname will be set to a system-defined value.",
  ),
  'hostnameOverride?': type('string').describe(
    "hostnameOverride specifies an explicit override for the pod's hostname as perceived by the pod. This field only specifies the pod's hostname and does not affect its DNS records. When this field is set to a non-empty string: - It takes precedence over the values set in `hostname` and `subdomain`. - The Pod's hostname will be set to this value. - `setHostnameAsFQDN` must be nil or set to false. - `hostNetwork` must be set to false.\n\nThis field must be a valid DNS subdomain as defined in RFC 1123 and contain at most 64 characters.",
  ),
  'imagePullSecrets?': type(IoK8sApiCoreV1LocalObjectReferenceSchema)
    .array()
    .describe(
      'imagePullSecrets is an optional list of references to secrets in the same namespace to use for pulling any of the images used by this PodSpec. If specified, these secrets will be passed to individual puller implementations for them to use. More info: https://kubernetes.io/docs/concepts/containers/images#specifying-imagepullsecrets-on-a-pod',
    ),
  'initContainers?': type(IoK8sApiCoreV1ContainerSchema)
    .array()
    .describe(
      'initContainers is the list of initialization containers belonging to the pod. Init containers are executed in order prior to containers being started. If any init container fails, the pod is considered to have failed and is handled according to its restartPolicy. The name for an init container or normal container must be unique among all containers. Init containers may not have Lifecycle actions, Readiness probes, Liveness probes, or Startup probes. The resourceRequirements of an init container are taken into account during scheduling by finding the highest request/limit for each resource type, and then using the max of that value or the sum of the normal containers. Limits are applied to init containers in a similar fashion. Init containers cannot currently be added or removed. Cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/init-containers/',
    ),
  'nodeName?': type('string').describe(
    'nodeName indicates in which node this pod is scheduled. If empty, this pod is a candidate for scheduling by the scheduler defined in schedulerName. Once this field is set, the kubelet for this node becomes responsible for the lifecycle of this pod. This field should not be used to express a desire for the pod to be scheduled on a specific node. https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/#nodename',
  ),
  'nodeSelector?': type({ '[string]': 'string' }).describe(
    "nodeSelector is a selector which must be true for the pod to fit on a node. Selector which must match a node's labels for the pod to be scheduled on that node. More info: https://kubernetes.io/docs/concepts/configuration/assign-pod-node/",
  ),
  'os?': IoK8sApiCoreV1PodOSSchema.describe(
    'os specifies the OS of the containers in the pod. Some pod and container fields are restricted if this is set.\n\nIf the OS field is set to linux, the following fields must be unset: -securityContext.windowsOptions\n\nIf the OS field is set to windows, following fields must be unset: - spec.hostPID - spec.hostIPC - spec.hostUsers - spec.resources - spec.securityContext.appArmorProfile - spec.securityContext.seLinuxOptions - spec.securityContext.seccompProfile - spec.securityContext.fsGroup - spec.securityContext.fsGroupChangePolicy - spec.securityContext.sysctls - spec.shareProcessNamespace - spec.securityContext.runAsUser - spec.securityContext.runAsGroup - spec.securityContext.supplementalGroups - spec.securityContext.supplementalGroupsPolicy - spec.containers[*].securityContext.appArmorProfile - spec.containers[*].securityContext.seLinuxOptions - spec.containers[*].securityContext.seccompProfile - spec.containers[*].securityContext.capabilities - spec.containers[*].securityContext.readOnlyRootFilesystem - spec.containers[*].securityContext.privileged - spec.containers[*].securityContext.allowPrivilegeEscalation - spec.containers[*].securityContext.procMount - spec.containers[*].securityContext.runAsUser - spec.containers[*].securityContext.runAsGroup - spec.containers[*].securityContext.cgroupOptions',
  ),
  'overhead?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'overhead represents the resource overhead associated with running a pod for a given RuntimeClass. This field will be autopopulated at admission time by the RuntimeClass admission controller. If the RuntimeClass admission controller is enabled, overhead must not be set in Pod create requests. The RuntimeClass admission controller will reject Pod create requests which have the overhead already set. If RuntimeClass is configured and selected in the PodSpec, Overhead will be set to the value defined in the corresponding RuntimeClass, otherwise it will remain unset and treated as zero. More info: https://git.k8s.io/enhancements/keps/sig-node/688-pod-overhead/README.md',
  ),
  'podNetwork?': type('string').describe(
    'podNetwork selects whether a non-hostNetwork pod is attached to the pod network. "Default" attaches the pod to the pod network. "Isolated" gives the pod an isolated network namespace with only the loopback interface configured, not attached to the pod network. This field must be unset if hostNetwork is true. For non-hostNetwork pods, this behaves as if it was set to "Default" if it is not set. If a pod is "Isolated", hostPort and network-based probes and lifecycle handlers are not allowed. This field is immutable on Pods.',
  ),
  'preemptionPolicy?': type('string').describe(
    'preemptionPolicy is the Policy for preempting pods with lower priority. One of Never, PreemptLowerPriority. When Priority Admission Controller is enabled, it prevents users from setting this field. The admission controller populates this field from PriorityClassName. Defaults to PreemptLowerPriority if unset.',
  ),
  'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'priority specifies the priority value. Various system components use this field to find the priority of the pod. When Priority Admission Controller is enabled, it prevents users from setting this field. The admission controller populates this field from PriorityClassName. The higher the value, the higher the priority.',
  ),
  'priorityClassName?': type('string').describe(
    'priorityClassName if specified, indicates the pod\'s priority. "system-node-critical" and "system-cluster-critical" are two special keywords which indicate the highest priorities with the former being the highest priority. Any other name must be defined by creating a PriorityClass object with that name. If not specified, the pod priority will be default or zero if there is no default.',
  ),
  'readinessGates?': type(IoK8sApiCoreV1PodReadinessGateSchema)
    .array()
    .describe(
      'readinessGates if specified, all readiness gates will be evaluated for pod readiness. A pod is ready when all its containers are ready AND all conditions specified in the readiness gates have status equal to "True" More info: https://git.k8s.io/enhancements/keps/sig-network/580-pod-readiness-gates',
    ),
  'resourceClaims?': type(IoK8sApiCoreV1PodResourceClaimSchema)
    .array()
    .describe(
      'resourceClaims defines which ResourceClaims must be allocated and reserved before the Pod is allowed to start. The resources will be made available to those containers which consume them by name. This field is immutable.',
    ),
  'resources?': IoK8sApiCoreV1ResourceRequirementsSchema.describe(
    'resources is the total amount of CPU and Memory resources required by all containers in the pod. It supports specifying Requests and Limits for "cpu", "memory" and "hugepages-" resource names only. ResourceClaims are not supported.\n\nThis field enables fine-grained control over resource allocation for the entire pod, allowing resource sharing among containers in a pod.\n\nIf a limit is not specified at the pod level, the pod is limited by the aggregate of its container limits: - For cpu and memory, the aggregate is used only if every init and regular container\n  specifies a limit; otherwise the pod is not limited for that resource.\n- For hugepages, the container limits are summed and unspecified values are treated as 0.\n\nMore details: https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/',
  ),
  'restartPolicy?': type('string').describe(
    'restartPolicy is the restart policy for all containers within the pod. One of Always, OnFailure, Never. In some contexts, only a subset of those values may be permitted. Default to Always. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#restart-policy',
  ),
  'runtimeClassName?': type('string').describe(
    'runtimeClassName refers to a RuntimeClass object in the node.k8s.io group, which should be used to run this pod.  If no RuntimeClass resource matches the named class, the pod will not be run. If unset or empty, the "legacy" RuntimeClass will be used, which is an implicit class with an empty definition that uses the default runtime handler. More info: https://git.k8s.io/enhancements/keps/sig-node/585-runtime-class',
  ),
  'schedulerName?': type('string').describe(
    'schedulerName specifies the scheduler to dispatch the pod. If not specified, the pod will be dispatched by default scheduler.',
  ),
  'schedulingGates?': type(IoK8sApiCoreV1PodSchedulingGateSchema)
    .array()
    .describe(
      'schedulingGates is an opaque list of values that if specified will block scheduling the pod. If schedulingGates is not empty, the pod will stay in the SchedulingGated state and the scheduler will not attempt to schedule the pod.\n\nSchedulingGates can only be set at pod creation time, and be removed only afterwards.',
    ),
  'schedulingGroup?': IoK8sApiCoreV1PodSchedulingGroupSchema.describe(
    'schedulingGroup provides a reference to the immediate scheduling runtime grouping object that this Pod belongs to. This field is used by the scheduler to identify the group and apply the correct group scheduling policies. The association with a group also impacts other lifecycle aspects of a Pod that are relevant in a wider context of scheduling like preemption, resource attachment, etc. If not specified, the Pod is treated as a single unit in all of these aspects. The group object referenced by this field may not exist at the time the Pod is created. This field is immutable. The scheduler cannot distinguish PodGroup runtime instances that reuse the same namespace and name. Controllers should use a new PodGroup name for each runtime instance. Reusing a name for a PodGroup with different policies may result in Pod placement not conforming to the expected policies.',
  ),
  'securityContext?': IoK8sApiCoreV1PodSecurityContextSchema.describe(
    'securityContext holds pod-level security attributes and common container settings. Optional: Defaults to empty.  See type description for default values of each field.',
  ),
  'serviceAccount?': type('string').describe(
    'serviceAccount is a deprecated alias for ServiceAccountName.\n\nDeprecated: Use serviceAccountName instead.',
  ),
  'serviceAccountName?': type('string').describe(
    'serviceAccountName is the name of the ServiceAccount to use to run this pod. More info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/',
  ),
  'setHostnameAsFQDN?': type('boolean').describe(
    "setHostnameAsFQDN if true the pod's hostname will be configured as the pod's FQDN, rather than the leaf name (the default). In Linux containers, this means setting the FQDN in the hostname field of the kernel (the nodename field of struct utsname). In Windows containers, this means setting the registry value of hostname for the registry key HKEY_LOCAL_MACHINE\\\\SYSTEM\\\\CurrentControlSet\\\\Services\\\\Tcpip\\\\Parameters to FQDN. If a pod does not have FQDN, this has no effect. Default to false.",
  ),
  'shareProcessNamespace?': type('boolean').describe(
    'shareProcessNamespace indicates whether to share a single process namespace between all of the containers in a pod. When this is set containers will be able to view and signal processes from other containers in the same pod, and the first process in each container will not be assigned PID 1. HostPID and ShareProcessNamespace cannot both be set. Optional: Default to false.',
  ),
  'subdomain?': type('string').describe(
    'subdomain specifies the subdomain of the Pod. If specified, the fully qualified Pod hostname will be "<hostname>.<subdomain>.<pod namespace>.svc.<cluster domain>". If not specified, the pod will not have a domainname at all.',
  ),
  'terminationGracePeriodSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'terminationGracePeriodSeconds is the optional duration in seconds the pod needs to terminate gracefully. May be decreased in delete request. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). If this value is nil, the default grace period will be used instead. The grace period is the duration in seconds after the processes running in the pod are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. Defaults to 30 seconds.',
    ),
  'tolerations?': type(IoK8sApiCoreV1TolerationSchema)
    .array()
    .describe("tolerations specifies the pod's tolerations."),
  'topologySpreadConstraints?': type(IoK8sApiCoreV1TopologySpreadConstraintSchema)
    .array()
    .describe(
      'topologySpreadConstraints describes how a group of pods ought to spread across topology domains. Scheduler will schedule pods in a way which abides by the constraints. All topologySpreadConstraints are ANDed.',
    ),
  'volumes?': type(IoK8sApiCoreV1VolumeSchema)
    .array()
    .describe(
      'volumes is the list of volumes that can be mounted by containers belonging to the pod. More info: https://kubernetes.io/docs/concepts/storage/volumes',
    ),
}).describe('PodSpec is a description of a pod.')

export type IoK8sApiCoreV1PodSpec = typeof IoK8sApiCoreV1PodSpecSchema.infer

export const IoK8sApiCoreV1PodConditionSchema = type({
  'lastProbeTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastProbeTime is the last time we probed the condition.',
  ),
  'lastTransitionTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastTransitionTime is the last time the condition transitioned from one status to another.',
  ),
  'message?': type('string').describe(
    'message is a human-readable message indicating details about last transition.',
  ),
  'observedGeneration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'observedGeneration if set, this represents the .metadata.generation that the pod condition was set based upon.',
    ),
  'reason?': type('string').describe(
    "reason is the unique, one-word, CamelCase reason for the condition's last transition.",
  ),
  status: type('string').describe(
    'status is the status of the condition. Can be True, False, Unknown. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
  ),
  type: type('string').describe(
    'type is the type of the condition. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
  ),
}).describe('PodCondition contains details for the current condition of this pod.')

export type IoK8sApiCoreV1PodCondition = typeof IoK8sApiCoreV1PodConditionSchema.infer

export const IoK8sApiCoreV1PodExtendedResourceClaimStatusSchema = type({
  requestMappings: type(IoK8sApiCoreV1ContainerExtendedResourceRequestSchema)
    .array()
    .describe(
      'requestMappings identifies the mapping of <container, extended resource backed by DRA> to  device request in the generated ResourceClaim.',
    ),
  resourceClaimName: type('string').describe(
    'resourceClaimName is the name of the ResourceClaim that was generated for the Pod in the namespace of the Pod.',
  ),
}).describe(
  'PodExtendedResourceClaimStatus is stored in the PodStatus for the extended resource requests backed by DRA. It stores the generated name for the corresponding special ResourceClaim created by the scheduler.',
)

export type IoK8sApiCoreV1PodExtendedResourceClaimStatus =
  typeof IoK8sApiCoreV1PodExtendedResourceClaimStatusSchema.infer

export const IoK8sApiCoreV1PodIPSchema = type({
  ip: type('string').describe('ip is the IP address assigned to the pod'),
}).describe('PodIP represents a single IP address allocated to the pod.')

export type IoK8sApiCoreV1PodIP = typeof IoK8sApiCoreV1PodIPSchema.infer

export const IoK8sApiCoreV1PodResourceClaimStatusSchema = type({
  name: type('string').describe(
    'name uniquely identifies this resource claim inside the pod. This must match the name of an entry in pod.spec.resourceClaims, which implies that the string must be a DNS_LABEL.',
  ),
  'resourceClaimName?': type('string').describe(
    "resourceClaimName is the name of the ResourceClaim that was generated for the Pod in the namespace of the Pod.\n\nWhen the DRAWorkloadResourceClaims feature is enabled and the corresponding PodResourceClaim matches a PodGroupResourceClaim made by the Pod's PodGroup, then this is the name of the ResourceClaim generated and reserved for the PodGroup.\n\nIf this is unset, then generating a ResourceClaim was not necessary. The pod.spec.resourceClaims entry can be ignored in this case.",
  ),
}).describe(
  'PodResourceClaimStatus is stored in the PodStatus for each PodResourceClaim which references a ResourceClaimTemplate. It stores the generated name for the corresponding ResourceClaim.',
)

export type IoK8sApiCoreV1PodResourceClaimStatus =
  typeof IoK8sApiCoreV1PodResourceClaimStatusSchema.infer

export const IoK8sApiCoreV1PodVolumeStatusSchema = type({
  'healthStatus?': IoK8sApiCoreV1VolumeHealthStatusSchema.describe(
    "healthStatus contains health reported by the CSI node plugin for this volume on the pod's node. Populated by the kubelet. This is an alpha field and requires enabling the CSIVolumeHealth feature gate.",
  ),
  'hostPhase?': type('string').describe(
    'hostPhase represents the host-level preparation phase of the volume: Pending, HostMounted, Unmounting. Currently populated only for node-local ephemeral volume types supported for dynamic updates (configMap, secret, projected, emptyDir, and image). This is an alpha field and requires enabling the DynamicNodeLocalEphemeralVolumes feature gate.',
  ),
  name: type('string').describe(
    'name matches an entry in pod.spec.volumes, or the name of a dynamically removed volume that is still unmounting on the node.',
  ),
}).describe('PodVolumeStatus represents the status of an individual volume used by a pod.')

export type IoK8sApiCoreV1PodVolumeStatus = typeof IoK8sApiCoreV1PodVolumeStatusSchema.infer

export const IoK8sApiCoreV1PodStatusSchema = type({
  'allocatedResources?': type({
    '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema,
  }).describe(
    'AllocatedResources is the total requests allocated for this pod by the node, including pod.spec.overhead. If pod-level requests are not set, this will be the total requests aggregated across containers in the pod, plus pod.spec.overhead if specified.',
  ),
  'conditions?': type(IoK8sApiCoreV1PodConditionSchema)
    .array()
    .describe(
      'Current service state of pod. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-conditions',
    ),
  'containerStatuses?': type(IoK8sApiCoreV1ContainerStatusSchema)
    .array()
    .describe(
      'Statuses of containers in this pod. Each container in the pod should have at most one status in this list, and all statuses should be for containers in the pod. However this is not enforced. If a status for a non-existent container is present in the list, or the list has duplicate names, the behavior of various Kubernetes components is not defined and those statuses might be ignored. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status',
    ),
  'ephemeralContainerStatuses?': type(IoK8sApiCoreV1ContainerStatusSchema)
    .array()
    .describe(
      'Statuses for any ephemeral containers that have run in this pod. Each ephemeral container in the pod should have at most one status in this list, and all statuses should be for containers in the pod. However this is not enforced. If a status for a non-existent container is present in the list, or the list has duplicate names, the behavior of various Kubernetes components is not defined and those statuses might be ignored. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-and-container-status',
    ),
  'extendedResourceClaimStatus?': IoK8sApiCoreV1PodExtendedResourceClaimStatusSchema.describe(
    'Status of extended resource claim backed by DRA.',
  ),
  'extraNodeAllocatableResources?': type(IoK8sApiCoreV1ExtraNodeAllocatableResourceSchema)
    .array()
    .describe(
      'extraNodeAllocatableResources lists node allocatable resources that the pod and its containers use in addition to their spec, for example for the devices allocated to the pod\'s DRA claims. The scheduler sets them before it binds the pod. Allowed are the resources that v1.Node reports in `status.allocatable` that are not extended resources (see https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#extended-resources), such as "cpu", "memory", "ephemeral-storage", and "hugepages-<size>".\n\nThe list has one pod entry, with an empty containerName, and at most one entry for each init or regular container. The pod\'s total footprint is its spec plus the pod entry, so the pod entry must cover what the container entries add to the peak of the spec, across the init, sidecar, and regular containers. For resources that the pod level resources (`spec.resources`) set, that value is the footprint and must already include the extra resources.',
    ),
  'hostIP?': type('string').describe(
    'hostIP holds the IP address of the host to which the pod is assigned. Empty if the pod has not started yet. A pod can be assigned to a node that has a problem in kubelet which in turns mean that HostIP will not be updated even if there is a node is assigned to pod',
  ),
  'hostIPs?': type(IoK8sApiCoreV1HostIPSchema)
    .array()
    .describe(
      'hostIPs holds the IP addresses allocated to the host. If this field is specified, the first entry must match the hostIP field. This list is empty if the pod has not started yet. A pod can be assigned to a node that has a problem in kubelet which in turns means that HostIPs will not be updated even if there is a node is assigned to this pod.',
    ),
  'initContainerStatuses?': type(IoK8sApiCoreV1ContainerStatusSchema)
    .array()
    .describe(
      'Statuses of init containers in this pod. The most recent successful non-restartable init container will have ready = true, the most recently started container will have startTime set. Each init container in the pod should have at most one status in this list, and all statuses should be for containers in the pod. However this is not enforced. If a status for a non-existent container is present in the list, or the list has duplicate names, the behavior of various Kubernetes components is not defined and those statuses might be ignored. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/#pod-and-container-status',
    ),
  'message?': type('string').describe(
    'A human readable message indicating details about why the pod is in this condition.',
  ),
  'nominatedNodeName?': type('string').describe(
    'nominatedNodeName is set only when this pod preempts other pods on the node, but it cannot be scheduled right away as preemption victims receive their graceful termination periods. This field does not guarantee that the pod will be scheduled on this node. Scheduler may decide to place the pod elsewhere if other nodes become available sooner. Scheduler may also decide to give the resources on this node to a higher priority pod that is created after preemption. As a result, this field may be different than PodSpec.nodeName when the pod is scheduled.',
  ),
  'observedGeneration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'If set, this represents the .metadata.generation that the pod status was set based upon. The PodObservedGenerationTracking feature gate must be enabled to use this field.',
    ),
  'phase?': type('string').describe(
    "The phase of a Pod is a simple, high-level summary of where the Pod is in its lifecycle. The conditions array, the reason and message fields, and the individual container status arrays contain more detail about the pod's status. There are five possible phase values:\n\nPending: The pod has been accepted by the Kubernetes system, but one or more of the container images has not been created. This includes time before being scheduled as well as time spent downloading images over the network, which could take a while. Running: The pod has been bound to a node, and all of the containers have been created. At least one container is still running, or is in the process of starting or restarting. Succeeded: All containers in the pod have terminated in success, and will not be restarted. Failed: All containers in the pod have terminated, and at least one container has terminated in failure. The container either exited with non-zero status or was terminated by the system. Unknown: For some reason the state of the pod could not be obtained, typically due to an error in communicating with the host of the pod.\n\nMore info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#pod-phase",
  ),
  'podIP?': type('string').describe(
    'podIP address allocated to the pod. Routable at least within the cluster. Empty if not yet allocated.',
  ),
  'podIPs?': type(IoK8sApiCoreV1PodIPSchema)
    .array()
    .describe(
      'podIPs holds the IP addresses allocated to the pod. If this field is specified, the 0th entry must match the podIP field. Pods may be allocated at most 1 value for each of IPv4 and IPv6. This list is empty if no IPs have been allocated yet.',
    ),
  'qosClass?': type('string').describe(
    'The Quality of Service (QOS) classification assigned to the pod based on resource requirements See PodQOSClass type for available QOS classes More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/#quality-of-service-classes',
  ),
  'reason?': type('string').describe(
    "A brief CamelCase message indicating details about why the pod is in this state. e.g. 'Evicted'",
  ),
  'resize?': type('string').describe(
    'Status of resources resize desired for pod\'s containers. It is empty if no resources resize is pending. Any changes to container resources will automatically set this to "Proposed"\n\nDeprecated: Resize status is moved to two pod conditions PodResizePending and PodResizeInProgress. PodResizePending will track states where the spec has been resized, but the Kubelet has not yet allocated the resources. PodResizeInProgress will track in-progress resizes, and should be present whenever allocated resources != acknowledged resources.',
  ),
  'resourceClaimStatuses?': type(IoK8sApiCoreV1PodResourceClaimStatusSchema)
    .array()
    .describe('Status of resource claims.'),
  'resources?': IoK8sApiCoreV1ResourceRequirementsSchema.describe(
    'Resources represents the compute resource requests and limits that have been applied at the pod level if pod-level requests or limits are set in PodSpec.Resources, plus pod.spec.overhead if specified (for limits, only added to non-zero limits; kubelets prior to v1.38 may omit overhead from memory and hugepages requests when set in PodSpec.Resources).',
  ),
  'startTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'RFC 3339 date and time at which the object was acknowledged by the Kubelet. This is before the Kubelet pulled the container image(s) for the pod.',
  ),
  'volumeStatuses?': type(IoK8sApiCoreV1PodVolumeStatusSchema)
    .array()
    .describe(
      'VolumeStatuses contains the status of individual volumes used by this pod. This is an alpha field and requires enabling the CSIVolumeHealth or DynamicNodeLocalEphemeralVolumes feature gate.',
    ),
}).describe(
  'PodStatus represents information about the status of a pod. Status may trail the actual state of a system, especially if the node that hosts the pod cannot contact the control plane.',
)

export type IoK8sApiCoreV1PodStatus = typeof IoK8sApiCoreV1PodStatusSchema.infer

export const IoK8sApiCoreV1PodSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'spec?': IoK8sApiCoreV1PodSpecSchema.describe(
    'spec is the specification of the desired behavior of the pod. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
  'status?': IoK8sApiCoreV1PodStatusSchema.describe(
    'status is the most recently observed status of the pod. This data may not be up to date. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe(
  'Pod is a collection of containers that can run on a host. This resource is created by clients and scheduled onto hosts.',
)

export type IoK8sApiCoreV1Pod = typeof IoK8sApiCoreV1PodSchema.infer

export const IoK8sApiCoreV1PodListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1PodSchema)
    .array()
    .describe(
      'List of pods. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('PodList is a list of Pods.')

export type IoK8sApiCoreV1PodList = typeof IoK8sApiCoreV1PodListSchema.infer

export const IoK8sApiCoreV1PodTemplateSpecSchema = type({
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'spec?': IoK8sApiCoreV1PodSpecSchema.describe(
    'spec is the specification of the desired behavior of the pod. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe('PodTemplateSpec describes the data a pod should have when created from a template')

export type IoK8sApiCoreV1PodTemplateSpec = typeof IoK8sApiCoreV1PodTemplateSpecSchema.infer

export const IoK8sApiCoreV1PodTemplateSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'template?': IoK8sApiCoreV1PodTemplateSpecSchema.describe(
    'template defines the pods that will be created from this pod template. https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe('PodTemplate describes a template for creating copies of a predefined pod.')

export type IoK8sApiCoreV1PodTemplate = typeof IoK8sApiCoreV1PodTemplateSchema.infer

export const IoK8sApiCoreV1PodTemplateListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1PodTemplateSchema).array().describe('List of pod templates'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('PodTemplateList is a list of PodTemplates.')

export type IoK8sApiCoreV1PodTemplateList = typeof IoK8sApiCoreV1PodTemplateListSchema.infer

export const IoK8sApiCoreV1ReplicationControllerSpecSchema = type({
  'minReadySeconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'minReadySeconds is the minimum number of seconds for which a newly created pod should be ready without any of its container crashing, for it to be considered available. Defaults to 0 (pod will be considered available as soon as it is ready)',
  ),
  'replicas?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'replicas is the number of desired replicas. This is a pointer to distinguish between explicit zero and unspecified. Defaults to 1. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicationcontroller#what-is-a-replicationcontroller',
  ),
  'selector?': type({ '[string]': 'string' }).describe(
    'selector is a label query over pods that should match the Replicas count. If Selector is empty, it is defaulted to the labels present on the Pod template. Label keys and values that must match in order to be controlled by this replication controller, if empty defaulted to labels on Pod template. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/#label-selectors',
  ),
  'template?': IoK8sApiCoreV1PodTemplateSpecSchema.describe(
    'template is the object that describes the pod that will be created if insufficient replicas are detected. This takes precedence over a TemplateRef. The only allowed template.spec.restartPolicy value is "Always". More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicationcontroller#pod-template',
  ),
}).describe('ReplicationControllerSpec is the specification of a replication controller.')

export type IoK8sApiCoreV1ReplicationControllerSpec =
  typeof IoK8sApiCoreV1ReplicationControllerSpecSchema.infer

export const IoK8sApiCoreV1ReplicationControllerConditionSchema = type({
  'lastTransitionTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastTransitionTime is the last time the condition transitioned from one status to another.',
  ),
  'message?': type('string').describe(
    'message is a human readable message indicating details about the transition.',
  ),
  'reason?': type('string').describe("reason is the reason for the condition's last transition."),
  status: type('string').describe('status of the condition, one of True, False, Unknown.'),
  type: type('string').describe('type is the type of replication controller condition.'),
}).describe(
  'ReplicationControllerCondition describes the state of a replication controller at a certain point.',
)

export type IoK8sApiCoreV1ReplicationControllerCondition =
  typeof IoK8sApiCoreV1ReplicationControllerConditionSchema.infer

export const IoK8sApiCoreV1ReplicationControllerStatusSchema = type({
  'availableReplicas?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of available replicas (ready for at least minReadySeconds) for this replication controller.',
  ),
  'conditions?': type(IoK8sApiCoreV1ReplicationControllerConditionSchema)
    .array()
    .describe(
      "Represents the latest available observations of a replication controller's current state.",
    ),
  'fullyLabeledReplicas?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of pods that have labels matching the labels of the pod template of the replication controller.',
  ),
  'observedGeneration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'ObservedGeneration reflects the generation of the most recently observed replication controller.',
    ),
  'readyReplicas?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of ready replicas for this replication controller.',
  ),
  replicas: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Replicas is the most recently observed number of replicas. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicationcontroller#what-is-a-replicationcontroller',
  ),
}).describe(
  'ReplicationControllerStatus represents the current status of a replication controller.',
)

export type IoK8sApiCoreV1ReplicationControllerStatus =
  typeof IoK8sApiCoreV1ReplicationControllerStatusSchema.infer

export const IoK8sApiCoreV1ReplicationControllerSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. If the Labels of a ReplicationController are empty, they are defaulted to be the same as the Pod(s) that the replication controller manages. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'spec?': IoK8sApiCoreV1ReplicationControllerSpecSchema.describe(
    'spec defines the specification of the desired behavior of the replication controller. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
  'status?': IoK8sApiCoreV1ReplicationControllerStatusSchema.describe(
    'status is the most recently observed status of the replication controller. This data may be out of date by some window of time. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe('ReplicationController represents the configuration of a replication controller.')

export type IoK8sApiCoreV1ReplicationController =
  typeof IoK8sApiCoreV1ReplicationControllerSchema.infer

export const IoK8sApiCoreV1ReplicationControllerListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1ReplicationControllerSchema)
    .array()
    .describe(
      'List of replication controllers. More info: https://kubernetes.io/docs/concepts/workloads/controllers/replicationcontroller',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('ReplicationControllerList is a collection of replication controllers.')

export type IoK8sApiCoreV1ReplicationControllerList =
  typeof IoK8sApiCoreV1ReplicationControllerListSchema.infer

export const IoK8sApiCoreV1ScopedResourceSelectorRequirementSchema = type({
  operator: type('string').describe(
    "operator represents a scope's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist.",
  ),
  scopeName: type('string').describe(
    'scopeName is the name of the scope that the selector applies to.',
  ),
  'values?': type('string[]').describe(
    'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
  ),
}).describe(
  'A scoped-resource selector requirement is a selector that contains values, a scope name, and an operator that relates the scope name and values.',
)

export type IoK8sApiCoreV1ScopedResourceSelectorRequirement =
  typeof IoK8sApiCoreV1ScopedResourceSelectorRequirementSchema.infer

export const IoK8sApiCoreV1ScopeSelectorSchema = type({
  'matchExpressions?': type(IoK8sApiCoreV1ScopedResourceSelectorRequirementSchema)
    .array()
    .describe(
      'matchExpressions is a list of scope selector requirements by scope of the resources.',
    ),
}).describe(
  'A scope selector represents the AND of the selectors represented by the scoped-resource selector requirements.',
)

export type IoK8sApiCoreV1ScopeSelector = typeof IoK8sApiCoreV1ScopeSelectorSchema.infer

export const IoK8sApiCoreV1ResourceQuotaSpecSchema = type({
  'hard?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'hard is the set of desired hard limits for each named resource. More info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
  ),
  'scopeSelector?': IoK8sApiCoreV1ScopeSelectorSchema.describe(
    'scopeSelector is also a collection of filters like scopes that must match each object tracked by a quota but expressed using ScopeSelectorOperator in combination with possible values. For a resource to match, both scopes AND scopeSelector (if specified in spec), must be matched.',
  ),
  'scopes?': type('string[]').describe(
    'scopes is a collection of filters that must match each object tracked by a quota. If not specified, the quota matches all objects.',
  ),
}).describe('ResourceQuotaSpec defines the desired hard limits to enforce for Quota.')

export type IoK8sApiCoreV1ResourceQuotaSpec = typeof IoK8sApiCoreV1ResourceQuotaSpecSchema.infer

export const IoK8sApiCoreV1ResourceQuotaStatusSchema = type({
  'hard?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'hard is the set of enforced hard limits for each named resource. More info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
  ),
  'used?': type({ '[string]': IoK8sApimachineryPkgApiResourceQuantitySchema }).describe(
    'used is the current observed total usage of the resource in the namespace.',
  ),
}).describe('ResourceQuotaStatus defines the enforced hard limits and observed use.')

export type IoK8sApiCoreV1ResourceQuotaStatus = typeof IoK8sApiCoreV1ResourceQuotaStatusSchema.infer

export const IoK8sApiCoreV1ResourceQuotaSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'spec?': IoK8sApiCoreV1ResourceQuotaSpecSchema.describe(
    'spec defines the desired quota. https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
  'status?': IoK8sApiCoreV1ResourceQuotaStatusSchema.describe(
    'status defines the actual enforced quota and its current usage. https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe('ResourceQuota sets aggregate quota restrictions enforced per namespace')

export type IoK8sApiCoreV1ResourceQuota = typeof IoK8sApiCoreV1ResourceQuotaSchema.infer

export const IoK8sApiCoreV1ResourceQuotaListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1ResourceQuotaSchema)
    .array()
    .describe(
      'Items is a list of ResourceQuota objects. More info: https://kubernetes.io/docs/concepts/policy/resource-quotas/',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('ResourceQuotaList is a list of ResourceQuota items.')

export type IoK8sApiCoreV1ResourceQuotaList = typeof IoK8sApiCoreV1ResourceQuotaListSchema.infer

export const IoK8sApiCoreV1SecretSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'data?': type({ '[string]': 'string' }).describe(
    "data contains the secret data. Each key must consist of alphanumeric characters, '-', '_' or '.'. The serialized form of the secret data is a base64 encoded string, representing the arbitrary (possibly non-string) data value here. Described in https://tools.ietf.org/html/rfc4648#section-4",
  ),
  'immutable?': type('boolean').describe(
    'immutable if set to true, ensures that data stored in the Secret cannot be updated (only object metadata can be modified). If not set to true, the field can be modified at any time. Defaulted to nil.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'stringData?': type({ '[string]': 'string' }).describe(
    'stringData allows specifying non-binary secret data in string form. It is provided as a write-only input field for convenience. All keys and values are merged into the data field on write, overwriting any existing values. The stringData field is never output when reading from the API.',
  ),
  'type?': type('string').describe(
    'type is used to facilitate programmatic handling of secret data. More info: https://kubernetes.io/docs/concepts/configuration/secret/#secret-types',
  ),
}).describe(
  'Secret holds secret data of a certain type. The total bytes of the values in the Data field must be less than MaxSecretSize bytes.',
)

export type IoK8sApiCoreV1Secret = typeof IoK8sApiCoreV1SecretSchema.infer

export const IoK8sApiCoreV1SecretListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1SecretSchema)
    .array()
    .describe(
      'Items is a list of secret objects. More info: https://kubernetes.io/docs/concepts/configuration/secret',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('SecretList is a list of Secret.')

export type IoK8sApiCoreV1SecretList = typeof IoK8sApiCoreV1SecretListSchema.infer

export const IoK8sApiCoreV1ServicePortSchema = type({
  'appProtocol?': type('string').describe(
    "appProtocol is the application protocol for this port. This is used as a hint for implementations to offer richer behavior for protocols that they understand. This field follows standard Kubernetes label syntax. Valid values are either:\n\n* Un-prefixed protocol names - reserved for IANA standard service names (as per RFC-6335 and https://www.iana.org/assignments/service-names).\n\n* Kubernetes-defined prefixed names:\n  * 'kubernetes.io/h2c' - HTTP/2 prior knowledge over cleartext as described in https://www.rfc-editor.org/rfc/rfc9113.html#name-starting-http-2-with-prior-\n  * 'kubernetes.io/ws'  - WebSocket over cleartext as described in https://www.rfc-editor.org/rfc/rfc6455\n  * 'kubernetes.io/wss' - WebSocket over TLS as described in https://www.rfc-editor.org/rfc/rfc6455\n\n* Other protocols should use implementation-defined prefixed names such as mycompany.com/my-custom-protocol.",
  ),
  'name?': type('string').describe(
    "name is the name of this port within the service. This must be a DNS_LABEL. All ports within a ServiceSpec must have unique names. When considering the endpoints for a Service, this must match the 'name' field in the EndpointPort. Optional if only one ServicePort is defined on this service.",
  ),
  'nodePort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'nodePort is the port on each node on which this service is exposed when type is NodePort or LoadBalancer.  Usually assigned by the system. If a value is specified, in-range, and not in use it will be used, otherwise the operation will fail.  If not specified, a port will be allocated if this Service requires one.  If this field is specified when creating a Service which does not need it, creation will fail. This field will be wiped when updating a Service to no longer need it (e.g. changing type from NodePort to ClusterIP). More info: https://kubernetes.io/docs/concepts/services-networking/service/#type-nodeport',
  ),
  port: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'port is the port that will be exposed by this service.',
  ),
  'protocol?': type('string').describe(
    'protocol is the IP protocol for this port. Supports "TCP", "UDP", and "SCTP". Default is TCP.',
  ),
  'targetPort?': IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.describe(
    "targetPort is the number or name of the port to access on the pods targeted by the service. Number must be in the range 1 to 65535. Name must be an IANA_SVC_NAME. If this is a string, it will be looked up as a named port in the target Pod's container ports. If this is not specified, the value of the 'port' field is used (an identity map). This field is ignored for services with clusterIP=None, and should be omitted or set equal to the 'port' field. More info: https://kubernetes.io/docs/concepts/services-networking/service/#defining-a-service",
  ),
}).describe("ServicePort contains information on service's port.")

export type IoK8sApiCoreV1ServicePort = typeof IoK8sApiCoreV1ServicePortSchema.infer

export const IoK8sApiCoreV1SessionAffinityConfigSchema = type({
  'clientIP?': IoK8sApiCoreV1ClientIPConfigSchema.describe(
    'clientIP contains the configurations of Client IP based session affinity.',
  ),
}).describe('SessionAffinityConfig represents the configurations of session affinity.')

export type IoK8sApiCoreV1SessionAffinityConfig =
  typeof IoK8sApiCoreV1SessionAffinityConfigSchema.infer

export const IoK8sApiCoreV1ServiceSpecSchema = type({
  'allocateLoadBalancerNodePorts?': type('boolean').describe(
    'allocateLoadBalancerNodePorts defines if NodePorts will be automatically allocated for services with type LoadBalancer.  Default is "true". It may be set to "false" if the cluster load-balancer does not rely on NodePorts.  If the caller requests specific NodePorts (by specifying a value), those requests will be respected, regardless of this field. This field may only be set for services with type LoadBalancer and will be cleared if the type is changed to any other type.',
  ),
  'clusterIP?': type('string').describe(
    'clusterIP is the IP address of the service and is usually assigned randomly. If an address is specified manually, is in-range (as per system configuration), and is not in use, it will be allocated to the service; otherwise creation of the service will fail. This field may not be changed through updates unless the type field is also being changed to ExternalName (which requires this field to be blank) or the type field is being changed from ExternalName (in which case this field may optionally be specified, as describe above).  Valid values are "None", empty string (""), or a valid IP address. Setting this to "None" makes a "headless service" (no virtual IP), which is useful when direct endpoint connections are preferred and proxying is not required.  Only applies to types ClusterIP, NodePort, and LoadBalancer. If this field is specified when creating a Service of type ExternalName, creation will fail. This field will be wiped when updating a Service to type ExternalName. More info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies',
  ),
  'clusterIPs?': type('string[]').describe(
    'clusterIPs is a list of IP addresses assigned to this service, and are usually assigned randomly.  If an address is specified manually, is in-range (as per system configuration), and is not in use, it will be allocated to the service; otherwise creation of the service will fail. This field may not be changed through updates unless the type field is also being changed to ExternalName (which requires this field to be empty) or the type field is being changed from ExternalName (in which case this field may optionally be specified, as describe above).  Valid values are "None", empty string (""), or a valid IP address.  Setting this to "None" makes a "headless service" (no virtual IP), which is useful when direct endpoint connections are preferred and proxying is not required.  Only applies to types ClusterIP, NodePort, and LoadBalancer. If this field is specified when creating a Service of type ExternalName, creation will fail. This field will be wiped when updating a Service to type ExternalName.  If this field is not specified, it will be initialized from the clusterIP field.  If this field is specified, clients must ensure that clusterIPs[0] and clusterIP have the same value.\n\nThis field may hold a maximum of two entries (dual-stack IPs, in either order). These IPs must correspond to the values of the ipFamilies field. Both clusterIPs and ipFamilies are governed by the ipFamilyPolicy field. More info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies',
  ),
  'externalIPs?': type('string[]').describe(
    'externalIPs is a list of IP addresses for which nodes in the cluster will also accept traffic for this service.  These IPs are not managed by Kubernetes.  The user is responsible for ensuring that traffic arrives at a node with this IP.  A common example is external load-balancers that are not part of the Kubernetes system.',
  ),
  'externalName?': type('string').describe(
    'externalName is the external reference that discovery mechanisms will return as an alias for this service (e.g. a DNS CNAME record). No proxying will be involved.  Must be a lowercase RFC-1123 hostname (https://tools.ietf.org/html/rfc1123) and requires `type` to be "ExternalName".',
  ),
  'externalTrafficPolicy?': type('string').describe(
    'externalTrafficPolicy describes how nodes distribute service traffic they receive on one of the Service\'s "externally-facing" addresses (NodePorts, ExternalIPs, and LoadBalancer IPs). If set to "Local", the proxy will configure the service in a way that assumes that external load balancers will take care of balancing the service traffic between nodes, and so each node will deliver traffic only to the node-local endpoints of the service, without masquerading the client source IP. (Traffic mistakenly sent to a node with no endpoints will be dropped.) The default value, "Cluster", uses the standard behavior of routing to all endpoints evenly (possibly modified by topology and other features). Note that traffic sent to an External IP or LoadBalancer IP from within the cluster will always get "Cluster" semantics, but clients sending to a NodePort from within the cluster may need to take traffic policy into account when picking a node.',
  ),
  'healthCheckNodePort?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'healthCheckNodePort specifies the healthcheck nodePort for the service. This only applies when type is set to LoadBalancer and externalTrafficPolicy is set to Local. If a value is specified, is in-range, and is not in use, it will be used.  If not specified, a value will be automatically allocated.  External systems (e.g. load-balancers) can use this port to determine if a given node holds endpoints for this service or not.  If this field is specified when creating a Service which does not need it, creation will fail. This field will be wiped when updating a Service to no longer need it (e.g. changing type). This field cannot be updated once set.',
  ),
  'internalTrafficPolicy?': type('string').describe(
    'internalTrafficPolicy describes how nodes distribute service traffic they receive on the ClusterIP. If set to "Local", the proxy will assume that pods only want to talk to endpoints of the service on the same node as the pod, dropping the traffic if there are no local endpoints. The default value, "Cluster", uses the standard behavior of routing to all endpoints evenly (possibly modified by topology and other features).',
  ),
  'ipFamilies?': type('string[]').describe(
    'ipFamilies is a list of IP families (e.g. IPv4, IPv6) assigned to this service. This field is usually assigned automatically based on cluster configuration and the ipFamilyPolicy field. If this field is specified manually, the requested family is available in the cluster, and ipFamilyPolicy allows it, it will be used; otherwise creation of the service will fail. This field is conditionally mutable: it allows for adding or removing a secondary IP family, but it does not allow changing the primary IP family of the Service. Valid values are "IPv4" and "IPv6".  This field only applies to Services of types ClusterIP, NodePort, and LoadBalancer, and does apply to "headless" services. This field will be wiped when updating a Service to type ExternalName.\n\nThis field may hold a maximum of two entries (dual-stack families, in either order).  These families must correspond to the values of the clusterIPs field, if specified. Both clusterIPs and ipFamilies are governed by the ipFamilyPolicy field.',
  ),
  'ipFamilyPolicy?': type('string').describe(
    'ipFamilyPolicy represents the dual-stack-ness requested or required by this Service. If there is no value provided, then this field will be set to SingleStack. Services can be "SingleStack" (a single IP family), "PreferDualStack" (two IP families on dual-stack configured clusters or a single IP family on single-stack clusters), or "RequireDualStack" (two IP families on dual-stack configured clusters, otherwise fail). The ipFamilies and clusterIPs fields depend on the value of this field. This field will be wiped when updating a service to type ExternalName.',
  ),
  'loadBalancerClass?': type('string').describe(
    "loadBalancerClass is the class of the load balancer implementation this Service belongs to. If specified, the value of this field must be a label-style identifier, with an optional prefix, e.g. \"internal-vip\" or \"example.com/internal-vip\". Unprefixed names are reserved for end-users. This field can only be set when the Service type is 'LoadBalancer'. If not set, the default load balancer implementation is used, today this is typically done through the cloud provider integration, but should apply for any default implementation. If set, it is assumed that a load balancer implementation is watching for Services with a matching class. Any default load balancer implementation (e.g. cloud providers) should ignore Services that set this field. This field can only be set when creating or updating a Service to type 'LoadBalancer'. Once set, it can not be changed. This field will be wiped when a service is updated to a non 'LoadBalancer' type.",
  ),
  'loadBalancerIP?': type('string').describe(
    'loadBalancerIP only applies to Service Type: LoadBalancer. This feature depends on whether the underlying cloud-provider supports specifying the loadBalancerIP when a load balancer is created. This field will be ignored if the cloud-provider does not support the feature.\n\nDeprecated: This field was under-specified and its meaning varies across implementations. Using it is non-portable and it may not support dual-stack. Users are encouraged to use implementation-specific annotations when available.',
  ),
  'loadBalancerSourceRanges?': type('string[]').describe(
    'loadBalancerSourceRanges If specified and supported by the platform, this will restrict traffic through the cloud-provider load-balancer will be restricted to the specified client IPs. This field will be ignored if the cloud-provider does not support the feature." More info: https://kubernetes.io/docs/tasks/access-application-cluster/create-external-load-balancer/',
  ),
  'ports?': type(IoK8sApiCoreV1ServicePortSchema)
    .array()
    .describe(
      'ports is the list of ports that are exposed by this service. More info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies',
    ),
  'publishNotReadyAddresses?': type('boolean').describe(
    'publishNotReadyAddresses indicates that any agent which deals with endpoints for this Service should disregard any indications of ready/not-ready. The primary use case for setting this field is for a StatefulSet\'s Headless Service to propagate SRV DNS records for its Pods for the purpose of peer discovery. The Kubernetes controllers that generate Endpoints and EndpointSlice resources for Services interpret this to mean that all endpoints are considered "ready" even if the Pods themselves are not. Agents which consume only Kubernetes generated endpoints through the Endpoints or EndpointSlice resources can safely assume this behavior.',
  ),
  'selector?': type({ '[string]': 'string' }).describe(
    'selector routes service traffic to pods with label keys and values matching this selector. If empty or not present, the service is assumed to have an external process managing its endpoints, which Kubernetes will not modify. Only applies to types ClusterIP, NodePort, and LoadBalancer. Ignored if type is ExternalName. More info: https://kubernetes.io/docs/concepts/services-networking/service/',
  ),
  'sessionAffinity?': type('string').describe(
    'sessionAffinity supports "ClientIP" and "None". Used to maintain session affinity. Enable client IP based session affinity. Must be ClientIP or None. Defaults to None. More info: https://kubernetes.io/docs/concepts/services-networking/service/#virtual-ips-and-service-proxies',
  ),
  'sessionAffinityConfig?': IoK8sApiCoreV1SessionAffinityConfigSchema.describe(
    'sessionAffinityConfig contains the configurations of session affinity.',
  ),
  'trafficDistribution?': type('string').describe(
    'trafficDistribution offers a way to express preferences for how traffic is distributed to Service endpoints. Implementations can use this field as a hint, but are not required to guarantee strict adherence. If the field is not set, the implementation will apply its default routing strategy. If set to "PreferClose", implementations should prioritize endpoints that are in the same zone.',
  ),
  'type?': type('string').describe(
    'type determines how the Service is exposed. Defaults to ClusterIP. Valid options are ExternalName, ClusterIP, NodePort, and LoadBalancer. "ClusterIP" allocates a cluster-internal IP address for load-balancing to endpoints. Endpoints are determined by the selector or if that is not specified, by manual construction of an Endpoints object or EndpointSlice objects. If clusterIP is "None", no virtual IP is allocated and the endpoints are published as a set of endpoints rather than a virtual IP. "NodePort" builds on ClusterIP and allocates a port on every node which routes to the same endpoints as the clusterIP. "LoadBalancer" builds on NodePort and creates an external load-balancer (if supported in the current cloud) which routes to the same endpoints as the clusterIP. "ExternalName" aliases this service to the specified externalName. Several other fields do not apply to ExternalName services. More info: https://kubernetes.io/docs/concepts/services-networking/service/#publishing-services-service-types',
  ),
}).describe('ServiceSpec describes the attributes that a user creates on a service.')

export type IoK8sApiCoreV1ServiceSpec = typeof IoK8sApiCoreV1ServiceSpecSchema.infer

export const IoK8sApimachineryPkgApisMetaV1ConditionSchema = type({
  lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed.  If that is not known, then using the time when the API field changed is acceptable.',
  ),
  'message?': type('string').describe(
    'message is a human readable message indicating details about the transition. This may be an empty string.',
  ),
  'observedGeneration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance.',
    ),
  reason: type('string').describe(
    "reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty.",
  ),
  status: type('string').describe('status of the condition, one of True, False, Unknown.'),
  type: type('string').describe('type of condition in CamelCase or in foo.example.com/CamelCase.'),
}).describe('Condition contains details for one aspect of the current state of this API Resource.')

export type IoK8sApimachineryPkgApisMetaV1Condition =
  typeof IoK8sApimachineryPkgApisMetaV1ConditionSchema.infer

export const IoK8sApiCoreV1ServiceStatusSchema = type({
  'conditions?': type(IoK8sApimachineryPkgApisMetaV1ConditionSchema)
    .array()
    .describe('Current service state'),
  'loadBalancer?': IoK8sApiCoreV1LoadBalancerStatusSchema.describe(
    'LoadBalancer contains the current status of the load-balancer, if one is present.',
  ),
}).describe('ServiceStatus represents the current status of a service.')

export type IoK8sApiCoreV1ServiceStatus = typeof IoK8sApiCoreV1ServiceStatusSchema.infer

export const IoK8sApiCoreV1ServiceSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'spec?': IoK8sApiCoreV1ServiceSpecSchema.describe(
    'spec defines the behavior of a service. https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
  'status?': IoK8sApiCoreV1ServiceStatusSchema.describe(
    'status is the most recently observed status of the service. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe(
  'Service is a named abstraction of software service (for example, mysql) consisting of local port (for example 3306) that the proxy listens on, and the selector that determines which pods will answer requests sent through the proxy.',
)

export type IoK8sApiCoreV1Service = typeof IoK8sApiCoreV1ServiceSchema.infer

export const IoK8sApiCoreV1ServiceAccountSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'automountServiceAccountToken?': type('boolean').describe(
    'automountServiceAccountToken indicates whether pods running as this service account should have an API token automatically mounted. Can be overridden at the pod level.',
  ),
  'imagePullSecrets?': type(IoK8sApiCoreV1LocalObjectReferenceSchema)
    .array()
    .describe(
      'imagePullSecrets is a list of references to secrets in the same namespace to use for pulling any images in pods that reference this ServiceAccount. ImagePullSecrets are distinct from Secrets because Secrets can be mounted in the pod, but ImagePullSecrets are only accessed by the kubelet. More info: https://kubernetes.io/docs/concepts/containers/images/#specifying-imagepullsecrets-on-a-pod',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'secrets?': type(IoK8sApiCoreV1ObjectReferenceSchema)
    .array()
    .describe(
      'secrets is a list of the secrets in the same namespace that pods running using this ServiceAccount are allowed to use. Pods are only limited to this list if this service account has a "kubernetes.io/enforce-mountable-secrets" annotation set to "true". The "kubernetes.io/enforce-mountable-secrets" annotation is deprecated since v1.32. Prefer separate namespaces to isolate access to mounted secrets. This field should not be used to find auto-generated service account token secrets for use outside of pods. Instead, tokens can be requested directly using the TokenRequest API, or service account token secrets can be manually created. More info: https://kubernetes.io/docs/concepts/configuration/secret',
    ),
}).describe(
  'ServiceAccount binds together: * a name, understood by users, and perhaps by peripheral systems, for an identity * a principal that can be authenticated and authorized * a set of secrets',
)

export type IoK8sApiCoreV1ServiceAccount = typeof IoK8sApiCoreV1ServiceAccountSchema.infer

export const IoK8sApiCoreV1ServiceAccountListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1ServiceAccountSchema)
    .array()
    .describe(
      'List of ServiceAccounts. More info: https://kubernetes.io/docs/tasks/configure-pod-container/configure-service-account/',
    ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('ServiceAccountList is a list of ServiceAccount objects')

export type IoK8sApiCoreV1ServiceAccountList = typeof IoK8sApiCoreV1ServiceAccountListSchema.infer

export const IoK8sApiCoreV1ServiceListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiCoreV1ServiceSchema).array().describe('List of services'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
}).describe('ServiceList holds a list of services.')

export type IoK8sApiCoreV1ServiceList = typeof IoK8sApiCoreV1ServiceListSchema.infer

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = type({
  'resourceVersion?': type('string').describe('Specifies the target ResourceVersion'),
  'uid?': type('string').describe('Specifies the target UID.'),
}).describe(
  'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
)

export type IoK8sApimachineryPkgApisMetaV1Preconditions =
  typeof IoK8sApimachineryPkgApisMetaV1PreconditionsSchema.infer

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'dryRun?': type('string[]').describe(
    'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
  ),
  'gracePeriodSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
    ),
  'ignoreStoreReadErrorWithClusterBreakingPotential?': type('boolean').describe(
    'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'orphanDependents?': type('boolean').describe(
    'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
  ),
  'preconditions?': IoK8sApimachineryPkgApisMetaV1PreconditionsSchema.describe(
    'Must be fulfilled before a deletion is carried out. If not possible, a 409 Conflict status will be returned.',
  ),
  'propagationPolicy?': type('string').describe(
    "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
  ),
}).describe('DeleteOptions may be provided when deleting an API object.')

export type IoK8sApimachineryPkgApisMetaV1DeleteOptions =
  typeof IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema.infer

export const IoK8sApiPolicyV1EvictionSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'deleteOptions?': IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema.describe(
    'deleteOptions may be provided',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata describes the pod that is being evicted.',
  ),
}).describe(
  'Eviction evicts a pod from its node subject to certain policies and safety constraints. This is a subresource of Pod.  A request to cause such an eviction is created by POSTing to .../pods/<pod name>/evictions.',
)

export type IoK8sApiPolicyV1Eviction = typeof IoK8sApiPolicyV1EvictionSchema.infer

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = type({
  'categories?': type('string[]').describe(
    "categories is a list of the grouped resources this resource belongs to (e.g. 'all')",
  ),
  'group?': type('string').describe(
    'group is the preferred group of the resource.  Empty implies the group of the containing resource list. For subresources, this may have a different value, for example: Scale".',
  ),
  kind: type('string').describe(
    "kind is the kind for the resource (e.g. 'Foo' is the kind for a resource 'foo')",
  ),
  name: type('string').describe('name is the plural name of the resource.'),
  namespaced: type('boolean').describe('namespaced indicates if a resource is namespaced or not.'),
  'shortNames?': type('string[]').describe(
    'shortNames is a list of suggested short names of the resource.',
  ),
  singularName: type('string').describe(
    'singularName is the singular name of the resource.  This allows clients to handle plural and singular opaquely. The singularName is more correct for reporting status on a single item and both singular and plural are allowed from the kubectl CLI interface.',
  ),
  'storageVersionHash?': type('string').describe(
    'The hash value of the storage version, the version this resource is converted to when written to the data store. Value must be treated as opaque by clients. Only equality comparison on the value is valid. This is an alpha feature and may change or be removed in the future. The field is populated by the apiserver only if the StorageVersionHash feature gate is enabled. This field will remain optional even if it graduates.',
  ),
  verbs: type('string[]').describe(
    'verbs is a list of supported kube verbs (this includes get, list, watch, create, update, patch, delete, deletecollection, and proxy)',
  ),
  'version?': type('string').describe(
    'version is the preferred version of the resource.  Empty implies the version of the containing resource list For subresources, this may have a different value, for example: v1 (while inside a v1beta1 version of the core resource\'s group)".',
  ),
}).describe('APIResource specifies the name of a resource and whether it is namespaced.')

export type IoK8sApimachineryPkgApisMetaV1APIResource =
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceSchema.infer

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  groupVersion: type('string').describe(
    'groupVersion is the group and version this APIResourceList is for.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  resources: type(IoK8sApimachineryPkgApisMetaV1APIResourceSchema)
    .array()
    .describe('resources contains the name of the resources and if they are namespaced.'),
}).describe(
  'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
)

export type IoK8sApimachineryPkgApisMetaV1APIResourceList =
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema.infer

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = type({}).describe(
  'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
)

export type IoK8sApimachineryPkgApisMetaV1Patch =
  typeof IoK8sApimachineryPkgApisMetaV1PatchSchema.infer

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = type({
  'field?': type('string').describe(
    'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
  ),
  'message?': type('string').describe(
    'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
  ),
  'reason?': type('string').describe(
    'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
  ),
}).describe(
  'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
)

export type IoK8sApimachineryPkgApisMetaV1StatusCause =
  typeof IoK8sApimachineryPkgApisMetaV1StatusCauseSchema.infer

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = type({
  'causes?': type(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema)
    .array()
    .describe(
      'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
    ),
  'group?': type('string').describe(
    'The group attribute of the resource associated with the status StatusReason.',
  ),
  'kind?': type('string').describe(
    'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'name?': type('string').describe(
    'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
  ),
  'retryAfterSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
  ),
  'uid?': type('string').describe(
    'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
  ),
}).describe(
  'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
)

export type IoK8sApimachineryPkgApisMetaV1StatusDetails =
  typeof IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema.infer

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Suggested HTTP return code for this status, 0 if not set.',
  ),
  'details?': IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema.describe(
    'Extended data associated with the reason.  Each reason may define its own extended details. This field is optional and the data returned is not guaranteed to conform to any schema except that defined by the reason type.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'message?': type('string').describe(
    'A human-readable description of the status of this operation.',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'reason?': type('string').describe(
    'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
  ),
  'status?': type('string').describe(
    'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe("Status is a return value for calls that don't return other objects.")

export type IoK8sApimachineryPkgApisMetaV1Status =
  typeof IoK8sApimachineryPkgApisMetaV1StatusSchema.infer

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = type({}).describe(
  'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
)

export type IoK8sApimachineryPkgRuntimeRawExtension =
  typeof IoK8sApimachineryPkgRuntimeRawExtensionSchema.infer

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = type({
  object: IoK8sApimachineryPkgRuntimeRawExtensionSchema.describe(
    'Object is:\n * If Type is Added or Modified: the new state of the object.\n * If Type is Deleted: the state of the object immediately before deletion.\n * If Type is Error: *Status is recommended; other types may make sense\n   depending on context.',
  ),
  type: 'string',
}).describe('Event represents a single event to a watched resource.')

export type IoK8sApimachineryPkgApisMetaV1WatchEvent =
  typeof IoK8sApimachineryPkgApisMetaV1WatchEventSchema.infer

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}

export const getApiV1IndexHandler = defineHandler({
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1APIResourceListSchema['~standard'] },
})

export const getApiV1ComponentstatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ComponentStatusListSchema['~standard'] },
})

export const getApiV1ComponentstatusesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ComponentStatusSchema['~standard'] },
})

export const getApiV1ConfigmapsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ConfigMapListSchema['~standard'] },
})

export const getApiV1EndpointsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1EndpointsListSchema['~standard'] },
})

export const getApiV1EventsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1EventListSchema['~standard'] },
})

export const getApiV1LimitrangesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1LimitRangeListSchema['~standard'] },
})

export const getApiV1NamespacesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1NamespaceListSchema['~standard'] },
})

export const postApiV1NamespacesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1NamespaceSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceBindingsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'pretty?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1BindingSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceConfigmapsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ConfigMapListSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceConfigmapsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ConfigMapSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceConfigmapsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceConfigmapsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ConfigMapSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceConfigmapsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ConfigMapSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceConfigmapsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceConfigmapsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ConfigMapSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceEndpointsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1EndpointsListSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceEndpointsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1EndpointsSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceEndpointsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceEndpointsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1EndpointsSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceEndpointsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1EndpointsSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceEndpointsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceEndpointsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1EndpointsSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceEventsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1EventListSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceEventsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1EventSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceEventsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceEventsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1EventSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceEventsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1EventSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceEventsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceEventsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1EventSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceLimitrangesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1LimitRangeListSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceLimitrangesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1LimitRangeSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceLimitrangesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceLimitrangesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1LimitRangeSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceLimitrangesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1LimitRangeSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceLimitrangesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceLimitrangesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1LimitRangeSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePersistentvolumeclaimsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeClaimListSchema['~standard'] },
})

export const postApiV1NamespacesNamespacePersistentvolumeclaimsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeClaimSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespacePersistentvolumeclaimsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeClaimSchema['~standard'] },
})

export const putApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeClaimSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeClaimSchema['~standard'] },
})

export const patchApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeClaimSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeClaimSchema['~standard'] },
})

export const putApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeClaimSchema['~standard'] },
})

export const patchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeClaimSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePodsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodListSchema['~standard'] },
})

export const postApiV1NamespacesNamespacePodsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespacePodsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePodsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const putApiV1NamespacesNamespacePodsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespacePodsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const patchApiV1NamespacesNamespacePodsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePodsNameAttachHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'container?': 'string',
      'stderr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stdin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stdout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiV1NamespacesNamespacePodsNameAttachHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'container?': 'string',
      'stderr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stdin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stdout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiV1NamespacesNamespacePodsNameBindingHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'pretty?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1BindingSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePodsNameDynamicHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const putApiV1NamespacesNamespacePodsNameDynamicHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const patchApiV1NamespacesNamespacePodsNameDynamicHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePodsNameEphemeralcontainersHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const putApiV1NamespacesNamespacePodsNameEphemeralcontainersHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const patchApiV1NamespacesNamespacePodsNameEphemeralcontainersHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const postApiV1NamespacesNamespacePodsNameEvictionHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'pretty?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiPolicyV1EvictionSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePodsNameExecHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'command?': 'string',
      'container?': 'string',
      'stderr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stdin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stdout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postApiV1NamespacesNamespacePodsNameExecHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'command?': 'string',
      'container?': 'string',
      'stderr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stdin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stdout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getApiV1NamespacesNamespacePodsNameLogHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'container?': 'string',
      'follow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'insecureSkipTLSVerifyBackend?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'limitBytes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'previous?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sinceSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'stream?': 'string',
      'tailLines?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timestamps?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type('string')['~standard'] },
})

export const getApiV1NamespacesNamespacePodsNamePortforwardHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ports?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postApiV1NamespacesNamespacePodsNamePortforwardHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'ports?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiV1NamespacesNamespacePodsNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const putApiV1NamespacesNamespacePodsNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const postApiV1NamespacesNamespacePodsNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const deleteApiV1NamespacesNamespacePodsNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const optionsApiV1NamespacesNamespacePodsNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const headApiV1NamespacesNamespacePodsNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const patchApiV1NamespacesNamespacePodsNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const getApiV1NamespacesNamespacePodsNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const putApiV1NamespacesNamespacePodsNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const postApiV1NamespacesNamespacePodsNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const deleteApiV1NamespacesNamespacePodsNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const optionsApiV1NamespacesNamespacePodsNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const headApiV1NamespacesNamespacePodsNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const patchApiV1NamespacesNamespacePodsNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const getApiV1NamespacesNamespacePodsNameResizeHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const putApiV1NamespacesNamespacePodsNameResizeHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const patchApiV1NamespacesNamespacePodsNameResizeHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePodsNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const putApiV1NamespacesNamespacePodsNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const patchApiV1NamespacesNamespacePodsNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePodtemplatesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodTemplateListSchema['~standard'] },
})

export const postApiV1NamespacesNamespacePodtemplatesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodTemplateSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespacePodtemplatesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespacePodtemplatesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodTemplateSchema['~standard'] },
})

export const putApiV1NamespacesNamespacePodtemplatesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodTemplateSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespacePodtemplatesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodTemplateSchema['~standard'] },
})

export const patchApiV1NamespacesNamespacePodtemplatesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PodTemplateSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceReplicationcontrollersHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ReplicationControllerListSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceReplicationcontrollersHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ReplicationControllerSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceReplicationcontrollersHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceReplicationcontrollersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ReplicationControllerSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceReplicationcontrollersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ReplicationControllerSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceReplicationcontrollersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceReplicationcontrollersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ReplicationControllerSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceReplicationcontrollersNameScaleHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiAutoscalingV1ScaleSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceReplicationcontrollersNameScaleHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiAutoscalingV1ScaleSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceReplicationcontrollersNameScaleHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiAutoscalingV1ScaleSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceReplicationcontrollersNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ReplicationControllerSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceReplicationcontrollersNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ReplicationControllerSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceReplicationcontrollersNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ReplicationControllerSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceResourcequotasHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ResourceQuotaListSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceResourcequotasHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ResourceQuotaSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceResourcequotasHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceResourcequotasNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ResourceQuotaSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceResourcequotasNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ResourceQuotaSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceResourcequotasNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ResourceQuotaSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceResourcequotasNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ResourceQuotaSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceResourcequotasNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ResourceQuotaSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceResourcequotasNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ResourceQuotaSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceResourcequotasNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ResourceQuotaSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceSecretsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1SecretListSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceSecretsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1SecretSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceSecretsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceSecretsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1SecretSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceSecretsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1SecretSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceSecretsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceSecretsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1SecretSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceServiceaccountsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceAccountListSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceServiceaccountsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceAccountSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceServiceaccountsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceServiceaccountsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ServiceAccountSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceServiceaccountsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceAccountSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceServiceaccountsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceAccountSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceServiceaccountsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ServiceAccountSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceServiceaccountsNameTokenHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'pretty?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiAuthenticationV1TokenRequestSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceServicesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceListSchema['~standard'] },
})

export const postApiV1NamespacesNamespaceServicesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceServicesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceServicesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ServiceSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceServicesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceSchema['~standard'] },
})

export const deleteApiV1NamespacesNamespaceServicesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceServicesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ServiceSchema['~standard'] },
})

export const getApiV1NamespacesNamespaceServicesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const putApiV1NamespacesNamespaceServicesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const postApiV1NamespacesNamespaceServicesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const deleteApiV1NamespacesNamespaceServicesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const optionsApiV1NamespacesNamespaceServicesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const headApiV1NamespacesNamespaceServicesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const patchApiV1NamespacesNamespaceServicesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const getApiV1NamespacesNamespaceServicesNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const putApiV1NamespacesNamespaceServicesNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const postApiV1NamespacesNamespaceServicesNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const deleteApiV1NamespacesNamespaceServicesNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const optionsApiV1NamespacesNamespaceServicesNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const headApiV1NamespacesNamespaceServicesNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const patchApiV1NamespacesNamespaceServicesNameProxyPathHandler = defineHandler({
  param: {
    '~standard': type({ name: 'string', namespace: 'string', path: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const getApiV1NamespacesNamespaceServicesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ServiceSchema['~standard'] },
})

export const putApiV1NamespacesNamespaceServicesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceSchema['~standard'] },
})

export const patchApiV1NamespacesNamespaceServicesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1ServiceSchema['~standard'] },
})

export const getApiV1NamespacesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1NamespaceSchema['~standard'] },
})

export const putApiV1NamespacesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1NamespaceSchema['~standard'] },
})

export const deleteApiV1NamespacesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const patchApiV1NamespacesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1NamespaceSchema['~standard'] },
})

export const putApiV1NamespacesNameFinalizeHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'pretty?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1NamespaceSchema['~standard'] },
})

export const getApiV1NamespacesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1NamespaceSchema['~standard'] },
})

export const putApiV1NamespacesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1NamespaceSchema['~standard'] },
})

export const patchApiV1NamespacesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1NamespaceSchema['~standard'] },
})

export const getApiV1NodesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1NodeListSchema['~standard'] },
})

export const postApiV1NodesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1NodeSchema['~standard'] },
})

export const deleteApiV1NodesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1NodesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1NodeSchema['~standard'] },
})

export const putApiV1NodesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1NodeSchema['~standard'] },
})

export const deleteApiV1NodesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const patchApiV1NodesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1NodeSchema['~standard'] },
})

export const getApiV1NodesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const putApiV1NodesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const postApiV1NodesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const deleteApiV1NodesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const optionsApiV1NodesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const headApiV1NodesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const patchApiV1NodesNameProxyHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const getApiV1NodesNameProxyPathHandler = defineHandler({
  param: { '~standard': type({ name: 'string', path: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const putApiV1NodesNameProxyPathHandler = defineHandler({
  param: { '~standard': type({ name: 'string', path: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const postApiV1NodesNameProxyPathHandler = defineHandler({
  param: { '~standard': type({ name: 'string', path: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const deleteApiV1NodesNameProxyPathHandler = defineHandler({
  param: { '~standard': type({ name: 'string', path: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const optionsApiV1NodesNameProxyPathHandler = defineHandler({
  param: { '~standard': type({ name: 'string', path: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const headApiV1NodesNameProxyPathHandler = defineHandler({
  param: { '~standard': type({ name: 'string', path: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const patchApiV1NodesNameProxyPathHandler = defineHandler({
  param: { '~standard': type({ name: 'string', path: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const getApiV1NodesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1NodeSchema['~standard'] },
})

export const putApiV1NodesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1NodeSchema['~standard'] },
})

export const patchApiV1NodesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1NodeSchema['~standard'] },
})

export const getApiV1PersistentvolumeclaimsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeClaimListSchema['~standard'] },
})

export const getApiV1PersistentvolumesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeListSchema['~standard'] },
})

export const postApiV1PersistentvolumesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeSchema['~standard'] },
})

export const deleteApiV1PersistentvolumesHandler = defineHandler({
  query: {
    '~standard': type({
      'pretty?': 'string',
      'continue?': 'string',
      'dryRun?': 'string',
      'fieldSelector?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
})

export const getApiV1PersistentvolumesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeSchema['~standard'] },
})

export const putApiV1PersistentvolumesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeSchema['~standard'] },
})

export const deleteApiV1PersistentvolumesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'propagationPolicy?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeSchema['~standard'] },
})

export const patchApiV1PersistentvolumesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeSchema['~standard'] },
})

export const getApiV1PersistentvolumesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeSchema['~standard'] },
})

export const putApiV1PersistentvolumesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeSchema['~standard'] },
})

export const patchApiV1PersistentvolumesNameStatusHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
  response: { '~standard': IoK8sApiCoreV1PersistentVolumeSchema['~standard'] },
})

export const getApiV1PodsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodListSchema['~standard'] },
})

export const getApiV1PodtemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1PodTemplateListSchema['~standard'] },
})

export const getApiV1ReplicationcontrollersHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ReplicationControllerListSchema['~standard'] },
})

export const getApiV1ResourcequotasHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ResourceQuotaListSchema['~standard'] },
})

export const getApiV1SecretsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1SecretListSchema['~standard'] },
})

export const getApiV1ServiceaccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceAccountListSchema['~standard'] },
})

export const getApiV1ServicesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiCoreV1ServiceListSchema['~standard'] },
})

export const getApiV1WatchConfigmapsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchEndpointsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchLimitrangesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceConfigmapsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceConfigmapsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceEndpointsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceEndpointsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceEventsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceEventsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceLimitrangesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceLimitrangesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespacePersistentvolumeclaimsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespacePodsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespacePodsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespacePodtemplatesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespacePodtemplatesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceReplicationcontrollersHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceReplicationcontrollersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceResourcequotasHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceResourcequotasNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceSecretsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceSecretsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceServiceaccountsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceServiceaccountsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceServicesHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNamespaceServicesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNamespacesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNodesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchNodesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchPersistentvolumeclaimsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchPersistentvolumesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchPersistentvolumesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchPodsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchPodtemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchReplicationcontrollersHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchResourcequotasHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchSecretsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchServiceaccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApiV1WatchServicesHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})
