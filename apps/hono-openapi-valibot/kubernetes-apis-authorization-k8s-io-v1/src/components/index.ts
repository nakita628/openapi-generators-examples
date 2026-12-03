import * as v from 'valibot'

export const IoK8sApiAuthorizationV1AuthorizationOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      handledDecisionTypes: v.pipe(
        v.array(v.string()),
        v.description(
          'handledDecisionTypes specifies what decision types the client can handle in the context it is in. Currently valid values are: - [Allow, Deny, NoOpinion] (for conditions-unaware clients) or - [Allow, Deny, NoOpinion, ConditionsMap, Union, ...] (for conditions-aware clients) If the authorizer would like to return conditions, but the client does not opt in to handle those here,\n  the authorizer must fail closed to a safe unconditional decision\n  (Deny if any Deny conditions were present, otherwise NoOpinion).\nOrder does not matter in this slice; set semantics should be used. The server does not reject unrecognized decision types, but focuses on whether the client supports a mode that the server does. All clients must support "classic", conditions-unaware authorization.',
        ),
      ),
    }),
    v.description(
      "AuthorizationOptions contains options for specifying the client's authorization abilities.",
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.AuthorizationOptions' }),
)

export type IoK8sApiAuthorizationV1AuthorizationOptions = v.InferOutput<
  typeof IoK8sApiAuthorizationV1AuthorizationOptionsSchema
>

export const IoK8sApiAuthorizationV1ConditionSchema = v.pipe(
  v.pipe(
    v.object({
      condition: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'condition returns a string encoding of the condition to be evaluated. It is a pure, deterministic function from ConditionsData to a boolean (or error). Might or might not be human-readable. Optional, if the ID alone is enough for the authorizer to know how to evaluate the condition.',
          ),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'description is an optional human-friendly description that can be shown as an error message or for debugging. Optional.',
          ),
        ),
      ),
      id: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'id uniquely identifies this condition within the scope of the authorizer that authored it and ConditionsMap it is part of. Validated as a Kubernetes label key. Any domain of form *.k8s.io or *.kubernetes.io is reserved for Kubernetes use.',
        ),
      ),
      type: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'type describes the type of the condition, if there are multiple possibilities. Should be formatted as a Kubernetes label key. Any domain of form *.k8s.io or *.kubernetes.io is reserved for Kubernetes use. authorizer.kubernetes.io/cel is a conditions type for CEL, handled by kube-apiserver. Optional. Can be omitted if the authorizer already knows how to evaluate the condition.',
          ),
        ),
      ),
    }),
    v.description(
      'Condition represents a single authorization condition to be evaluated against data available later in the request chain, e.g. objects available in admission.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.Condition' }),
)

export type IoK8sApiAuthorizationV1Condition = v.InferOutput<
  typeof IoK8sApiAuthorizationV1ConditionSchema
>

export const IoK8sApiAuthorizationV1UnconditionalDecisionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        evaluationError: v.pipe(
          v.string(),
          v.description(
            'evaluationError is an indication that some error occurred during the authorization check. It is entirely possible to get an error and be able to continue determine authorization status in spite of it. For instance, RBAC can be missing a role, but enough roles are still present and bound to reason about the request.',
          ),
        ),
        reason: v.pipe(
          v.string(),
          v.description('reason is optional. It indicates why a request was allowed or denied.'),
        ),
      }),
    ),
    v.description(
      'UnconditionalDecision represents the data associated with an unconditional decision.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.UnconditionalDecision' }),
)

export type IoK8sApiAuthorizationV1UnconditionalDecision = v.InferOutput<
  typeof IoK8sApiAuthorizationV1UnconditionalDecisionSchema
>

