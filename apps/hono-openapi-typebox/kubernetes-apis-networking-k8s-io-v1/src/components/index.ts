import { Type, type Static } from 'typebox'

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

export const IoK8sApiNetworkingV1ServiceBackendPortSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name is the name of the port on the Service. This is a mutually exclusive setting with "Number".',
      }),
    ),
    number: Type.Optional(
      Type.Integer({
        description:
          'number is the numerical port number (e.g. 80) on the Service. This is a mutually exclusive setting with "Name".',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.ServiceBackendPort',
    description: 'ServiceBackendPort is the service port being referenced.',
  },
)

export type IoK8sApiNetworkingV1ServiceBackendPort = Static<
  typeof IoK8sApiNetworkingV1ServiceBackendPortSchema
>

export const IoK8sApiNetworkingV1IngressServiceBackendSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name is the referenced service. The service must exist in the same namespace as the Ingress object.',
        default: '',
      }),
    ),
    port: Type.Optional(
      Type.Intersect([IoK8sApiNetworkingV1ServiceBackendPortSchema], {
        default: {},
        description:
          'port of the referenced service. A port name or port number is required for a IngressServiceBackend.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressServiceBackend',
    description: 'IngressServiceBackend references a Kubernetes Service as a Backend.',
  },
)

export type IoK8sApiNetworkingV1IngressServiceBackend = Static<
  typeof IoK8sApiNetworkingV1IngressServiceBackendSchema
>

export const IoK8sApiNetworkingV1IngressBackendSchema = Type.Object(
  {
    resource: Type.Optional(IoK8sApiCoreV1TypedLocalObjectReferenceSchema),
    service: Type.Optional(IoK8sApiNetworkingV1IngressServiceBackendSchema),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressBackend',
    description: 'IngressBackend describes all endpoints for a given service and port.',
  },
)

export type IoK8sApiNetworkingV1IngressBackend = Static<
  typeof IoK8sApiNetworkingV1IngressBackendSchema
>

export const IoK8sApiNetworkingV1HTTPIngressPathSchema = Type.Object(
  {
    backend: Type.Optional(
      Type.Intersect([IoK8sApiNetworkingV1IngressBackendSchema], {
        default: {},
        description:
          'backend defines the referenced service endpoint to which the traffic will be forwarded to.',
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'path is matched against the path of an incoming request. Currently it can contain characters disallowed from the conventional "path" part of a URL as defined by RFC 3986. Paths must begin with a \'/\' and must be present when using PathType with value "Exact" or "Prefix".',
      }),
    ),
    pathType: Type.String({
      description:
        "pathType determines the interpretation of the path matching. PathType can be one of the following values: * Exact: Matches the URL path exactly. * Prefix: Matches based on a URL path prefix split by '/'. Matching is\n  done on a path element by element basis. A path element refers is the\n  list of labels in the path split by the '/' separator. A request is a\n  match for path p if every p is an element-wise prefix of p of the\n  request path. Note that if the last element of the path is a substring\n  of the last element in request path, it is not a match (e.g. /foo/bar\n  matches /foo/bar/baz, but does not match /foo/barbaz).\n* ImplementationSpecific: Interpretation of the Path matching is up to\n  the IngressClass. Implementations can treat this as a separate PathType\n  or treat it identically to Prefix or Exact path types.\nImplementations are required to support all path types.",
    }),
  },
  {
    ref: 'io.k8s.api.networking.v1.HTTPIngressPath',
    description:
      'HTTPIngressPath associates a path with a backend. Incoming urls matching the path are forwarded to the backend.',
  },
)

export type IoK8sApiNetworkingV1HTTPIngressPath = Static<
  typeof IoK8sApiNetworkingV1HTTPIngressPathSchema
>

export const IoK8sApiNetworkingV1HTTPIngressRuleValueSchema = Type.Object(
  {
    paths: Type.Array(IoK8sApiNetworkingV1HTTPIngressPathSchema, {
      description: 'paths is a collection of paths that map requests to backends.',
    }),
  },
  {
    ref: 'io.k8s.api.networking.v1.HTTPIngressRuleValue',
    description:
      "HTTPIngressRuleValue is a list of http selectors pointing to backends. In the example: http://<host>/<path>?<searchpart> -> backend where where parts of the url correspond to RFC 3986, this resource will be used to match against everything after the last '/' and before the first '?' or '#'.",
  },
)

export type IoK8sApiNetworkingV1HTTPIngressRuleValue = Static<
  typeof IoK8sApiNetworkingV1HTTPIngressRuleValueSchema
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

export const IoK8sApiNetworkingV1ParentReferenceSchema = Type.Object(
  {
    group: Type.Optional(
      Type.String({ description: 'group is the group of the object being referenced.' }),
    ),
    name: Type.String({ description: 'name is the name of the object being referenced.' }),
    namespace: Type.Optional(
      Type.String({ description: 'namespace is the namespace of the object being referenced.' }),
    ),
    resource: Type.String({
      description: 'resource is the resource of the object being referenced.',
    }),
  },
  {
    ref: 'io.k8s.api.networking.v1.ParentReference',
    description: 'ParentReference describes a reference to a parent object.',
  },
)

export type IoK8sApiNetworkingV1ParentReference = Static<
  typeof IoK8sApiNetworkingV1ParentReferenceSchema
>

export const IoK8sApiNetworkingV1IPAddressSpecSchema = Type.Object(
  { parentRef: IoK8sApiNetworkingV1ParentReferenceSchema },
  {
    ref: 'io.k8s.api.networking.v1.IPAddressSpec',
    description: 'IPAddressSpec describe the attributes in an IP Address.',
  },
)

export type IoK8sApiNetworkingV1IPAddressSpec = Static<
  typeof IoK8sApiNetworkingV1IPAddressSpecSchema
>

export const IoK8sApiNetworkingV1IPAddressSchema = Type.Object(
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
      Type.Intersect([IoK8sApiNetworkingV1IPAddressSpecSchema], {
        default: {},
        description:
          'spec is the desired state of the IPAddress. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IPAddress',
    description:
      'IPAddress represents a single IP of a single IP Family. The object is designed to be used by APIs that operate on IP addresses. The object is used by the Service core API for allocation of IP addresses. An IP address can be represented in different formats, to guarantee the uniqueness of the IP, the name of the object is the IP address in canonical format, four decimal digits separated by dots suppressing leading zeros for IPv4 and the representation defined by RFC 5952 for IPv6. Valid: 192.168.1.5 or 2001:db8::1 or 2001:db8:aaaa:bbbb:cccc:dddd:eeee:1 Invalid: 10.01.2.3 or 2001:db8:0:0:0::1',
  },
)

export type IoK8sApiNetworkingV1IPAddress = Static<typeof IoK8sApiNetworkingV1IPAddressSchema>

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

export const IoK8sApiNetworkingV1IPAddressListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiNetworkingV1IPAddressSchema, {
      description: 'items is the list of IPAddresses.',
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
          "Standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IPAddressList',
    description: 'IPAddressList contains a list of IPAddress.',
  },
)

export type IoK8sApiNetworkingV1IPAddressList = Static<
  typeof IoK8sApiNetworkingV1IPAddressListSchema
>

export const IoK8sApiNetworkingV1IPBlockSchema = Type.Object(
  {
    cidr: Type.Optional(
      Type.String({
        description:
          'cidr is a string representing the IPBlock Valid examples are "192.168.1.0/24" or "2001:db8::/64"',
        default: '',
      }),
    ),
    except: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'except is a slice of CIDRs that should not be included within an IPBlock Valid examples are "192.168.1.0/24" or "2001:db8::/64" Except values will be rejected if they are outside the cidr range',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IPBlock',
    description:
      'IPBlock describes a particular CIDR (Ex. "192.168.1.0/24","2001:db8::/64") that is allowed to the pods matched by a NetworkPolicySpec\'s podSelector. The except entry describes CIDRs that should not be included within this rule.',
  },
)

export type IoK8sApiNetworkingV1IPBlock = Static<typeof IoK8sApiNetworkingV1IPBlockSchema>

export const IoK8sApiNetworkingV1IngressRuleSchema = Type.Object(
  {
    host: Type.Optional(
      Type.String({
        description:
          'host is the fully qualified domain name of a network host, as defined by RFC 3986. Note the following deviations from the "host" part of the URI as defined in RFC 3986: 1. IPs are not allowed. Currently an IngressRuleValue can only apply to\n   the IP in the Spec of the parent Ingress.\n2. The `:` delimiter is not respected because ports are not allowed.\n\t  Currently the port of an Ingress is implicitly :80 for http and\n\t  :443 for https.\nBoth these may change in the future. Incoming requests are matched against the host before the IngressRuleValue. If the host is unspecified, the Ingress routes all traffic based on the specified IngressRuleValue.\n\nhost can be "precise" which is a domain name without the terminating dot of a network host (e.g. "foo.bar.com") or "wildcard", which is a domain name prefixed with a single wildcard label (e.g. "*.foo.com"). The wildcard character \'*\' must appear by itself as the first DNS label and matches only a single label. You cannot have a wildcard label by itself (e.g. Host == "*"). Requests will be matched against the Host field in the following way: 1. If host is precise, the request matches this rule if the http host header is equal to Host. 2. If host is a wildcard, then the request matches this rule if the http host header is to equal to the suffix (removing the first label) of the wildcard rule.',
      }),
    ),
    http: Type.Optional(IoK8sApiNetworkingV1HTTPIngressRuleValueSchema),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressRule',
    description:
      'IngressRule represents the rules mapping the paths under a specified host to the related backend services. Incoming requests are first evaluated for a host match, then routed to the backend associated with the matching IngressRuleValue.',
  },
)

export type IoK8sApiNetworkingV1IngressRule = Static<typeof IoK8sApiNetworkingV1IngressRuleSchema>

export const IoK8sApiNetworkingV1IngressTLSSchema = Type.Object(
  {
    hosts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'hosts is a list of hosts included in the TLS certificate. The values in this list must match the name/s used in the tlsSecret. Defaults to the wildcard host setting for the loadbalancer controller fulfilling this Ingress, if left unspecified.',
      }),
    ),
    secretName: Type.Optional(
      Type.String({
        description:
          'secretName is the name of the secret used to terminate TLS traffic on port 443. Field is left optional to allow TLS routing based on SNI hostname alone. If the SNI host in a listener conflicts with the "Host" header field used by an IngressRule, the SNI host is used for termination and value of the "Host" header is used for routing.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressTLS',
    description: 'IngressTLS describes the transport layer security associated with an ingress.',
  },
)

export type IoK8sApiNetworkingV1IngressTLS = Static<typeof IoK8sApiNetworkingV1IngressTLSSchema>

export const IoK8sApiNetworkingV1IngressSpecSchema = Type.Object(
  {
    defaultBackend: Type.Optional(IoK8sApiNetworkingV1IngressBackendSchema),
    ingressClassName: Type.Optional(
      Type.String({
        description:
          'ingressClassName is the name of an IngressClass cluster resource. Ingress controller implementations use this field to know whether they should be serving this Ingress resource, by a transitive connection (controller -> IngressClass -> Ingress resource). Although the `kubernetes.io/ingress.class` annotation (simple constant name) was never formally defined, it was widely supported by Ingress controllers to create a direct binding between Ingress controller and Ingress resources. Newly created Ingress resources should prefer using the field. However, even though the annotation is officially deprecated, for backwards compatibility reasons, ingress controllers should still honor that annotation if present.',
      }),
    ),
    rules: Type.Optional(
      Type.Array(IoK8sApiNetworkingV1IngressRuleSchema, {
        description:
          'rules is a list of host rules used to configure the Ingress. If unspecified, or no rule matches, all traffic is sent to the default backend.',
      }),
    ),
    tls: Type.Optional(
      Type.Array(IoK8sApiNetworkingV1IngressTLSSchema, {
        description:
          'tls represents the TLS configuration. Currently the Ingress only supports a single TLS port, 443. If multiple members of this list specify different hosts, they will be multiplexed on the same port according to the hostname specified through the SNI TLS extension, if the ingress controller fulfilling the ingress supports SNI.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressSpec',
    description: 'IngressSpec describes the Ingress the user wishes to exist.',
  },
)

export type IoK8sApiNetworkingV1IngressSpec = Static<typeof IoK8sApiNetworkingV1IngressSpecSchema>

export const IoK8sApiNetworkingV1IngressPortStatusSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({
        description:
          'error is to record the problem with the service port The format of the error shall comply with the following rules: - built-in error values shall be specified in this file and those shall use\n  CamelCase names\n- cloud provider specific error values must have names that comply with the\n  format foo.example.com/CamelCase.',
      }),
    ),
    port: Type.Optional(
      Type.Integer({ description: 'port is the port number of the ingress port.', default: 0 }),
    ),
    protocol: Type.Optional(
      Type.String({
        description:
          'protocol is the protocol of the ingress port. The supported values are: "TCP", "UDP", "SCTP"',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressPortStatus',
    description: 'IngressPortStatus represents the error condition of a service port',
  },
)

export type IoK8sApiNetworkingV1IngressPortStatus = Static<
  typeof IoK8sApiNetworkingV1IngressPortStatusSchema
>

export const IoK8sApiNetworkingV1IngressLoadBalancerIngressSchema = Type.Object(
  {
    hostname: Type.Optional(
      Type.String({
        description: 'hostname is set for load-balancer ingress points that are DNS based.',
      }),
    ),
    ip: Type.Optional(
      Type.String({ description: 'ip is set for load-balancer ingress points that are IP based.' }),
    ),
    ports: Type.Optional(
      Type.Array(IoK8sApiNetworkingV1IngressPortStatusSchema, {
        description: 'ports provides information about the ports exposed by this LoadBalancer.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressLoadBalancerIngress',
    description:
      'IngressLoadBalancerIngress represents the status of a load-balancer ingress point.',
  },
)

export type IoK8sApiNetworkingV1IngressLoadBalancerIngress = Static<
  typeof IoK8sApiNetworkingV1IngressLoadBalancerIngressSchema
>

export const IoK8sApiNetworkingV1IngressLoadBalancerStatusSchema = Type.Object(
  {
    ingress: Type.Optional(
      Type.Array(IoK8sApiNetworkingV1IngressLoadBalancerIngressSchema, {
        description: 'ingress is a list containing ingress points for the load-balancer.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressLoadBalancerStatus',
    description: 'IngressLoadBalancerStatus represents the status of a load-balancer.',
  },
)

export type IoK8sApiNetworkingV1IngressLoadBalancerStatus = Static<
  typeof IoK8sApiNetworkingV1IngressLoadBalancerStatusSchema
>

export const IoK8sApiNetworkingV1IngressStatusSchema = Type.Object(
  {
    loadBalancer: Type.Optional(
      Type.Intersect([IoK8sApiNetworkingV1IngressLoadBalancerStatusSchema], {
        default: {},
        description: 'loadBalancer contains the current status of the load-balancer.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressStatus',
    description: 'IngressStatus describe the current state of the Ingress.',
  },
)

export type IoK8sApiNetworkingV1IngressStatus = Static<
  typeof IoK8sApiNetworkingV1IngressStatusSchema
>

export const IoK8sApiNetworkingV1IngressSchema = Type.Object(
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
      Type.Intersect([IoK8sApiNetworkingV1IngressSpecSchema], {
        default: {},
        description:
          'spec is the desired state of the Ingress. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiNetworkingV1IngressStatusSchema], {
        default: {},
        description:
          'status is the current state of the Ingress. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.Ingress',
    description:
      'Ingress is a collection of rules that allow inbound connections to reach the endpoints defined by a backend. An Ingress can be configured to give services externally-reachable urls, load balance traffic, terminate SSL, offer name based virtual hosting etc.',
  },
)

export type IoK8sApiNetworkingV1Ingress = Static<typeof IoK8sApiNetworkingV1IngressSchema>

export const IoK8sApiNetworkingV1IngressClassParametersReferenceSchema = Type.Object(
  {
    apiGroup: Type.Optional(
      Type.String({
        description:
          'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
      }),
    ),
    kind: Type.Optional(
      Type.String({ description: 'kind is the type of resource being referenced.', default: '' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'name is the name of resource being referenced.', default: '' }),
    ),
    namespace: Type.Optional(
      Type.String({
        description:
          'namespace is the namespace of the resource being referenced. This field is required when scope is set to "Namespace" and must be unset when scope is set to "Cluster".',
      }),
    ),
    scope: Type.Optional(
      Type.String({
        description:
          'scope represents if this refers to a cluster or namespace scoped resource. This may be set to "Cluster" (default) or "Namespace".',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressClassParametersReference',
    description:
      'IngressClassParametersReference identifies an API object. This can be used to specify a cluster or namespace-scoped resource.',
  },
)

export type IoK8sApiNetworkingV1IngressClassParametersReference = Static<
  typeof IoK8sApiNetworkingV1IngressClassParametersReferenceSchema
>

export const IoK8sApiNetworkingV1IngressClassSpecSchema = Type.Object(
  {
    controller: Type.String({
      description:
        'controller refers to the name of the controller that should handle this class. This allows for different "flavors" that are controlled by the same controller. For example, you may have different parameters for the same implementing controller. This should be specified as a domain-prefixed path no more than 250 characters in length, e.g. "acme.io/ingress-controller". This field is immutable.',
    }),
    parameters: Type.Optional(IoK8sApiNetworkingV1IngressClassParametersReferenceSchema),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressClassSpec',
    description: 'IngressClassSpec provides information about the class of an Ingress.',
  },
)

export type IoK8sApiNetworkingV1IngressClassSpec = Static<
  typeof IoK8sApiNetworkingV1IngressClassSpecSchema
>

export const IoK8sApiNetworkingV1IngressClassSchema = Type.Object(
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
      Type.Intersect([IoK8sApiNetworkingV1IngressClassSpecSchema], {
        default: {},
        description:
          'spec is the desired state of the IngressClass. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressClass',
    description:
      'IngressClass represents the class of the Ingress, referenced by the Ingress Spec. The `ingressclass.kubernetes.io/is-default-class` annotation can be used to indicate that an IngressClass should be considered default. When a single IngressClass resource has this annotation set to true, new Ingress resources without a class specified will be assigned this default class.',
  },
)

export type IoK8sApiNetworkingV1IngressClass = Static<typeof IoK8sApiNetworkingV1IngressClassSchema>

export const IoK8sApiNetworkingV1IngressClassListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiNetworkingV1IngressClassSchema, {
      description: 'items is the list of IngressClasses.',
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
    ref: 'io.k8s.api.networking.v1.IngressClassList',
    description: 'IngressClassList is a collection of IngressClasses.',
  },
)

export type IoK8sApiNetworkingV1IngressClassList = Static<
  typeof IoK8sApiNetworkingV1IngressClassListSchema
>

export const IoK8sApiNetworkingV1IngressListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiNetworkingV1IngressSchema, {
      description: 'items is the list of Ingress.',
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
          "Standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.IngressList',
    description: 'IngressList is a collection of Ingress.',
  },
)

export type IoK8sApiNetworkingV1IngressList = Static<typeof IoK8sApiNetworkingV1IngressListSchema>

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

export const IoK8sApiNetworkingV1NetworkPolicyPortSchema = Type.Object(
  {
    endPort: Type.Optional(
      Type.Integer({
        description:
          'endPort indicates that the range of ports from port to endPort if set, inclusive, should be allowed by the policy. This field cannot be defined if the port field is not defined or if the port field is defined as a named (string) port. The endPort must be equal or greater than port.',
      }),
    ),
    port: Type.Optional(IoK8sApimachineryPkgUtilIntstrIntOrStringSchema),
    protocol: Type.Optional(
      Type.String({
        description:
          'protocol represents the protocol (TCP, UDP, or SCTP) which traffic must match. If not specified, this field defaults to TCP.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.NetworkPolicyPort',
    description: 'NetworkPolicyPort describes a port to allow traffic on',
  },
)

export type IoK8sApiNetworkingV1NetworkPolicyPort = Static<
  typeof IoK8sApiNetworkingV1NetworkPolicyPortSchema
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

export const IoK8sApiNetworkingV1NetworkPolicyPeerSchema = Type.Object(
  {
    ipBlock: Type.Optional(IoK8sApiNetworkingV1IPBlockSchema),
    namespaceSelector: Type.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
    podSelector: Type.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
  },
  {
    ref: 'io.k8s.api.networking.v1.NetworkPolicyPeer',
    description:
      'NetworkPolicyPeer describes a peer to allow traffic to/from. Only certain combinations of fields are allowed',
  },
)

export type IoK8sApiNetworkingV1NetworkPolicyPeer = Static<
  typeof IoK8sApiNetworkingV1NetworkPolicyPeerSchema
>

export const IoK8sApiNetworkingV1NetworkPolicyEgressRuleSchema = Type.Object(
  {
    ports: Type.Optional(
      Type.Array(IoK8sApiNetworkingV1NetworkPolicyPortSchema, {
        description:
          'ports is a list of destination ports for outgoing traffic. Each item in this list is combined using a logical OR. If this field is empty or missing, this rule matches all ports (traffic not restricted by port). If this field is present and contains at least one item, then this rule allows traffic only if the traffic matches at least one port in the list.',
      }),
    ),
    to: Type.Optional(
      Type.Array(IoK8sApiNetworkingV1NetworkPolicyPeerSchema, {
        description:
          'to is a list of destinations for outgoing traffic of pods selected for this rule. Items in this list are combined using a logical OR operation. If this field is empty or missing, this rule matches all destinations (traffic not restricted by destination). If this field is present and contains at least one item, this rule allows traffic only if the traffic matches at least one item in the to list.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.NetworkPolicyEgressRule',
    description:
      "NetworkPolicyEgressRule describes a particular set of traffic that is allowed out of pods matched by a NetworkPolicySpec's podSelector. The traffic must match both ports and to. This type is beta-level in 1.8",
  },
)

export type IoK8sApiNetworkingV1NetworkPolicyEgressRule = Static<
  typeof IoK8sApiNetworkingV1NetworkPolicyEgressRuleSchema
>

export const IoK8sApiNetworkingV1NetworkPolicyIngressRuleSchema = Type.Object(
  {
    from: Type.Optional(
      Type.Array(IoK8sApiNetworkingV1NetworkPolicyPeerSchema, {
        description:
          'from is a list of sources which should be able to access the pods selected for this rule. Items in this list are combined using a logical OR operation. If this field is empty or missing, this rule matches all sources (traffic not restricted by source). If this field is present and contains at least one item, this rule allows traffic only if the traffic matches at least one item in the from list.',
      }),
    ),
    ports: Type.Optional(
      Type.Array(IoK8sApiNetworkingV1NetworkPolicyPortSchema, {
        description:
          'ports is a list of ports which should be made accessible on the pods selected for this rule. Each item in this list is combined using a logical OR. If this field is empty or missing, this rule matches all ports (traffic not restricted by port). If this field is present and contains at least one item, then this rule allows traffic only if the traffic matches at least one port in the list.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.NetworkPolicyIngressRule',
    description:
      "NetworkPolicyIngressRule describes a particular set of traffic that is allowed to the pods matched by a NetworkPolicySpec's podSelector. The traffic must match both ports and from.",
  },
)

export type IoK8sApiNetworkingV1NetworkPolicyIngressRule = Static<
  typeof IoK8sApiNetworkingV1NetworkPolicyIngressRuleSchema
>

export const IoK8sApiNetworkingV1NetworkPolicySpecSchema = Type.Object(
  {
    egress: Type.Optional(
      Type.Array(IoK8sApiNetworkingV1NetworkPolicyEgressRuleSchema, {
        description:
          'egress is a list of egress rules to be applied to the selected pods. Outgoing traffic is allowed if there are no NetworkPolicies selecting the pod (and cluster policy otherwise allows the traffic), OR if the traffic matches at least one egress rule across all of the NetworkPolicy objects whose podSelector matches the pod. If this field is empty then this NetworkPolicy limits all outgoing traffic (and serves solely to ensure that the pods it selects are isolated by default). This field is beta-level in 1.8',
      }),
    ),
    ingress: Type.Optional(
      Type.Array(IoK8sApiNetworkingV1NetworkPolicyIngressRuleSchema, {
        description:
          "ingress is a list of ingress rules to be applied to the selected pods. Traffic is allowed to a pod if there are no NetworkPolicies selecting the pod (and cluster policy otherwise allows the traffic), OR if the traffic source is the pod's local node, OR if the traffic matches at least one ingress rule across all of the NetworkPolicy objects whose podSelector matches the pod. If this field is empty then this NetworkPolicy does not allow any traffic (and serves solely to ensure that the pods it selects are isolated by default)",
      }),
    ),
    podSelector: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema], {
        default: {},
        description:
          "podSelector selects the pods to which this NetworkPolicy object applies. The array of rules is applied to any pods selected by this field. An empty selector matches all pods in the policy's namespace. Multiple network policies can select the same set of pods. In this case, the ingress rules for each are combined additively. This field is optional. If it is not specified, it defaults to an empty selector.",
      }),
    ),
    policyTypes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'policyTypes is a list of rule types that the NetworkPolicy relates to. Valid options are ["Ingress"], ["Egress"], or ["Ingress", "Egress"]. If this field is not specified, it will default based on the existence of ingress or egress rules; policies that contain an egress section are assumed to affect egress, and all policies (whether or not they contain an ingress section) are assumed to affect ingress. If you want to write an egress-only policy, you must explicitly specify policyTypes [ "Egress" ]. Likewise, if you want to write a policy that specifies that no egress is allowed, you must specify a policyTypes value that include "Egress" (since such a policy would not include an egress section and would otherwise default to just [ "Ingress" ]). This field is beta-level in 1.8',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.NetworkPolicySpec',
    description: 'NetworkPolicySpec provides the specification of a NetworkPolicy',
  },
)

export type IoK8sApiNetworkingV1NetworkPolicySpec = Static<
  typeof IoK8sApiNetworkingV1NetworkPolicySpecSchema
>

export const IoK8sApiNetworkingV1NetworkPolicySchema = Type.Object(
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
      Type.Intersect([IoK8sApiNetworkingV1NetworkPolicySpecSchema], {
        default: {},
        description:
          'spec represents the specification of the desired behavior for this NetworkPolicy.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.NetworkPolicy',
    description: 'NetworkPolicy describes what network traffic is allowed for a set of Pods',
  },
)

export type IoK8sApiNetworkingV1NetworkPolicy = Static<
  typeof IoK8sApiNetworkingV1NetworkPolicySchema
>

export const IoK8sApiNetworkingV1NetworkPolicyListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiNetworkingV1NetworkPolicySchema, {
      description: 'items is a list of schema objects.',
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
          'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.NetworkPolicyList',
    description: 'NetworkPolicyList is a list of NetworkPolicy objects.',
  },
)

export type IoK8sApiNetworkingV1NetworkPolicyList = Static<
  typeof IoK8sApiNetworkingV1NetworkPolicyListSchema
>

export const IoK8sApiNetworkingV1ServiceCIDRSpecSchema = Type.Object(
  {
    cidrs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'cidrs defines the IP blocks in CIDR notation (e.g. "192.168.0.0/24" or "2001:db8::/64") from which to assign service cluster IPs. Max of two CIDRs is allowed, one of each IP family. This field is immutable.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.ServiceCIDRSpec',
    description:
      'ServiceCIDRSpec define the CIDRs the user wants to use for allocating ClusterIPs for Services.',
  },
)

export type IoK8sApiNetworkingV1ServiceCIDRSpec = Static<
  typeof IoK8sApiNetworkingV1ServiceCIDRSpecSchema
>

export const IoK8sApimachineryPkgApisMetaV1ConditionSchema = Type.Object(
  {
    lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema,
    message: Type.Optional(
      Type.String({
        description:
          'message is a human readable message indicating details about the transition. This may be an empty string.',
        default: '',
      }),
    ),
    observedGeneration: Type.Optional(
      Type.Integer({
        description:
          'observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance.',
      }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          "reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty.",
        default: '',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description: 'status of the condition, one of True, False, Unknown.',
        default: '',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'type of condition in CamelCase or in foo.example.com/CamelCase.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Condition',
    description:
      'Condition contains details for one aspect of the current state of this API Resource.',
  },
)

export type IoK8sApimachineryPkgApisMetaV1Condition = Static<
  typeof IoK8sApimachineryPkgApisMetaV1ConditionSchema
>

export const IoK8sApiNetworkingV1ServiceCIDRStatusSchema = Type.Object(
  {
    conditions: Type.Optional(
      Type.Array(IoK8sApimachineryPkgApisMetaV1ConditionSchema, {
        description:
          'conditions holds an array of metav1.Condition that describe the state of the ServiceCIDR. Current service state',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.ServiceCIDRStatus',
    description: 'ServiceCIDRStatus describes the current state of the ServiceCIDR.',
  },
)

export type IoK8sApiNetworkingV1ServiceCIDRStatus = Static<
  typeof IoK8sApiNetworkingV1ServiceCIDRStatusSchema
>

export const IoK8sApiNetworkingV1ServiceCIDRSchema = Type.Object(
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
      Type.Intersect([IoK8sApiNetworkingV1ServiceCIDRSpecSchema], {
        default: {},
        description:
          'spec is the desired state of the ServiceCIDR. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiNetworkingV1ServiceCIDRStatusSchema], {
        default: {},
        description:
          'status represents the current state of the ServiceCIDR. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.ServiceCIDR',
    description:
      'ServiceCIDR defines a range of IP addresses using CIDR format (e.g. 192.168.0.0/24 or 2001:db2::/64). This range is used to allocate ClusterIPs to Service objects.',
  },
)

export type IoK8sApiNetworkingV1ServiceCIDR = Static<typeof IoK8sApiNetworkingV1ServiceCIDRSchema>

export const IoK8sApiNetworkingV1ServiceCIDRListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiNetworkingV1ServiceCIDRSchema, {
      description: 'items is the list of ServiceCIDRs.',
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
          "Standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
      }),
    ),
  },
  {
    ref: 'io.k8s.api.networking.v1.ServiceCIDRList',
    description: 'ServiceCIDRList contains a list of ServiceCIDR objects.',
  },
)

export type IoK8sApiNetworkingV1ServiceCIDRList = Static<
  typeof IoK8sApiNetworkingV1ServiceCIDRListSchema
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
