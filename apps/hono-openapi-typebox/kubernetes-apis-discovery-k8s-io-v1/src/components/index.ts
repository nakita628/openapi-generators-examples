import { Type, type Static } from 'typebox'

export const IoK8sApiCoreV1ObjectReferenceSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({ description: 'apiVersion is API version of the referent.' }),
    ),
    fieldPath: Type.Optional(
      Type.String({
        description:
          'fieldPath if referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description:
          'kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/',
      }),
    ),
    resourceVersion: Type.Optional(
      Type.String({
        description:
          'resourceVersion is the specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'uid of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.core.v1.ObjectReference',
    description:
      'ObjectReference contains enough information to let you inspect or modify the referred object.',
  },
)

export type IoK8sApiCoreV1ObjectReference = Static<typeof IoK8sApiCoreV1ObjectReferenceSchema>

export const IoK8sApiDiscoveryV1EndpointConditionsSchema = Type.Object(
  {
    ready: Type.Optional(
      Type.Boolean({
        description:
          'ready indicates that this endpoint is ready to receive traffic, according to whatever system is managing the endpoint. A nil value should be interpreted as "true". In general, an endpoint should be marked ready if it is serving and not terminating, though this can be overridden in some cases, such as when the associated Service has set the publishNotReadyAddresses flag.',
      }),
    ),
    serving: Type.Optional(
      Type.Boolean({
        description:
          'serving indicates that this endpoint is able to receive traffic, according to whatever system is managing the endpoint. For endpoints backed by pods, the EndpointSlice controller will mark the endpoint as serving if the pod\'s Ready condition is True. A nil value should be interpreted as "true".',
      }),
    ),
    terminating: Type.Optional(
      Type.Boolean({
        description:
          'terminating indicates that this endpoint is terminating. A nil value should be interpreted as "false".',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.discovery.v1.EndpointConditions',
    description: 'EndpointConditions represents the current condition of an endpoint.',
  },
)

export type IoK8sApiDiscoveryV1EndpointConditions = Static<
  typeof IoK8sApiDiscoveryV1EndpointConditionsSchema
>

export const IoK8sApiDiscoveryV1ForNodeSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'name represents the name of the node.', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.discovery.v1.ForNode',
    description: 'ForNode provides information about which nodes should consume this endpoint.',
  },
)

export type IoK8sApiDiscoveryV1ForNode = Static<typeof IoK8sApiDiscoveryV1ForNodeSchema>

export const IoK8sApiDiscoveryV1ForZoneSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'name represents the name of the zone.', default: '' }),
    ),
  },
  {
    ref: 'io.k8s.api.discovery.v1.ForZone',
    description: 'ForZone provides information about which zones should consume this endpoint.',
  },
)

export type IoK8sApiDiscoveryV1ForZone = Static<typeof IoK8sApiDiscoveryV1ForZoneSchema>

export const IoK8sApiDiscoveryV1EndpointHintsSchema = Type.Object(
  {
    forNodes: Type.Optional(
      Type.Array(IoK8sApiDiscoveryV1ForNodeSchema, {
        description:
          'forNodes indicates the node(s) this endpoint should be consumed by when using topology aware routing. May contain a maximum of 8 entries.',
      }),
    ),
    forZones: Type.Optional(
      Type.Array(IoK8sApiDiscoveryV1ForZoneSchema, {
        description:
          'forZones indicates the zone(s) this endpoint should be consumed by when using topology aware routing. May contain a maximum of 8 entries.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.discovery.v1.EndpointHints',
    description: 'EndpointHints provides hints describing how an endpoint should be consumed.',
  },
)

export type IoK8sApiDiscoveryV1EndpointHints = Static<typeof IoK8sApiDiscoveryV1EndpointHintsSchema>

export const IoK8sApiDiscoveryV1EndpointSchema = Type.Object(
  {
    addresses: Type.Array(Type.String(), {
      description:
        'addresses of this endpoint. For EndpointSlices of addressType "IPv4" or "IPv6", the values are IP addresses in canonical form. The syntax and semantics of other addressType values are not defined. This must contain at least one address but no more than 100. EndpointSlices generated by the EndpointSlice controller will always have exactly 1 address. No semantics are defined for additional addresses beyond the first, and kube-proxy does not look at them.',
    }),
    conditions: Type.Optional(
      Type.Intersect([IoK8sApiDiscoveryV1EndpointConditionsSchema], {
        default: {},
        description: 'conditions contains information about the current status of the endpoint.',
      }),
    ),
    deprecatedTopology: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'deprecatedTopology contains topology information part of the v1beta1 API. This field is deprecated, and will be removed when the v1beta1 API is removed (no sooner than kubernetes v1.24).  While this field can hold values, it is not writable through the v1 API, and any attempts to write to it will be silently ignored. Topology information can be found in the zone and nodeName fields instead.',
      }),
    ),
    hints: Type.Optional(IoK8sApiDiscoveryV1EndpointHintsSchema),
    hostname: Type.Optional(
      Type.String({
        description:
          'hostname of this endpoint. This field may be used by consumers of endpoints to distinguish endpoints from each other (e.g. in DNS names). Multiple endpoints which use the same hostname should be considered fungible (e.g. multiple A values in DNS). Must be lowercase and pass DNS Label (RFC 1123) validation.',
      }),
    ),
    nodeName: Type.Optional(
      Type.String({
        description:
          'nodeName represents the name of the Node hosting this endpoint. This can be used to determine endpoints local to a Node.',
      }),
    ),
    targetRef: Type.Optional(IoK8sApiCoreV1ObjectReferenceSchema),
    zone: Type.Optional(
      Type.String({ description: 'zone is the name of the Zone this endpoint exists in.' }),
    ),
  },
  {
    ref: 'io.k8s.api.discovery.v1.Endpoint',
    description: 'Endpoint represents a single logical "backend" implementing a service.',
  },
)