export const IoK8sApiAuthorizationV1ConditionsMapSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        allowConditions: v.pipe(
          v.array(IoK8sApiAuthorizationV1ConditionSchema),
          v.description(
            'allowConditions contains the conditions with Allow effect. If any such condition evaluates to true, the ConditionsMap as a whole must evaluate to Allow.',
          ),
        ),
        denyConditions: v.pipe(
          v.array(IoK8sApiAuthorizationV1ConditionSchema),
          v.description(
            'denyConditions contains the conditions with Deny effect. If any such condition evaluates to true or error, the ConditionsMap as a whole must evaluate to Deny.',
          ),
        ),
        noOpinionConditions: v.pipe(
          v.array(IoK8sApiAuthorizationV1ConditionSchema),
          v.description(
            'noOpinionConditions contains the conditions with NoOpinion effect. If any such condition evaluates to true or error, the ConditionsMap as a whole must evaluate to NoOpinion.',
          ),
        ),
      }),
    ),
    v.description(
      'ConditionsMap represents a map of conditions, keyed by ID across all conditions, across all effects. The ConditionsMap must have at least one Allow condition or at least one Deny condition. It cannot contain more than 128 conditions in total. The conditions are evaluated against data available later, to determine whether the authorizer that authored the conditions allows or denies the request. If all conditions in the map evaluate to false, the final decision must be NoOpinion.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.ConditionsMap' }),
)

export type IoK8sApiAuthorizationV1ConditionsMap = v.InferOutput<
  typeof IoK8sApiAuthorizationV1ConditionsMapSchema
>

type IoK8sApiAuthorizationV1ConditionsAwareDecisionType = {
  allow?: v.InferOutput<typeof IoK8sApiAuthorizationV1UnconditionalDecisionSchema> | undefined
  conditionsMap?: v.InferOutput<typeof IoK8sApiAuthorizationV1ConditionsMapSchema> | undefined
  deny?: v.InferOutput<typeof IoK8sApiAuthorizationV1UnconditionalDecisionSchema> | undefined
  noOpinion?: v.InferOutput<typeof IoK8sApiAuthorizationV1UnconditionalDecisionSchema> | undefined
  type: string
  union?:
    | v.InferOutput<typeof IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema>[]
    | undefined
}

export const IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema: v.GenericSchema<IoK8sApiAuthorizationV1ConditionsAwareDecisionType> =
  v.pipe(
    v.pipe(
      v.object({
        allow: v.optional(
          v.pipe(
            IoK8sApiAuthorizationV1UnconditionalDecisionSchema,
            v.description(
              'allow represents an unconditional Allow decision. Must be non-null when type == "Allow", otherwise this field must be unset.',
            ),
          ),
        ),
        conditionsMap: v.optional(
          v.pipe(
            IoK8sApiAuthorizationV1ConditionsMapSchema,
            v.description(
              'conditionsMap represents a conditional decision, modelled as a map of conditions. Must be non-null when type == "ConditionsMap", otherwise this field must be unset.',
            ),
          ),
        ),
        deny: v.optional(
          v.pipe(
            IoK8sApiAuthorizationV1UnconditionalDecisionSchema,
            v.description(
              'deny represents an unconditional Deny decision. Must be non-null when type == "Deny", otherwise this field must be unset.',
            ),
          ),
        ),
        noOpinion: v.optional(
          v.pipe(
            IoK8sApiAuthorizationV1UnconditionalDecisionSchema,
            v.description(
              'noOpinion represents an unconditional NoOpinion decision. Must be non-null when type == "NoOpinion", otherwise this field must be unset.',
            ),
          ),
        ),
        type: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'type describes the type of the decision, and acts as an enum discriminator.',
          ),
        ),
        union: v.optional(
          v.pipe(
            v.array(v.lazy(() => IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema)),
            v.description(
              'union forms an ordered tree of decisions, where the union decision is represented by an internal node, and all other decision types are leaf nodes. During evaluation, the leaf decisions are evaluated in depth-first order, until an Allow or Deny decision is found. The order of the decisions should match the order of the authorizers in the union authorizer for interpretability, but the authorizerName is the map key. At least one of the leaves must be of type ConditionsMap, as otherwise the union could be trivially reduced to just a single Allow/Deny/NoOpinion.\n\nMust have at least one element when type == "Union", otherwise this field must be unset.',
            ),
          ),
        ),
      }),
      v.description(
        "ConditionsAwareDecision represents one authorizer's decision. It is an enum type, with variants described in ConditionsAwareDecisionType, plus a reason and error.",
      ),
    ),
    v.metadata({ ref: 'io.k8s.api.authorization.v1.ConditionsAwareDecision' }),
  )

export type IoK8sApiAuthorizationV1ConditionsAwareDecision = v.InferOutput<
  typeof IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema
>

type IoK8sApiAuthorizationV1NamedConditionsAwareDecisionType = {
  authorizerName: string
  decision: v.InferOutput<typeof IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema>
}

