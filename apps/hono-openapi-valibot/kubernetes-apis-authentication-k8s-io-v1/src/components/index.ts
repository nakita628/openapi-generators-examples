import * as v from 'valibot'

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Time' }),
)

export type IoK8sApimachineryPkgApisMetaV1Time = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema
>

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = v.pipe(
  v.pipe(
    v.object({}),
    v.description(
      "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
    ),
  ),
  v.metadata({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.FieldsV1' }),
)

export type IoK8sApimachineryPkgApisMetaV1FieldsV1 = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1FieldsV1Schema
>

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiVersion: v.pipe(
          v.string(),
          v.description(
            'APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.',
          ),
        ),
        fieldsType: v.pipe(
          v.string(),
          v.description(
            'FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"',
          ),
        ),
        fieldsV1: v.pipe(
          IoK8sApimachineryPkgApisMetaV1FieldsV1Schema,
          v.description(
            'FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.',
          ),
        ),
        manager: v.pipe(
          v.string(),
          v.description('Manager is an identifier of the workflow managing these fields.'),
        ),
        operation: v.pipe(
          v.string(),
          v.description(
            "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.",
          ),
        ),
        subresource: v.pipe(
          v.string(),
          v.description(
            'Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource.',
          ),
        ),
        time: v.pipe(
          IoK8sApimachineryPkgApisMetaV1TimeSchema,
          v.description(
            'Time is the timestamp of when the ManagedFields entry was added. The timestamp will also be updated if a field is added, the manager changes any of the owned fields value or removes a field. The timestamp does not update when a field is removed from the entry because another manager took it over.',
          ),
        ),
      }),
    ),
    v.description(
      'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ManagedFieldsEntry' }),
)

export type IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema
>

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      apiVersion: v.pipe(v.optional(v.string(), ''), v.description('API version of the referent.')),
      blockOwnerDeletion: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.',
          ),
        ),
      ),
      controller: v.optional(
        v.pipe(
          v.boolean(),
          v.description('If true, this reference points to the managing controller.'),
        ),
      ),
      kind: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
        ),
      ),
      name: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
        ),
      ),
      uid: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
        ),
      ),
    }),
    v.description(
      'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.OwnerReference' }),
)

export type IoK8sApimachineryPkgApisMetaV1OwnerReference = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema
>

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        annotations: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations',
          ),
        ),
        creationTimestamp: v.pipe(
          IoK8sApimachineryPkgApisMetaV1TimeSchema,
          v.description(
            'CreationTimestamp is a timestamp representing the server time when this object was created. It is not guaranteed to be set in happens-before order across separate operations. Clients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system. Read-only. Null for lists. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
          ),
        ),
        deletionGracePeriodSeconds: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.',
          ),
        ),
        deletionTimestamp: v.pipe(
          IoK8sApimachineryPkgApisMetaV1TimeSchema,
          v.description(
            'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This field is set by the server when a graceful deletion is requested by the user, and is not directly settable by a client. The resource is expected to be deleted (no longer visible from resource lists, and not reachable by name) after the time in this field, once the finalizers list is empty. As long as the finalizers list contains items, deletion is blocked. Once the deletionTimestamp is set, this value may not be unset or be set further into the future, although it may be shortened or the resource may be deleted prior to this time. For example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react by sending a graceful termination signal to the containers in the pod. After that 30 seconds, the Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup, remove the pod from the API. In the presence of network partitions, this object may still exist after this timestamp, until an administrator or automated process can determine the resource is fully terminated. If not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
          ),
        ),
        finalizers: v.pipe(
          v.array(v.string()),
          v.description(
            'Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.',
          ),
        ),
        generateName: v.pipe(
          v.string(),
          v.description(
            'GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency',
          ),
        ),
        generation: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.',
          ),
        ),
        labels: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            'Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels',
          ),
        ),
        managedFields: v.pipe(
          v.array(IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema),
          v.description(
            "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object.",
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
          ),
        ),
        namespace: v.pipe(
          v.string(),
          v.description(
            'Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces',
          ),
        ),
        ownerReferences: v.pipe(
          v.array(IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema),
          v.description(
            'List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.',
          ),
        ),
        resourceVersion: v.pipe(
          v.string(),
          v.description(
            'An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
          ),
        ),
        selfLink: v.pipe(
          v.string(),
          v.description(
            'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
          ),
        ),
        uid: v.pipe(
          v.string(),
          v.description(
            'UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
          ),
        ),
      }),
    ),
    v.description(
      'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ObjectMeta' }),
)

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema
>

