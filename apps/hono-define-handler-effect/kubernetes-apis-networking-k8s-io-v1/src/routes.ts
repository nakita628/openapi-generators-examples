import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IoK8sApiCoreV1TypedLocalObjectReferenceSchema = Schema.Struct({
  apiGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'kind is the type of resource being referenced',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'name is the name of resource being referenced',
  }),
}).annotate({
  description:
    'TypedLocalObjectReference contains enough information to let you locate the typed referenced object inside the same namespace.',
})

export type IoK8sApiCoreV1TypedLocalObjectReference = Schema.Schema.Type<
  typeof IoK8sApiCoreV1TypedLocalObjectReferenceSchema
>

export const IoK8sApiNetworkingV1ServiceBackendPortSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'name is the name of the port on the Service. This is a mutually exclusive setting with "Number".',
    }),
  ),
  number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'number is the numerical port number (e.g. 80) on the Service. This is a mutually exclusive setting with "Name".',
    }),
  ),
}).annotate({ description: 'ServiceBackendPort is the service port being referenced.' })

export type IoK8sApiNetworkingV1ServiceBackendPort = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1ServiceBackendPortSchema
>

export const IoK8sApiNetworkingV1IngressServiceBackendSchema = Schema.Struct({
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'name is the referenced service. The service must exist in the same namespace as the Ingress object.',
  }),
  port: IoK8sApiNetworkingV1ServiceBackendPortSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'port of the referenced service. A port name or port number is required for a IngressServiceBackend.',
  }),
}).annotate({ description: 'IngressServiceBackend references a Kubernetes Service as a Backend.' })

export type IoK8sApiNetworkingV1IngressServiceBackend = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressServiceBackendSchema
>

export const IoK8sApiNetworkingV1IngressBackendSchema = Schema.Struct({
  resource: Schema.optionalKey(
    IoK8sApiCoreV1TypedLocalObjectReferenceSchema.annotate({
      description:
        'resource is an ObjectRef to another Kubernetes resource in the namespace of the Ingress object. If resource is specified, a service.Name and service.Port must not be specified. This is a mutually exclusive setting with "Service".',
    }),
  ),
  service: Schema.optionalKey(
    IoK8sApiNetworkingV1IngressServiceBackendSchema.annotate({
      description:
        'service references a service as a backend. This is a mutually exclusive setting with "Resource".',
    }),
  ),
}).annotate({ description: 'IngressBackend describes all endpoints for a given service and port.' })

export type IoK8sApiNetworkingV1IngressBackend = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressBackendSchema
>

export const IoK8sApiNetworkingV1HTTPIngressPathSchema = Schema.Struct({
  backend: IoK8sApiNetworkingV1IngressBackendSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'backend defines the referenced service endpoint to which the traffic will be forwarded to.',
  }),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'path is matched against the path of an incoming request. Currently it can contain characters disallowed from the conventional "path" part of a URL as defined by RFC 3986. Paths must begin with a \'/\' and must be present when using PathType with value "Exact" or "Prefix".',
    }),
  ),
  pathType: Schema.String.annotate({
    description:
      "pathType determines the interpretation of the path matching. PathType can be one of the following values: * Exact: Matches the URL path exactly. * Prefix: Matches based on a URL path prefix split by '/'. Matching is\n  done on a path element by element basis. A path element refers is the\n  list of labels in the path split by the '/' separator. A request is a\n  match for path p if every p is an element-wise prefix of p of the\n  request path. Note that if the last element of the path is a substring\n  of the last element in request path, it is not a match (e.g. /foo/bar\n  matches /foo/bar/baz, but does not match /foo/barbaz).\n* ImplementationSpecific: Interpretation of the Path matching is up to\n  the IngressClass. Implementations can treat this as a separate PathType\n  or treat it identically to Prefix or Exact path types.\nImplementations are required to support all path types.",
  }),
}).annotate({
  description:
    'HTTPIngressPath associates a path with a backend. Incoming urls matching the path are forwarded to the backend.',
})

export type IoK8sApiNetworkingV1HTTPIngressPath = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1HTTPIngressPathSchema
>

export const IoK8sApiNetworkingV1HTTPIngressRuleValueSchema = Schema.Struct({
  paths: Schema.Array(IoK8sApiNetworkingV1HTTPIngressPathSchema).annotate({
    description: 'paths is a collection of paths that map requests to backends.',
  }),
}).annotate({
  description:
    "HTTPIngressRuleValue is a list of http selectors pointing to backends. In the example: http://<host>/<path>?<searchpart> -> backend where where parts of the url correspond to RFC 3986, this resource will be used to match against everything after the last '/' and before the first '?' or '#'.",
})

