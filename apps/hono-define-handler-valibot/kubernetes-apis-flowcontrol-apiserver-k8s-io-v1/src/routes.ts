import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IoK8sApiFlowcontrolV1ExemptPriorityLevelConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      lendablePercent: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "lendablePercent prescribes the fraction of the level's NominalCL that can be borrowed by other priority levels.  This value of this field must be between 0 and 100, inclusive, and it defaults to 0. The number of seats that other levels can borrow from this level, known as this level's LendableConcurrencyLimit (LendableCL), is defined as follows.\n\nLendableCL(i) = round( NominalCL(i) * lendablePercent(i)/100.0 )",
        ),
      ),
      nominalConcurrencyShares: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "nominalConcurrencyShares (NCS) contributes to the computation of the NominalConcurrencyLimit (NominalCL) of this level. This is the number of execution seats nominally reserved for this priority level. This DOES NOT limit the dispatching from this priority level but affects the other priority levels through the borrowing mechanism. The server's concurrency limit (ServerCL) is divided among all the priority levels in proportion to their NCS values:\n\nNominalCL(i)  = ceil( ServerCL * NCS(i) / sum_ncs ) sum_ncs = sum[priority level k] NCS(k)\n\nBigger numbers mean a larger nominal concurrency limit, at the expense of every other priority level. This field has a default value of zero.",
        ),
      ),
    }),
  ),
  v.description(
    'ExemptPriorityLevelConfiguration describes the configurable aspects of the handling of exempt requests. In the mandatory exempt configuration object the values in the fields here can be modified by authorized users, unlike the rest of the `spec`.',
  ),
)

export type IoK8sApiFlowcontrolV1ExemptPriorityLevelConfiguration = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1ExemptPriorityLevelConfigurationSchema
>

export const IoK8sApiFlowcontrolV1FlowDistinguisherMethodSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'type is the type of flow distinguisher method The supported types are "ByUser" and "ByNamespace". Required.',
      ),
    ),
  }),
  v.description('FlowDistinguisherMethod specifies the method of a flow distinguisher.'),
)

export type IoK8sApiFlowcontrolV1FlowDistinguisherMethod = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1FlowDistinguisherMethodSchema
>

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
  ),
)

export type IoK8sApimachineryPkgApisMetaV1Time = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema
>

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = v.pipe(
  v.object({}),
  v.description(
    "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
  ),
)

export type IoK8sApimachineryPkgApisMetaV1FieldsV1 = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1FieldsV1Schema
>

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = v.pipe(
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
)

export type IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema
>

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = v.pipe(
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
)

export type IoK8sApimachineryPkgApisMetaV1OwnerReference = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema
>

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = v.pipe(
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
)

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema
>

export const IoK8sApiFlowcontrolV1PriorityLevelConfigurationReferenceSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'name is the name of the priority level configuration being referenced Required.',
      ),
    ),
  }),
  v.description(
    'PriorityLevelConfigurationReference contains information that points to the "request-priority" being used.',
  ),
)

export type IoK8sApiFlowcontrolV1PriorityLevelConfigurationReference = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1PriorityLevelConfigurationReferenceSchema
>

export const IoK8sApiFlowcontrolV1NonResourcePolicyRuleSchema = v.pipe(
  v.object({
    nonResourceURLs: v.pipe(
      v.array(v.string()),
      v.description(
        'nonResourceURLs is a set of url prefixes that a user should have access to and may not be empty. For example:\n  - "/healthz" is legal\n  - "/hea*" is illegal\n  - "/hea" is legal but matches nothing\n  - "/hea/*" also matches nothing\n  - "/healthz/*" matches all per-component health checks.\n"*" matches all non-resource urls. if it is present, it must be the only entry. Required.',
      ),
    ),
    verbs: v.pipe(
      v.array(v.string()),
      v.description(
        'verbs is a list of matching verbs and may not be empty. "*" matches all verbs. If it is present, it must be the only entry. Required.',
      ),
    ),
  }),
  v.description(
    'NonResourcePolicyRule is a predicate that matches non-resource requests according to their verb and the target non-resource URL. A NonResourcePolicyRule matches a request if and only if both (a) at least one member of verbs matches the request and (b) at least one member of nonResourceURLs matches the request.',
  ),
)

export type IoK8sApiFlowcontrolV1NonResourcePolicyRule = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1NonResourcePolicyRuleSchema
>