export const IoK8sApiAuthenticationV1UserInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        extra: v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description('extra is any additional information provided by the authenticator.'),
        ),
        groups: v.pipe(
          v.array(v.string()),
          v.description('groups is the names of groups this user is a part of.'),
        ),
        uid: v.pipe(
          v.string(),
          v.description(
            'uid is a unique value that identifies this user across time. If this user is deleted and another user by the same name is added, they will have different UIDs.',
          ),
        ),
        username: v.pipe(
          v.string(),
          v.description(
            'username is the name that uniquely identifies this user among all active users.',
          ),
        ),
      }),
    ),
    v.description(
      'UserInfo holds the information about the user needed to implement the user.Info interface.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authentication.v1.UserInfo' }),
)

export type IoK8sApiAuthenticationV1UserInfo = v.InferOutput<
  typeof IoK8sApiAuthenticationV1UserInfoSchema
>

export const IoK8sApiAuthenticationV1SelfSubjectReviewStatusSchema = v.pipe(
  v.pipe(
    v.object({
      userInfo: v.pipe(
        v.optional(IoK8sApiAuthenticationV1UserInfoSchema, {}),
        v.description('userInfo is a set of attributes belonging to the user making this request.'),
      ),
    }),
    v.description(
      'SelfSubjectReviewStatus is filled by the kube-apiserver and sent back to a user.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authentication.v1.SelfSubjectReviewStatus' }),
)

export type IoK8sApiAuthenticationV1SelfSubjectReviewStatus = v.InferOutput<
  typeof IoK8sApiAuthenticationV1SelfSubjectReviewStatusSchema
>

export const IoK8sApiAuthenticationV1SelfSubjectReviewSchema = v.pipe(
  v.pipe(
    v.object({
      apiVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
          ),
        ),
      ),
      metadata: v.pipe(
        v.optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema, {}),
        v.description(
          "metadata is standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
        ),
      ),
      status: v.pipe(
        v.optional(IoK8sApiAuthenticationV1SelfSubjectReviewStatusSchema, {}),
        v.description('status is filled in by the server with the user attributes.'),
      ),
    }),
    v.description(
      'SelfSubjectReview contains the user information that the kube-apiserver has about the user making this request. When using impersonation, users will receive the user info of the user being impersonated.  If impersonation or request header authentication is used, any extra keys will have their case ignored and returned as lowercase.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authentication.v1.SelfSubjectReview' }),
)

export type IoK8sApiAuthenticationV1SelfSubjectReview = v.InferOutput<
  typeof IoK8sApiAuthenticationV1SelfSubjectReviewSchema
>

export const IoK8sApiAuthenticationV1TokenReviewSpecSchema = v.pipe(
  v.pipe(
    v.object({
      audiences: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'audiences is a list of the identifiers that the resource server presented with the token identifies as. Audience-aware token authenticators will verify that the token was intended for at least one of the audiences in this list. If no audiences are provided, the audience will default to the audience of the Kubernetes apiserver.',
          ),
        ),
      ),
      token: v.pipe(v.string(), v.description('token is the opaque bearer token.')),
    }),
    v.description('TokenReviewSpec is a description of the token authentication request.'),
  ),
  v.metadata({ ref: 'io.k8s.api.authentication.v1.TokenReviewSpec' }),
)

export type IoK8sApiAuthenticationV1TokenReviewSpec = v.InferOutput<
  typeof IoK8sApiAuthenticationV1TokenReviewSpecSchema
>

export const IoK8sApiAuthenticationV1TokenReviewStatusSchema = v.pipe(
  v.pipe(
    v.object({
      audiences: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'audiences are audience identifiers chosen by the authenticator that are compatible with both the TokenReview and token. An identifier is any identifier in the intersection of the TokenReviewSpec audiences and the token\'s audiences. A client of the TokenReview API that sets the spec.audiences field should validate that a compatible audience identifier is returned in the status.audiences field to ensure that the TokenReview server is audience aware. If a TokenReview returns an empty status.audience field where status.authenticated is "true", the token is valid against the audience of the Kubernetes API server.',
          ),
        ),
      ),
      authenticated: v.optional(
        v.pipe(
          v.boolean(),
          v.description('authenticated indicates that the token was associated with a known user.'),
        ),
      ),
      error: v.optional(
        v.pipe(v.string(), v.description("error indicates that the token couldn't be checked")),
      ),
      user: v.pipe(
        v.optional(IoK8sApiAuthenticationV1UserInfoSchema, {}),
        v.description('user is the UserInfo associated with the provided token.'),
      ),
    }),
    v.description('TokenReviewStatus is the result of the token authentication request.'),
  ),
  v.metadata({ ref: 'io.k8s.api.authentication.v1.TokenReviewStatus' }),
)