export const IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema: v.GenericSchema<IoK8sApiAuthorizationV1NamedConditionsAwareDecisionType> =
  v.pipe(
    v.pipe(
      v.object({
        authorizerName: v.pipe(
          v.optional(v.string(), ''),
          v.description(
            'authorizerName details the name of the authorizer that authored the condition, such that the right Decision can be paired with the right authorizer when evaluating the conditions, even across API server replicas. The name must be stable over time. This name must be unique within a given union authorizer, not necessarily globally.',
          ),
        ),
        decision: v.pipe(
          v.optional(
            v.lazy(() => IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema),
            {},
          ),
          v.description('decision carries the inner decision returned from the authorizer.'),
        ),
      }),
      v.description(
        'NamedConditionsAwareDecision is a named ConditionsAwareDecision, returned by a unioned authorizer.',
      ),
    ),
    v.metadata({ ref: 'io.k8s.api.authorization.v1.NamedConditionsAwareDecision' }),
  )

export type IoK8sApiAuthorizationV1NamedConditionsAwareDecision = v.InferOutput<
  typeof IoK8sApiAuthorizationV1NamedConditionsAwareDecisionSchema
>

export const IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirementSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(
        v.optional(v.string(), ''),
        v.description('key is the field selector key that the requirement applies to.'),
      ),
      operator: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. The list of operators may grow in the future.",
        ),
      ),
      values: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty.',
          ),
        ),
      ),
    }),
    v.description(
      'FieldSelectorRequirement is a selector that contains values, a key, and an operator that relates the key and values.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.FieldSelectorRequirement' }),
)

export type IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirement = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirementSchema
>

export const IoK8sApiAuthorizationV1FieldSelectorAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rawSelector: v.pipe(
          v.string(),
          v.description(
            "rawSelector is the serialization of a field selector that would be included in a query parameter. Webhook implementations are encouraged to ignore rawSelector. The kube-apiserver's *SubjectAccessReview will parse the rawSelector as long as the requirements are not present.",
          ),
        ),
        requirements: v.pipe(
          v.array(IoK8sApimachineryPkgApisMetaV1FieldSelectorRequirementSchema),
          v.description(
            'requirements is the parsed interpretation of a field selector. All requirements must be met for a resource instance to match the selector. Webhook implementations should handle requirements, but how to handle them is up to the webhook. Since requirements can only limit the request, it is safe to authorize as unlimited request if the requirements are not understood.',
          ),
        ),
      }),
    ),
    v.description(
      'FieldSelectorAttributes indicates a field limited access. Webhook authors are encouraged to * ensure rawSelector and requirements are not both set * consider the requirements field if set * not try to parse or consider the rawSelector field if set. This is to avoid another CVE-2022-2880 (i.e. getting different systems to agree on how exactly to parse a query is not something we want), see https://www.oxeye.io/resources/golang-parameter-smuggling-attack for more details. For the *SubjectAccessReview endpoints of the kube-apiserver: * If rawSelector is empty and requirements are empty, the request is not limited. * If rawSelector is present and requirements are empty, the rawSelector will be parsed and limited if the parsing succeeds. * If rawSelector is empty and requirements are present, the requirements should be honored * If rawSelector is present and requirements are present, the request is invalid.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.FieldSelectorAttributes' }),
)

export type IoK8sApiAuthorizationV1FieldSelectorAttributes = v.InferOutput<
  typeof IoK8sApiAuthorizationV1FieldSelectorAttributesSchema
>

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = v.pipe(
  v.pipe(
    v.object({
      key: v.pipe(
        v.optional(v.string(), ''),
        v.description('key is the label key that the selector applies to.'),
      ),
      operator: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
        ),
      ),
      values: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
          ),
        ),
      ),
    }),
    v.description(
      'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.apimachinery.pkg.apis.meta.v1.LabelSelectorRequirement' }),
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement = v.InferOutput<
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema
>