export type IoK8sApiNetworkingV1HTTPIngressRuleValue = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1HTTPIngressRuleValueSchema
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

export const IoK8sApiNetworkingV1ParentReferenceSchema = Schema.Struct({
  group: Schema.optionalKey(
    Schema.String.annotate({ description: 'group is the group of the object being referenced.' }),
  ),
  name: Schema.String.annotate({ description: 'name is the name of the object being referenced.' }),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'namespace is the namespace of the object being referenced.',
    }),
  ),
  resource: Schema.String.annotate({
    description: 'resource is the resource of the object being referenced.',
  }),
}).annotate({ description: 'ParentReference describes a reference to a parent object.' })

export type IoK8sApiNetworkingV1ParentReference = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1ParentReferenceSchema
>

export const IoK8sApiNetworkingV1IPAddressSpecSchema = Schema.Struct({
  parentRef: IoK8sApiNetworkingV1ParentReferenceSchema.annotate({
    description:
      'parentRef references the resource that an IPAddress is attached to. An IPAddress must reference a parent object.',
  }),
}).annotate({ description: 'IPAddressSpec describe the attributes in an IP Address.' })

export type IoK8sApiNetworkingV1IPAddressSpec = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IPAddressSpecSchema
>

export const IoK8sApiNetworkingV1IPAddressSchema = Schema.Struct({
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
  ).annotate({
    description:
      'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  }),
  spec: IoK8sApiNetworkingV1IPAddressSpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec is the desired state of the IPAddress. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  }),
}).annotate({
  description:
    'IPAddress represents a single IP of a single IP Family. The object is designed to be used by APIs that operate on IP addresses. The object is used by the Service core API for allocation of IP addresses. An IP address can be represented in different formats, to guarantee the uniqueness of the IP, the name of the object is the IP address in canonical format, four decimal digits separated by dots suppressing leading zeros for IPv4 and the representation defined by RFC 5952 for IPv6. Valid: 192.168.1.5 or 2001:db8::1 or 2001:db8:aaaa:bbbb:cccc:dddd:eeee:1 Invalid: 10.01.2.3 or 2001:db8:0:0:0::1',
})

export type IoK8sApiNetworkingV1IPAddress = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IPAddressSchema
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

export const IoK8sApiNetworkingV1IPAddressListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiNetworkingV1IPAddressSchema).annotate({
    description: 'items is the list of IPAddresses.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      "Standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  }),
}).annotate({ description: 'IPAddressList contains a list of IPAddress.' })

export type IoK8sApiNetworkingV1IPAddressList = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IPAddressListSchema
>

export const IoK8sApiNetworkingV1IPBlockSchema = Schema.Struct({
  cidr: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'cidr is a string representing the IPBlock Valid examples are "192.168.1.0/24" or "2001:db8::/64"',
  }),
  except: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'except is a slice of CIDRs that should not be included within an IPBlock Valid examples are "192.168.1.0/24" or "2001:db8::/64" Except values will be rejected if they are outside the cidr range',
    }),
  ),
}).annotate({
  description:
    'IPBlock describes a particular CIDR (Ex. "192.168.1.0/24","2001:db8::/64") that is allowed to the pods matched by a NetworkPolicySpec\'s podSelector. The except entry describes CIDRs that should not be included within this rule.',
})

export type IoK8sApiNetworkingV1IPBlock = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IPBlockSchema
>