export const IoK8sApiFlowcontrolV1ResourcePolicyRuleSchema = v.pipe(
  v.object({
    apiGroups: v.pipe(
      v.array(v.string()),
      v.description(
        'apiGroups is a list of matching API groups and may not be empty. "*" matches all API groups and, if present, must be the only entry. Required.',
      ),
    ),
    clusterScope: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'clusterScope indicates whether to match requests that do not specify a namespace (which happens either because the resource is not namespaced or the request targets all namespaces). If this field is omitted or false then the `namespaces` field must contain a non-empty list.',
        ),
      ),
    ),
    namespaces: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'namespaces is a list of target namespaces that restricts matches.  A request that specifies a target namespace matches only if either (a) this list contains that target namespace or (b) this list contains "*".  Note that "*" matches any specified namespace but does not match a request that _does not specify_ a namespace (see the `clusterScope` field for that). This list may be empty, but only if `clusterScope` is true.',
        ),
      ),
    ),
    resources: v.pipe(
      v.array(v.string()),
      v.description(
        'resources is a list of matching resources (i.e., lowercase and plural) with, if desired, subresource.  For example, [ "services", "nodes/status" ].  This list may not be empty. "*" matches all resources and, if present, must be the only entry. Required.',
      ),
    ),
    verbs: v.pipe(
      v.array(v.string()),
      v.description(
        'verbs is a list of matching verbs and may not be empty. "*" matches all verbs and, if present, must be the only entry. Required.',
      ),
    ),
  }),
  v.description(
    'ResourcePolicyRule is a predicate that matches some resource requests, testing the request\'s verb and the target resource. A ResourcePolicyRule matches a resource request if and only if: (a) at least one member of verbs matches the request, (b) at least one member of apiGroups matches the request, (c) at least one member of resources matches the request, and (d) either (d1) the request does not specify a namespace (i.e., `Namespace==""`) and clusterScope is true or (d2) the request specifies a namespace and least one member of namespaces matches the request\'s namespace.',
  ),
)

export type IoK8sApiFlowcontrolV1ResourcePolicyRule = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1ResourcePolicyRuleSchema
>

export const IoK8sApiFlowcontrolV1GroupSubjectSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'name is the user group that matches, or "*" to match all user groups. See https://github.com/kubernetes/apiserver/blob/master/pkg/authentication/user/user.go for some well-known group names. Required.',
      ),
    ),
  }),
  v.description('GroupSubject holds detailed information for group-kind subject.'),
)

export type IoK8sApiFlowcontrolV1GroupSubject = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1GroupSubjectSchema
>

export const IoK8sApiFlowcontrolV1ServiceAccountSubjectSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'name is the name of matching ServiceAccount objects, or "*" to match regardless of name. Required.',
      ),
    ),
    namespace: v.pipe(
      v.optional(v.string(), ''),
      v.description('namespace is the namespace of matching ServiceAccount objects. Required.'),
    ),
  }),
  v.description(
    'ServiceAccountSubject holds detailed information for service-account-kind subject.',
  ),
)

export type IoK8sApiFlowcontrolV1ServiceAccountSubject = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1ServiceAccountSubjectSchema
>

export const IoK8sApiFlowcontrolV1UserSubjectSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.optional(v.string(), ''),
      v.description('name is the username that matches, or "*" to match all usernames. Required.'),
    ),
  }),
  v.description('UserSubject holds detailed information for user-kind subject.'),
)

export type IoK8sApiFlowcontrolV1UserSubject = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1UserSubjectSchema
>

