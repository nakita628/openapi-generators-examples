import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IoK8sApiCoreV1ObjectReferenceSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({ description: 'apiVersion is API version of the referent.' })
      .exactOptional(),
    fieldPath: z
      .string()
      .meta({
        description:
          'fieldPath if referring to a piece of an object instead of an entire object, this string should contain a valid JSON/Go field access statement, such as desiredState.manifest.containers[2]. For example, if the object reference is to a container within a pod, this would take on a value like: "spec.containers{name}" (where "name" refers to the name of the container that triggered the event) or if no container name is specified "spec.containers[2]" (container with index 2 in this pod). This syntax is chosen only to have some well-defined way of referencing a part of an object.',
      })
      .exactOptional(),
    kind: z
      .string()
      .meta({
        description:
          'kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      })
      .exactOptional(),
    namespace: z
      .string()
      .meta({
        description:
          'namespace of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/',
      })
      .exactOptional(),
    resourceVersion: z
      .string()
      .meta({
        description:
          'resourceVersion is the specific resourceVersion to which this reference is made, if any. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
      })
      .exactOptional(),
    uid: z
      .string()
      .meta({
        description:
          'uid of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#uids',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'ObjectReference contains enough information to let you inspect or modify the referred object.',
  })

export type IoK8sApiCoreV1ObjectReference = z.infer<typeof IoK8sApiCoreV1ObjectReferenceSchema>

export const IoK8sApiDiscoveryV1EndpointConditionsSchema = z
  .object({
    ready: z
      .boolean()
      .meta({
        description:
          'ready indicates that this endpoint is ready to receive traffic, according to whatever system is managing the endpoint. A nil value should be interpreted as "true". In general, an endpoint should be marked ready if it is serving and not terminating, though this can be overridden in some cases, such as when the associated Service has set the publishNotReadyAddresses flag.',
      })
      .exactOptional(),
    serving: z
      .boolean()
      .meta({
        description:
          'serving indicates that this endpoint is able to receive traffic, according to whatever system is managing the endpoint. For endpoints backed by pods, the EndpointSlice controller will mark the endpoint as serving if the pod\'s Ready condition is True. A nil value should be interpreted as "true".',
      })
      .exactOptional(),
    terminating: z
      .boolean()
      .meta({
        description:
          'terminating indicates that this endpoint is terminating. A nil value should be interpreted as "false".',
      })
      .exactOptional(),
  })
  .meta({ description: 'EndpointConditions represents the current condition of an endpoint.' })

export type IoK8sApiDiscoveryV1EndpointConditions = z.infer<
  typeof IoK8sApiDiscoveryV1EndpointConditionsSchema
>

export const IoK8sApiDiscoveryV1ForNodeSchema = z
  .object({
    name: z.string().default('').meta({ description: 'name represents the name of the node.' }),
  })
  .meta({
    description: 'ForNode provides information about which nodes should consume this endpoint.',
  })

export type IoK8sApiDiscoveryV1ForNode = z.infer<typeof IoK8sApiDiscoveryV1ForNodeSchema>

export const IoK8sApiDiscoveryV1ForZoneSchema = z
  .object({
    name: z.string().default('').meta({ description: 'name represents the name of the zone.' }),
  })
  .meta({
    description: 'ForZone provides information about which zones should consume this endpoint.',
  })

export type IoK8sApiDiscoveryV1ForZone = z.infer<typeof IoK8sApiDiscoveryV1ForZoneSchema>

export const IoK8sApiDiscoveryV1EndpointHintsSchema = z
  .object({
    forNodes: z
      .array(IoK8sApiDiscoveryV1ForNodeSchema)
      .meta({
        description:
          'forNodes indicates the node(s) this endpoint should be consumed by when using topology aware routing. May contain a maximum of 8 entries.',
      })
      .exactOptional(),
    forZones: z
      .array(IoK8sApiDiscoveryV1ForZoneSchema)
      .meta({
        description:
          'forZones indicates the zone(s) this endpoint should be consumed by when using topology aware routing. May contain a maximum of 8 entries.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'EndpointHints provides hints describing how an endpoint should be consumed.',
  })

export type IoK8sApiDiscoveryV1EndpointHints = z.infer<
  typeof IoK8sApiDiscoveryV1EndpointHintsSchema
>

export const IoK8sApiDiscoveryV1EndpointSchema = z
  .object({
    addresses: z
      .array(z.string())
      .meta({
        description:
          'addresses of this endpoint. For EndpointSlices of addressType "IPv4" or "IPv6", the values are IP addresses in canonical form. The syntax and semantics of other addressType values are not defined. This must contain at least one address but no more than 100. EndpointSlices generated by the EndpointSlice controller will always have exactly 1 address. No semantics are defined for additional addresses beyond the first, and kube-proxy does not look at them.',
      }),
    conditions: IoK8sApiDiscoveryV1EndpointConditionsSchema.default({})
      .meta({
        description: 'conditions contains information about the current status of the endpoint.',
      })
      .exactOptional(),
    deprecatedTopology: z
      .record(z.string(), z.string())
      .meta({
        description:
          'deprecatedTopology contains topology information part of the v1beta1 API. This field is deprecated, and will be removed when the v1beta1 API is removed (no sooner than kubernetes v1.24).  While this field can hold values, it is not writable through the v1 API, and any attempts to write to it will be silently ignored. Topology information can be found in the zone and nodeName fields instead.',
      })
      .exactOptional(),
    hints: IoK8sApiDiscoveryV1EndpointHintsSchema.meta({
      description: 'hints contains information associated with how an endpoint should be consumed.',
    }).exactOptional(),
    hostname: z
      .string()
      .meta({
        description:
          'hostname of this endpoint. This field may be used by consumers of endpoints to distinguish endpoints from each other (e.g. in DNS names). Multiple endpoints which use the same hostname should be considered fungible (e.g. multiple A values in DNS). Must be lowercase and pass DNS Label (RFC 1123) validation.',
      })
      .exactOptional(),
    nodeName: z
      .string()
      .meta({
        description:
          'nodeName represents the name of the Node hosting this endpoint. This can be used to determine endpoints local to a Node.',
      })
      .exactOptional(),
    targetRef: IoK8sApiCoreV1ObjectReferenceSchema.meta({
      description: 'targetRef is a reference to a Kubernetes object that represents this endpoint.',
    }).exactOptional(),
    zone: z
      .string()
      .meta({ description: 'zone is the name of the Zone this endpoint exists in.' })
      .exactOptional(),
  })
  .meta({ description: 'Endpoint represents a single logical "backend" implementing a service.' })

export type IoK8sApiDiscoveryV1Endpoint = z.infer<typeof IoK8sApiDiscoveryV1EndpointSchema>

export const IoK8sApiDiscoveryV1EndpointPortSchema = z
  .object({
    appProtocol: z
      .string()
      .meta({
        description:
          "The application protocol for this port. This is used as a hint for implementations to offer richer behavior for protocols that they understand. This field follows standard Kubernetes label syntax. Valid values are either:\n\n* Un-prefixed protocol names - reserved for IANA standard service names (as per RFC-6335 and https://www.iana.org/assignments/service-names).\n\n* Kubernetes-defined prefixed names:\n  * 'kubernetes.io/h2c' - HTTP/2 prior knowledge over cleartext as described in https://www.rfc-editor.org/rfc/rfc9113.html#name-starting-http-2-with-prior-\n  * 'kubernetes.io/ws'  - WebSocket over cleartext as described in https://www.rfc-editor.org/rfc/rfc6455\n  * 'kubernetes.io/wss' - WebSocket over TLS as described in https://www.rfc-editor.org/rfc/rfc6455\n\n* Other protocols should use implementation-defined prefixed names such as mycompany.com/my-custom-protocol.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "name represents the name of this port. All ports in an EndpointSlice must have a unique name. If the EndpointSlice is derived from a Kubernetes service, this corresponds to the Service.ports[].name. Name must either be an empty string or pass DNS_LABEL validation: * must be no more than 63 characters long. * must consist of lower case alphanumeric characters or '-'. * must start and end with an alphanumeric character. Default is empty string.",
      })
      .exactOptional(),
    port: z
      .int32()
      .meta({
        description:
          "port represents the port number of the endpoint. If the EndpointSlice is derived from a Kubernetes service, this must be set to the service's target port. EndpointSlices used for other purposes may have a nil port.",
      })
      .exactOptional(),
    protocol: z
      .string()
      .meta({
        description:
          'protocol represents the IP protocol for this port. Must be UDP, TCP, or SCTP. Default is TCP.',
      })
      .exactOptional(),
  })
  .meta({ description: 'EndpointPort represents a Port used by an EndpointSlice' })

export type IoK8sApiDiscoveryV1EndpointPort = z.infer<typeof IoK8sApiDiscoveryV1EndpointPortSchema>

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

export const IoK8sApiDiscoveryV1EndpointSliceSchema = z
  .object({
    addressType: z
      .string()
      .default('')
      .meta({
        description:
          'addressType specifies the type of address carried by this EndpointSlice. All addresses in this slice must be the same type. This field is immutable after creation. The following address types are currently supported: * IPv4: Represents an IPv4 Address. * IPv6: Represents an IPv6 Address. * FQDN: Represents a Fully Qualified Domain Name. (Deprecated) The EndpointSlice controller only generates, and kube-proxy only processes, slices of addressType "IPv4" and "IPv6". No semantics are defined for the "FQDN" type.',
      }),
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    endpoints: z
      .array(IoK8sApiDiscoveryV1EndpointSchema)
      .meta({
        description:
          'endpoints is a list of unique endpoints in this slice. Each slice may include a maximum of 1000 endpoints.',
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
      .meta({ description: "Standard object's metadata." })
      .exactOptional(),
    ports: z
      .array(IoK8sApiDiscoveryV1EndpointPortSchema)
      .meta({
        description:
          'ports specifies the list of network ports exposed by each endpoint in this slice. Each port must have a unique name. Each slice may include a maximum of 100 ports. Services always have at least 1 port, so EndpointSlices generated by the EndpointSlice controller will likewise always have at least 1 port. EndpointSlices used for other purposes may have an empty ports list.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "EndpointSlice represents a set of service endpoints. Most EndpointSlices are created by the EndpointSlice controller to represent the Pods selected by Service objects. For a given service there may be multiple EndpointSlice objects which must be joined to produce the full set of endpoints; you can find all of the slices for a given service by listing EndpointSlices in the service's namespace whose `kubernetes.io/service-name` label contains the service's name.",
  })

export type IoK8sApiDiscoveryV1EndpointSlice = z.infer<
  typeof IoK8sApiDiscoveryV1EndpointSliceSchema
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

export const IoK8sApiDiscoveryV1EndpointSliceListSchema = z
  .object({
    apiVersion: z
      .string()
      .meta({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      })
      .exactOptional(),
    items: z
      .array(IoK8sApiDiscoveryV1EndpointSliceSchema)
      .meta({ description: 'items is the list of endpoint slices' }),
    kind: z
      .string()
      .meta({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      })
      .exactOptional(),
    metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.default({})
      .meta({ description: 'Standard list metadata.' })
      .exactOptional(),
  })
  .meta({ description: 'EndpointSliceList represents a list of endpoint slices' })

export type IoK8sApiDiscoveryV1EndpointSliceList = z.infer<
  typeof IoK8sApiDiscoveryV1EndpointSliceListSchema
>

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

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = z
  .object({})
  .meta({
    description:
      'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
  })

export type IoK8sApimachineryPkgRuntimeRawExtension = z.infer<
  typeof IoK8sApimachineryPkgRuntimeRawExtensionSchema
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

export const getApisDiscoveryK8sIoV1IndexHandler = defineHandler({
  response: IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
})

export const getApisDiscoveryK8sIoV1EndpointslicesHandler = defineHandler({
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
  response: IoK8sApiDiscoveryV1EndpointSliceListSchema,
})

export const getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesHandler = defineHandler({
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
  response: IoK8sApiDiscoveryV1EndpointSliceListSchema,
})

export const postApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesHandler = defineHandler({
  param: z.object({ namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiDiscoveryV1EndpointSliceSchema,
})

export const deleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesHandler = defineHandler({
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

export const getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({ pretty: z.string().exactOptional() }),
  response: IoK8sApiDiscoveryV1EndpointSliceSchema,
})

export const putApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
  }),
  response: IoK8sApiDiscoveryV1EndpointSliceSchema,
})

export const deleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler = defineHandler(
  {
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
  },
)

export const patchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler = defineHandler({
  param: z.object({ name: z.string(), namespace: z.string() }),
  query: z.object({
    pretty: z.string().exactOptional(),
    dryRun: z.string().exactOptional(),
    fieldManager: z.string().exactOptional(),
    fieldValidation: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
  }),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiDiscoveryV1EndpointSliceSchema,
})

export const getApisDiscoveryK8sIoV1WatchEndpointslicesHandler = defineHandler({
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

export const getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesHandler = defineHandler({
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

export const getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameHandler =
  defineHandler({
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