export const IoK8sApiNetworkingV1IngressRuleSchema = Schema.Struct({
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'host is the fully qualified domain name of a network host, as defined by RFC 3986. Note the following deviations from the "host" part of the URI as defined in RFC 3986: 1. IPs are not allowed. Currently an IngressRuleValue can only apply to\n   the IP in the Spec of the parent Ingress.\n2. The `:` delimiter is not respected because ports are not allowed.\n\t  Currently the port of an Ingress is implicitly :80 for http and\n\t  :443 for https.\nBoth these may change in the future. Incoming requests are matched against the host before the IngressRuleValue. If the host is unspecified, the Ingress routes all traffic based on the specified IngressRuleValue.\n\nhost can be "precise" which is a domain name without the terminating dot of a network host (e.g. "foo.bar.com") or "wildcard", which is a domain name prefixed with a single wildcard label (e.g. "*.foo.com"). The wildcard character \'*\' must appear by itself as the first DNS label and matches only a single label. You cannot have a wildcard label by itself (e.g. Host == "*"). Requests will be matched against the Host field in the following way: 1. If host is precise, the request matches this rule if the http host header is equal to Host. 2. If host is a wildcard, then the request matches this rule if the http host header is to equal to the suffix (removing the first label) of the wildcard rule.',
    }),
  ),
  http: Schema.optionalKey(
    IoK8sApiNetworkingV1HTTPIngressRuleValueSchema.annotate({
      description: 'http is a HTTP IngressRuleValue, which contains a list of http selectors',
    }),
  ),
}).annotate({
  description:
    'IngressRule represents the rules mapping the paths under a specified host to the related backend services. Incoming requests are first evaluated for a host match, then routed to the backend associated with the matching IngressRuleValue.',
})

export type IoK8sApiNetworkingV1IngressRule = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressRuleSchema
>

export const IoK8sApiNetworkingV1IngressTLSSchema = Schema.Struct({
  hosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'hosts is a list of hosts included in the TLS certificate. The values in this list must match the name/s used in the tlsSecret. Defaults to the wildcard host setting for the loadbalancer controller fulfilling this Ingress, if left unspecified.',
    }),
  ),
  secretName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'secretName is the name of the secret used to terminate TLS traffic on port 443. Field is left optional to allow TLS routing based on SNI hostname alone. If the SNI host in a listener conflicts with the "Host" header field used by an IngressRule, the SNI host is used for termination and value of the "Host" header is used for routing.',
    }),
  ),
}).annotate({
  description: 'IngressTLS describes the transport layer security associated with an ingress.',
})

export type IoK8sApiNetworkingV1IngressTLS = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressTLSSchema
>

export const IoK8sApiNetworkingV1IngressSpecSchema = Schema.Struct({
  defaultBackend: Schema.optionalKey(
    IoK8sApiNetworkingV1IngressBackendSchema.annotate({
      description:
        "defaultBackend is the backend that should handle requests that don't match any rule. If Rules are not specified, DefaultBackend must be specified. If DefaultBackend is not set, the handling of requests that do not match any of the rules will be up to the Ingress controller.",
    }),
  ),
  ingressClassName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ingressClassName is the name of an IngressClass cluster resource. Ingress controller implementations use this field to know whether they should be serving this Ingress resource, by a transitive connection (controller -> IngressClass -> Ingress resource). Although the `kubernetes.io/ingress.class` annotation (simple constant name) was never formally defined, it was widely supported by Ingress controllers to create a direct binding between Ingress controller and Ingress resources. Newly created Ingress resources should prefer using the field. However, even though the annotation is officially deprecated, for backwards compatibility reasons, ingress controllers should still honor that annotation if present.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(IoK8sApiNetworkingV1IngressRuleSchema).annotate({
      description:
        'rules is a list of host rules used to configure the Ingress. If unspecified, or no rule matches, all traffic is sent to the default backend.',
    }),
  ),
  tls: Schema.optionalKey(
    Schema.Array(IoK8sApiNetworkingV1IngressTLSSchema).annotate({
      description:
        'tls represents the TLS configuration. Currently the Ingress only supports a single TLS port, 443. If multiple members of this list specify different hosts, they will be multiplexed on the same port according to the hostname specified through the SNI TLS extension, if the ingress controller fulfilling the ingress supports SNI.',
    }),
  ),
}).annotate({ description: 'IngressSpec describes the Ingress the user wishes to exist.' })

export type IoK8sApiNetworkingV1IngressSpec = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressSpecSchema
>

export const IoK8sApiNetworkingV1IngressPortStatusSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'error is to record the problem with the service port The format of the error shall comply with the following rules: - built-in error values shall be specified in this file and those shall use\n  CamelCase names\n- cloud provider specific error values must have names that comply with the\n  format foo.example.com/CamelCase.',
    }),
  ),
  port: Schema.Number.check(Schema.isInt32())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'port is the port number of the ingress port.' }),
  protocol: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'protocol is the protocol of the ingress port. The supported values are: "TCP", "UDP", "SCTP"',
  }),
}).annotate({ description: 'IngressPortStatus represents the error condition of a service port' })