export const IoK8sApiFlowcontrolV1SubjectSchema = v.pipe(
  v.object({
    group: v.optional(
      v.pipe(
        IoK8sApiFlowcontrolV1GroupSubjectSchema,
        v.description('group matches based on user group name.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), ''),
      v.description('kind indicates which one of the other fields is non-empty. Required'),
    ),
    serviceAccount: v.optional(
      v.pipe(
        IoK8sApiFlowcontrolV1ServiceAccountSubjectSchema,
        v.description('serviceAccount matches ServiceAccounts.'),
      ),
    ),
    user: v.optional(
      v.pipe(
        IoK8sApiFlowcontrolV1UserSubjectSchema,
        v.description('user matches based on username.'),
      ),
    ),
  }),
  v.description(
    'Subject matches the originator of a request, as identified by the request authentication system. There are three ways of matching an originator; by user, group, or service account.',
  ),
)

export type IoK8sApiFlowcontrolV1Subject = v.InferOutput<typeof IoK8sApiFlowcontrolV1SubjectSchema>

export const IoK8sApiFlowcontrolV1PolicyRulesWithSubjectsSchema = v.pipe(
  v.object({
    nonResourceRules: v.optional(
      v.pipe(
        v.array(IoK8sApiFlowcontrolV1NonResourcePolicyRuleSchema),
        v.description(
          'nonResourceRules is a list of NonResourcePolicyRules that identify matching requests according to their verb and the target non-resource URL.',
        ),
      ),
    ),
    resourceRules: v.optional(
      v.pipe(
        v.array(IoK8sApiFlowcontrolV1ResourcePolicyRuleSchema),
        v.description(
          'resourceRules is a slice of ResourcePolicyRules that identify matching requests according to their verb and the target resource. At least one of `resourceRules` and `nonResourceRules` has to be non-empty.',
        ),
      ),
    ),
    subjects: v.pipe(
      v.array(IoK8sApiFlowcontrolV1SubjectSchema),
      v.description(
        'subjects is the list of normal user, serviceaccount, or group that this rule cares about. There must be at least one member in this slice. A slice that includes both the system:authenticated and system:unauthenticated user groups matches every request. Required.',
      ),
    ),
  }),
  v.description(
    'PolicyRulesWithSubjects prescribes a test that applies to a request to an apiserver. The test considers the subject making the request, the verb being requested, and the resource to be acted upon. This PolicyRulesWithSubjects matches a request if and only if both (a) at least one member of subjects matches the request and (b) at least one member of resourceRules or nonResourceRules matches the request.',
  ),
)

export type IoK8sApiFlowcontrolV1PolicyRulesWithSubjects = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1PolicyRulesWithSubjectsSchema
>

export const IoK8sApiFlowcontrolV1FlowSchemaSpecSchema = v.pipe(
  v.object({
    distinguisherMethod: v.optional(
      v.pipe(
        IoK8sApiFlowcontrolV1FlowDistinguisherMethodSchema,
        v.description(
          'distinguisherMethod defines how to compute the flow distinguisher for requests that match this schema. `nil` specifies that the distinguisher is disabled and thus will always be the empty string.',
        ),
      ),
    ),
    matchingPrecedence: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        0,
      ),
      v.description(
        'matchingPrecedence is used to choose among the FlowSchemas that match a given request. The chosen FlowSchema is among those with the numerically lowest (which we take to be logically highest) MatchingPrecedence.  Each MatchingPrecedence value must be ranged in [1,10000]. Note that if the precedence is not specified, it will be set to 1000 as default.',
      ),
    ),
    priorityLevelConfiguration: v.pipe(
      v.optional(IoK8sApiFlowcontrolV1PriorityLevelConfigurationReferenceSchema, {}),
      v.description(
        'priorityLevelConfiguration should reference a PriorityLevelConfiguration in the cluster. If the reference cannot be resolved, the FlowSchema will be ignored and marked as invalid in its status. Required.',
      ),
    ),
    rules: v.optional(
      v.pipe(
        v.array(IoK8sApiFlowcontrolV1PolicyRulesWithSubjectsSchema),
        v.description(
          'rules describes which requests will match this flow schema. This FlowSchema matches a request if and only if at least one member of rules matches the request. if it is an empty slice, there will be no requests matching the FlowSchema.',
        ),
      ),
    ),
  }),
  v.description("FlowSchemaSpec describes how the FlowSchema's specification looks like."),
)

export type IoK8sApiFlowcontrolV1FlowSchemaSpec = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1FlowSchemaSpecSchema
>

export const IoK8sApiFlowcontrolV1FlowSchemaConditionSchema = v.pipe(
  v.object({
    lastTransitionTime: v.optional(
      v.pipe(
        IoK8sApimachineryPkgApisMetaV1TimeSchema,
        v.description(
          'lastTransitionTime is the last time the condition transitioned from one status to another.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'message is a human-readable message indicating details about last transition.',
        ),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "reason is a unique, one-word, CamelCase reason for the condition's last transition.",
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'status is the status of the condition. Should be specified and set to one of True, False, Unknown.',
        ),
      ),
    ),
    type: v.pipe(v.string(), v.description('type is the type of the condition. Required.')),
  }),
  v.description('FlowSchemaCondition describes conditions for a FlowSchema.'),
)

export type IoK8sApiFlowcontrolV1FlowSchemaCondition = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1FlowSchemaConditionSchema
>

export const IoK8sApiFlowcontrolV1FlowSchemaStatusSchema = v.pipe(
  v.partial(
    v.object({
      conditions: v.pipe(
        v.array(IoK8sApiFlowcontrolV1FlowSchemaConditionSchema),
        v.description('`conditions` is a list of the current states of FlowSchema.'),
      ),
    }),
  ),
  v.description('FlowSchemaStatus represents the current state of a FlowSchema.'),
)

export type IoK8sApiFlowcontrolV1FlowSchemaStatus = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1FlowSchemaStatusSchema
>

