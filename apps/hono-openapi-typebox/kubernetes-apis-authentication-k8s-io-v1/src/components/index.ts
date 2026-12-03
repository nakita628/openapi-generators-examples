import { Type, type Static } from 'typebox'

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

export const IoK8sApiAuthenticationV1UserInfoSchema = Type.Object(
  {
    extra: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description: 'extra is any additional information provided by the authenticator.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(Type.String(), {
        description: 'groups is the names of groups this user is a part of.',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'uid is a unique value that identifies this user across time. If this user is deleted and another user by the same name is added, they will have different UIDs.',
      }),
    ),
    username: Type.Optional(
      Type.String({
        description:
          'username is the name that uniquely identifies this user among all active users.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.authentication.v1.UserInfo',
    description:
      'UserInfo holds the information about the user needed to implement the user.Info interface.',
  },
)

export type IoK8sApiAuthenticationV1UserInfo = Static<typeof IoK8sApiAuthenticationV1UserInfoSchema>

export const IoK8sApiAuthenticationV1SelfSubjectReviewStatusSchema = Type.Object(
  {
    userInfo: Type.Optional(
      Type.Intersect([IoK8sApiAuthenticationV1UserInfoSchema], {
        default: {},
        description: 'userInfo is a set of attributes belonging to the user making this request.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.authentication.v1.SelfSubjectReviewStatus',
    description: 'SelfSubjectReviewStatus is filled by the kube-apiserver and sent back to a user.',
  },
)

export type IoK8sApiAuthenticationV1SelfSubjectReviewStatus = Static<
  typeof IoK8sApiAuthenticationV1SelfSubjectReviewStatusSchema
>

export const IoK8sApiAuthenticationV1SelfSubjectReviewSchema = Type.Object(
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
          "metadata is standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiAuthenticationV1SelfSubjectReviewStatusSchema], {
        default: {},
        description: 'status is filled in by the server with the user attributes.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.authentication.v1.SelfSubjectReview',
    description:
      'SelfSubjectReview contains the user information that the kube-apiserver has about the user making this request. When using impersonation, users will receive the user info of the user being impersonated.  If impersonation or request header authentication is used, any extra keys will have their case ignored and returned as lowercase.',
  },
)

export type IoK8sApiAuthenticationV1SelfSubjectReview = Static<
  typeof IoK8sApiAuthenticationV1SelfSubjectReviewSchema
>

export const IoK8sApiAuthenticationV1TokenReviewSpecSchema = Type.Object(
  {
    audiences: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'audiences is a list of the identifiers that the resource server presented with the token identifies as. Audience-aware token authenticators will verify that the token was intended for at least one of the audiences in this list. If no audiences are provided, the audience will default to the audience of the Kubernetes apiserver.',
      }),
    ),
    token: Type.String({ description: 'token is the opaque bearer token.' }),
  },
  {
    ref: 'io.k8s.api.authentication.v1.TokenReviewSpec',
    description: 'TokenReviewSpec is a description of the token authentication request.',
  },
)

export type IoK8sApiAuthenticationV1TokenReviewSpec = Static<
  typeof IoK8sApiAuthenticationV1TokenReviewSpecSchema
>

export const IoK8sApiAuthenticationV1TokenReviewStatusSchema = Type.Object(
  {
    audiences: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'audiences are audience identifiers chosen by the authenticator that are compatible with both the TokenReview and token. An identifier is any identifier in the intersection of the TokenReviewSpec audiences and the token\'s audiences. A client of the TokenReview API that sets the spec.audiences field should validate that a compatible audience identifier is returned in the status.audiences field to ensure that the TokenReview server is audience aware. If a TokenReview returns an empty status.audience field where status.authenticated is "true", the token is valid against the audience of the Kubernetes API server.',
      }),
    ),
    authenticated: Type.Optional(
      Type.Boolean({
        description: 'authenticated indicates that the token was associated with a known user.',
      }),
    ),
    error: Type.Optional(
      Type.String({ description: "error indicates that the token couldn't be checked" }),
    ),
    user: Type.Optional(
      Type.Intersect([IoK8sApiAuthenticationV1UserInfoSchema], {
        default: {},
        description: 'user is the UserInfo associated with the provided token.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.authentication.v1.TokenReviewStatus',
    description: 'TokenReviewStatus is the result of the token authentication request.',
  },
)

export type IoK8sApiAuthenticationV1TokenReviewStatus = Static<
  typeof IoK8sApiAuthenticationV1TokenReviewStatusSchema
>

export const IoK8sApiAuthenticationV1TokenReviewSchema = Type.Object(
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
          "metadata is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiAuthenticationV1TokenReviewSpecSchema], {
        default: {},
        description: 'spec holds information about the request being evaluated',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiAuthenticationV1TokenReviewStatusSchema], {
        default: {},
        description:
          'status is filled in by the server and indicates whether the request can be authenticated.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.authentication.v1.TokenReview',
    description:
      'TokenReview attempts to authenticate a token to a known user. Note: TokenReview requests may be cached by the webhook token authenticator plugin in the kube-apiserver.',
  },
)

export type IoK8sApiAuthenticationV1TokenReview = Static<
  typeof IoK8sApiAuthenticationV1TokenReviewSchema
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

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}