export type IoK8sApiNetworkingV1IngressPortStatus = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressPortStatusSchema
>

export const IoK8sApiNetworkingV1IngressLoadBalancerIngressSchema = Schema.Struct({
  hostname: Schema.optionalKey(
    Schema.String.annotate({
      description: 'hostname is set for load-balancer ingress points that are DNS based.',
    }),
  ),
  ip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ip is set for load-balancer ingress points that are IP based.',
    }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(IoK8sApiNetworkingV1IngressPortStatusSchema).annotate({
      description: 'ports provides information about the ports exposed by this LoadBalancer.',
    }),
  ),
}).annotate({
  description: 'IngressLoadBalancerIngress represents the status of a load-balancer ingress point.',
})

export type IoK8sApiNetworkingV1IngressLoadBalancerIngress = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressLoadBalancerIngressSchema
>

export const IoK8sApiNetworkingV1IngressLoadBalancerStatusSchema = Schema.Struct({
  ingress: Schema.optionalKey(
    Schema.Array(IoK8sApiNetworkingV1IngressLoadBalancerIngressSchema).annotate({
      description: 'ingress is a list containing ingress points for the load-balancer.',
    }),
  ),
}).annotate({ description: 'IngressLoadBalancerStatus represents the status of a load-balancer.' })

export type IoK8sApiNetworkingV1IngressLoadBalancerStatus = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressLoadBalancerStatusSchema
>

export const IoK8sApiNetworkingV1IngressStatusSchema = Schema.Struct({
  loadBalancer: IoK8sApiNetworkingV1IngressLoadBalancerStatusSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'loadBalancer contains the current status of the load-balancer.' }),
}).annotate({ description: 'IngressStatus describe the current state of the Ingress.' })

export type IoK8sApiNetworkingV1IngressStatus = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressStatusSchema
>

export const IoK8sApiNetworkingV1IngressSchema = Schema.Struct({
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
  ).annotate({
    description:
      'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  }),
  spec: IoK8sApiNetworkingV1IngressSpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec is the desired state of the Ingress. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  }),
  status: IoK8sApiNetworkingV1IngressStatusSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'status is the current state of the Ingress. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  }),
}).annotate({
  description:
    'Ingress is a collection of rules that allow inbound connections to reach the endpoints defined by a backend. An Ingress can be configured to give services externally-reachable urls, load balance traffic, terminate SSL, offer name based virtual hosting etc.',
})

export type IoK8sApiNetworkingV1Ingress = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressSchema
>

export const IoK8sApiNetworkingV1IngressClassParametersReferenceSchema = Schema.Struct({
  apiGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'apiGroup is the group for the resource being referenced. If APIGroup is not specified, the specified Kind must be in the core API group. For any other third-party types, APIGroup is required.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'kind is the type of resource being referenced.',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'name is the name of resource being referenced.',
  }),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'namespace is the namespace of the resource being referenced. This field is required when scope is set to "Namespace" and must be unset when scope is set to "Cluster".',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'scope represents if this refers to a cluster or namespace scoped resource. This may be set to "Cluster" (default) or "Namespace".',
    }),
  ),
}).annotate({
  description:
    'IngressClassParametersReference identifies an API object. This can be used to specify a cluster or namespace-scoped resource.',
})

export type IoK8sApiNetworkingV1IngressClassParametersReference = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressClassParametersReferenceSchema
>

export const IoK8sApiNetworkingV1IngressClassSpecSchema = Schema.Struct({
  controller: Schema.String.annotate({
    description:
      'controller refers to the name of the controller that should handle this class. This allows for different "flavors" that are controlled by the same controller. For example, you may have different parameters for the same implementing controller. This should be specified as a domain-prefixed path no more than 250 characters in length, e.g. "acme.io/ingress-controller". This field is immutable.',
  }),
  parameters: Schema.optionalKey(
    IoK8sApiNetworkingV1IngressClassParametersReferenceSchema.annotate({
      description:
        'parameters is a link to a custom resource containing additional configuration for the controller. This is optional if the controller does not require extra parameters.',
    }),
  ),
}).annotate({ description: 'IngressClassSpec provides information about the class of an Ingress.' })

export type IoK8sApiNetworkingV1IngressClassSpec = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressClassSpecSchema
>