export const IoK8sApiFlowcontrolV1FlowSchemaSchema = v.pipe(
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
      v.optional(IoK8sApiFlowcontrolV1FlowSchemaSpecSchema, {}),
      v.description(
        'spec is the specification of the desired behavior of a FlowSchema. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      ),
    ),
    status: v.pipe(
      v.optional(IoK8sApiFlowcontrolV1FlowSchemaStatusSchema, {}),
      v.description(
        'status is the current status of a FlowSchema. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      ),
    ),
  }),
  v.description(
    'FlowSchema defines the schema of a group of flows. Note that a flow is made up of a set of inbound API requests with similar attributes and is identified by a pair of strings: the name of the FlowSchema and a "flow distinguisher".',
  ),
)

export type IoK8sApiFlowcontrolV1FlowSchema = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1FlowSchemaSchema
>

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = v.pipe(
  v.object({
    selector: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
      ),
    ),
  }),
  v.description(
    'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
  ),
)

export type IoK8sApimachineryPkgApisMetaV1ShardInfo = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1ShardInfoSchema
>

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = v.pipe(
  v.partial(
    v.object({
      continue: v.pipe(
        v.string(),
        v.description(
          'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
        ),
      ),
      remainingItemCount: v.pipe(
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
          'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
        ),
      ),
      resourceVersion: v.pipe(
        v.string(),
        v.description(
          "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
        ),
      ),
      selfLink: v.pipe(
        v.string(),
        v.description(
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
        ),
      ),
      shardInfo: v.pipe(
        IoK8sApimachineryPkgApisMetaV1ShardInfoSchema,
        v.description(
          'shardInfo is set when the list is a filtered subset of the full collection, as selected by a shard selector on the request. It echoes back the selector so clients can verify which shard they received and merge sharded responses. Clients should not cache sharded list responses as a full representation of the collection.\n\nThis is a beta field and is enabled by default via the ShardedListAndWatch feature gate.',
        ),
      ),
    }),
  ),
  v.description(
    'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
  ),
)

export type IoK8sApimachineryPkgApisMetaV1ListMeta = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1ListMetaSchema
>

export const IoK8sApiFlowcontrolV1FlowSchemaListSchema = v.pipe(
  v.object({
    apiVersion: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
        ),
      ),
    ),
    items: v.pipe(
      v.array(IoK8sApiFlowcontrolV1FlowSchemaSchema),
      v.description('`items` is a list of FlowSchemas.'),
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
      v.optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema, {}),
      v.description(
        '`metadata` is the standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
      ),
    ),
  }),
  v.description('FlowSchemaList is a list of FlowSchema objects.'),
)

export type IoK8sApiFlowcontrolV1FlowSchemaList = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1FlowSchemaListSchema
>

export const IoK8sApiFlowcontrolV1QueuingConfigurationSchema = v.pipe(
  v.object({
    handSize: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        0,
      ),
      v.description(
        "handSize is a small positive number that configures the shuffle sharding of requests into queues.  When enqueuing a request at this priority level the request's flow identifier (a string pair) is hashed and the hash value is used to shuffle the list of queues and deal a hand of the size specified here.  The request is put into one of the shortest queues in that hand. `handSize` must be no larger than `queues`, and should be significantly smaller (so that a few heavy flows do not saturate most of the queues).  See the user-facing documentation for more extensive guidance on setting this field.  This field has a default value of 8.",
      ),
    ),
    queueLengthLimit: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        0,
      ),
      v.description(
        'queueLengthLimit is the maximum number of requests allowed to be waiting in a given queue of this priority level at a time; excess requests are rejected.  This value must be positive.  If not specified, it will be defaulted to 50.',
      ),
    ),
    queues: v.pipe(
      v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        0,
      ),
      v.description(
        'queues is the number of queues for this priority level. The queues exist independently at each apiserver. The value must be positive.  Setting it to 1 effectively precludes shufflesharding and thus makes the distinguisher method of associated flow schemas irrelevant.  This field has a default value of 64.',
      ),
    ),
  }),
  v.description('QueuingConfiguration holds the configuration parameters for queuing'),
)

export type IoK8sApiFlowcontrolV1QueuingConfiguration = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1QueuingConfigurationSchema
>

