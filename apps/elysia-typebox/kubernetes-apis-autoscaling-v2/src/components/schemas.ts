import { t } from 'elysia'

export const IoK8sApimachineryPkgApiResourceQuantitySchema = t.Union([t.String(), t.Number()], {
  description:
    'Quantity is a fixed-point representation of a number. It provides convenient marshaling/unmarshaling in JSON and YAML, in addition to String() and AsInt64() accessors.\n\nThe serialization format is:\n\n- `<quantity>`: `<signedNumber><suffix>`\n\n- `<digit>`: `0 | 1 | ... | 9`\n\n- `<digits>`: `<digit> | <digit><digits>`\n\n- `<number>`: `<digits> | <digits>.<digits> | <digits>. | .<digits>`\n\n- `<sign>`: `"+" | "-"`\n\n- `<signedNumber>`: `<number> | <sign><number>`\n\n- `<signedDigits>`: `<digits> | <sign><digits>`\n\n- `<suffix>`: `<binarySI> | <decimalExponent> | <decimalSI>`\n\n- `<binarySI>`: `Ki | Mi | Gi | Ti | Pi | Ei`\n\n- `<decimalSI>`: `n | u | m | "" | k | M | G | T | P | E`\n\n- `<decimalExponent>`: `"e" <signedDigits> | "E" <signedDigits>`\n\nNote that `<suffix>` may be empty, from the `""` case in `<decimalSI>`. For `<binarySI>`, 1024 = 1Ki but 1000 = 1k; I didn\'t choose the capitalization. See http://physics.nist.gov/cuu/Units/binary.html.\n\nA decimal quantity is not capped at 2^63-1 in magnitude, and no quantity is limited to three decimal places: "18446744073709551616" keeps its value, and "1.2345" keeps its precision (String reports it as "1234500u"). Parsing does cap a binarySI quantity, silently, at 2^63-1: "8Ei" parses as 2^63-1. Parsing keeps at most 29 significant digits, enough for any int64 value at nano precision, and rounds any precision beyond this away from zero. Parsing also preserves a value only down to nano, rounding a finer non-zero value away from zero, so "0.9n" becomes "1n". Parsing saturates the exponent to [-2147483647, 2147483647] after accounting for any digits after the decimal point, so "0.01e2147483649" keeps its value but "1e4294967297" parses as 1e2147483647. The int64 accessors round and may overflow on top of that: see Value, MilliValue and ScaledValue.\n\nWhen a Quantity is parsed from a string, it will remember the type of suffix it had, and will use the same type again when it is serialized.\n\nBefore serializing, Quantity will be put in "canonical form". This means that Exponent/suffix will be adjusted up or down (with a corresponding increase or decrease in Mantissa) such that:\n\n- No precision is lost\n\n- No fractional digits will be emitted\n\n- The exponent (or suffix) is as large as possible.\n\nThe sign will be omitted unless the number is negative.\n\nExamples:\n\n- 1.5 will be serialized as "1500m"\n\n- 1.5Gi will be serialized as "1536Mi"\n\nNote that the quantity will NEVER be internally represented by a floating point number. That is the whole point of this exercise.\n\nNon-canonical values will still parse as long as they are well formed, but will be re-emitted in their canonical form. (So always use canonical form, or don\'t diff.)\n\nThis format is intended to make it difficult to use these numbers without writing some sort of special handling code in the hopes that that will cause implementors to also use a fixed point implementation.',
})

export const IoK8sApiAutoscalingV2MetricTargetSchema = t.Object(
  {
    averageUtilization: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'averageUtilization is the target value of the average of the resource metric across all relevant pods, represented as a percentage of the requested value of the resource for the pods. Currently only valid for Resource metric source type',
      }),
    ),
    averageValue: t.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
    type: t.String({
      description: 'type represents whether the metric type is Utilization, Value, or AverageValue',
      default: '',
    }),
    value: t.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
  },
  {
    description:
      'MetricTarget defines the target value, average value, or average utilization of a specific metric',
  },
)