export const IoK8sApiNetworkingV1IngressClassSchema = Schema.Struct({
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
  ).annotate({
    description:
      'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  }),
  spec: IoK8sApiNetworkingV1IngressClassSpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec is the desired state of the IngressClass. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  }),
}).annotate({
  description:
    'IngressClass represents the class of the Ingress, referenced by the Ingress Spec. The `ingressclass.kubernetes.io/is-default-class` annotation can be used to indicate that an IngressClass should be considered default. When a single IngressClass resource has this annotation set to true, new Ingress resources without a class specified will be assigned this default class.',
})

export type IoK8sApiNetworkingV1IngressClass = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressClassSchema
>

export const IoK8sApiNetworkingV1IngressClassListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiNetworkingV1IngressClassSchema).annotate({
    description: 'items is the list of IngressClasses.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'Standard list metadata.' }),
}).annotate({ description: 'IngressClassList is a collection of IngressClasses.' })

export type IoK8sApiNetworkingV1IngressClassList = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressClassListSchema
>

export const IoK8sApiNetworkingV1IngressListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiNetworkingV1IngressSchema).annotate({
    description: 'items is the list of Ingress.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      "Standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  }),
}).annotate({ description: 'IngressList is a collection of Ingress.' })

export type IoK8sApiNetworkingV1IngressList = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1IngressListSchema
>

export const IoK8sApimachineryPkgUtilIntstrIntOrStringSchema = Schema.Union([
  Schema.Number.check(Schema.isInt()),
  Schema.String,
]).annotate({
  description:
    'IntOrString is a type that can hold an int32 or a string.  When used in JSON or YAML marshalling and unmarshalling, it produces or consumes the inner type.  This allows you to have, for example, a JSON field that can accept a name or number.',
})

export type IoK8sApimachineryPkgUtilIntstrIntOrString = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgUtilIntstrIntOrStringSchema
>

export const IoK8sApiNetworkingV1NetworkPolicyPortSchema = Schema.Struct({
  endPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'endPort indicates that the range of ports from port to endPort if set, inclusive, should be allowed by the policy. This field cannot be defined if the port field is not defined or if the port field is defined as a named (string) port. The endPort must be equal or greater than port.',
    }),
  ),
  port: Schema.optionalKey(
    IoK8sApimachineryPkgUtilIntstrIntOrStringSchema.annotate({
      description:
        'port represents the port on the given protocol. This can either be a numerical or named port on a pod. If this field is not provided, this matches all port names and numbers. If present, only traffic on the specified protocol AND port will be matched.',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'protocol represents the protocol (TCP, UDP, or SCTP) which traffic must match. If not specified, this field defaults to TCP.',
    }),
  ),
}).annotate({ description: 'NetworkPolicyPort describes a port to allow traffic on' })

export type IoK8sApiNetworkingV1NetworkPolicyPort = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1NetworkPolicyPortSchema
>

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

export const IoK8sApiNetworkingV1NetworkPolicyPeerSchema = Schema.Struct({
  ipBlock: Schema.optionalKey(
    IoK8sApiNetworkingV1IPBlockSchema.annotate({
      description:
        'ipBlock defines policy on a particular IPBlock. If this field is set then neither of the other fields can be.',
    }),
  ),
  namespaceSelector: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.annotate({
      description:
        'namespaceSelector selects namespaces using cluster-scoped labels. This field follows standard label selector semantics; if present but empty, it selects all namespaces.\n\nIf podSelector is also set, then the NetworkPolicyPeer as a whole selects the pods matching podSelector in the namespaces selected by namespaceSelector. Otherwise it selects all pods in the namespaces selected by namespaceSelector.',
    }),
  ),
  podSelector: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.annotate({
      description:
        "podSelector is a label selector which selects pods. This field follows standard label selector semantics; if present but empty, it selects all pods.\n\nIf namespaceSelector is also set, then the NetworkPolicyPeer as a whole selects the pods matching podSelector in the Namespaces selected by NamespaceSelector. Otherwise it selects the pods matching podSelector in the policy's own namespace.",
    }),
  ),
}).annotate({
  description:
    'NetworkPolicyPeer describes a peer to allow traffic to/from. Only certain combinations of fields are allowed',
})

export type IoK8sApiNetworkingV1NetworkPolicyPeer = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1NetworkPolicyPeerSchema
>