export const IoK8sApiFlowcontrolV1LimitResponseSchema = v.pipe(
  v.object({
    queuing: v.optional(
      v.pipe(
        IoK8sApiFlowcontrolV1QueuingConfigurationSchema,
        v.description(
          'queuing holds the configuration parameters for queuing. This field may be non-empty only if `type` is `"Queue"`.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'type is "Queue" or "Reject". "Queue" means that requests that can not be executed upon arrival are held in a queue until they can be executed or a queuing limit is reached. "Reject" means that requests that can not be executed upon arrival are rejected. Required.',
      ),
    ),
  }),
  v.description('LimitResponse defines how to handle requests that can not be executed right now.'),
)

export type IoK8sApiFlowcontrolV1LimitResponse = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1LimitResponseSchema
>

export const IoK8sApiFlowcontrolV1LimitedPriorityLevelConfigurationSchema = v.pipe(
  v.object({
    borrowingLimitPercent: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "borrowingLimitPercent configures a limit on how many seats this priority level can borrow from other priority levels, if present. The limit is known as this level's BorrowingConcurrencyLimit (BorrowingCL) and is a limit on the total number of seats that this level may borrow at any one time. This field holds the ratio of that limit to the level's nominal concurrency limit. When this field is non-nil, it must hold a non-negative integer and the limit is calculated as follows.\n\nBorrowingCL(i) = round( NominalCL(i) * borrowingLimitPercent(i)/100.0 )\n\nThe value of this field can be more than 100, implying that this priority level can borrow a number of seats that is greater than its own nominal concurrency limit (NominalCL). When this field is left `nil`, the limit is effectively infinite.",
        ),
      ),
    ),
    lendablePercent: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "lendablePercent prescribes the fraction of the level's NominalCL that can be borrowed by other priority levels. The value of this field must be between 0 and 100, inclusive, and it defaults to 0. The number of seats that other levels can borrow from this level, known as this level's LendableConcurrencyLimit (LendableCL), is defined as follows.\n\nLendableCL(i) = round( NominalCL(i) * lendablePercent(i)/100.0 )",
        ),
      ),
    ),
    limitResponse: v.pipe(
      v.optional(IoK8sApiFlowcontrolV1LimitResponseSchema, {}),
      v.description(
        'limitResponse indicates what to do with requests that can not be executed right now',
      ),
    ),
    nominalConcurrencyShares: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'nominalConcurrencyShares (NCS) contributes to the computation of the NominalConcurrencyLimit (NominalCL) of this level. This is the number of execution seats available at this priority level. This is used both for requests dispatched from this priority level as well as requests dispatched from other priority levels borrowing seats from this level. The server\'s concurrency limit (ServerCL) is divided among the Limited priority levels in proportion to their NCS values:\n\nNominalCL(i)  = ceil( ServerCL * NCS(i) / sum_ncs ) sum_ncs = sum[priority level k] NCS(k)\n\nBigger numbers mean a larger nominal concurrency limit, at the expense of every other priority level.\n\nIf not specified, this field defaults to a value of 30.\n\nSetting this field to zero supports the construction of a "jail" for this priority level that is used to hold some request(s)',
        ),
      ),
    ),
  }),
  v.description(
    'LimitedPriorityLevelConfiguration specifies how to handle requests that are subject to limits. It addresses two issues:\n  - How are requests for this priority level limited?\n  - What should be done with requests that exceed the limit?',
  ),
)

export type IoK8sApiFlowcontrolV1LimitedPriorityLevelConfiguration = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1LimitedPriorityLevelConfigurationSchema
>

export const IoK8sApiFlowcontrolV1PriorityLevelConfigurationSpecSchema = v.pipe(
  v.object({
    exempt: v.optional(
      v.pipe(
        IoK8sApiFlowcontrolV1ExemptPriorityLevelConfigurationSchema,
        v.description(
          'exempt specifies how requests are handled for an exempt priority level. This field MUST be empty if `type` is `"Limited"`. This field MAY be non-empty if `type` is `"Exempt"`. If empty and `type` is `"Exempt"` then the default values for `ExemptPriorityLevelConfiguration` apply.',
        ),
      ),
    ),
    limited: v.optional(
      v.pipe(
        IoK8sApiFlowcontrolV1LimitedPriorityLevelConfigurationSchema,
        v.description(
          'limited specifies how requests are handled for a Limited priority level. This field must be non-empty if and only if type is `"Limited"`.',
        ),
      ),
    ),
    type: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'type indicates whether this priority level is subject to limitation on request execution.  A value of `"Exempt"` means that requests of this priority level are not subject to a limit (and thus are never queued) and do not detract from the capacity made available to other priority levels.  A value of `"Limited"` means that (a) requests of this priority level _are_ subject to limits and (b) some of the server\'s limited capacity is made available exclusively to this priority level. Required.',
      ),
    ),
  }),
  v.description('PriorityLevelConfigurationSpec specifies the configuration of a priority level.'),
)

export type IoK8sApiFlowcontrolV1PriorityLevelConfigurationSpec = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1PriorityLevelConfigurationSpecSchema
>

export const IoK8sApiFlowcontrolV1PriorityLevelConfigurationConditionSchema = v.pipe(
  v.object({
    lastTransitionTime: v.optional(
      v.pipe(
        IoK8sApimachineryPkgApisMetaV1TimeSchema,
        v.description(
          'lastTransitionTime is the last time the condition transitioned from one status to another.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'message is a human-readable message indicating details about last transition.',
        ),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "reason is a unique, one-word, CamelCase reason for the condition's last transition.",
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'status is the status of the condition. Should be specified and set to one of True, False, Unknown.',
        ),
      ),
    ),
    type: v.pipe(v.string(), v.description('type is the type of the condition. Required.')),
  }),
  v.description('PriorityLevelConfigurationCondition defines the condition of priority level.'),
)

