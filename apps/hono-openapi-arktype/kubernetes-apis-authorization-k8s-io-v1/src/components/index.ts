import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const IoK8sApiAuthorizationV1AuthorizationOptionsSchema = type({
  handledDecisionTypes: type('string[]').describe(
    'handledDecisionTypes specifies what decision types the client can handle in the context it is in. Currently valid values are: - [Allow, Deny, NoOpinion] (for conditions-unaware clients) or - [Allow, Deny, NoOpinion, ConditionsMap, Union, ...] (for conditions-aware clients) If the authorizer would like to return conditions, but the client does not opt in to handle those here,\n  the authorizer must fail closed to a safe unconditional decision\n  (Deny if any Deny conditions were present, otherwise NoOpinion).\nOrder does not matter in this slice; set semantics should be used. The server does not reject unrecognized decision types, but focuses on whether the client supports a mode that the server does. All clients must support "classic", conditions-unaware authorization.',
  ),
})
  .describe(
    "AuthorizationOptions contains options for specifying the client's authorization abilities.",
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.AuthorizationOptions' })

export type IoK8sApiAuthorizationV1AuthorizationOptions =
  typeof IoK8sApiAuthorizationV1AuthorizationOptionsSchema.infer

export const IoK8sApiAuthorizationV1ConditionSchema = type({
  'condition?': type('string').describe(
    'condition returns a string encoding of the condition to be evaluated. It is a pure, deterministic function from ConditionsData to a boolean (or error). Might or might not be human-readable. Optional, if the ID alone is enough for the authorizer to know how to evaluate the condition.',
  ),
  'description?': type('string').describe(
    'description is an optional human-friendly description that can be shown as an error message or for debugging. Optional.',
  ),
  id: type('string').describe(
    'id uniquely identifies this condition within the scope of the authorizer that authored it and ConditionsMap it is part of. Validated as a Kubernetes label key. Any domain of form *.k8s.io or *.kubernetes.io is reserved for Kubernetes use.',
  ),
  'type?': type('string').describe(
    'type describes the type of the condition, if there are multiple possibilities. Should be formatted as a Kubernetes label key. Any domain of form *.k8s.io or *.kubernetes.io is reserved for Kubernetes use. authorizer.kubernetes.io/cel is a conditions type for CEL, handled by kube-apiserver. Optional. Can be omitted if the authorizer already knows how to evaluate the condition.',
  ),
})
  .describe(
    'Condition represents a single authorization condition to be evaluated against data available later in the request chain, e.g. objects available in admission.',
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.Condition' })

export type IoK8sApiAuthorizationV1Condition = typeof IoK8sApiAuthorizationV1ConditionSchema.infer

export const IoK8sApiAuthorizationV1UnconditionalDecisionSchema = type({
  'evaluationError?': type('string').describe(
    'evaluationError is an indication that some error occurred during the authorization check. It is entirely possible to get an error and be able to continue determine authorization status in spite of it. For instance, RBAC can be missing a role, but enough roles are still present and bound to reason about the request.',
  ),
  'reason?': type('string').describe(
    'reason is optional. It indicates why a request was allowed or denied.',
  ),
})
  .describe('UnconditionalDecision represents the data associated with an unconditional decision.')
  .configure({ ref: 'io.k8s.api.authorization.v1.UnconditionalDecision' })

export type IoK8sApiAuthorizationV1UnconditionalDecision =
  typeof IoK8sApiAuthorizationV1UnconditionalDecisionSchema.infer

export const IoK8sApiAuthorizationV1ConditionsMapSchema = type({
  'allowConditions?': type(IoK8sApiAuthorizationV1ConditionSchema)
    .array()
    .describe(
      'allowConditions contains the conditions with Allow effect. If any such condition evaluates to true, the ConditionsMap as a whole must evaluate to Allow.',
    ),
  'denyConditions?': type(IoK8sApiAuthorizationV1ConditionSchema)
    .array()
    .describe(
      'denyConditions contains the conditions with Deny effect. If any such condition evaluates to true or error, the ConditionsMap as a whole must evaluate to Deny.',
    ),
  'noOpinionConditions?': type(IoK8sApiAuthorizationV1ConditionSchema)
    .array()
    .describe(
      'noOpinionConditions contains the conditions with NoOpinion effect. If any such condition evaluates to true or error, the ConditionsMap as a whole must evaluate to NoOpinion.',
    ),
})
  .describe(
    'ConditionsMap represents a map of conditions, keyed by ID across all conditions, across all effects. The ConditionsMap must have at least one Allow condition or at least one Deny condition. It cannot contain more than 128 conditions in total. The conditions are evaluated against data available later, to determine whether the authorizer that authored the conditions allows or denies the request. If all conditions in the map evaluate to false, the final decision must be NoOpinion.',
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.ConditionsMap' })

export type IoK8sApiAuthorizationV1ConditionsMap =
  typeof IoK8sApiAuthorizationV1ConditionsMapSchema.infer

export const IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema = scope({
  IoK8sApiAuthorizationV1UnconditionalDecisionSchema:
    IoK8sApiAuthorizationV1UnconditionalDecisionSchema,
  IoK8sApiAuthorizationV1ConditionsMapSchema: IoK8sApiAuthorizationV1ConditionsMapSchema,
  IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema: [
    {
      authorizerName: [
        'string',
        '@',
        'authorizerName details the name of the authorizer that authored the condition, such that the right Decision can be paired with the right authorizer when evaluating the conditions, even across API server replicas. The name must be stable over time. This name must be unique within a given union authorizer, not necessarily globally.',
      ],
      decision: [
        'IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema',
        '@',
        'decision carries the inner decision returned from the authorizer.',
      ],
    },
    '@',
    'NamedConditionsAwareDecision is a named ConditionsAwareDecision, returned by a unioned authorizer.',
  ],
  IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema: [
    {
      'allow?': [
        'IoK8sApiAuthorizationV1UnconditionalDecisionSchema',
        '@',
        'allow represents an unconditional Allow decision. Must be non-null when type == "Allow", otherwise this field must be unset.',
      ],
      'conditionsMap?': [
        'IoK8sApiAuthorizationV1ConditionsMapSchema',
        '@',
        'conditionsMap represents a conditional decision, modelled as a map of conditions. Must be non-null when type == "ConditionsMap", otherwise this field must be unset.',
      ],
      'deny?': [
        'IoK8sApiAuthorizationV1UnconditionalDecisionSchema',
        '@',
        'deny represents an unconditional Deny decision. Must be non-null when type == "Deny", otherwise this field must be unset.',
      ],
      'noOpinion?': [
        'IoK8sApiAuthorizationV1UnconditionalDecisionSchema',
        '@',
        'noOpinion represents an unconditional NoOpinion decision. Must be non-null when type == "NoOpinion", otherwise this field must be unset.',
      ],
      type: [
        'string',
        '@',
        'type describes the type of the decision, and acts as an enum discriminator.',
      ],
      'union?': [
        'IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema[]',
        '@',
        'union forms an ordered tree of decisions, where the union decision is represented by an internal node, and all other decision types are leaf nodes. During evaluation, the leaf decisions are evaluated in depth-first order, until an Allow or Deny decision is found. The order of the decisions should match the order of the authorizers in the union authorizer for interpretability, but the authorizerName is the map key. At least one of the leaves must be of type ConditionsMap, as otherwise the union could be trivially reduced to just a single Allow/Deny/NoOpinion.\n\nMust have at least one element when type == "Union", otherwise this field must be unset.',
      ],
    },
    '@',
    "ConditionsAwareDecision represents one authorizer's decision. It is an enum type, with variants described in ConditionsAwareDecisionType, plus a reason and error.",
  ],
})
  .export()
  .IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema.configure({
    ref: 'io.k8s.api.authorization.v1.ConditionsAwareDecision',
  })

export type IoK8sApiAuthorizationV1ConditionsAwareDecision =
  typeof IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema.infer

export const IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema = scope({
  IoK8sApiAuthorizationV1UnconditionalDecisionSchema:
    IoK8sApiAuthorizationV1UnconditionalDecisionSchema,
  IoK8sApiAuthorizationV1ConditionsMapSchema: IoK8sApiAuthorizationV1ConditionsMapSchema,
  IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema: [
    {
      authorizerName: [
        'string',
        '@',
        'authorizerName details the name of the authorizer that authored the condition, such that the right Decision can be paired with the right authorizer when evaluating the conditions, even across API server replicas. The name must be stable over time. This name must be unique within a given union authorizer, not necessarily globally.',
      ],
      decision: [
        'IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema',
        '@',
        'decision carries the inner decision returned from the authorizer.',
      ],
    },
    '@',
    'NamedConditionsAwareDecision is a named ConditionsAwareDecision, returned by a unioned authorizer.',
  ],
  IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema: [
    {
      'allow?': [
        'IoK8sApiAuthorizationV1UnconditionalDecisionSchema',
        '@',
        'allow represents an unconditional Allow decision. Must be non-null when type == "Allow", otherwise this field must be unset.',
      ],
      'conditionsMap?': [
        'IoK8sApiAuthorizationV1ConditionsMapSchema',
        '@',
        'conditionsMap represents a conditional decision, modelled as a map of conditions. Must be non-null when type == "ConditionsMap", otherwise this field must be unset.',
      ],
      'deny?': [
        'IoK8sApiAuthorizationV1UnconditionalDecisionSchema',
        '@',
        'deny represents an unconditional Deny decision. Must be non-null when type == "Deny", otherwise this field must be unset.',
      ],
      'noOpinion?': [
        'IoK8sApiAuthorizationV1UnconditionalDecisionSchema',
        '@',
        'noOpinion represents an unconditional NoOpinion decision. Must be non-null when type == "NoOpinion", otherwise this field must be unset.',
      ],
      type: [
        'string',
        '@',
        'type describes the type of the decision, and acts as an enum discriminator.',
      ],
      'union?': [
        'IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema[]',
        '@',
        'union forms an ordered tree of decisions, where the union decision is represented by an internal node, and all other decision types are leaf nodes. During evaluation, the leaf decisions are evaluated in depth-first order, until an Allow or Deny decision is found. The order of the decisions should match the order of the authorizers in the union authorizer for interpretability, but the authorizerName is the map key. At least one of the leaves must be of type ConditionsMap, as otherwise the union could be trivially reduced to just a single Allow/Deny/NoOpinion.\n\nMust have at least one element when type == "Union", otherwise this field must be unset.',
      ],
    },
    '@',
    "ConditionsAwareDecision represents one authorizer's decision. It is an enum type, with variants described in ConditionsAwareDecisionType, plus a reason and error.",
  ],
})
  .export()
  .IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema.configure({
    ref: 'io.k8s.api.authorization.v1.NamedConditionsAwareDecision',
  })

export type IoK8sApiAuthorizationV1NamedConditionsAwareDecision =
  typeof IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema.infer

export const IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirementSchema = type({
  key: type('string').describe('key is the field selector key that the requirement applies to.'),
  operator: type('string').describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. The list of operators may grow in the future.",
  ),
  'values?': type('string[]').describe(
    'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty.',
  ),
})
  .describe(
    'FieldSelectorRequirement is a selector that contains values, a key, and an operator that relates the key and values.',
  )
  .configure({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.FieldSelectorRequirement' })

export type IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirement =
  typeof IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirementSchema.infer

export const IoK8sApiAuthorizationV1FieldSelectorAttributesSchema = type({
  'rawSelector?': type('string').describe(
    "rawSelector is the serialization of a field selector that would be included in a query parameter. Webhook implementations are encouraged to ignore rawSelector. The kube-apiserver's *SubjectAccessReview will parse the rawSelector as long as the requirements are not present.",
  ),
  'requirements?': type(IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirementSchema)
    .array()
    .describe(
      'requirements is the parsed interpretation of a field selector. All requirements must be met for a resource instance to match the selector. Webhook implementations should handle requirements, but how to handle them is up to the webhook. Since requirements can only limit the request, it is safe to authorize as unlimited request if the requirements are not understood.',
    ),
})
  .describe(
    'FieldSelectorAttributes indicates a field limited access. Webhook authors are encouraged to * ensure rawSelector and requirements are not both set * consider the requirements field if set * not try to parse or consider the rawSelector field if set. This is to avoid another CVE-2022-2880 (i.e. getting different systems to agree on how exactly to parse a query is not something we want), see https://www.oxeye.io/resources/golang-parameter-smuggling-attack for more details. For the *SubjectAccessReview endpoints of the kube-apiserver: * If rawSelector is empty and requirements are empty, the request is not limited. * If rawSelector is present and requirements are empty, the rawSelector will be parsed and limited if the parsing succeeds. * If rawSelector is empty and requirements are present, the requirements should be honored * If rawSelector is present and requirements are present, the request is invalid.',
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.FieldSelectorAttributes' })

export type IoK8sApiAuthorizationV1FieldSelectorAttributes =
  typeof IoK8sApiAuthorizationV1FieldSelectorAttributesSchema.infer

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = type({
  key: type('string').describe('key is the label key that the selector applies to.'),
  operator: type('string').describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
  ),
  'values?': type('string[]').describe(
    'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
  ),
})
  .describe(
    'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
  )
  .configure({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.LabelSelectorRequirement' })

export type IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement =
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema.infer

export const IoK8sApiAuthorizationV1LabelSelectorAttributesSchema = type({
  'rawSelector?': type('string').describe(
    "rawSelector is the serialization of a field selector that would be included in a query parameter. Webhook implementations are encouraged to ignore rawSelector. The kube-apiserver's *SubjectAccessReview will parse the rawSelector as long as the requirements are not present.",
  ),
  'requirements?': type(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema)
    .array()
    .describe(
      'requirements is the parsed interpretation of a label selector. All requirements must be met for a resource instance to match the selector. Webhook implementations should handle requirements, but how to handle them is up to the webhook. Since requirements can only limit the request, it is safe to authorize as unlimited request if the requirements are not understood.',
    ),
})
  .describe(
    'LabelSelectorAttributes indicates a label limited access. Webhook authors are encouraged to * ensure rawSelector and requirements are not both set * consider the requirements field if set * not try to parse or consider the rawSelector field if set. This is to avoid another CVE-2022-2880 (i.e. getting different systems to agree on how exactly to parse a query is not something we want), see https://www.oxeye.io/resources/golang-parameter-smuggling-attack for more details. For the *SubjectAccessReview endpoints of the kube-apiserver: * If rawSelector is empty and requirements are empty, the request is not limited. * If rawSelector is present and requirements are empty, the rawSelector will be parsed and limited if the parsing succeeds. * If rawSelector is empty and requirements are present, the requirements should be honored * If rawSelector is present and requirements are present, the request is invalid.',
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.LabelSelectorAttributes' })

export type IoK8sApiAuthorizationV1LabelSelectorAttributes =
  typeof IoK8sApiAuthorizationV1LabelSelectorAttributesSchema.infer

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
  )
  .configure({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.Time' })

export type IoK8sApimachineryPkgApisMetaV1Time =
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema.infer

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = type({})
  .describe(
    "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
  )
  .configure({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.FieldsV1' })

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
})
  .describe(
    'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
  )
  .configure({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ManagedFieldsEntry' })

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
})
  .describe(
    'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
  )
  .configure({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.OwnerReference' })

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
})
  .describe(
    'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
  )
  .configure({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.ObjectMeta' })

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta =
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.infer

export const IoK8sApiAuthorizationV1NonResourceAttributesSchema = type({
  'path?': type('string').describe('path is the URL path of the request'),
  'verb?': type('string').describe('verb is the standard HTTP verb'),
})
  .describe(
    'NonResourceAttributes includes the authorization attributes available for non-resource requests to the Authorizer interface',
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.NonResourceAttributes' })

export type IoK8sApiAuthorizationV1NonResourceAttributes =
  typeof IoK8sApiAuthorizationV1NonResourceAttributesSchema.infer

export const IoK8sApiAuthorizationV1ResourceAttributesSchema = type({
  'fieldSelector?': IoK8sApiAuthorizationV1FieldSelectorAttributesSchema.describe(
    'fieldSelector describes the limitation on access based on field.  It can only limit access, not broaden it.',
  ),
  'group?': type('string').describe('group is the API Group of the Resource.  "*" means all.'),
  'labelSelector?': IoK8sApiAuthorizationV1LabelSelectorAttributesSchema.describe(
    'labelSelector describes the limitation on access based on labels.  It can only limit access, not broaden it.',
  ),
  'name?': type('string').describe(
    'name is the name of the resource being requested for a "get" or deleted for a "delete". "" (empty) means all.',
  ),
  'namespace?': type('string').describe(
    'namespace is the namespace of the action being requested.  Currently, there is no distinction between no namespace and all namespaces "" (empty) is defaulted for LocalSubjectAccessReviews "" (empty) is empty for cluster-scoped resources "" (empty) means "all" for namespace scoped resources from a SubjectAccessReview or SelfSubjectAccessReview',
  ),
  'resource?': type('string').describe(
    'resource is one of the existing resource types.  "*" means all.',
  ),
  'subresource?': type('string').describe(
    'subresource is one of the existing resource types.  "" means none.',
  ),
  'verb?': type('string').describe(
    'verb is a kubernetes resource API verb, like: get, list, watch, create, update, delete, proxy.  "*" means all.',
  ),
  'version?': type('string').describe(
    'version is the API Version of the Resource.  "*" means all.',
  ),
})
  .describe(
    'ResourceAttributes includes the authorization attributes available for resource requests to the Authorizer interface',
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.ResourceAttributes' })

export type IoK8sApiAuthorizationV1ResourceAttributes =
  typeof IoK8sApiAuthorizationV1ResourceAttributesSchema.infer

export const IoK8sApiAuthorizationV1SubjectAccessReviewSpecSchema = type({
  'authorizationOptions?': IoK8sApiAuthorizationV1AuthorizationOptionsSchema.describe(
    "authorizationOptions contains options for specifying the client's authorization abilities. If unset, only unconditional authorization is supported, for backwards-compatibility. Requires the ConditionalAuthorization feature to be enabled.",
  ),
  'extra?': type({ '[string]': 'string[]' }).describe(
    'extra corresponds to the user.Info.GetExtra() method from the authenticator.  Since that is input to the authorizer it needs a reflection here.',
  ),
  'groups?': type('string[]').describe("groups is the groups you're testing for."),
  'nonResourceAttributes?': IoK8sApiAuthorizationV1NonResourceAttributesSchema.describe(
    'nonResourceAttributes describes information for a non-resource access request',
  ),
  'resourceAttributes?': IoK8sApiAuthorizationV1ResourceAttributesSchema.describe(
    'resourceAttributes describes information for a resource access request',
  ),
  'uid?': type('string').describe('uid information about the requesting user.'),
  'user?': type('string').describe(
    'user is the user you\'re testing for. If you specify "User" but not "Groups", then is it interpreted as "What if User were not a member of any groups',
  ),
})
  .describe(
    'SubjectAccessReviewSpec is a description of the access request.  Exactly one of resourceAttributes and nonResourceAttributes must be set',
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.SubjectAccessReviewSpec' })

export type IoK8sApiAuthorizationV1SubjectAccessReviewSpec =
  typeof IoK8sApiAuthorizationV1SubjectAccessReviewSpecSchema.infer

export const IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema = type({
  'allowed?': type('boolean').describe(
    'allowed is true if the action would be allowed, false otherwise. allowed=true is mutually exclusive with denied=true and conditionalDecision != nil.',
  ),
  'conditionalDecision?': IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema.describe(
    'conditionalDecision represents a conditional decision returned by the authorizer. When conditionalDecision is set, allowed, denied, reason and evaluationError must have their zero values. The top-level decision type should be ConditionsAwareDecisionTypeConditionsMap or ConditionsAwareDecisionTypeUnion, as Allow/Deny/NoOpinion decisions can be represented with SubjectAccessReviewStatus.Allowed and SubjectAccessReviewStatus.Denied alone. May only be set if spec.authorizationOptions.handledDecisionTypes includes `ConditionsMap` and `Union`. Requires the ConditionalAuthorization feature to be enabled.',
  ),
  'denied?': type('boolean').describe(
    'denied is optional. True if the action would be denied, otherwise false If allowed is false, denied is false, and conditionalDecision is unset, then the authorizer has no opinion on whether to authorize the action. denied=true is mutually exclusive with allowed=true and conditionalDecision != nil.',
  ),
  'evaluationError?': type('string').describe(
    'evaluationError is an indication that some error occurred during the authorization check. It is entirely possible to get an error and be able to continue determine authorization status in spite of it. For instance, RBAC can be missing a role, but enough roles are still present and bound to reason about the request.',
  ),
  'reason?': type('string').describe(
    'reason is optional.  It indicates why a request was allowed or denied.',
  ),
})
  .describe('SubjectAccessReviewStatus')
  .configure({ ref: 'io.k8s.api.authorization.v1.SubjectAccessReviewStatus' })

export type IoK8sApiAuthorizationV1SubjectAccessReviewStatus =
  typeof IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema.infer

export const IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  spec: IoK8sApiAuthorizationV1SubjectAccessReviewSpecSchema.describe(
    'spec holds information about the request being evaluated.  spec.namespace must be equal to the namespace you made the request against.  If empty, it is defaulted.',
  ),
  'status?': IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema.describe(
    'status is filled in by the server and indicates whether the request is allowed or not',
  ),
})
  .describe(
    'LocalSubjectAccessReview checks whether or not a user or group can perform an action in a given namespace. Having a namespace scoped resource makes it much easier to grant namespace scoped policy that includes permissions checking.',
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.LocalSubjectAccessReview' })

export type IoK8sApiAuthorizationV1LocalSubjectAccessReview =
  typeof IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema.infer

export const IoK8sApiAuthorizationV1NonResourceRuleSchema = type({
  'nonResourceURLs?': type('string[]').describe(
    'nonResourceURLs is a set of partial urls that a user should have access to.  *s are allowed, but only as the full, final step in the path.  "*" means all.',
  ),
  'verbs?': type('string[]').describe(
    'verbs is a list of kubernetes non-resource API verbs, like: get, post, put, delete, patch, head, options.  "*" means all.',
  ),
})
  .describe('NonResourceRule holds information that describes a rule for the non-resource')
  .configure({ ref: 'io.k8s.api.authorization.v1.NonResourceRule' })

export type IoK8sApiAuthorizationV1NonResourceRule =
  typeof IoK8sApiAuthorizationV1NonResourceRuleSchema.infer

export const IoK8sApiAuthorizationV1ResourceRuleSchema = type({
  'apiGroups?': type('string[]').describe(
    'apiGroups is the name of the APIGroup that contains the resources.  If multiple API groups are specified, any action requested against one of the enumerated resources in any API group will be allowed.  "*" means all.',
  ),
  'resourceNames?': type('string[]').describe(
    'resourceNames is an optional white list of names that the rule applies to.  An empty set means that everything is allowed.  "*" means all.',
  ),
  'resources?': type('string[]').describe(
    'resources is a list of resources this rule applies to.  "*" means all in the specified apiGroups.\n "*/foo" represents the subresource \'foo\' for all resources in the specified apiGroups.',
  ),
  'verbs?': type('string[]').describe(
    'verbs is a list of kubernetes resource API verbs, like: get, list, watch, create, update, delete, proxy.  "*" means all.',
  ),
})
  .describe(
    "ResourceRule is the list of actions the subject is allowed to perform on resources. The list ordering isn't significant, may contain duplicates, and possibly be incomplete.",
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.ResourceRule' })

export type IoK8sApiAuthorizationV1ResourceRule =
  typeof IoK8sApiAuthorizationV1ResourceRuleSchema.infer

export const IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpecSchema = type({
  'authorizationOptions?': IoK8sApiAuthorizationV1AuthorizationOptionsSchema.describe(
    "authorizationOptions contains options for specifying the client's authorization abilities. If unset, only unconditional authorization is supported, for backwards-compatibility. Requires the ConditionalAuthorization feature to be enabled.",
  ),
  'nonResourceAttributes?': IoK8sApiAuthorizationV1NonResourceAttributesSchema.describe(
    'nonResourceAttributes describes information for a non-resource access request',
  ),
  'resourceAttributes?': IoK8sApiAuthorizationV1ResourceAttributesSchema.describe(
    'resourceAttributes describes information for a resource access request',
  ),
})
  .describe(
    'SelfSubjectAccessReviewSpec is a description of the access request.  Exactly one of resourceAttributes and nonResourceAttributes must be set',
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.SelfSubjectAccessReviewSpec' })

export type IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpec =
  typeof IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpecSchema.infer

export const IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  spec: IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpecSchema.describe(
    'spec holds information about the request being evaluated.  user and groups must be empty',
  ),
  'status?': IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema.describe(
    'status is filled in by the server and indicates whether the request is allowed or not',
  ),
})
  .describe(
    'SelfSubjectAccessReview checks whether or the current user can perform an action.  Not filling in a spec.namespace means "in all namespaces".  Self is a special case, because users should always be able to check whether they can perform an action',
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.SelfSubjectAccessReview' })

export type IoK8sApiAuthorizationV1SelfSubjectAccessReview =
  typeof IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema.infer

export const IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpecSchema = type({
  namespace: type('string').describe('namespace to evaluate rules for. Required.'),
})
  .describe('SelfSubjectRulesReviewSpec defines the specification for SelfSubjectRulesReview.')
  .configure({ ref: 'io.k8s.api.authorization.v1.SelfSubjectRulesReviewSpec' })

export type IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpec =
  typeof IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpecSchema.infer

export const IoK8sApiAuthorizationV1SubjectRulesReviewStatusSchema = type({
  'evaluationError?': type('string').describe(
    "evaluationError can appear in combination with Rules. It indicates an error occurred during rule evaluation, such as an authorizer that doesn't support rule evaluation, and that ResourceRules and/or NonResourceRules may be incomplete.",
  ),
  'incomplete?': type('boolean').describe(
    "incomplete is true when the rules returned by this call are incomplete. This is most commonly encountered when an authorizer, such as an external authorizer, doesn't support rules evaluation.",
  ),
  'nonResourceRules?': type(IoK8sApiAuthorizationV1NonResourceRuleSchema)
    .array()
    .describe(
      "nonResourceRules is the list of actions the subject is allowed to perform on non-resources. The list ordering isn't significant, may contain duplicates, and possibly be incomplete.",
    ),
  'resourceRules?': type(IoK8sApiAuthorizationV1ResourceRuleSchema)
    .array()
    .describe(
      "resourceRules is the list of actions the subject is allowed to perform on resources. The list ordering isn't significant, may contain duplicates, and possibly be incomplete.",
    ),
})
  .describe(
    "SubjectRulesReviewStatus contains the result of a rules check. This check can be incomplete depending on the set of authorizers the server is configured with and any errors experienced during evaluation. Because authorization rules are additive, if a rule appears in a list it's safe to assume the subject has that permission, even if that list is incomplete.",
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.SubjectRulesReviewStatus' })

export type IoK8sApiAuthorizationV1SubjectRulesReviewStatus =
  typeof IoK8sApiAuthorizationV1SubjectRulesReviewStatusSchema.infer

export const IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  spec: IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpecSchema.describe(
    'spec holds information about the request being evaluated.',
  ),
  'status?': IoK8sApiAuthorizationV1SubjectRulesReviewStatusSchema.describe(
    'status is filled in by the server and indicates the set of actions a user can perform.',
  ),
})
  .describe(
    "SelfSubjectRulesReview enumerates the set of actions the current user can perform within a namespace. The returned list of actions may be incomplete depending on the server's authorization mode, and any errors experienced during the evaluation. SelfSubjectRulesReview should be used by UIs to show/hide actions, or to quickly let an end user reason about their permissions. It should NOT Be used by external systems to drive authorization decisions as this raises confused deputy, cache lifetime/revocation, and correctness concerns. SubjectAccessReview, and LocalAccessReview are the correct way to defer authorization decisions to the API server.",
  )
  .configure({ ref: 'io.k8s.api.authorization.v1.SelfSubjectRulesReview' })

export type IoK8sApiAuthorizationV1SelfSubjectRulesReview =
  typeof IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema.infer

export const IoK8sApiAuthorizationV1SubjectAccessReviewSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  spec: IoK8sApiAuthorizationV1SubjectAccessReviewSpecSchema.describe(
    'spec holds information about the request being evaluated',
  ),
  'status?': IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema.describe(
    'status is filled in by the server and indicates whether the request is allowed or not',
  ),
})
  .describe('SubjectAccessReview checks whether or not a user or group can perform an action.')
  .configure({ ref: 'io.k8s.api.authorization.v1.SubjectAccessReview' })

export type IoK8sApiAuthorizationV1SubjectAccessReview =
  typeof IoK8sApiAuthorizationV1SubjectAccessReviewSchema.infer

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
})
  .describe('APIResource specifies the name of a resource and whether it is namespaced.')
  .configure({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.APIResource' })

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
})
  .describe(
    'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
  )
  .configure({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.APIResourceList' })

export type IoK8sApimachineryPkgApisMetaV1APIResourceList =
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema.infer

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}