export const IoK8sApiAutoscalingV2ContainerResourceMetricSourceSchema = t.Object(
  {
    container: t.String({
      description: 'container is the name of the container in the pods of the scaling target',
      default: '',
    }),
    name: t.String({ description: 'name is the name of the resource in question.', default: '' }),
    target: IoK8sApiAutoscalingV2MetricTargetSchema,
  },
  {
    description:
      'ContainerResourceMetricSource indicates how to scale on a resource metric known to Kubernetes, as specified in requests and limits, describing each pod in the current scale target (e.g. CPU or memory).  The values will be averaged together before being compared to the target.  Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.  Only one "target" type should be set.',
  },
)

export const IoK8sApiAutoscalingV2MetricValueStatusSchema = t.Object(
  {
    averageUtilization: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'averageUtilization is the current value of the average of the resource metric across all relevant pods, represented as a percentage of the requested value of the resource for the pods.',
      }),
    ),
    averageValue: t.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
    value: t.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
  },
  { description: 'MetricValueStatus holds the current value for a metric' },
)

export const IoK8sApiAutoscalingV2ContainerResourceMetricStatusSchema = t.Object(
  {
    container: t.Optional(
      t.String({
        description: 'container is the name of the container in the pods of the scaling target',
        default: '',
      }),
    ),
    current: t.Optional(IoK8sApiAutoscalingV2MetricValueStatusSchema),
    name: t.Optional(
      t.String({ description: 'name is the name of the resource in question.', default: '' }),
    ),
  },
  {
    description:
      'ContainerResourceMetricStatus indicates the current value of a resource metric known to Kubernetes, as specified in requests and limits, describing a single container in each pod in the current scale target (e.g. CPU or memory).  Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.',
  },
)

export const IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({ description: 'apiVersion is the API version of the referent' }),
    ),
    kind: t.String({
      description:
        'kind is the kind of the referent; More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      default: '',
    }),
    name: t.String({
      description:
        'name is the name of the referent; More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
      default: '',
    }),
  },
  {
    description:
      'CrossVersionObjectReference contains enough information to let you identify the referred resource.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = t.Object(
  {
    key: t.String({
      description: 'key is the label key that the selector applies to.',
      default: '',
    }),
    operator: t.String({
      description:
        "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
      default: '',
    }),
    values: t.Optional(
      t.Array(t.String(), {
        description:
          'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
      }),
    ),
  },
  {
    description:
      'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema = t.Object(
  {
    matchExpressions: t.Optional(
      t.Array(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema, {
        description:
          'matchExpressions is a list of label selector requirements. The requirements are ANDed.',
      }),
    ),
    matchLabels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
      }),
    ),
  },
  {
    description:
      'A label selector is a label query over a set of resources. The result of matchLabels and matchExpressions are ANDed. An empty label selector matches all objects. A null label selector matches no objects.',
  },
)

export const IoK8sApiAutoscalingV2MetricIdentifierSchema = t.Object(
  {
    name: t.String({ description: 'name is the name of the given metric', default: '' }),
    selector: t.Optional(IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema),
  },
  { description: 'MetricIdentifier defines the name and optionally selector for a metric' },
)

export const IoK8sApiAutoscalingV2ExternalMetricSourceSchema = t.Object(
  {
    metric: IoK8sApiAutoscalingV2MetricIdentifierSchema,
    target: IoK8sApiAutoscalingV2MetricTargetSchema,
  },
  {
    description:
      'ExternalMetricSource indicates how to scale on a metric not associated with any Kubernetes object (for example length of queue in cloud messaging service, or QPS from loadbalancer running outside of cluster).',
  },
)

export const IoK8sApiAutoscalingV2ExternalMetricStatusSchema = t.Object(
  {
    current: t.Optional(IoK8sApiAutoscalingV2MetricValueStatusSchema),
    metric: t.Optional(IoK8sApiAutoscalingV2MetricIdentifierSchema),
  },
  {
    description:
      'ExternalMetricStatus indicates the current value of a global metric not associated with any Kubernetes object.',
  },
)