export type IoK8sApiFlowcontrolV1PriorityLevelConfigurationCondition = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1PriorityLevelConfigurationConditionSchema
>

export const IoK8sApiFlowcontrolV1PriorityLevelConfigurationStatusSchema = v.pipe(
  v.partial(
    v.object({
      conditions: v.pipe(
        v.array(IoK8sApiFlowcontrolV1PriorityLevelConfigurationConditionSchema),
        v.description('`conditions` is the current state of "request-priority".'),
      ),
    }),
  ),
  v.description(
    'PriorityLevelConfigurationStatus represents the current state of a "request-priority".',
  ),
)

export type IoK8sApiFlowcontrolV1PriorityLevelConfigurationStatus = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1PriorityLevelConfigurationStatusSchema
>

export const IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema = v.pipe(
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
      v.optional(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSpecSchema, {}),
      v.description(
        'spec is the specification of the desired behavior of a "request-priority". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      ),
    ),
    status: v.pipe(
      v.optional(IoK8sApiFlowcontrolV1PriorityLevelConfigurationStatusSchema, {}),
      v.description(
        'status is the current status of a "request-priority". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      ),
    ),
  }),
  v.description('PriorityLevelConfiguration represents the configuration of a priority level.'),
)

export type IoK8sApiFlowcontrolV1PriorityLevelConfiguration = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema
>

export const IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema = v.pipe(
  v.object({
    apiVersion: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
        ),
      ),
    ),
    items: v.pipe(
      v.array(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
      v.description('`items` is a list of request-priorities.'),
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
      v.optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema, {}),
      v.description(
        "`metadata` is the standard object's metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
      ),
    ),
  }),
  v.description('PriorityLevelConfigurationList is a list of PriorityLevelConfiguration objects.'),
)

export type IoK8sApiFlowcontrolV1PriorityLevelConfigurationList = v.InferOutput<
  typeof IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = v.pipe(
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
)

export type IoK8sApimachineryPkgApisMetaV1APIResource = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = v.pipe(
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
)

export type IoK8sApimachineryPkgApisMetaV1APIResourceList = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema
>

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = v.pipe(
  v.partial(
    v.object({
      resourceVersion: v.pipe(v.string(), v.description('Specifies the target ResourceVersion')),
      uid: v.pipe(v.string(), v.description('Specifies the target UID.')),
    }),
  ),
  v.description(
    'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
  ),
)

export type IoK8sApimachineryPkgApisMetaV1Preconditions = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1PreconditionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(
        v.string(),
        v.description(
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
        ),
      ),
      dryRun: v.pipe(
        v.array(v.string()),
        v.description(
          'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
        ),
      ),
      gracePeriodSeconds: v.pipe(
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
          'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
        ),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: v.pipe(
        v.boolean(),
        v.description(
          'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
        ),
      ),
      orphanDependents: v.pipe(
        v.boolean(),
        v.description(
          'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
        ),
      ),
      preconditions: v.pipe(
        IoK8sApimachineryPkgApisMetaV1PreconditionsSchema,
        v.description(
          'Must be fulfilled before a deletion is carried out. If not possible, a 409 Conflict status will be returned.',
        ),
      ),
      propagationPolicy: v.pipe(
        v.string(),
        v.description(
          "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
        ),
      ),
    }),
  ),
  v.description('DeleteOptions may be provided when deleting an API object.'),
)

export type IoK8sApimachineryPkgApisMetaV1DeleteOptions = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = v.pipe(
  v.object({}),
  v.description(
    'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
  ),
)

export type IoK8sApimachineryPkgApisMetaV1Patch = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1PatchSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = v.pipe(
  v.partial(
    v.object({
      field: v.pipe(
        v.string(),
        v.description(
          'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
        ),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
        ),
      ),
    }),
  ),
  v.description(
    'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
  ),
)

export type IoK8sApimachineryPkgApisMetaV1StatusCause = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1StatusCauseSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = v.pipe(
  v.partial(
    v.object({
      causes: v.pipe(
        v.array(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema),
        v.description(
          'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
        ),
      ),
      group: v.pipe(
        v.string(),
        v.description(
          'The group attribute of the resource associated with the status StatusReason.',
        ),
      ),
      kind: v.pipe(
        v.string(),
        v.description(
          'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
        ),
      ),
      retryAfterSeconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description(
          'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
        ),
      ),
    }),
  ),
  v.description(
    'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
  ),
)