export const IoK8sApiAuthorizationV1LabelSelectorAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rawSelector: v.pipe(
          v.string(),
          v.description(
            "rawSelector is the serialization of a field selector that would be included in a query parameter. Webhook implementations are encouraged to ignore rawSelector. The kube-apiserver's *SubjectAccessReview will parse the rawSelector as long as the requirements are not present.",
          ),
        ),
        requirements: v.pipe(
          v.array(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema),
          v.description(
            'requirements is the parsed interpretation of a label selector. All requirements must be met for a resource instance to match the selector. Webhook implementations should handle requirements, but how to handle them is up to the webhook. Since requirements can only limit the request, it is safe to authorize as unlimited request if the requirements are not understood.',
          ),
        ),
      }),
    ),
    v.description(
      'LabelSelectorAttributes indicates a label limited access. Webhook authors are encouraged to * ensure rawSelector and requirements are not both set * consider the requirements field if set * not try to parse or consider the rawSelector field if set. This is to avoid another CVE-2022-2880 (i.e. getting different systems to agree on how exactly to parse a query is not something we want), see https://www.oxeye.io/resources/golang-parameter-smuggling-attack for more details. For the *SubjectAccessReview endpoints of the kube-apiserver: * If rawSelector is empty and requirements are empty, the request is not limited. * If rawSelector is present and requirements are empty, the rawSelector will be parsed and limited if the parsing succeeds. * If rawSelector is empty and requirements are present, the requirements should be honored * If rawSelector is present and requirements are present, the request is invalid.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.LabelSelectorAttributes' }),
)

export type IoK8sApiAuthorizationV1LabelSelectorAttributes = v.InferOutput<
  typeof IoK8sApiAuthorizationV1LabelSelectorAttributesSchema
>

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

export const IoK8sApiAuthorizationV1NonResourceAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        path: v.pipe(v.string(), v.description('path is the URL path of the request')),
        verb: v.pipe(v.string(), v.description('verb is the standard HTTP verb')),
      }),
    ),
    v.description(
      'NonResourceAttributes includes the authorization attributes available for non-resource requests to the Authorizer interface',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.NonResourceAttributes' }),
)

export type IoK8sApiAuthorizationV1NonResourceAttributes = v.InferOutput<
  typeof IoK8sApiAuthorizationV1NonResourceAttributesSchema
>

export const IoK8sApiAuthorizationV1ResourceAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fieldSelector: v.pipe(
          IoK8sApiAuthorizationV1FieldSelectorAttributesSchema,
          v.description(
            'fieldSelector describes the limitation on access based on field.  It can only limit access, not broaden it.',
          ),
        ),
        group: v.pipe(
          v.string(),
          v.description('group is the API Group of the Resource.  "*" means all.'),
        ),
        labelSelector: v.pipe(
          IoK8sApiAuthorizationV1LabelSelectorAttributesSchema,
          v.description(
            'labelSelector describes the limitation on access based on labels.  It can only limit access, not broaden it.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'name is the name of the resource being requested for a "get" or deleted for a "delete". "" (empty) means all.',
          ),
        ),
        namespace: v.pipe(
          v.string(),
          v.description(
            'namespace is the namespace of the action being requested.  Currently, there is no distinction between no namespace and all namespaces "" (empty) is defaulted for LocalSubjectAccessReviews "" (empty) is empty for cluster-scoped resources "" (empty) means "all" for namespace scoped resources from a SubjectAccessReview or SelfSubjectAccessReview',
          ),
        ),
        resource: v.pipe(
          v.string(),
          v.description('resource is one of the existing resource types.  "*" means all.'),
        ),
        subresource: v.pipe(
          v.string(),
          v.description('subresource is one of the existing resource types.  "" means none.'),
        ),
        verb: v.pipe(
          v.string(),
          v.description(
            'verb is a kubernetes resource API verb, like: get, list, watch, create, update, delete, proxy.  "*" means all.',
          ),
        ),
        version: v.pipe(
          v.string(),
          v.description('version is the API Version of the Resource.  "*" means all.'),
        ),
      }),
    ),
    v.description(
      'ResourceAttributes includes the authorization attributes available for resource requests to the Authorizer interface',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.ResourceAttributes' }),
)

export type IoK8sApiAuthorizationV1ResourceAttributes = v.InferOutput<
  typeof IoK8sApiAuthorizationV1ResourceAttributesSchema
>