export type IoK8sApiDiscoveryV1Endpoint = Static<typeof IoK8sApiDiscoveryV1EndpointSchema>

export const IoK8sApiDiscoveryV1EndpointPortSchema = Type.Object(
  {
    appProtocol: Type.Optional(
      Type.String({
        description:
          "The application protocol for this port. This is used as a hint for implementations to offer richer behavior for protocols that they understand. This field follows standard Kubernetes label syntax. Valid values are either:\n\n* Un-prefixed protocol names - reserved for IANA standard service names (as per RFC-6335 and https://www.iana.org/assignments/service-names).\n\n* Kubernetes-defined prefixed names:\n  * 'kubernetes.io/h2c' - HTTP/2 prior knowledge over cleartext as described in https://www.rfc-editor.org/rfc/rfc9113.html#name-starting-http-2-with-prior-\n  * 'kubernetes.io/ws'  - WebSocket over cleartext as described in https://www.rfc-editor.org/rfc/rfc6455\n  * 'kubernetes.io/wss' - WebSocket over TLS as described in https://www.rfc-editor.org/rfc/rfc6455\n\n* Other protocols should use implementation-defined prefixed names such as mycompany.com/my-custom-protocol.",
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "name represents the name of this port. All ports in an EndpointSlice must have a unique name. If the EndpointSlice is derived from a Kubernetes service, this corresponds to the Service.ports[].name. Name must either be an empty string or pass DNS_LABEL validation: * must be no more than 63 characters long. * must consist of lower case alphanumeric characters or '-'. * must start and end with an alphanumeric character. Default is empty string.",
      }),
    ),
    port: Type.Optional(
      Type.Integer({
        description:
          "port represents the port number of the endpoint. If the EndpointSlice is derived from a Kubernetes service, this must be set to the service's target port. EndpointSlices used for other purposes may have a nil port.",
      }),
    ),
    protocol: Type.Optional(
      Type.String({
        description:
          'protocol represents the IP protocol for this port. Must be UDP, TCP, or SCTP. Default is TCP.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.discovery.v1.EndpointPort',
    description: 'EndpointPort represents a Port used by an EndpointSlice',
  },
)

export type IoK8sApiDiscoveryV1EndpointPort = Static<typeof IoK8sApiDiscoveryV1EndpointPortSchema>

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

export const IoK8sApiDiscoveryV1EndpointSliceSchema = Type.Object(
  {
    addressType: Type.Optional(
      Type.String({
        description:
          'addressType specifies the type of address carried by this EndpointSlice. All addresses in this slice must be the same type. This field is immutable after creation. The following address types are currently supported: * IPv4: Represents an IPv4 Address. * IPv6: Represents an IPv6 Address. * FQDN: Represents a Fully Qualified Domain Name. (Deprecated) The EndpointSlice controller only generates, and kube-proxy only processes, slices of addressType "IPv4" and "IPv6". No semantics are defined for the "FQDN" type.',
        default: '',
      }),
    ),
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    endpoints: Type.Optional(
      Type.Array(IoK8sApiDiscoveryV1EndpointSchema, {
        description:
          'endpoints is a list of unique endpoints in this slice. Each slice may include a maximum of 1000 endpoints.',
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
        description: "Standard object's metadata.",
      }),
    ),
    ports: Type.Optional(
      Type.Array(IoK8sApiDiscoveryV1EndpointPortSchema, {
        description:
          'ports specifies the list of network ports exposed by each endpoint in this slice. Each port must have a unique name. Each slice may include a maximum of 100 ports. Services always have at least 1 port, so EndpointSlices generated by the EndpointSlice controller will likewise always have at least 1 port. EndpointSlices used for other purposes may have an empty ports list.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.discovery.v1.EndpointSlice',
    description:
      "EndpointSlice represents a set of service endpoints. Most EndpointSlices are created by the EndpointSlice controller to represent the Pods selected by Service objects. For a given service there may be multiple EndpointSlice objects which must be joined to produce the full set of endpoints; you can find all of the slices for a given service by listing EndpointSlices in the service's namespace whose `kubernetes.io/service-name` label contains the service's name.",
  },
)

export type IoK8sApiDiscoveryV1EndpointSlice = Static<typeof IoK8sApiDiscoveryV1EndpointSliceSchema>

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

export const IoK8sApiDiscoveryV1EndpointSliceListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiDiscoveryV1EndpointSliceSchema, {
      description: 'items is the list of endpoint slices',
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
        description: 'Standard list metadata.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.discovery.v1.EndpointSliceList',
    description: 'EndpointSliceList represents a list of endpoint slices',
  },
)

export type IoK8sApiDiscoveryV1EndpointSliceList = Static<
  typeof IoK8sApiDiscoveryV1EndpointSliceListSchema
>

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