export type IoK8sApiAuthenticationV1TokenReviewStatus = v.InferOutput<
  typeof IoK8sApiAuthenticationV1TokenReviewStatusSchema
>

export const IoK8sApiAuthenticationV1TokenReviewSchema = v.pipe(
  v.pipe(
    v.object({
      apiVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
          ),
        ),
      ),
      metadata: v.pipe(
        v.optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema, {}),
        v.description(
          "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
        ),
      ),
      spec: v.pipe(
        v.optional(IoK8sApiAuthenticationV1TokenReviewSpecSchema, {}),
        v.description('spec holds information about the request being evaluated'),
      ),
      status: v.pipe(
        v.optional(IoK8sApiAuthenticationV1TokenReviewStatusSchema, {}),
        v.description(
          'status is filled in by the server and indicates whether the request can be authenticated.',
        ),
      ),
    }),
    v.description(
      'TokenReview attempts to authenticate a token to a known user. Note: TokenReview requests may be cached by the webhook token authenticator plugin in the kube-apiserver.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authentication.v1.TokenReview' }),
)

export type IoK8sApiAuthenticationV1TokenReview = v.InferOutput<
  typeof IoK8sApiAuthenticationV1TokenReviewSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = v.pipe(
  v.pipe(
    v.object({
      categories: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "categories is a list of the grouped resources this resource belongs to (e.g. 'all')",
          ),
        ),
      ),
      group: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'group is the preferred group of the resource.  Empty implies the group of the containing resource list. For subresources, this may have a different value, for example: Scale".',
          ),
        ),
      ),
      kind: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          "kind is the kind for the resource (e.g. 'Foo' is the kind for a resource 'foo')",
        ),
      ),
      name: v.pipe(
        v.optional(v.string(), ''),
        v.description('name is the plural name of the resource.'),
      ),
      namespaced: v.pipe(
        v.optional(v.boolean(), false),
        v.description('namespaced indicates if a resource is namespaced or not.'),
      ),
      shortNames: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('shortNames is a list of suggested short names of the resource.'),
        ),
      ),
      singularName: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'singularName is the singular name of the resource.  This allows clients to handle plural and singular opaquely. The singularName is more correct for reporting status on a single item and both singular and plural are allowed from the kubectl CLI interface.',
        ),
      ),
      storageVersionHash: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The hash value of the storage version, the version this resource is converted to when written to the data store. Value must be treated as opaque by clients. Only equality comparison on the value is valid. This is an alpha feature and may change or be removed in the future. The field is populated by the apiserver only if the StorageVersionHash feature gate is enabled. This field will remain optional even if it graduates.',
          ),
        ),
      ),
      verbs: v.pipe(
        v.array(v.string()),
        v.description(
          'verbs is a list of supported kube verbs (this includes get, list, watch, create, update, patch, delete, deletecollection, and proxy)',
        ),
      ),
      version: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'version is the preferred version of the resource.  Empty implies the version of the containing resource list For subresources, this may have a different value, for example: v1 (while inside a v1beta1 version of the core resource\'s group)".',
          ),
        ),
      ),
    }),
    v.description('APIResource specifies the name of a resource and whether it is namespaced.'),
  ),
  v.metadata({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.APIResource' }),
)

export type IoK8sApimachineryPkgApisMetaV1APIResource = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = v.pipe(
  v.pipe(
    v.object({
      apiVersion: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
          ),
        ),
      ),
      groupVersion: v.pipe(
        v.optional(v.string(), ''),
        v.description('groupVersion is the group and version this APIResourceList is for.'),
      ),
      kind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
          ),
        ),
      ),
      resources: v.pipe(
        v.array(IoK8sApimachineryPkgApisMetaV1APIResourceSchema),
        v.description('resources contains the name of the resources and if they are namespaced.'),
      ),
    }),
    v.description(
      'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.APIResourceList' }),
)

export type IoK8sApimachineryPkgApisMetaV1APIResourceList = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema
>

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}