export const IoK8sApiNetworkingV1NetworkPolicyEgressRuleSchema = Schema.Struct({
  ports: Schema.optionalKey(
    Schema.Array(IoK8sApiNetworkingV1NetworkPolicyPortSchema).annotate({
      description:
        'ports is a list of destination ports for outgoing traffic. Each item in this list is combined using a logical OR. If this field is empty or missing, this rule matches all ports (traffic not restricted by port). If this field is present and contains at least one item, then this rule allows traffic only if the traffic matches at least one port in the list.',
    }),
  ),
  to: Schema.optionalKey(
    Schema.Array(IoK8sApiNetworkingV1NetworkPolicyPeerSchema).annotate({
      description:
        'to is a list of destinations for outgoing traffic of pods selected for this rule. Items in this list are combined using a logical OR operation. If this field is empty or missing, this rule matches all destinations (traffic not restricted by destination). If this field is present and contains at least one item, this rule allows traffic only if the traffic matches at least one item in the to list.',
    }),
  ),
}).annotate({
  description:
    "NetworkPolicyEgressRule describes a particular set of traffic that is allowed out of pods matched by a NetworkPolicySpec's podSelector. The traffic must match both ports and to. This type is beta-level in 1.8",
})

export type IoK8sApiNetworkingV1NetworkPolicyEgressRule = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1NetworkPolicyEgressRuleSchema
>

export const IoK8sApiNetworkingV1NetworkPolicyIngressRuleSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.Array(IoK8sApiNetworkingV1NetworkPolicyPeerSchema).annotate({
      description:
        'from is a list of sources which should be able to access the pods selected for this rule. Items in this list are combined using a logical OR operation. If this field is empty or missing, this rule matches all sources (traffic not restricted by source). If this field is present and contains at least one item, this rule allows traffic only if the traffic matches at least one item in the from list.',
    }),
  ),
  ports: Schema.optionalKey(
    Schema.Array(IoK8sApiNetworkingV1NetworkPolicyPortSchema).annotate({
      description:
        'ports is a list of ports which should be made accessible on the pods selected for this rule. Each item in this list is combined using a logical OR. If this field is empty or missing, this rule matches all ports (traffic not restricted by port). If this field is present and contains at least one item, then this rule allows traffic only if the traffic matches at least one port in the list.',
    }),
  ),
}).annotate({
  description:
    "NetworkPolicyIngressRule describes a particular set of traffic that is allowed to the pods matched by a NetworkPolicySpec's podSelector. The traffic must match both ports and from.",
})

export type IoK8sApiNetworkingV1NetworkPolicyIngressRule = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1NetworkPolicyIngressRuleSchema
>

export const IoK8sApiNetworkingV1NetworkPolicySpecSchema = Schema.Struct({
  egress: Schema.optionalKey(
    Schema.Array(IoK8sApiNetworkingV1NetworkPolicyEgressRuleSchema).annotate({
      description:
        'egress is a list of egress rules to be applied to the selected pods. Outgoing traffic is allowed if there are no NetworkPolicies selecting the pod (and cluster policy otherwise allows the traffic), OR if the traffic matches at least one egress rule across all of the NetworkPolicy objects whose podSelector matches the pod. If this field is empty then this NetworkPolicy limits all outgoing traffic (and serves solely to ensure that the pods it selects are isolated by default). This field is beta-level in 1.8',
    }),
  ),
  ingress: Schema.optionalKey(
    Schema.Array(IoK8sApiNetworkingV1NetworkPolicyIngressRuleSchema).annotate({
      description:
        "ingress is a list of ingress rules to be applied to the selected pods. Traffic is allowed to a pod if there are no NetworkPolicies selecting the pod (and cluster policy otherwise allows the traffic), OR if the traffic source is the pod's local node, OR if the traffic matches at least one ingress rule across all of the NetworkPolicy objects whose podSelector matches the pod. If this field is empty then this NetworkPolicy does not allow any traffic (and serves solely to ensure that the pods it selects are isolated by default)",
    }),
  ),
  podSelector: IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      "podSelector selects the pods to which this NetworkPolicy object applies. The array of rules is applied to any pods selected by this field. An empty selector matches all pods in the policy's namespace. Multiple network policies can select the same set of pods. In this case, the ingress rules for each are combined additively. This field is optional. If it is not specified, it defaults to an empty selector.",
  }),
  policyTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'policyTypes is a list of rule types that the NetworkPolicy relates to. Valid options are ["Ingress"], ["Egress"], or ["Ingress", "Egress"]. If this field is not specified, it will default based on the existence of ingress or egress rules; policies that contain an egress section are assumed to affect egress, and all policies (whether or not they contain an ingress section) are assumed to affect ingress. If you want to write an egress-only policy, you must explicitly specify policyTypes [ "Egress" ]. Likewise, if you want to write a policy that specifies that no egress is allowed, you must specify a policyTypes value that include "Egress" (since such a policy would not include an egress section and would otherwise default to just [ "Ingress" ]). This field is beta-level in 1.8',
    }),
  ),
}).annotate({ description: 'NetworkPolicySpec provides the specification of a NetworkPolicy' })