export const IoK8sApiAutoscalingV2HPAScalingPolicySchema = t.Object(
  {
    periodSeconds: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'periodSeconds specifies the window of time for which the policy should hold true. PeriodSeconds must be greater than zero and less than or equal to 1800 (30 min).',
      default: 0,
    }),
    type: t.String({ description: 'type is used to specify the scaling policy.', default: '' }),
    value: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'value contains the amount of change which is permitted by the policy. It must be greater than zero',
      default: 0,
    }),
  },
  {
    description:
      'HPAScalingPolicy is a single policy which must hold true for a specified past interval.',
  },
)

export const IoK8sApiAutoscalingV2HPAScalingRulesSchema = t.Object(
  {
    policies: t.Optional(
      t.Array(IoK8sApiAutoscalingV2HPAScalingPolicySchema, {
        description:
          'policies is a list of potential scaling polices which can be used during scaling. If not set, use the default values: - For scale up: allow doubling the number of pods, or an absolute change of 4 pods in a 15s window. - For scale down: allow all pods to be removed in a 15s window.',
      }),
    ),
    selectPolicy: t.Optional(
      t.String({
        description:
          'selectPolicy is used to specify which policy should be used. If not set, the default value Max is used.',
      }),
    ),
    stabilizationWindowSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'stabilizationWindowSeconds is the number of seconds for which past recommendations should be considered while scaling up or scaling down. StabilizationWindowSeconds must be greater than or equal to zero and less than or equal to 3600 (one hour). If not set, use the default values: - For scale up: 0 (i.e. no stabilization is done). - For scale down: 300 (i.e. the stabilization window is 300 seconds long).',
      }),
    ),
    tolerance: t.Optional(IoK8sApimachineryPkgApiResourceQuantitySchema),
  },
  {
    description:
      'HPAScalingRules configures the scaling behavior for one direction via scaling Policy Rules and a configurable metric tolerance.\n\nScaling Policy Rules are applied after calculating DesiredReplicas from metrics for the HPA. They can limit the scaling velocity by specifying scaling policies. They can prevent flapping by specifying the stabilization window, so that the number of replicas is not set instantly, instead, the safest value from the stabilization window is chosen.\n\nThe tolerance is applied to the metric values and prevents scaling too eagerly for small metric variations.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = t.Date({
  description:
    'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
})

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = t.Object(
  {},
  {
    description:
      "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
  },
)

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.',
      }),
    ),
    fieldsType: t.Optional(
      t.String({
        description:
          'FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"',
      }),
    ),
    fieldsV1: t.Optional(IoK8sApimachineryPkgApisMetaV1FieldsV1Schema),
    manager: t.Optional(
      t.String({ description: 'Manager is an identifier of the workflow managing these fields.' }),
    ),
    operation: t.Optional(
      t.String({
        description:
          "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.",
      }),
    ),
    subresource: t.Optional(
      t.String({
        description:
          'Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource.',
      }),
    ),
    time: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
  },
  {
    description:
      'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = t.Object(
  {
    apiVersion: t.String({ description: 'API version of the referent.', default: '' }),
    blockOwnerDeletion: t.Optional(
      t.Boolean({
        description:
          'If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.',
      }),
    ),
    controller: t.Optional(
      t.Boolean({ description: 'If true, this reference points to the managing controller.' }),
    ),
    kind: t.String({
      description:
        'Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      default: '',
    }),
    name: t.String({
      description:
        'Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
      default: '',
    }),
    uid: t.String({
      description:
        'UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      default: '',
    }),
  },
  {
    description:
      'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations',
      }),
    ),
    creationTimestamp: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    deletionGracePeriodSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.',
      }),
    ),
    deletionTimestamp: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    finalizers: t.Optional(
      t.Array(t.String(), {
        description:
          'Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.',
      }),
    ),
    generateName: t.Optional(
      t.String({
        description:
          'GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency',
      }),
    ),
    generation: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels',
      }),
    ),
    managedFields: t.Optional(
      t.Array(IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema, {
        description:
          "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object.",
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
      }),
    ),
    namespace: t.Optional(
      t.String({
        description:
          'Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces',
      }),
    ),
    ownerReferences: t.Optional(
      t.Array(IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema, {
        description:
          'List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.',
      }),
    ),
    resourceVersion: t.Optional(
      t.String({
        description:
          'An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
      }),
    ),
    selfLink: t.Optional(
      t.String({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      }),
    ),
  },
  {
    description:
      'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
  },
)

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerBehaviorSchema = t.Object(
  {
    scaleDown: t.Optional(IoK8sApiAutoscalingV2HPAScalingRulesSchema),
    scaleUp: t.Optional(IoK8sApiAutoscalingV2HPAScalingRulesSchema),
  },
  {
    description:
      'HorizontalPodAutoscalerBehavior configures the scaling behavior of the target in both Up and Down directions (scaleUp and scaleDown fields respectively).',
  },
)