export type IoK8sApimachineryPkgApisMetaV1StatusDetails = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = v.pipe(
  v.object({
    apiVersion: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
        ),
      ),
    ),
    code: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Suggested HTTP return code for this status, 0 if not set.'),
      ),
    ),
    details: v.optional(
      v.pipe(
        IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema,
        v.description(
          'Extended data associated with the reason.  Each reason may define its own extended details. This field is optional and the data returned is not guaranteed to conform to any schema except that defined by the reason type.',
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
    message: v.optional(
      v.pipe(
        v.string(),
        v.description('A human-readable description of the status of this operation.'),
      ),
    ),
    metadata: v.pipe(
      v.optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema, {}),
      v.description(
        'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
        ),
      ),
    ),
  }),
  v.description("Status is a return value for calls that don't return other objects."),
)

export type IoK8sApimachineryPkgApisMetaV1Status = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1StatusSchema
>

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = v.pipe(
  v.object({}),
  v.description(
    'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
  ),
)

export type IoK8sApimachineryPkgRuntimeRawExtension = v.InferOutput<
  typeof IoK8sApimachineryPkgRuntimeRawExtensionSchema
>

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = v.pipe(
  v.object({
    object: v.pipe(
      IoK8sApimachineryPkgRuntimeRawExtensionSchema,
      v.description(
        'Object is:\n * If Type is Added or Modified: the new state of the object.\n * If Type is Deleted: the state of the object immediately before deletion.\n * If Type is Error: *Status is recommended; other types may make sense\n   depending on context.',
      ),
    ),
    type: v.optional(v.string(), ''),
  }),
  v.description('Event represents a single event to a watched resource.'),
)

export type IoK8sApimachineryPkgApisMetaV1WatchEvent = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1WatchEventSchema
>

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}

export const getApisFlowcontrolApiserverK8sIoV1IndexHandler = defineHandler({
  response: IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
})

export const getApisFlowcontrolApiserverK8sIoV1FlowschemasHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.string(),
      allowWatchBookmarks: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      continue: v.string(),
      fieldSelector: v.string(),
      labelSelector: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      resourceVersion: v.string(),
      resourceVersionMatch: v.string(),
      sendInitialEvents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      shardSelector: v.string(),
      timeoutSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      watch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: IoK8sApiFlowcontrolV1FlowSchemaListSchema,
})

export const postApisFlowcontrolApiserverK8sIoV1FlowschemasHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.string(),
      dryRun: v.string(),
      fieldManager: v.string(),
      fieldValidation: v.string(),
    }),
  ),
  response: IoK8sApiFlowcontrolV1FlowSchemaSchema,
})

export const deleteApisFlowcontrolApiserverK8sIoV1FlowschemasHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.string(),
      continue: v.string(),
      dryRun: v.string(),
      fieldSelector: v.string(),
      gracePeriodSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      labelSelector: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      orphanDependents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      propagationPolicy: v.string(),
      resourceVersion: v.string(),
      resourceVersionMatch: v.string(),
      sendInitialEvents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      shardSelector: v.string(),
      timeoutSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const getApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ pretty: v.string() })),
  response: IoK8sApiFlowcontrolV1FlowSchemaSchema,
})

export const putApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.string(),
      dryRun: v.string(),
      fieldManager: v.string(),
      fieldValidation: v.string(),
    }),
  ),
  response: IoK8sApiFlowcontrolV1FlowSchemaSchema,
})

export const deleteApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.string(),
      dryRun: v.string(),
      gracePeriodSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      orphanDependents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      propagationPolicy: v.string(),
    }),
  ),
  response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
})

export const patchApisFlowcontrolApiserverK8sIoV1FlowschemasNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.string(),
      dryRun: v.string(),
      fieldManager: v.string(),
      fieldValidation: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiFlowcontrolV1FlowSchemaSchema,
})

export const getApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ pretty: v.string() })),
  response: IoK8sApiFlowcontrolV1FlowSchemaSchema,
})

export const putApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.string(),
      dryRun: v.string(),
      fieldManager: v.string(),
      fieldValidation: v.string(),
    }),
  ),
  response: IoK8sApiFlowcontrolV1FlowSchemaSchema,
})

export const patchApisFlowcontrolApiserverK8sIoV1FlowschemasNameStatusHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.string(),
      dryRun: v.string(),
      fieldManager: v.string(),
      fieldValidation: v.string(),
      force: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
  response: IoK8sApiFlowcontrolV1FlowSchemaSchema,
})

export const getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.string(),
      allowWatchBookmarks: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      continue: v.string(),
      fieldSelector: v.string(),
      labelSelector: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      resourceVersion: v.string(),
      resourceVersionMatch: v.string(),
      sendInitialEvents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      shardSelector: v.string(),
      timeoutSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      watch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema,
})