export type IoK8sApiNetworkingV1NetworkPolicySpec = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1NetworkPolicySpecSchema
>

export const IoK8sApiNetworkingV1NetworkPolicySchema = Schema.Struct({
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
  ).annotate({
    description:
      'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  }),
  spec: IoK8sApiNetworkingV1NetworkPolicySpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec represents the specification of the desired behavior for this NetworkPolicy.',
  }),
}).annotate({
  description: 'NetworkPolicy describes what network traffic is allowed for a set of Pods',
})

export type IoK8sApiNetworkingV1NetworkPolicy = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1NetworkPolicySchema
>

export const IoK8sApiNetworkingV1NetworkPolicyListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiNetworkingV1NetworkPolicySchema).annotate({
    description: 'items is a list of schema objects.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  }),
}).annotate({ description: 'NetworkPolicyList is a list of NetworkPolicy objects.' })

export type IoK8sApiNetworkingV1NetworkPolicyList = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1NetworkPolicyListSchema
>

export const IoK8sApiNetworkingV1ServiceCIDRSpecSchema = Schema.Struct({
  cidrs: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'cidrs defines the IP blocks in CIDR notation (e.g. "192.168.0.0/24" or "2001:db8::/64") from which to assign service cluster IPs. Max of two CIDRs is allowed, one of each IP family. This field is immutable.',
    }),
  ),
}).annotate({
  description:
    'ServiceCIDRSpec define the CIDRs the user wants to use for allocating ClusterIPs for Services.',
})

export type IoK8sApiNetworkingV1ServiceCIDRSpec = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1ServiceCIDRSpecSchema
>

export const IoK8sApimachineryPkgApisMetaV1ConditionSchema = Schema.Struct({
  lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.annotate({
    description:
      'lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed.  If that is not known, then using the time when the API field changed is acceptable.',
  }),
  message: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'message is a human readable message indicating details about the transition. This may be an empty string.',
  }),
  observedGeneration: Schema.optionalKey(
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
          'observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance.',
      }),
  ),
  reason: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      "reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty.",
  }),
  status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'status of the condition, one of True, False, Unknown.',
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'type of condition in CamelCase or in foo.example.com/CamelCase.',
  }),
}).annotate({
  description:
    'Condition contains details for one aspect of the current state of this API Resource.',
})

export type IoK8sApimachineryPkgApisMetaV1Condition = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1ConditionSchema
>

export const IoK8sApiNetworkingV1ServiceCIDRStatusSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1ConditionSchema).annotate({
      description:
        'conditions holds an array of metav1.Condition that describe the state of the ServiceCIDR. Current service state',
    }),
  ),
}).annotate({ description: 'ServiceCIDRStatus describes the current state of the ServiceCIDR.' })

export type IoK8sApiNetworkingV1ServiceCIDRStatus = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1ServiceCIDRStatusSchema
>

export const IoK8sApiNetworkingV1ServiceCIDRSchema = Schema.Struct({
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
  ).annotate({
    description:
      'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  }),
  spec: IoK8sApiNetworkingV1ServiceCIDRSpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec is the desired state of the ServiceCIDR. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  }),
  status: IoK8sApiNetworkingV1ServiceCIDRStatusSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'status represents the current state of the ServiceCIDR. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  }),
}).annotate({
  description:
    'ServiceCIDR defines a range of IP addresses using CIDR format (e.g. 192.168.0.0/24 or 2001:db2::/64). This range is used to allocate ClusterIPs to Service objects.',
})

export type IoK8sApiNetworkingV1ServiceCIDR = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1ServiceCIDRSchema
>

export const IoK8sApiNetworkingV1ServiceCIDRListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiNetworkingV1ServiceCIDRSchema).annotate({
    description: 'items is the list of ServiceCIDRs.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      "Standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
  }),
}).annotate({ description: 'ServiceCIDRList contains a list of ServiceCIDR objects.' })