export const IoK8sApiAutoscalingV2ObjectMetricSourceSchema = t.Object(
  {
    describedObject: IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema,
    metric: IoK8sApiAutoscalingV2MetricIdentifierSchema,
    target: IoK8sApiAutoscalingV2MetricTargetSchema,
  },
  {
    description:
      'ObjectMetricSource indicates how to scale on a metric describing a kubernetes object (for example, hits-per-second on an Ingress object).',
  },
)

export const IoK8sApiAutoscalingV2PodsMetricSourceSchema = t.Object(
  {
    metric: IoK8sApiAutoscalingV2MetricIdentifierSchema,
    target: IoK8sApiAutoscalingV2MetricTargetSchema,
  },
  {
    description:
      'PodsMetricSource indicates how to scale on a metric describing each pod in the current scale target (for example, transactions-processed-per-second). The values will be averaged together before being compared to the target value.',
  },
)

export const IoK8sApiAutoscalingV2ResourceMetricSourceSchema = t.Object(
  {
    name: t.String({ description: 'name is the name of the resource in question.', default: '' }),
    target: IoK8sApiAutoscalingV2MetricTargetSchema,
  },
  {
    description:
      'ResourceMetricSource indicates how to scale on a resource metric known to Kubernetes, as specified in requests and limits, describing each pod in the current scale target (e.g. CPU or memory).  The values will be averaged together before being compared to the target.  Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.  Only one "target" type should be set.',
  },
)