export const IoK8sApiAuthorizationV1SubjectAccessReviewSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authorizationOptions: v.pipe(
          IoK8sApiAuthorizationV1AuthorizationOptionsSchema,
          v.description(
            "authorizationOptions contains options for specifying the client's authorization abilities. If unset, only unconditional authorization is supported, for backwards-compatibility. Requires the ConditionalAuthorization feature to be enabled.",
          ),
        ),
        extra: v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description(
            'extra corresponds to the user.Info.GetExtra() method from the authenticator.  Since that is input to the authorizer it needs a reflection here.',
          ),
        ),
        groups: v.pipe(
          v.array(v.string()),
          v.description("groups is the groups you're testing for."),
        ),
        nonResourceAttributes: v.pipe(
          IoK8sApiAuthorizationV1NonResourceAttributesSchema,
          v.description(
            'nonResourceAttributes describes information for a non-resource access request',
          ),
        ),
        resourceAttributes: v.pipe(
          IoK8sApiAuthorizationV1ResourceAttributesSchema,
          v.description('resourceAttributes describes information for a resource access request'),
        ),
        uid: v.pipe(v.string(), v.description('uid information about the requesting user.')),
        user: v.pipe(
          v.string(),
          v.description(
            'user is the user you\'re testing for. If you specify "User" but not "Groups", then is it interpreted as "What if User were not a member of any groups',
          ),
        ),
      }),
    ),
    v.description(
      'SubjectAccessReviewSpec is a description of the access request.  Exactly one of resourceAttributes and nonResourceAttributes must be set',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.SubjectAccessReviewSpec' }),
)

export type IoK8sApiAuthorizationV1SubjectAccessReviewSpec = v.InferOutput<
  typeof IoK8sApiAuthorizationV1SubjectAccessReviewSpecSchema
>

export const IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema = v.pipe(
  v.pipe(
    v.object({
      allowed: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'allowed is true if the action would be allowed, false otherwise. allowed=true is mutually exclusive with denied=true and conditionalDecision != nil.',
        ),
      ),
      conditionalDecision: v.optional(
        v.pipe(
          IoK8sApiAuthorizationV1ConditionsAwareDecisionSchema,
          v.description(
            'conditionalDecision represents a conditional decision returned by the authorizer. When conditionalDecision is set, allowed, denied, reason and evaluationError must have their zero values. The top-level decision type should be ConditionsAwareDecisionTypeConditionsMap or ConditionsAwareDecisionTypeUnion, as Allow/Deny/NoOpinion decisions can be represented with SubjectAccessReviewStatus.Allowed and SubjectAccessReviewStatus.Denied alone. May only be set if spec.authorizationOptions.handledDecisionTypes includes `ConditionsMap` and `Union`. Requires the ConditionalAuthorization feature to be enabled.',
          ),
        ),
      ),
      denied: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'denied is optional. True if the action would be denied, otherwise false If allowed is false, denied is false, and conditionalDecision is unset, then the authorizer has no opinion on whether to authorize the action. denied=true is mutually exclusive with allowed=true and conditionalDecision != nil.',
          ),
        ),
      ),
      evaluationError: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'evaluationError is an indication that some error occurred during the authorization check. It is entirely possible to get an error and be able to continue determine authorization status in spite of it. For instance, RBAC can be missing a role, but enough roles are still present and bound to reason about the request.',
          ),
        ),
      ),
      reason: v.optional(
        v.pipe(
          v.string(),
          v.description('reason is optional.  It indicates why a request was allowed or denied.'),
        ),
      ),
    }),
    v.description('SubjectAccessReviewStatus'),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.SubjectAccessReviewStatus' }),
)

export type IoK8sApiAuthorizationV1SubjectAccessReviewStatus = v.InferOutput<
  typeof IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema
>

export const IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema = v.pipe(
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
          'metadata is the standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
        ),
      ),
      spec: v.pipe(
        v.optional(IoK8sApiAuthorizationV1SubjectAccessReviewSpecSchema, {}),
        v.description(
          'spec holds information about the request being evaluated.  spec.namespace must be equal to the namespace you made the request against.  If empty, it is defaulted.',
        ),
      ),
      status: v.pipe(
        v.optional(IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema, {}),
        v.description(
          'status is filled in by the server and indicates whether the request is allowed or not',
        ),
      ),
    }),
    v.description(
      'LocalSubjectAccessReview checks whether or not a user or group can perform an action in a given namespace. Having a namespace scoped resource makes it much easier to grant namespace scoped policy that includes permissions checking.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.LocalSubjectAccessReview' }),
)

export type IoK8sApiAuthorizationV1LocalSubjectAccessReview = v.InferOutput<
  typeof IoK8sApiAuthorizationV1LocalSubjectAccessReviewSchema
>