export type IoK8sApiNetworkingV1ServiceCIDRList = Schema.Schema.Type<
  typeof IoK8sApiNetworkingV1ServiceCIDRListSchema
>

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

export const getApisNetworkingK8sIoV1IndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
})

export const getApisNetworkingK8sIoV1IngressclassesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressClassListSchema),
})

export const postApisNetworkingK8sIoV1IngressclassesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressClassSchema),
})

export const deleteApisNetworkingK8sIoV1IngressclassesHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1IngressclassesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressClassSchema),
})

export const putApisNetworkingK8sIoV1IngressclassesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressClassSchema),
})

export const deleteApisNetworkingK8sIoV1IngressclassesNameHandler = defineHandler({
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

export const patchApisNetworkingK8sIoV1IngressclassesNameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressClassSchema),
})

export const getApisNetworkingK8sIoV1IngressesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressListSchema),
})

export const getApisNetworkingK8sIoV1IpaddressesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IPAddressListSchema),
})

export const postApisNetworkingK8sIoV1IpaddressesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IPAddressSchema),
})

export const deleteApisNetworkingK8sIoV1IpaddressesHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1IpaddressesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IPAddressSchema),
})

export const putApisNetworkingK8sIoV1IpaddressesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IPAddressSchema),
})

export const deleteApisNetworkingK8sIoV1IpaddressesNameHandler = defineHandler({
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

export const patchApisNetworkingK8sIoV1IpaddressesNameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IPAddressSchema),
})

export const getApisNetworkingK8sIoV1NamespacesNamespaceIngressesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressListSchema),
})

export const postApisNetworkingK8sIoV1NamespacesNamespaceIngressesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressSchema),
})

export const deleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressSchema),
})

export const putApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressSchema),
})

export const deleteApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler = defineHandler({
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

export const patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressSchema),
})

export const getApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressSchema),
})

export const putApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressSchema),
})

export const patchApisNetworkingK8sIoV1NamespacesNamespaceIngressesNameStatusHandler =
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
    response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1IngressSchema),
  })

export const getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1NetworkPolicyListSchema),
})

export const postApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1NetworkPolicySchema),
})

export const deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1NetworkPolicySchema),
})

export const putApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1NetworkPolicySchema),
})

export const deleteApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler =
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

export const patchApisNetworkingK8sIoV1NamespacesNamespaceNetworkpoliciesNameHandler =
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
    response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1NetworkPolicySchema),
  })

export const getApisNetworkingK8sIoV1NetworkpoliciesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1NetworkPolicyListSchema),
})

export const getApisNetworkingK8sIoV1ServicecidrsHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1ServiceCIDRListSchema),
})

export const postApisNetworkingK8sIoV1ServicecidrsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1ServiceCIDRSchema),
})

export const deleteApisNetworkingK8sIoV1ServicecidrsHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1ServicecidrsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1ServiceCIDRSchema),
})

export const putApisNetworkingK8sIoV1ServicecidrsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1ServiceCIDRSchema),
})

export const deleteApisNetworkingK8sIoV1ServicecidrsNameHandler = defineHandler({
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

export const patchApisNetworkingK8sIoV1ServicecidrsNameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1ServiceCIDRSchema),
})

export const getApisNetworkingK8sIoV1ServicecidrsNameStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1ServiceCIDRSchema),
})

export const putApisNetworkingK8sIoV1ServicecidrsNameStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1ServiceCIDRSchema),
})

export const patchApisNetworkingK8sIoV1ServicecidrsNameStatusHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IoK8sApiNetworkingV1ServiceCIDRSchema),
})

export const getApisNetworkingK8sIoV1WatchIngressclassesHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1WatchIngressclassesNameHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1WatchIngressesHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1WatchIpaddressesHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1WatchIpaddressesNameHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1WatchNamespacesNamespaceIngressesNameHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesHandler = defineHandler(
  {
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
  },
)

export const getApisNetworkingK8sIoV1WatchNamespacesNamespaceNetworkpoliciesNameHandler =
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

export const getApisNetworkingK8sIoV1WatchNetworkpoliciesHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1WatchServicecidrsHandler = defineHandler({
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

export const getApisNetworkingK8sIoV1WatchServicecidrsNameHandler = defineHandler({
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