export const IoK8sApiAutoscalingV2MetricSpecSchema = t.Object(
  {
    containerResource: t.Optional(IoK8sApiAutoscalingV2ContainerResourceMetricSourceSchema),
    external: t.Optional(IoK8sApiAutoscalingV2ExternalMetricSourceSchema),
    object: t.Optional(IoK8sApiAutoscalingV2ObjectMetricSourceSchema),
    pods: t.Optional(IoK8sApiAutoscalingV2PodsMetricSourceSchema),
    resource: t.Optional(IoK8sApiAutoscalingV2ResourceMetricSourceSchema),
    type: t.String({
      description:
        'type is the type of metric source.  It should be one of "ContainerResource", "External", "Object", "Pods" or "Resource", each mapping to a matching field in the object.',
      default: '',
    }),
  },
  {
    description:
      'MetricSpec specifies how to scale based on a single metric (only `type` and one other matching field should be set at once).',
  },
)

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerSpecSchema = t.Object(
  {
    behavior: t.Optional(IoK8sApiAutoscalingV2HorizontalPodAutoscalerBehaviorSchema),
    maxReplicas: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'maxReplicas is the upper limit for the number of replicas to which the autoscaler can scale up. It cannot be less that minReplicas.',
      default: 0,
    }),
    metrics: t.Optional(
      t.Array(IoK8sApiAutoscalingV2MetricSpecSchema, {
        description:
          'metrics contains the specifications for which to use to calculate the desired replica count (the maximum replica count across all metrics will be used).  The desired replica count is calculated multiplying the ratio between the target value and the current value by the current number of pods.  Ergo, metrics used must decrease as the pod count is increased, and vice-versa.  See the individual metric source types for more information about how each type of metric must respond. If not set, the default metric will be set to 80% average CPU utilization.',
      }),
    ),
    minReplicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'minReplicas is the lower limit for the number of replicas to which the autoscaler can scale down.  It defaults to 1 pod.  minReplicas is allowed to be 0 if the alpha feature gate HPAScaleToZero is enabled and at least one Object or External metric is configured.  Scaling is active as long as at least one metric value is available.',
      }),
    ),
    scaleTargetRef: IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema,
  },
  {
    description:
      'HorizontalPodAutoscalerSpec describes the desired functionality of the HorizontalPodAutoscaler.',
  },
)

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerConditionSchema = t.Object(
  {
    lastTransitionTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    message: t.Optional(
      t.String({
        description:
          'message is a human-readable explanation containing details about the transition',
      }),
    ),
    observedGeneration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance.',
      }),
    ),
    reason: t.Optional(
      t.String({ description: "reason is the reason for the condition's last transition." }),
    ),
    status: t.Optional(
      t.String({
        description: 'status is the status of the condition, should be one of True, False, Unknown',
        default: '',
      }),
    ),
    type: t.Optional(
      t.String({ description: 'type describes the current condition', default: '' }),
    ),
  },
  {
    description:
      'HorizontalPodAutoscalerCondition describes the state of a HorizontalPodAutoscaler at a certain point.',
  },
)

export const IoK8sApiAutoscalingV2ObjectMetricStatusSchema = t.Object(
  {
    current: t.Optional(IoK8sApiAutoscalingV2MetricValueStatusSchema),
    describedObject: t.Optional(IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema),
    metric: t.Optional(IoK8sApiAutoscalingV2MetricIdentifierSchema),
  },
  {
    description:
      'ObjectMetricStatus indicates the current value of a metric describing a kubernetes object (for example, hits-per-second on an Ingress object).',
  },
)

export const IoK8sApiAutoscalingV2PodsMetricStatusSchema = t.Object(
  {
    current: t.Optional(IoK8sApiAutoscalingV2MetricValueStatusSchema),
    metric: t.Optional(IoK8sApiAutoscalingV2MetricIdentifierSchema),
  },
  {
    description:
      'PodsMetricStatus indicates the current value of a metric describing each pod in the current scale target (for example, transactions-processed-per-second).',
  },
)

export const IoK8sApiAutoscalingV2ResourceMetricStatusSchema = t.Object(
  {
    current: t.Optional(IoK8sApiAutoscalingV2MetricValueStatusSchema),
    name: t.Optional(
      t.String({ description: 'name is the name of the resource in question.', default: '' }),
    ),
  },
  {
    description:
      'ResourceMetricStatus indicates the current value of a resource metric known to Kubernetes, as specified in requests and limits, describing each pod in the current scale target (e.g. CPU or memory).  Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.',
  },
)