export const IoK8sApiAuthorizationV1NonResourceRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nonResourceURLs: v.pipe(
          v.array(v.string()),
          v.description(
            'nonResourceURLs is a set of partial urls that a user should have access to.  *s are allowed, but only as the full, final step in the path.  "*" means all.',
          ),
        ),
        verbs: v.pipe(
          v.array(v.string()),
          v.description(
            'verbs is a list of kubernetes non-resource API verbs, like: get, post, put, delete, patch, head, options.  "*" means all.',
          ),
        ),
      }),
    ),
    v.description('NonResourceRule holds information that describes a rule for the non-resource'),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.NonResourceRule' }),
)

export type IoK8sApiAuthorizationV1NonResourceRule = v.InferOutput<
  typeof IoK8sApiAuthorizationV1NonResourceRuleSchema
>

export const IoK8sApiAuthorizationV1ResourceRuleSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        apiGroups: v.pipe(
          v.array(v.string()),
          v.description(
            'apiGroups is the name of the APIGroup that contains the resources.  If multiple API groups are specified, any action requested against one of the enumerated resources in any API group will be allowed.  "*" means all.',
          ),
        ),
        resourceNames: v.pipe(
          v.array(v.string()),
          v.description(
            'resourceNames is an optional white list of names that the rule applies to.  An empty set means that everything is allowed.  "*" means all.',
          ),
        ),
        resources: v.pipe(
          v.array(v.string()),
          v.description(
            'resources is a list of resources this rule applies to.  "*" means all in the specified apiGroups.\n "*/foo" represents the subresource \'foo\' for all resources in the specified apiGroups.',
          ),
        ),
        verbs: v.pipe(
          v.array(v.string()),
          v.description(
            'verbs is a list of kubernetes resource API verbs, like: get, list, watch, create, update, delete, proxy.  "*" means all.',
          ),
        ),
      }),
    ),
    v.description(
      "ResourceRule is the list of actions the subject is allowed to perform on resources. The list ordering isn't significant, may contain duplicates, and possibly be incomplete.",
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.ResourceRule' }),
)

export type IoK8sApiAuthorizationV1ResourceRule = v.InferOutput<
  typeof IoK8sApiAuthorizationV1ResourceRuleSchema
>

export const IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpecSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        authorizationOptions: v.pipe(
          IoK8sApiAuthorizationV1AuthorizationOptionsSchema,
          v.description(
            "authorizationOptions contains options for specifying the client's authorization abilities. If unset, only unconditional authorization is supported, for backwards-compatibility. Requires the ConditionalAuthorization feature to be enabled.",
          ),
        ),
        nonResourceAttributes: v.pipe(
          IoK8sApiAuthorizationV1NonResourceAttributesSchema,
          v.description(
            'nonResourceAttributes describes information for a non-resource access request',
          ),
        ),
        resourceAttributes: v.pipe(
          IoK8sApiAuthorizationV1ResourceAttributesSchema,
          v.description('resourceAttributes describes information for a resource access request'),
        ),
      }),
    ),
    v.description(
      'SelfSubjectAccessReviewSpec is a description of the access request.  Exactly one of resourceAttributes and nonResourceAttributes must be set',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.SelfSubjectAccessReviewSpec' }),
)

export type IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpec = v.InferOutput<
  typeof IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpecSchema
>

export const IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema = v.pipe(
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
          'metadata is the standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
        ),
      ),
      spec: v.pipe(
        v.optional(IoK8sApiAuthorizationV1SelfSubjectAccessReviewSpecSchema, {}),
        v.description(
          'spec holds information about the request being evaluated.  user and groups must be empty',
        ),
      ),
      status: v.pipe(
        v.optional(IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema, {}),
        v.description(
          'status is filled in by the server and indicates whether the request is allowed or not',
        ),
      ),
    }),
    v.description(
      'SelfSubjectAccessReview checks whether or the current user can perform an action.  Not filling in a spec.namespace means "in all namespaces".  Self is a special case, because users should always be able to check whether they can perform an action',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.SelfSubjectAccessReview' }),
)

export type IoK8sApiAuthorizationV1SelfSubjectAccessReview = v.InferOutput<
  typeof IoK8sApiAuthorizationV1SelfSubjectAccessReviewSchema
>