export const postApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.string(),
      dryRun: v.string(),
      fieldManager: v.string(),
      fieldValidation: v.string(),
    }),
  ),
  response: IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
})

export const deleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsHandler =
  defineHandler({
    query: v.partial(
      v.object({
        pretty: v.string(),
        continue: v.string(),
        dryRun: v.string(),
        fieldSelector: v.string(),
        gracePeriodSeconds: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ignoreStoreReadErrorWithClusterBreakingPotential: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        labelSelector: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        orphanDependents: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        propagationPolicy: v.string(),
        resourceVersion: v.string(),
        resourceVersionMatch: v.string(),
        sendInitialEvents: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        shardSelector: v.string(),
        timeoutSeconds: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
  })

export const getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler =
  defineHandler({
    param: v.object({ name: v.string() }),
    query: v.partial(v.object({ pretty: v.string() })),
    response: IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  })

export const putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler =
  defineHandler({
    param: v.object({ name: v.string() }),
    query: v.partial(
      v.object({
        pretty: v.string(),
        dryRun: v.string(),
        fieldManager: v.string(),
        fieldValidation: v.string(),
      }),
    ),
    response: IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  })

export const deleteApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler =
  defineHandler({
    param: v.object({ name: v.string() }),
    query: v.partial(
      v.object({
        pretty: v.string(),
        dryRun: v.string(),
        gracePeriodSeconds: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        ignoreStoreReadErrorWithClusterBreakingPotential: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        orphanDependents: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        propagationPolicy: v.string(),
      }),
    ),
    response: IoK8sApimachineryPkgApisMetaV1StatusSchema,
  })

export const patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameHandler =
  defineHandler({
    param: v.object({ name: v.string() }),
    query: v.partial(
      v.object({
        pretty: v.string(),
        dryRun: v.string(),
        fieldManager: v.string(),
        fieldValidation: v.string(),
        force: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
    response: IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  })

export const getApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusHandler =
  defineHandler({
    param: v.object({ name: v.string() }),
    query: v.partial(v.object({ pretty: v.string() })),
    response: IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  })

export const putApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusHandler =
  defineHandler({
    param: v.object({ name: v.string() }),
    query: v.partial(
      v.object({
        pretty: v.string(),
        dryRun: v.string(),
        fieldManager: v.string(),
        fieldValidation: v.string(),
      }),
    ),
    response: IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  })

export const patchApisFlowcontrolApiserverK8sIoV1PrioritylevelconfigurationsNameStatusHandler =
  defineHandler({
    param: v.object({ name: v.string() }),
    query: v.partial(
      v.object({
        pretty: v.string(),
        dryRun: v.string(),
        fieldManager: v.string(),
        fieldValidation: v.string(),
        force: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    json: IoK8sApimachineryPkgApisMetaV1PatchSchema,
    response: IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  })

export const getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasHandler = defineHandler({
  query: v.partial(
    v.object({
      allowWatchBookmarks: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      continue: v.string(),
      fieldSelector: v.string(),
      labelSelector: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pretty: v.string(),
      resourceVersion: v.string(),
      resourceVersionMatch: v.string(),
      sendInitialEvents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      shardSelector: v.string(),
      timeoutSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      watch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisFlowcontrolApiserverK8sIoV1WatchFlowschemasNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      allowWatchBookmarks: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      continue: v.string(),
      fieldSelector: v.string(),
      labelSelector: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pretty: v.string(),
      resourceVersion: v.string(),
      resourceVersionMatch: v.string(),
      sendInitialEvents: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      shardSelector: v.string(),
      timeoutSeconds: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      watch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
})

export const getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsHandler =
  defineHandler({
    query: v.partial(
      v.object({
        allowWatchBookmarks: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        continue: v.string(),
        fieldSelector: v.string(),
        labelSelector: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pretty: v.string(),
        resourceVersion: v.string(),
        resourceVersionMatch: v.string(),
        sendInitialEvents: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        shardSelector: v.string(),
        timeoutSeconds: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        watch: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  })

export const getApisFlowcontrolApiserverK8sIoV1WatchPrioritylevelconfigurationsNameHandler =
  defineHandler({
    param: v.object({ name: v.string() }),
    query: v.partial(
      v.object({
        allowWatchBookmarks: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        continue: v.string(),
        fieldSelector: v.string(),
        labelSelector: v.string(),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pretty: v.string(),
        resourceVersion: v.string(),
        resourceVersionMatch: v.string(),
        sendInitialEvents: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        shardSelector: v.string(),
        timeoutSeconds: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        watch: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    response: IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
  })
