import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const IoK8sApiCoreV1EventSourceSchema = type({
  'component?': type('string').describe('component from which the event is generated.'),
  'host?': type('string').describe('host name on which the event is generated.'),
}).describe('EventSource contains information for an event.')

export type IoK8sApiCoreV1EventSource = typeof IoK8sApiCoreV1EventSourceSchema.infer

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

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
)

export type IoK8sApimachineryPkgApisMetaV1Time =
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema.infer

export const IoK8sApimachineryPkgApisMetaV1MicroTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('MicroTime is version of Time with microsecond level precision.')

export type IoK8sApimachineryPkgApisMetaV1MicroTime =
  typeof IoK8sApimachineryPkgApisMetaV1MicroTimeSchema.infer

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

export const IoK8sApiEventsV1EventSeriesSchema = type({
  count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'count is the number of occurrences in this series up to the last heartbeat time.',
  ),
  lastObservedTime: IoK8sApimachineryPkgApisMetaV1MicroTimeSchema.describe(
    'lastObservedTime is the time when last Event from the series was seen before last heartbeat.',
  ),
}).describe(
  'EventSeries contain information on series of events, i.e. thing that was/is happening continuously for some time. How often to update the EventSeries is up to the event reporters. The default event reporter in "k8s.io/client-go/tools/events/event_broadcaster.go" shows how this struct is updated on heartbeats and can guide customized reporter implementations.',
)

export type IoK8sApiEventsV1EventSeries = typeof IoK8sApiEventsV1EventSeriesSchema.infer

export const IoK8sApiEventsV1EventSchema = type({
  action: type('string').describe(
    'action is what action was taken/failed regarding to the regarding object. It is machine-readable. This field cannot be empty for new Events and it can have at most 128 characters.',
  ),
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'deprecatedCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'deprecatedCount is the deprecated field assuring backward compatibility with core.v1 Event type.',
  ),
  'deprecatedFirstTimestamp?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'deprecatedFirstTimestamp is the deprecated field assuring backward compatibility with core.v1 Event type.',
  ),
  'deprecatedLastTimestamp?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'deprecatedLastTimestamp is the deprecated field assuring backward compatibility with core.v1 Event type.',
  ),
  'deprecatedSource?': IoK8sApiCoreV1EventSourceSchema.describe(
    'deprecatedSource is the deprecated field assuring backward compatibility with core.v1 Event type.',
  ),
  eventTime: IoK8sApimachineryPkgApisMetaV1MicroTimeSchema.describe(
    'eventTime is the time when this Event was first observed. It is required.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  ),
  'note?': type('string').describe(
    'note is a human-readable description of the status of this operation. Maximal length of the note is 1kB, but libraries should be prepared to handle values up to 64kB.',
  ),
  reason: type('string').describe(
    'reason is why the action was taken. It is human-readable. This field cannot be empty for new Events and it can have at most 128 characters.',
  ),
  'regarding?': IoK8sApiCoreV1ObjectReferenceSchema.describe(
    "regarding contains the object this Event is about. In most cases it's an Object reporting controller implements, e.g. ReplicaSetController implements ReplicaSets and this event is emitted because it acts on some changes in a ReplicaSet object.",
  ),
  'related?': IoK8sApiCoreV1ObjectReferenceSchema.describe(
    'related is the optional secondary object for more complex actions. E.g. when regarding object triggers a creation or deletion of related object.',
  ),
  reportingController: type('string').describe(
    'reportingController is the name of the controller that emitted this Event, e.g. `kubernetes.io/kubelet`. This field cannot be empty for new Events.',
  ),
  reportingInstance: type('string').describe(
    'reportingInstance is the ID of the controller instance, e.g. `kubelet-xyzf`. This field cannot be empty for new Events and it can have at most 128 characters.',
  ),
  'series?': IoK8sApiEventsV1EventSeriesSchema.describe(
    "series is data about the Event series this event represents or nil if it's a singleton Event.",
  ),
  type: type('string').describe(
    'type is the type of this event (Normal, Warning), new types could be added in the future. It is machine-readable. This field cannot be empty for new Events.',
  ),
}).describe(
  'Event is a report of an event somewhere in the cluster. It generally denotes some state change in the system. Events have a limited retention time and triggers and messages may evolve with time.  Event consumers should not rely on the timing of an event with a given Reason reflecting a consistent underlying trigger, or the continued existence of events with that Reason.  Events should be treated as informative, best-effort, supplemental data.',
)

export type IoK8sApiEventsV1Event = typeof IoK8sApiEventsV1EventSchema.infer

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

export const IoK8sApiEventsV1EventListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiEventsV1EventSchema).array().describe('items is a list of schema objects.'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'metadata is the standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
}).describe('EventList is a list of Event objects.')

export type IoK8sApiEventsV1EventList = typeof IoK8sApiEventsV1EventListSchema.infer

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

export const getApisEventsK8sIoV1IndexHandler = defineHandler({
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1APIResourceListSchema['~standard'] },
})

export const getApisEventsK8sIoV1EventsHandler = defineHandler({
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
  response: { '~standard': IoK8sApiEventsV1EventListSchema['~standard'] },
})

export const getApisEventsK8sIoV1NamespacesNamespaceEventsHandler = defineHandler({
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
  response: { '~standard': IoK8sApiEventsV1EventListSchema['~standard'] },
})

export const postApisEventsK8sIoV1NamespacesNamespaceEventsHandler = defineHandler({
  param: { '~standard': type({ namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiEventsV1EventSchema['~standard'] },
})

export const deleteApisEventsK8sIoV1NamespacesNamespaceEventsHandler = defineHandler({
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

export const getApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
  response: { '~standard': IoK8sApiEventsV1EventSchema['~standard'] },
})

export const putApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'pretty?': 'string',
      'dryRun?': 'string',
      'fieldManager?': 'string',
      'fieldValidation?': 'string',
    })['~standard'],
  },
  response: { '~standard': IoK8sApiEventsV1EventSchema['~standard'] },
})

export const deleteApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler = defineHandler({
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

export const patchApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler = defineHandler({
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
  response: { '~standard': IoK8sApiEventsV1EventSchema['~standard'] },
})

export const getApisEventsK8sIoV1WatchEventsHandler = defineHandler({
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

export const getApisEventsK8sIoV1WatchNamespacesNamespaceEventsHandler = defineHandler({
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

export const getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameHandler = defineHandler({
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