export const IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpecSchema = v.pipe(
  v.pipe(
    v.object({
      namespace: v.pipe(v.string(), v.description('namespace to evaluate rules for. Required.')),
    }),
    v.description(
      'SelfSubjectRulesReviewSpec defines the specification for SelfSubjectRulesReview.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.SelfSubjectRulesReviewSpec' }),
)

export type IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpec = v.InferOutput<
  typeof IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpecSchema
>

export const IoK8sApiAuthorizationV1SubjectRulesReviewStatusSchema = v.pipe(
  v.pipe(
    v.object({
      evaluationError: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "evaluationError can appear in combination with Rules. It indicates an error occurred during rule evaluation, such as an authorizer that doesn't support rule evaluation, and that ResourceRules and/or NonResourceRules may be incomplete.",
          ),
        ),
      ),
      incomplete: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "incomplete is true when the rules returned by this call are incomplete. This is most commonly encountered when an authorizer, such as an external authorizer, doesn't support rules evaluation.",
        ),
      ),
      nonResourceRules: v.optional(
        v.pipe(
          v.array(IoK8sApiAuthorizationV1NonResourceRuleSchema),
          v.description(
            "nonResourceRules is the list of actions the subject is allowed to perform on non-resources. The list ordering isn't significant, may contain duplicates, and possibly be incomplete.",
          ),
        ),
      ),
      resourceRules: v.optional(
        v.pipe(
          v.array(IoK8sApiAuthorizationV1ResourceRuleSchema),
          v.description(
            "resourceRules is the list of actions the subject is allowed to perform on resources. The list ordering isn't significant, may contain duplicates, and possibly be incomplete.",
          ),
        ),
      ),
    }),
    v.description(
      "SubjectRulesReviewStatus contains the result of a rules check. This check can be incomplete depending on the set of authorizers the server is configured with and any errors experienced during evaluation. Because authorization rules are additive, if a rule appears in a list it's safe to assume the subject has that permission, even if that list is incomplete.",
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.SubjectRulesReviewStatus' }),
)

export type IoK8sApiAuthorizationV1SubjectRulesReviewStatus = v.InferOutput<
  typeof IoK8sApiAuthorizationV1SubjectRulesReviewStatusSchema
>

export const IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema = v.pipe(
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
          'metadata is the standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
        ),
      ),
      spec: v.pipe(
        v.optional(IoK8sApiAuthorizationV1SelfSubjectRulesReviewSpecSchema, {}),
        v.description('spec holds information about the request being evaluated.'),
      ),
      status: v.pipe(
        v.optional(IoK8sApiAuthorizationV1SubjectRulesReviewStatusSchema, {}),
        v.description(
          'status is filled in by the server and indicates the set of actions a user can perform.',
        ),
      ),
    }),
    v.description(
      "SelfSubjectRulesReview enumerates the set of actions the current user can perform within a namespace. The returned list of actions may be incomplete depending on the server's authorization mode, and any errors experienced during the evaluation. SelfSubjectRulesReview should be used by UIs to show/hide actions, or to quickly let an end user reason about their permissions. It should NOT Be used by external systems to drive authorization decisions as this raises confused deputy, cache lifetime/revocation, and correctness concerns. SubjectAccessReview, and LocalAccessReview are the correct way to defer authorization decisions to the API server.",
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.SelfSubjectRulesReview' }),
)

export type IoK8sApiAuthorizationV1SelfSubjectRulesReview = v.InferOutput<
  typeof IoK8sApiAuthorizationV1SelfSubjectRulesReviewSchema
>

export const IoK8sApiAuthorizationV1SubjectAccessReviewSchema = v.pipe(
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
          'metadata is the standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
        ),
      ),
      spec: v.pipe(
        v.optional(IoK8sApiAuthorizationV1SubjectAccessReviewSpecSchema, {}),
        v.description('spec holds information about the request being evaluated'),
      ),
      status: v.pipe(
        v.optional(IoK8sApiAuthorizationV1SubjectAccessReviewStatusSchema, {}),
        v.description(
          'status is filled in by the server and indicates whether the request is allowed or not',
        ),
      ),
    }),
    v.description(
      'SubjectAccessReview checks whether or not a user or group can perform an action.',
    ),
  ),
  v.metadata({ ref: 'io.k8s.api.authorization.v1.SubjectAccessReview' }),
)

export type IoK8sApiAuthorizationV1SubjectAccessReview = v.InferOutput<
  typeof IoK8sApiAuthorizationV1SubjectAccessReviewSchema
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
