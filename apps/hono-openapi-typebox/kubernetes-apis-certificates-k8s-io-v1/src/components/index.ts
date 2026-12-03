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

export const IoK8sApiCertificatesV1CertificateSigningRequestSpecSchema = Type.Object(
  {
    expirationSeconds: Type.Optional(
      Type.Integer({
        description:
          'expirationSeconds is the requested duration of validity of the issued certificate. The certificate signer may issue a certificate with a different validity duration so a client must check the delta between the notBefore and and notAfter fields in the issued certificate to determine the actual duration.\n\nThe v1.22+ in-tree implementations of the well-known Kubernetes signers will honor this field as long as the requested duration is not greater than the maximum duration they will honor per the --cluster-signing-duration CLI flag to the Kubernetes controller manager.\n\nCertificate signers may not honor this field for various reasons:\n\n  1. Old signer that is unaware of the field (such as the in-tree\n     implementations prior to v1.22)\n  2. Signer whose configured maximum is shorter than the requested duration\n  3. Signer whose configured minimum is longer than the requested duration\n\nThe minimum valid value for expirationSeconds is 600, i.e. 10 minutes.',
      }),
    ),
    extra: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String()), {
        description:
          'extra contains extra attributes of the user that created the CertificateSigningRequest. Populated by the API server on creation and immutable.',
      }),
    ),
    groups: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'groups contains group membership of the user that created the CertificateSigningRequest. Populated by the API server on creation and immutable.',
      }),
    ),
    request: Type.String({
      description:
        'request contains an x509 certificate signing request encoded in a "CERTIFICATE REQUEST" PEM block. When serialized as JSON or YAML, the data is additionally base64-encoded.',
    }),
    signerName: Type.Optional(
      Type.String({
        description:
          'signerName indicates the requested signer, and is a qualified name.\n\nList/watch requests for CertificateSigningRequests can filter on this field using a "spec.signerName=NAME" fieldSelector.\n\nWell-known Kubernetes signers are:\n 1. "kubernetes.io/kube-apiserver-client": issues client certificates that can be used to authenticate to kube-apiserver.\n  Requests for this signer are never auto-approved by kube-controller-manager, can be issued by the "csrsigning" controller in kube-controller-manager.\n 2. "kubernetes.io/kube-apiserver-client-kubelet": issues client certificates that kubelets use to authenticate to kube-apiserver.\n  Requests for this signer can be auto-approved by the "csrapproving" controller in kube-controller-manager, and can be issued by the "csrsigning" controller in kube-controller-manager.\n 3. "kubernetes.io/kubelet-serving" issues serving certificates that kubelets use to serve TLS endpoints, which kube-apiserver can connect to securely.\n  Requests for this signer are never auto-approved by kube-controller-manager, and can be issued by the "csrsigning" controller in kube-controller-manager.\n\nMore details are available at https://k8s.io/docs/reference/access-authn-authz/certificate-signing-requests/#kubernetes-signers\n\nCustom signerNames can also be specified. The signer defines:\n 1. Trust distribution: how trust (CA bundles) are distributed.\n 2. Permitted subjects: and behavior when a disallowed subject is requested.\n 3. Required, permitted, or forbidden x509 extensions in the request (including whether subjectAltNames are allowed, which types, restrictions on allowed values) and behavior when a disallowed extension is requested.\n 4. Required, permitted, or forbidden key usages / extended key usages.\n 5. Expiration/certificate lifetime: whether it is fixed by the signer, configurable by the admin.\n 6. Whether or not requests for CA certificates are allowed.',
        default: '',
      }),
    ),
    uid: Type.Optional(
      Type.String({
        description:
          'uid contains the uid of the user that created the CertificateSigningRequest. Populated by the API server on creation and immutable.',
      }),
    ),
    usages: Type.Array(Type.String(), {
      description:
        'usages specifies a set of key usages requested in the issued certificate.\n\nRequests for TLS client certificates typically request: "digital signature", "client auth".\n\nRequests for TLS serving certificates typically request: "digital signature", "server auth".\n\nValid values are:\n "signing", "digital signature", "content commitment",\n "key encipherment", "key agreement", "data encipherment",\n "cert sign", "crl sign", "encipher only", "decipher only", "any",\n "server auth", "client auth",\n "code signing", "email protection", "s/mime",\n "ipsec end system", "ipsec tunnel", "ipsec user",\n "timestamping", "ocsp signing", "microsoft sgc", "netscape sgc"\n\nWhen request contains a x509 certificate signing request signed with an ML-DSA key, usages must contain at least one of "digital signature", "content commitment", "cert sign", or "crl sign" and must not contain "key encipherment", "key agreement", "data encipherment", "encipher only", or "decipher only".',
    }),
    username: Type.Optional(
      Type.String({
        description:
          'username contains the name of the user that created the CertificateSigningRequest. Populated by the API server on creation and immutable.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.CertificateSigningRequestSpec',
    description: 'CertificateSigningRequestSpec contains the certificate request.',
  },
)

export type IoK8sApiCertificatesV1CertificateSigningRequestSpec = Static<
  typeof IoK8sApiCertificatesV1CertificateSigningRequestSpecSchema
>

export const IoK8sApiCertificatesV1CertificateSigningRequestConditionSchema = Type.Object(
  {
    lastTransitionTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    lastUpdateTime: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: Type.Optional(
      Type.String({
        description:
          'message contains a human readable message with details about the request state',
      }),
    ),
    reason: Type.Optional(
      Type.String({ description: 'reason indicates a brief reason for the request state' }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'status of the condition, one of True, False, Unknown. Approved, Denied, and Failed conditions may not be "False" or "Unknown".',
        default: '',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'type of the condition. Known conditions are "Approved", "Denied", and "Failed".\n\nAn "Approved" condition is added via the /approval subresource, indicating the request was approved and should be issued by the signer.\n\nA "Denied" condition is added via the /approval subresource, indicating the request was denied and should not be issued by the signer.\n\nA "Failed" condition is added via the /status subresource, indicating the signer failed to issue the certificate.\n\nApproved and Denied conditions are mutually exclusive. Approved, Denied, and Failed conditions cannot be removed once added.\n\nOnly one condition of a given type is allowed.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.CertificateSigningRequestCondition',
    description:
      'CertificateSigningRequestCondition describes a condition of a CertificateSigningRequest object',
  },
)

export type IoK8sApiCertificatesV1CertificateSigningRequestCondition = Static<
  typeof IoK8sApiCertificatesV1CertificateSigningRequestConditionSchema
>

export const IoK8sApiCertificatesV1CertificateSigningRequestStatusSchema = Type.Object(
  {
    certificate: Type.Optional(
      Type.String({
        description:
          'certificate is populated with an issued certificate by the signer after an Approved condition is present. This field is set via the /status subresource. Once populated, this field is immutable.\n\nIf the certificate signing request is denied, a condition of type "Denied" is added and this field remains empty. If the signer cannot issue the certificate, a condition of type "Failed" is added and this field remains empty.\n\nValidation requirements:\n 1. certificate must contain one or more PEM blocks.\n 2. All PEM blocks must have the "CERTIFICATE" label, contain no headers, and the encoded data\n  must be a BER-encoded ASN.1 Certificate structure as described in section 4 of RFC5280.\n 3. Non-PEM content may appear before or after the "CERTIFICATE" PEM blocks and is unvalidated,\n  to allow for explanatory text as described in section 5.2 of RFC7468.\n\nIf more than one PEM block is present, and the definition of the requested spec.signerName does not indicate otherwise, the first block is the issued certificate, and subsequent blocks should be treated as intermediate certificates and presented in TLS handshakes.\n\nThe certificate is encoded in PEM format.\n\nWhen serialized as JSON or YAML, the data is additionally base64-encoded, so it consists of:\n\n    base64(\n    -----BEGIN CERTIFICATE-----\n    ...\n    -----END CERTIFICATE-----\n    )',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(IoK8sApiCertificatesV1CertificateSigningRequestConditionSchema, {
        description:
          'conditions applied to the request. Known conditions are "Approved", "Denied", and "Failed".',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.CertificateSigningRequestStatus',
    description:
      'CertificateSigningRequestStatus contains conditions used to indicate approved/denied/failed status of the request, and the issued certificate.',
  },
)

export type IoK8sApiCertificatesV1CertificateSigningRequestStatus = Static<
  typeof IoK8sApiCertificatesV1CertificateSigningRequestStatusSchema
>

export const IoK8sApiCertificatesV1CertificateSigningRequestSchema = Type.Object(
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
        description: "metadata is the standard object's metadata.",
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiCertificatesV1CertificateSigningRequestSpecSchema], {
        default: {},
        description:
          'spec contains the certificate request, and is immutable after creation. Only the request, signerName, expirationSeconds, and usages fields can be set on creation. Other fields are derived by Kubernetes and cannot be modified by users.',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiCertificatesV1CertificateSigningRequestStatusSchema], {
        default: {},
        description:
          'status contains information about whether the request is approved or denied, and the certificate issued by the signer, or the failure condition indicating signer failure.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.CertificateSigningRequest',
    description:
      'CertificateSigningRequest objects provide a mechanism to obtain x509 certificates by submitting a certificate signing request, and having it asynchronously approved and issued.\n\nKubelets use this API to obtain:\n 1. client certificates to authenticate to kube-apiserver (with the "kubernetes.io/kube-apiserver-client-kubelet" signerName).\n 2. serving certificates for TLS endpoints kube-apiserver can connect to securely (with the "kubernetes.io/kubelet-serving" signerName).\n\nThis API can be used to request client certificates to authenticate to kube-apiserver (with the "kubernetes.io/kube-apiserver-client" signerName), or to obtain certificates from custom non-Kubernetes signers.',
  },
)

export type IoK8sApiCertificatesV1CertificateSigningRequest = Static<
  typeof IoK8sApiCertificatesV1CertificateSigningRequestSchema
>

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

export const IoK8sApiCertificatesV1CertificateSigningRequestListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiCertificatesV1CertificateSigningRequestSchema, {
      description: 'items is a collection of CertificateSigningRequest objects',
    }),
    kind: Type.Optional(
      Type.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: Type.Optional(
      Type.Intersect([IoK8sApimachineryPkgApisMetaV1ListMetaSchema], { default: {} }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.CertificateSigningRequestList',
    description:
      'CertificateSigningRequestList is a collection of CertificateSigningRequest objects',
  },
)

export type IoK8sApiCertificatesV1CertificateSigningRequestList = Static<
  typeof IoK8sApiCertificatesV1CertificateSigningRequestListSchema
>

export const IoK8sApiCertificatesV1ClusterTrustBundleSpecSchema = Type.Object(
  {
    signerName: Type.Optional(
      Type.String({
        description:
          "signerName indicates the associated signer, if any.\n\nIn order to create or update a ClusterTrustBundle that sets signerName, you must have the following cluster-scoped permission: group=certificates.k8s.io resource=signers resourceName=<the signer name> verb=attest.\n\nIf signerName is not empty, then the ClusterTrustBundle object must be named with the signer name as a prefix (translating slashes to colons). For example, for the signer name `example.com/foo`, valid ClusterTrustBundle object names include `example.com:foo:abc` and `example.com:foo:v1`.\n\nIf signerName is empty, then the ClusterTrustBundle object's name must not have such a prefix.\n\nList/watch requests for ClusterTrustBundles can filter on this field using a `spec.signerName=NAME` field selector.",
      }),
    ),
    trustBundle: Type.Optional(
      Type.String({
        description:
          'trustBundle contains the individual X.509 trust anchors for this bundle, as PEM bundle of PEM-wrapped, DER-formatted X.509 certificates.\n\nThe data must consist only of PEM certificate blocks that parse as valid X.509 certificates.  Each certificate must include a basic constraints extension with the CA bit set.  The API server will reject objects that contain duplicate certificates, or that use PEM block headers.\n\nUsers of ClusterTrustBundles, including Kubelet, are free to reorder and deduplicate certificate blocks in this file according to their own logic, as well as to drop PEM block headers and inter-block data.',
        default: '',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.ClusterTrustBundleSpec',
    description: 'ClusterTrustBundleSpec contains the signer and trust anchors.',
  },
)

export type IoK8sApiCertificatesV1ClusterTrustBundleSpec = Static<
  typeof IoK8sApiCertificatesV1ClusterTrustBundleSpecSchema
>

export const IoK8sApiCertificatesV1ClusterTrustBundleSchema = Type.Object(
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
        description: 'metadata contains the object metadata.',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiCertificatesV1ClusterTrustBundleSpecSchema], {
        default: {},
        description: 'spec contains the signer (if any) and trust anchors.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.ClusterTrustBundle',
    description:
      'ClusterTrustBundle is a cluster-scoped container for X.509 trust anchors (root certificates).\n\nClusterTrustBundle objects are considered to be readable by any authenticated user in the cluster, because they can be mounted by pods using the `clusterTrustBundle` projection.  All service accounts have read access to ClusterTrustBundles by default.  Users who only have namespace-level access to a cluster can read ClusterTrustBundles by impersonating a serviceaccount that they have access to.\n\nIt can be optionally associated with a particular signer, in which case it contains one valid set of trust anchors for that signer. Signers may have multiple associated ClusterTrustBundles; each is an independent set of trust anchors for that signer. Admission control is used to enforce that only users with permissions on the signer can create or modify the corresponding bundle.',
  },
)

export type IoK8sApiCertificatesV1ClusterTrustBundle = Static<
  typeof IoK8sApiCertificatesV1ClusterTrustBundleSchema
>

export const IoK8sApiCertificatesV1ClusterTrustBundleListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiCertificatesV1ClusterTrustBundleSchema, {
      description: 'items is a collection of ClusterTrustBundle objects',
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
        description: 'metadata contains the list metadata.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.ClusterTrustBundleList',
    description: 'ClusterTrustBundleList is a collection of ClusterTrustBundle objects',
  },
)

export type IoK8sApiCertificatesV1ClusterTrustBundleList = Static<
  typeof IoK8sApiCertificatesV1ClusterTrustBundleListSchema
>

export const IoK8sApiCertificatesV1PodCertificateRequestSpecSchema = Type.Object(
  {
    maxExpirationSeconds: Type.Optional(
      Type.Integer({
        description:
          'maxExpirationSeconds is the maximum lifetime permitted for the certificate.\n\nIf omitted, kube-apiserver will set it to 86400(24 hours). kube-apiserver will reject values shorter than 3600 (1 hour).  The maximum allowable value is 7862400 (91 days).\n\nThe signer implementation is then free to issue a certificate with any lifetime *shorter* than MaxExpirationSeconds, but no shorter than 3600 seconds (1 hour).  This constraint is enforced by kube-apiserver. `kubernetes.io` signers will never issue certificates with a lifetime longer than 24 hours.',
        default: 86400,
      }),
    ),
    nodeName: Type.Optional(
      Type.String({
        description: 'nodeName is the name of the node the pod is assigned to.',
        default: '',
      }),
    ),
    nodeUID: Type.Optional(
      Type.String({
        description: 'nodeUID is the UID of the node the pod is assigned to.',
        default: '',
      }),
    ),
    podName: Type.Optional(
      Type.String({
        description: 'podName is the name of the pod into which the certificate will be mounted.',
        default: '',
      }),
    ),
    podUID: Type.Optional(
      Type.String({
        description: 'podUID is the UID of the pod into which the certificate will be mounted.',
        default: '',
      }),
    ),
    serviceAccountName: Type.Optional(
      Type.String({
        description: 'serviceAccountName is the name of the service account the pod is running as.',
        default: '',
      }),
    ),
    serviceAccountUID: Type.Optional(
      Type.String({
        description: 'serviceAccountUID is the UID of the service account the pod is running as.',
        default: '',
      }),
    ),
    signerName: Type.Optional(
      Type.String({
        description:
          'signerName indicates the requested signer.\n\nAll signer names beginning with `kubernetes.io` are reserved for use by the Kubernetes project.  There is currently one well-known signer documented by the Kubernetes project, `kubernetes.io/kube-apiserver-client-pod`, which will issue client certificates understood by kube-apiserver.  It is currently unimplemented.',
        default: '',
      }),
    ),
    stubPKCS10Request: Type.String({
      description:
        'stubPKCS10Request is a PKCS#10 certificate signing request (DER-serialized) generated by Kubelet using the subject private key.\n\nMost signer implementations will ignore the contents of the CSR except to extract the subject public key. The API server automatically verifies the CSR signature during admission, so the signer does not need to repeat the verification.  CSRs generated by kubelet are completely empty.\n\nThe subject public key must be one of RSA3072, RSA4096, ECDSAP256, ECDSAP384, ECDSAP521, ED25519, MLDSA44, MLDSA65, or MLDSA87. Note that this list may be expanded in the future.\n\nSigner implementations do not need to support all key types supported by kube-apiserver and kubelet.  If a signer does not support the key type used for a given PodCertificateRequest, it must deny the request by setting a status.conditions entry with a type of "Denied" and a reason of "UnsupportedKeyType". It may also suggest a key type that it does support in the message field.',
    }),
    unverifiedUserAnnotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'unverifiedUserAnnotations allow pod authors to pass additional information to the signer implementation.  Kubernetes does not restrict or validate this metadata in any way.\n\nEntries are subject to the same validation as object metadata annotations, with the addition that all keys must be domain-prefixed. No restrictions are placed on values, except an overall size limitation on the entire field.\n\nSigners should document the keys and values they support.  Signers should deny requests that contain keys they do not recognize.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.PodCertificateRequestSpec',
    description:
      'PodCertificateRequestSpec describes the certificate request.  All fields are immutable after creation.',
  },
)

export type IoK8sApiCertificatesV1PodCertificateRequestSpec = Static<
  typeof IoK8sApiCertificatesV1PodCertificateRequestSpecSchema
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

export const IoK8sApiCertificatesV1PodCertificateRequestStatusSchema = Type.Object(
  {
    beginRefreshAt: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    certificateChain: Type.Optional(
      Type.String({
        description:
          'certificateChain is populated with an issued certificate by the signer. This field is set via the /status subresource. Once populated, this field is immutable.\n\nIf the certificate signing request is denied, a condition of type "Denied" is added and this field remains empty. If the signer cannot issue the certificate, a condition of type "Failed" is added and this field remains empty.\n\nValidation requirements:\n 1. certificateChain must consist of one or more PEM-formatted certificates.\n 2. Each entry must be a valid PEM-wrapped, DER-encoded ASN.1 Certificate as\n    described in section 4 of RFC5280.\n\nIf more than one block is present, and the definition of the requested spec.signerName does not indicate otherwise, the first block is the issued certificate, and subsequent blocks should be treated as intermediate certificates and presented in TLS handshakes.  When projecting the chain into a pod volume, kubelet will drop any data in-between the PEM blocks, as well as any PEM block headers.',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(IoK8sApimachineryPkgApisMetaV1ConditionSchema, {
        description:
          'conditions applied to the request.\n\nThe types "Issued", "Denied", and "Failed" have special handling.  At most one of these conditions may be present, and they must have status "True".\n\nIf the request is denied with `Reason=UnsupportedKeyType`, the signer may suggest a key type that will work in the message field.',
      }),
    ),
    notAfter: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    notBefore: Type.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
  },
  {
    ref: 'io.k8s.api.certificates.v1.PodCertificateRequestStatus',
    description:
      'PodCertificateRequestStatus describes the status of the request, and holds the certificate data if the request is issued.',
  },
)

export type IoK8sApiCertificatesV1PodCertificateRequestStatus = Static<
  typeof IoK8sApiCertificatesV1PodCertificateRequestStatusSchema
>

export const IoK8sApiCertificatesV1PodCertificateRequestSchema = Type.Object(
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
        description: 'metadata contains the object metadata.',
      }),
    ),
    spec: Type.Optional(
      Type.Intersect([IoK8sApiCertificatesV1PodCertificateRequestSpecSchema], {
        default: {},
        description: 'spec contains the details about the certificate being requested.',
      }),
    ),
    status: Type.Optional(
      Type.Intersect([IoK8sApiCertificatesV1PodCertificateRequestStatusSchema], {
        default: {},
        description: 'status contains the issued certificate, and a standard set of conditions.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.PodCertificateRequest',
    description:
      'PodCertificateRequest encodes a pod requesting a certificate from a given signer.\n\nKubelets use this API to implement podCertificate projected volumes',
  },
)

export type IoK8sApiCertificatesV1PodCertificateRequest = Static<
  typeof IoK8sApiCertificatesV1PodCertificateRequestSchema
>

export const IoK8sApiCertificatesV1PodCertificateRequestListSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: Type.Array(IoK8sApiCertificatesV1PodCertificateRequestSchema, {
      description: 'items is a collection of PodCertificateRequest objects',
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
        description: 'metadata contains the list metadata.',
      }),
    ),
  },
  {
    ref: 'io.k8s.api.certificates.v1.PodCertificateRequestList',
    description: 'PodCertificateRequestList is a collection of PodCertificateRequest objects',
  },
)

export type IoK8sApiCertificatesV1PodCertificateRequestList = Static<
  typeof IoK8sApiCertificatesV1PodCertificateRequestListSchema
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