export const IoK8sApiAutoscalingV2MetricStatusSchema = t.Object(
  {
    containerResource: t.Optional(IoK8sApiAutoscalingV2ContainerResourceMetricStatusSchema),
    external: t.Optional(IoK8sApiAutoscalingV2ExternalMetricStatusSchema),
    object: t.Optional(IoK8sApiAutoscalingV2ObjectMetricStatusSchema),
    pods: t.Optional(IoK8sApiAutoscalingV2PodsMetricStatusSchema),
    resource: t.Optional(IoK8sApiAutoscalingV2ResourceMetricStatusSchema),
    type: t.Optional(
      t.String({
        description:
          'type is the type of metric source.  It will be one of "ContainerResource", "External", "Object", "Pods" or "Resource", each corresponds to a matching field in the object.',
        default: '',
      }),
    ),
  },
  { description: 'MetricStatus describes the last-read state of a single metric.' },
)

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerStatusSchema = t.Object(
  {
    conditions: t.Optional(
      t.Array(IoK8sApiAutoscalingV2HorizontalPodAutoscalerConditionSchema, {
        description:
          'conditions is the set of conditions required for this autoscaler to scale its target, and indicates whether or not those conditions are met.',
      }),
    ),
    currentMetrics: t.Optional(
      t.Array(IoK8sApiAutoscalingV2MetricStatusSchema, {
        description:
          'currentMetrics is the last read state of the metrics used by this autoscaler.',
      }),
    ),
    currentReplicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'currentReplicas is current number of replicas of pods managed by this autoscaler, as last seen by the autoscaler.',
      }),
    ),
    desiredReplicas: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'desiredReplicas is the desired number of replicas of pods managed by this autoscaler, as last calculated by the autoscaler.',
        default: 0,
      }),
    ),
    lastScaleTime: t.Optional(IoK8sApimachineryPkgApisMetaV1TimeSchema),
    observedGeneration: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'observedGeneration is the most recent generation observed by this autoscaler.',
      }),
    ),
  },
  {
    description:
      'HorizontalPodAutoscalerStatus describes the current status of a horizontal pod autoscaler.',
  },
)

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema),
    spec: IoK8sApiAutoscalingV2HorizontalPodAutoscalerSpecSchema,
    status: t.Optional(IoK8sApiAutoscalingV2HorizontalPodAutoscalerStatusSchema),
  },
  {
    description:
      'HorizontalPodAutoscaler is the configuration for a horizontal pod autoscaler, which automatically manages the replica count of any resource implementing the scale subresource based on the metrics specified.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = t.Object(
  {
    selector: t.String({
      description:
        'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
      default: '',
    }),
  },
  {
    description:
      'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = t.Object(
  {
    continue: t.Optional(
      t.String({
        description:
          'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
      }),
    ),
    remainingItemCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
      }),
    ),
    resourceVersion: t.Optional(
      t.String({
        description:
          "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
      }),
    ),
    selfLink: t.Optional(
      t.String({
        description:
          'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
      }),
    ),
    shardInfo: t.Optional(IoK8sApimachineryPkgApisMetaV1ShardInfoSchema),
  },
  {
    description:
      'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
  },
)

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    items: t.Array(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema, {
      description: 'items is the list of horizontal pod autoscaler objects.',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
  },
  { description: 'HorizontalPodAutoscalerList is a list of horizontal pod autoscaler objects.' },
)

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(t.String(), {
        description:
          "categories is a list of the grouped resources this resource belongs to (e.g. 'all')",
      }),
    ),
    group: t.Optional(
      t.String({
        description:
          'group is the preferred group of the resource.  Empty implies the group of the containing resource list. For subresources, this may have a different value, for example: Scale".',
      }),
    ),
    kind: t.String({
      description:
        "kind is the kind for the resource (e.g. 'Foo' is the kind for a resource 'foo')",
      default: '',
    }),
    name: t.String({ description: 'name is the plural name of the resource.', default: '' }),
    namespaced: t.Boolean({
      description: 'namespaced indicates if a resource is namespaced or not.',
      default: false,
    }),
    shortNames: t.Optional(
      t.Array(t.String(), {
        description: 'shortNames is a list of suggested short names of the resource.',
      }),
    ),
    singularName: t.String({
      description:
        'singularName is the singular name of the resource.  This allows clients to handle plural and singular opaquely. The singularName is more correct for reporting status on a single item and both singular and plural are allowed from the kubectl CLI interface.',
      default: '',
    }),
    storageVersionHash: t.Optional(
      t.String({
        description:
          'The hash value of the storage version, the version this resource is converted to when written to the data store. Value must be treated as opaque by clients. Only equality comparison on the value is valid. This is an alpha feature and may change or be removed in the future. The field is populated by the apiserver only if the StorageVersionHash feature gate is enabled. This field will remain optional even if it graduates.',
      }),
    ),
    verbs: t.Array(t.String(), {
      description:
        'verbs is a list of supported kube verbs (this includes get, list, watch, create, update, patch, delete, deletecollection, and proxy)',
    }),
    version: t.Optional(
      t.String({
        description:
          'version is the preferred version of the resource.  Empty implies the version of the containing resource list For subresources, this may have a different value, for example: v1 (while inside a v1beta1 version of the core resource\'s group)".',
      }),
    ),
  },
  { description: 'APIResource specifies the name of a resource and whether it is namespaced.' },
)

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    groupVersion: t.String({
      description: 'groupVersion is the group and version this APIResourceList is for.',
      default: '',
    }),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    resources: t.Array(IoK8sApimachineryPkgApisMetaV1APIResourceSchema, {
      description: 'resources contains the name of the resources and if they are namespaced.',
    }),
  },
  {
    description:
      'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = t.Object(
  {
    resourceVersion: t.Optional(t.String({ description: 'Specifies the target ResourceVersion' })),
    uid: t.Optional(t.String({ description: 'Specifies the target UID.' })),
  },
  {
    description:
      'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    dryRun: t.Optional(
      t.Array(t.String(), {
        description:
          'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
      }),
    ),
    gracePeriodSeconds: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
      }),
    ),
    ignoreStoreReadErrorWithClusterBreakingPotential: t.Optional(
      t.Boolean({
        description:
          'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    orphanDependents: t.Optional(
      t.Boolean({
        description:
          'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
      }),
    ),
    preconditions: t.Optional(IoK8sApimachineryPkgApisMetaV1PreconditionsSchema),
    propagationPolicy: t.Optional(
      t.String({
        description:
          "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
      }),
    ),
  },
  { description: 'DeleteOptions may be provided when deleting an API object.' },
)

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = t.Object(
  {},
  {
    description:
      'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = t.Object(
  {
    field: t.Optional(
      t.String({
        description:
          'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
      }),
    ),
    reason: t.Optional(
      t.String({
        description:
          'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
      }),
    ),
  },
  {
    description:
      'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = t.Object(
  {
    causes: t.Optional(
      t.Array(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema, {
        description:
          'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
      }),
    ),
    group: t.Optional(
      t.String({
        description: 'The group attribute of the resource associated with the status StatusReason.',
      }),
    ),
    kind: t.Optional(
      t.String({
        description:
          'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
      }),
    ),
    retryAfterSeconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
      }),
    ),
    uid: t.Optional(
      t.String({
        description:
          'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
      }),
    ),
  },
  {
    description:
      'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
  },
)

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = t.Object(
  {
    apiVersion: t.Optional(
      t.String({
        description:
          'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
      }),
    ),
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Suggested HTTP return code for this status, 0 if not set.',
      }),
    ),
    details: t.Optional(IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema),
    kind: t.Optional(
      t.String({
        description:
          'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
      }),
    ),
    message: t.Optional(
      t.String({ description: 'A human-readable description of the status of this operation.' }),
    ),
    metadata: t.Optional(IoK8sApimachineryPkgApisMetaV1ListMetaSchema),
    reason: t.Optional(
      t.String({
        description:
          'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
      }),
    ),
    status: t.Optional(
      t.String({
        description:
          'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
      }),
    ),
  },
  { description: "Status is a return value for calls that don't return other objects." },
)

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = t.Object(
  {},
  {
    description:
      'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
  },
)

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = t.Object(
  { object: IoK8sApimachineryPkgRuntimeRawExtensionSchema, type: t.String({ default: '' }) },
  { description: 'Event represents a single event to a watched resource.' },
)
