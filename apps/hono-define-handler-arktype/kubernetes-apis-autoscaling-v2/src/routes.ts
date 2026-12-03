import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const IoK8sApimachineryPkgApiResourceQuantitySchema = type('string | number').describe(
  'Quantity is a fixed-point representation of a number. It provides convenient marshaling/unmarshaling in JSON and YAML, in addition to String() and AsInt64() accessors.\n\nThe serialization format is:\n\n- `<quantity>`: `<signedNumber><suffix>`\n\n- `<digit>`: `0 | 1 | ... | 9`\n\n- `<digits>`: `<digit> | <digit><digits>`\n\n- `<number>`: `<digits> | <digits>.<digits> | <digits>. | .<digits>`\n\n- `<sign>`: `"+" | "-"`\n\n- `<signedNumber>`: `<number> | <sign><number>`\n\n- `<signedDigits>`: `<digits> | <sign><digits>`\n\n- `<suffix>`: `<binarySI> | <decimalExponent> | <decimalSI>`\n\n- `<binarySI>`: `Ki | Mi | Gi | Ti | Pi | Ei`\n\n- `<decimalSI>`: `n | u | m | "" | k | M | G | T | P | E`\n\n- `<decimalExponent>`: `"e" <signedDigits> | "E" <signedDigits>`\n\nNote that `<suffix>` may be empty, from the `""` case in `<decimalSI>`. For `<binarySI>`, 1024 = 1Ki but 1000 = 1k; I didn\'t choose the capitalization. See http://physics.nist.gov/cuu/Units/binary.html.\n\nA decimal quantity is not capped at 2^63-1 in magnitude, and no quantity is limited to three decimal places: "18446744073709551616" keeps its value, and "1.2345" keeps its precision (String reports it as "1234500u"). Parsing does cap a binarySI quantity, silently, at 2^63-1: "8Ei" parses as 2^63-1. Parsing keeps at most 29 significant digits, enough for any int64 value at nano precision, and rounds any precision beyond this away from zero. Parsing also preserves a value only down to nano, rounding a finer non-zero value away from zero, so "0.9n" becomes "1n". Parsing saturates the exponent to [-2147483647, 2147483647] after accounting for any digits after the decimal point, so "0.01e2147483649" keeps its value but "1e4294967297" parses as 1e2147483647. The int64 accessors round and may overflow on top of that: see Value, MilliValue and ScaledValue.\n\nWhen a Quantity is parsed from a string, it will remember the type of suffix it had, and will use the same type again when it is serialized.\n\nBefore serializing, Quantity will be put in "canonical form". This means that Exponent/suffix will be adjusted up or down (with a corresponding increase or decrease in Mantissa) such that:\n\n- No precision is lost\n\n- No fractional digits will be emitted\n\n- The exponent (or suffix) is as large as possible.\n\nThe sign will be omitted unless the number is negative.\n\nExamples:\n\n- 1.5 will be serialized as "1500m"\n\n- 1.5Gi will be serialized as "1536Mi"\n\nNote that the quantity will NEVER be internally represented by a floating point number. That is the whole point of this exercise.\n\nNon-canonical values will still parse as long as they are well formed, but will be re-emitted in their canonical form. (So always use canonical form, or don\'t diff.)\n\nThis format is intended to make it difficult to use these numbers without writing some sort of special handling code in the hopes that that will cause implementors to also use a fixed point implementation.',
)

export type IoK8sApimachineryPkgApiResourceQuantity =
  typeof IoK8sApimachineryPkgApiResourceQuantitySchema.infer

export const IoK8sApiAutoscalingV2MetricTargetSchema = type({
  'averageUtilization?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'averageUtilization is the target value of the average of the resource metric across all relevant pods, represented as a percentage of the requested value of the resource for the pods. Currently only valid for Resource metric source type',
  ),
  'averageValue?': IoK8sApimachineryPkgApiResourceQuantitySchema.describe(
    'averageValue is the target value of the average of the metric across all relevant pods (as a quantity)',
  ),
  type: type('string').describe(
    'type represents whether the metric type is Utilization, Value, or AverageValue',
  ),
  'value?': IoK8sApimachineryPkgApiResourceQuantitySchema.describe(
    'value is the target value of the metric (as a quantity).',
  ),
}).describe(
  'MetricTarget defines the target value, average value, or average utilization of a specific metric',
)

export type IoK8sApiAutoscalingV2MetricTarget = typeof IoK8sApiAutoscalingV2MetricTargetSchema.infer

export const IoK8sApiAutoscalingV2ContainerResourceMetricSourceSchema = type({
  container: type('string').describe(
    'container is the name of the container in the pods of the scaling target',
  ),
  name: type('string').describe('name is the name of the resource in question.'),
  target: IoK8sApiAutoscalingV2MetricTargetSchema.describe(
    'target specifies the target value for the given metric',
  ),
}).describe(
  'ContainerResourceMetricSource indicates how to scale on a resource metric known to Kubernetes, as specified in requests and limits, describing each pod in the current scale target (e.g. CPU or memory).  The values will be averaged together before being compared to the target.  Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.  Only one "target" type should be set.',
)

export type IoK8sApiAutoscalingV2ContainerResourceMetricSource =
  typeof IoK8sApiAutoscalingV2ContainerResourceMetricSourceSchema.infer

export const IoK8sApiAutoscalingV2MetricValueStatusSchema = type({
  'averageUtilization?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'averageUtilization is the current value of the average of the resource metric across all relevant pods, represented as a percentage of the requested value of the resource for the pods.',
  ),
  'averageValue?': IoK8sApimachineryPkgApiResourceQuantitySchema.describe(
    'averageValue is the current value of the average of the metric across all relevant pods (as a quantity)',
  ),
  'value?': IoK8sApimachineryPkgApiResourceQuantitySchema.describe(
    'value is the current value of the metric (as a quantity).',
  ),
}).describe('MetricValueStatus holds the current value for a metric')

export type IoK8sApiAutoscalingV2MetricValueStatus =
  typeof IoK8sApiAutoscalingV2MetricValueStatusSchema.infer

export const IoK8sApiAutoscalingV2ContainerResourceMetricStatusSchema = type({
  'container?': type('string').describe(
    'container is the name of the container in the pods of the scaling target',
  ),
  'current?': IoK8sApiAutoscalingV2MetricValueStatusSchema.describe(
    'current contains the current value for the given metric',
  ),
  'name?': type('string').describe('name is the name of the resource in question.'),
}).describe(
  'ContainerResourceMetricStatus indicates the current value of a resource metric known to Kubernetes, as specified in requests and limits, describing a single container in each pod in the current scale target (e.g. CPU or memory).  Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.',
)

export type IoK8sApiAutoscalingV2ContainerResourceMetricStatus =
  typeof IoK8sApiAutoscalingV2ContainerResourceMetricStatusSchema.infer

export const IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema = type({
  'apiVersion?': type('string').describe('apiVersion is the API version of the referent'),
  kind: type('string').describe(
    'kind is the kind of the referent; More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  name: type('string').describe(
    'name is the name of the referent; More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names/#names',
  ),
}).describe(
  'CrossVersionObjectReference contains enough information to let you identify the referred resource.',
)

export type IoK8sApiAutoscalingV2CrossVersionObjectReference =
  typeof IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema.infer

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema = type({
  key: type('string').describe('key is the label key that the selector applies to.'),
  operator: type('string').describe(
    "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists and DoesNotExist.",
  ),
  'values?': type('string[]').describe(
    'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. This array is replaced during a strategic merge patch.',
  ),
}).describe(
  'A label selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirement =
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema.infer

export const IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema = type({
  'matchExpressions?': type(IoK8sApimachineryPkgApisMetaV1LabelSelectorRequirementSchema)
    .array()
    .describe(
      'matchExpressions is a list of label selector requirements. The requirements are ANDed.',
    ),
  'matchLabels?': type({ '[string]': 'string' }).describe(
    'matchLabels is a map of {key,value} pairs. A single {key,value} in the matchLabels map is equivalent to an element of matchExpressions, whose key field is "key", the operator is "In", and the values array contains only "value". The requirements are ANDed.',
  ),
}).describe(
  'A label selector is a label query over a set of resources. The result of matchLabels and matchExpressions are ANDed. An empty label selector matches all objects. A null label selector matches no objects.',
)

export type IoK8sApimachineryPkgApisMetaV1LabelSelector =
  typeof IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.infer

export const IoK8sApiAutoscalingV2MetricIdentifierSchema = type({
  name: type('string').describe('name is the name of the given metric'),
  'selector?': IoK8sApimachineryPkgApisMetaV1LabelSelectorSchema.describe(
    'selector is the string-encoded form of a standard kubernetes label selector for the given metric When set, it is passed as an additional parameter to the metrics server for more specific metrics scoping. When unset, just the metricName will be used to gather metrics.',
  ),
}).describe('MetricIdentifier defines the name and optionally selector for a metric')

export type IoK8sApiAutoscalingV2MetricIdentifier =
  typeof IoK8sApiAutoscalingV2MetricIdentifierSchema.infer

export const IoK8sApiAutoscalingV2ExternalMetricSourceSchema = type({
  metric: IoK8sApiAutoscalingV2MetricIdentifierSchema.describe(
    'metric identifies the target metric by name and selector',
  ),
  target: IoK8sApiAutoscalingV2MetricTargetSchema.describe(
    'target specifies the target value for the given metric',
  ),
}).describe(
  'ExternalMetricSource indicates how to scale on a metric not associated with any Kubernetes object (for example length of queue in cloud messaging service, or QPS from loadbalancer running outside of cluster).',
)

export type IoK8sApiAutoscalingV2ExternalMetricSource =
  typeof IoK8sApiAutoscalingV2ExternalMetricSourceSchema.infer

export const IoK8sApiAutoscalingV2ExternalMetricStatusSchema = type({
  'current?': IoK8sApiAutoscalingV2MetricValueStatusSchema.describe(
    'current contains the current value for the given metric',
  ),
  'metric?': IoK8sApiAutoscalingV2MetricIdentifierSchema.describe(
    'metric identifies the target metric by name and selector',
  ),
}).describe(
  'ExternalMetricStatus indicates the current value of a global metric not associated with any Kubernetes object.',
)

export type IoK8sApiAutoscalingV2ExternalMetricStatus =
  typeof IoK8sApiAutoscalingV2ExternalMetricStatusSchema.infer

export const IoK8sApiAutoscalingV2HPAScalingPolicySchema = type({
  periodSeconds: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'periodSeconds specifies the window of time for which the policy should hold true. PeriodSeconds must be greater than zero and less than or equal to 1800 (30 min).',
  ),
  type: type('string').describe('type is used to specify the scaling policy.'),
  value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'value contains the amount of change which is permitted by the policy. It must be greater than zero',
  ),
}).describe(
  'HPAScalingPolicy is a single policy which must hold true for a specified past interval.',
)

export type IoK8sApiAutoscalingV2HPAScalingPolicy =
  typeof IoK8sApiAutoscalingV2HPAScalingPolicySchema.infer

export const IoK8sApiAutoscalingV2HPAScalingRulesSchema = type({
  'policies?': type(IoK8sApiAutoscalingV2HPAScalingPolicySchema)
    .array()
    .describe(
      'policies is a list of potential scaling polices which can be used during scaling. If not set, use the default values: - For scale up: allow doubling the number of pods, or an absolute change of 4 pods in a 15s window. - For scale down: allow all pods to be removed in a 15s window.',
    ),
  'selectPolicy?': type('string').describe(
    'selectPolicy is used to specify which policy should be used. If not set, the default value Max is used.',
  ),
  'stabilizationWindowSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'stabilizationWindowSeconds is the number of seconds for which past recommendations should be considered while scaling up or scaling down. StabilizationWindowSeconds must be greater than or equal to zero and less than or equal to 3600 (one hour). If not set, use the default values: - For scale up: 0 (i.e. no stabilization is done). - For scale down: 300 (i.e. the stabilization window is 300 seconds long).',
  ),
  'tolerance?': IoK8sApimachineryPkgApiResourceQuantitySchema.describe(
    'tolerance is the tolerance on the ratio between the current and desired metric value under which no updates are made to the desired number of replicas (e.g. 0.01 for 1%). Must be greater than or equal to zero. If not set, the default cluster-wide tolerance is applied (by default 10%).\n\nFor example, if autoscaling is configured with a memory consumption target of 100Mi, and scale-down and scale-up tolerances of 5% and 1% respectively, scaling will be triggered when the actual consumption falls below 95Mi or exceeds 101Mi.',
  ),
}).describe(
  'HPAScalingRules configures the scaling behavior for one direction via scaling Policy Rules and a configurable metric tolerance.\n\nScaling Policy Rules are applied after calculating DesiredReplicas from metrics for the HPA. They can limit the scaling velocity by specifying scaling policies. They can prevent flapping by specifying the stabilization window, so that the number of replicas is not set instantly, instead, the safest value from the stabilization window is chosen.\n\nThe tolerance is applied to the metric values and prevents scaling too eagerly for small metric variations.',
)

export type IoK8sApiAutoscalingV2HPAScalingRules =
  typeof IoK8sApiAutoscalingV2HPAScalingRulesSchema.infer

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
)

export type IoK8sApimachineryPkgApisMetaV1Time =
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema.infer

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = type({}).describe(
  "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
)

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
}).describe(
  'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
)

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
}).describe(
  'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
)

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
}).describe(
  'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
)

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta =
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.infer

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerBehaviorSchema = type({
  'scaleDown?': IoK8sApiAutoscalingV2HPAScalingRulesSchema.describe(
    'scaleDown is scaling policy for scaling Down. If not set, the default value is to allow to scale down to minReplicas pods, with a 300 second stabilization window (i.e., the highest recommendation for the last 300sec is used).',
  ),
  'scaleUp?': IoK8sApiAutoscalingV2HPAScalingRulesSchema.describe(
    'scaleUp is scaling policy for scaling Up. If not set, the default value is the higher of:\n  * increase no more than 4 pods per 60 seconds\n  * double the number of pods per 60 seconds\nNo stabilization is used.',
  ),
}).describe(
  'HorizontalPodAutoscalerBehavior configures the scaling behavior of the target in both Up and Down directions (scaleUp and scaleDown fields respectively).',
)

export type IoK8sApiAutoscalingV2HorizontalPodAutoscalerBehavior =
  typeof IoK8sApiAutoscalingV2HorizontalPodAutoscalerBehaviorSchema.infer

export const IoK8sApiAutoscalingV2ObjectMetricSourceSchema = type({
  describedObject: IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema.describe(
    'describedObject specifies the descriptions of a object,such as kind,name apiVersion',
  ),
  metric: IoK8sApiAutoscalingV2MetricIdentifierSchema.describe(
    'metric identifies the target metric by name and selector',
  ),
  target: IoK8sApiAutoscalingV2MetricTargetSchema.describe(
    'target specifies the target value for the given metric',
  ),
}).describe(
  'ObjectMetricSource indicates how to scale on a metric describing a kubernetes object (for example, hits-per-second on an Ingress object).',
)

export type IoK8sApiAutoscalingV2ObjectMetricSource =
  typeof IoK8sApiAutoscalingV2ObjectMetricSourceSchema.infer

export const IoK8sApiAutoscalingV2PodsMetricSourceSchema = type({
  metric: IoK8sApiAutoscalingV2MetricIdentifierSchema.describe(
    'metric identifies the target metric by name and selector',
  ),
  target: IoK8sApiAutoscalingV2MetricTargetSchema.describe(
    'target specifies the target value for the given metric',
  ),
}).describe(
  'PodsMetricSource indicates how to scale on a metric describing each pod in the current scale target (for example, transactions-processed-per-second). The values will be averaged together before being compared to the target value.',
)

export type IoK8sApiAutoscalingV2PodsMetricSource =
  typeof IoK8sApiAutoscalingV2PodsMetricSourceSchema.infer

export const IoK8sApiAutoscalingV2ResourceMetricSourceSchema = type({
  name: type('string').describe('name is the name of the resource in question.'),
  target: IoK8sApiAutoscalingV2MetricTargetSchema.describe(
    'target specifies the target value for the given metric',
  ),
}).describe(
  'ResourceMetricSource indicates how to scale on a resource metric known to Kubernetes, as specified in requests and limits, describing each pod in the current scale target (e.g. CPU or memory).  The values will be averaged together before being compared to the target.  Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.  Only one "target" type should be set.',
)

export type IoK8sApiAutoscalingV2ResourceMetricSource =
  typeof IoK8sApiAutoscalingV2ResourceMetricSourceSchema.infer

export const IoK8sApiAutoscalingV2MetricSpecSchema = type({
  'containerResource?': IoK8sApiAutoscalingV2ContainerResourceMetricSourceSchema.describe(
    'containerResource refers to a resource metric (such as those specified in requests and limits) known to Kubernetes describing a single container in each pod of the current scale target (e.g. CPU or memory). Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.',
  ),
  'external?': IoK8sApiAutoscalingV2ExternalMetricSourceSchema.describe(
    'external refers to a global metric that is not associated with any Kubernetes object. It allows autoscaling based on information coming from components running outside of cluster (for example length of queue in cloud messaging service, or QPS from loadbalancer running outside of cluster).',
  ),
  'object?': IoK8sApiAutoscalingV2ObjectMetricSourceSchema.describe(
    'object refers to a metric describing a single kubernetes object (for example, hits-per-second on an Ingress object).',
  ),
  'pods?': IoK8sApiAutoscalingV2PodsMetricSourceSchema.describe(
    'pods refers to a metric describing each pod in the current scale target (for example, transactions-processed-per-second).  The values will be averaged together before being compared to the target value.',
  ),
  'resource?': IoK8sApiAutoscalingV2ResourceMetricSourceSchema.describe(
    'resource refers to a resource metric (such as those specified in requests and limits) known to Kubernetes describing each pod in the current scale target (e.g. CPU or memory). Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.',
  ),
  type: type('string').describe(
    'type is the type of metric source.  It should be one of "ContainerResource", "External", "Object", "Pods" or "Resource", each mapping to a matching field in the object.',
  ),
}).describe(
  'MetricSpec specifies how to scale based on a single metric (only `type` and one other matching field should be set at once).',
)

export type IoK8sApiAutoscalingV2MetricSpec = typeof IoK8sApiAutoscalingV2MetricSpecSchema.infer

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerSpecSchema = type({
  'behavior?': IoK8sApiAutoscalingV2HorizontalPodAutoscalerBehaviorSchema.describe(
    'behavior configures the scaling behavior of the target in both Up and Down directions (scaleUp and scaleDown fields respectively). If not set, the default HPAScalingRules for scale up and scale down are used.',
  ),
  maxReplicas: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'maxReplicas is the upper limit for the number of replicas to which the autoscaler can scale up. It cannot be less that minReplicas.',
  ),
  'metrics?': type(IoK8sApiAutoscalingV2MetricSpecSchema)
    .array()
    .describe(
      'metrics contains the specifications for which to use to calculate the desired replica count (the maximum replica count across all metrics will be used).  The desired replica count is calculated multiplying the ratio between the target value and the current value by the current number of pods.  Ergo, metrics used must decrease as the pod count is increased, and vice-versa.  See the individual metric source types for more information about how each type of metric must respond. If not set, the default metric will be set to 80% average CPU utilization.',
    ),
  'minReplicas?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'minReplicas is the lower limit for the number of replicas to which the autoscaler can scale down.  It defaults to 1 pod.  minReplicas is allowed to be 0 if the alpha feature gate HPAScaleToZero is enabled and at least one Object or External metric is configured.  Scaling is active as long as at least one metric value is available.',
  ),
  scaleTargetRef: IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema.describe(
    'scaleTargetRef points to the target resource to scale, and is used to the pods for which metrics should be collected, as well as to actually change the replica count.',
  ),
}).describe(
  'HorizontalPodAutoscalerSpec describes the desired functionality of the HorizontalPodAutoscaler.',
)

export type IoK8sApiAutoscalingV2HorizontalPodAutoscalerSpec =
  typeof IoK8sApiAutoscalingV2HorizontalPodAutoscalerSpecSchema.infer

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerConditionSchema = type({
  'lastTransitionTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastTransitionTime is the last time the condition transitioned from one status to another',
  ),
  'message?': type('string').describe(
    'message is a human-readable explanation containing details about the transition',
  ),
  'observedGeneration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance.',
    ),
  'reason?': type('string').describe("reason is the reason for the condition's last transition."),
  'status?': type('string').describe(
    'status is the status of the condition, should be one of True, False, Unknown',
  ),
  'type?': type('string').describe('type describes the current condition'),
}).describe(
  'HorizontalPodAutoscalerCondition describes the state of a HorizontalPodAutoscaler at a certain point.',
)

export type IoK8sApiAutoscalingV2HorizontalPodAutoscalerCondition =
  typeof IoK8sApiAutoscalingV2HorizontalPodAutoscalerConditionSchema.infer

export const IoK8sApiAutoscalingV2ObjectMetricStatusSchema = type({
  'current?': IoK8sApiAutoscalingV2MetricValueStatusSchema.describe(
    'current contains the current value for the given metric',
  ),
  'describedObject?': IoK8sApiAutoscalingV2CrossVersionObjectReferenceSchema.describe(
    'describedObject specifies the descriptions of a object,such as kind,name apiVersion',
  ),
  'metric?': IoK8sApiAutoscalingV2MetricIdentifierSchema.describe(
    'metric identifies the target metric by name and selector',
  ),
}).describe(
  'ObjectMetricStatus indicates the current value of a metric describing a kubernetes object (for example, hits-per-second on an Ingress object).',
)

export type IoK8sApiAutoscalingV2ObjectMetricStatus =
  typeof IoK8sApiAutoscalingV2ObjectMetricStatusSchema.infer

export const IoK8sApiAutoscalingV2PodsMetricStatusSchema = type({
  'current?': IoK8sApiAutoscalingV2MetricValueStatusSchema.describe(
    'current contains the current value for the given metric',
  ),
  'metric?': IoK8sApiAutoscalingV2MetricIdentifierSchema.describe(
    'metric identifies the target metric by name and selector',
  ),
}).describe(
  'PodsMetricStatus indicates the current value of a metric describing each pod in the current scale target (for example, transactions-processed-per-second).',
)

export type IoK8sApiAutoscalingV2PodsMetricStatus =
  typeof IoK8sApiAutoscalingV2PodsMetricStatusSchema.infer

export const IoK8sApiAutoscalingV2ResourceMetricStatusSchema = type({
  'current?': IoK8sApiAutoscalingV2MetricValueStatusSchema.describe(
    'current contains the current value for the given metric',
  ),
  'name?': type('string').describe('name is the name of the resource in question.'),
}).describe(
  'ResourceMetricStatus indicates the current value of a resource metric known to Kubernetes, as specified in requests and limits, describing each pod in the current scale target (e.g. CPU or memory).  Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.',
)

export type IoK8sApiAutoscalingV2ResourceMetricStatus =
  typeof IoK8sApiAutoscalingV2ResourceMetricStatusSchema.infer

export const IoK8sApiAutoscalingV2MetricStatusSchema = type({
  'containerResource?': IoK8sApiAutoscalingV2ContainerResourceMetricStatusSchema.describe(
    'containerResource refers to a resource metric (such as those specified in requests and limits) known to Kubernetes describing a single container in each pod in the current scale target (e.g. CPU or memory). Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.',
  ),
  'external?': IoK8sApiAutoscalingV2ExternalMetricStatusSchema.describe(
    'external refers to a global metric that is not associated with any Kubernetes object. It allows autoscaling based on information coming from components running outside of cluster (for example length of queue in cloud messaging service, or QPS from loadbalancer running outside of cluster).',
  ),
  'object?': IoK8sApiAutoscalingV2ObjectMetricStatusSchema.describe(
    'object refers to a metric describing a single kubernetes object (for example, hits-per-second on an Ingress object).',
  ),
  'pods?': IoK8sApiAutoscalingV2PodsMetricStatusSchema.describe(
    'pods refers to a metric describing each pod in the current scale target (for example, transactions-processed-per-second).  The values will be averaged together before being compared to the target value.',
  ),
  'resource?': IoK8sApiAutoscalingV2ResourceMetricStatusSchema.describe(
    'resource refers to a resource metric (such as those specified in requests and limits) known to Kubernetes describing each pod in the current scale target (e.g. CPU or memory). Such metrics are built in to Kubernetes, and have special scaling options on top of those available to normal per-pod metrics using the "pods" source.',
  ),
  'type?': type('string').describe(
    'type is the type of metric source.  It will be one of "ContainerResource", "External", "Object", "Pods" or "Resource", each corresponds to a matching field in the object.',
  ),
}).describe('MetricStatus describes the last-read state of a single metric.')

export type IoK8sApiAutoscalingV2MetricStatus = typeof IoK8sApiAutoscalingV2MetricStatusSchema.infer

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerStatusSchema = type({
  'conditions?': type(IoK8sApiAutoscalingV2HorizontalPodAutoscalerConditionSchema)
    .array()
    .describe(
      'conditions is the set of conditions required for this autoscaler to scale its target, and indicates whether or not those conditions are met.',
    ),
  'currentMetrics?': type(IoK8sApiAutoscalingV2MetricStatusSchema)
    .array()
    .describe('currentMetrics is the last read state of the metrics used by this autoscaler.'),
  'currentReplicas?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'currentReplicas is current number of replicas of pods managed by this autoscaler, as last seen by the autoscaler.',
  ),
  'desiredReplicas?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'desiredReplicas is the desired number of replicas of pods managed by this autoscaler, as last calculated by the autoscaler.',
  ),
  'lastScaleTime?': IoK8sApimachineryPkgApisMetaV1TimeSchema.describe(
    'lastScaleTime is the last time the HorizontalPodAutoscaler scaled the number of pods, used by the autoscaler to control how often the number of pods is changed.',
  ),
  'observedGeneration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('observedGeneration is the most recent generation observed by this autoscaler.'),
}).describe(
  'HorizontalPodAutoscalerStatus describes the current status of a horizontal pod autoscaler.',
)

export type IoK8sApiAutoscalingV2HorizontalPodAutoscalerStatus =
  typeof IoK8sApiAutoscalingV2HorizontalPodAutoscalerStatusSchema.infer

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.describe(
    'metadata is the standard object metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
  ),
  spec: IoK8sApiAutoscalingV2HorizontalPodAutoscalerSpecSchema.describe(
    'spec is the specification for the behaviour of the autoscaler. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status.',
  ),
  'status?': IoK8sApiAutoscalingV2HorizontalPodAutoscalerStatusSchema.describe(
    'status is the current information about the autoscaler.',
  ),
}).describe(
  'HorizontalPodAutoscaler is the configuration for a horizontal pod autoscaler, which automatically manages the replica count of any resource implementing the scale subresource based on the metrics specified.',
)

export type IoK8sApiAutoscalingV2HorizontalPodAutoscaler =
  typeof IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema.infer

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = type({
  selector: type('string').describe(
    'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
  ),
}).describe(
  'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
)

export type IoK8sApimachineryPkgApisMetaV1ShardInfo =
  typeof IoK8sApimachineryPkgApisMetaV1ShardInfoSchema.infer

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = type({
  'continue?': type('string').describe(
    'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
  ),
  'remainingItemCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
    ),
  'resourceVersion?': type('string').describe(
    "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
  ),
  'selfLink?': type('string').describe(
    'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
  ),
  'shardInfo?': IoK8sApimachineryPkgApisMetaV1ShardInfoSchema.describe(
    'shardInfo is set when the list is a filtered subset of the full collection, as selected by a shard selector on the request. It echoes back the selector so clients can verify which shard they received and merge sharded responses. Clients should not cache sharded list responses as a full representation of the collection.\n\nThis is a beta field and is enabled by default via the ShardedListAndWatch feature gate.',
  ),
}).describe(
  'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
)

export type IoK8sApimachineryPkgApisMetaV1ListMeta =
  typeof IoK8sApimachineryPkgApisMetaV1ListMetaSchema.infer

export const IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  items: type(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema)
    .array()
    .describe('items is the list of horizontal pod autoscaler objects.'),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'metadata is the standard list metadata.',
  ),
}).describe('HorizontalPodAutoscalerList is a list of horizontal pod autoscaler objects.')

export type IoK8sApiAutoscalingV2HorizontalPodAutoscalerList =
  typeof IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema.infer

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
}).describe('APIResource specifies the name of a resource and whether it is namespaced.')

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
}).describe(
  'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
)

export type IoK8sApimachineryPkgApisMetaV1APIResourceList =
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema.infer

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = type({
  'resourceVersion?': type('string').describe('Specifies the target ResourceVersion'),
  'uid?': type('string').describe('Specifies the target UID.'),
}).describe(
  'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
)

export type IoK8sApimachineryPkgApisMetaV1Preconditions =
  typeof IoK8sApimachineryPkgApisMetaV1PreconditionsSchema.infer

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'dryRun?': type('string[]').describe(
    'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
  ),
  'gracePeriodSeconds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
    ),
  'ignoreStoreReadErrorWithClusterBreakingPotential?': type('boolean').describe(
    'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'orphanDependents?': type('boolean').describe(
    'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
  ),
  'preconditions?': IoK8sApimachineryPkgApisMetaV1PreconditionsSchema.describe(
    'Must be fulfilled before a deletion is carried out. If not possible, a 409 Conflict status will be returned.',
  ),
  'propagationPolicy?': type('string').describe(
    "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
  ),
}).describe('DeleteOptions may be provided when deleting an API object.')

export type IoK8sApimachineryPkgApisMetaV1DeleteOptions =
  typeof IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema.infer

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = type({}).describe(
  'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
)

export type IoK8sApimachineryPkgApisMetaV1Patch =
  typeof IoK8sApimachineryPkgApisMetaV1PatchSchema.infer

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = type({
  'field?': type('string').describe(
    'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
  ),
  'message?': type('string').describe(
    'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
  ),
  'reason?': type('string').describe(
    'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
  ),
}).describe(
  'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
)

export type IoK8sApimachineryPkgApisMetaV1StatusCause =
  typeof IoK8sApimachineryPkgApisMetaV1StatusCauseSchema.infer

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = type({
  'causes?': type(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema)
    .array()
    .describe(
      'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
    ),
  'group?': type('string').describe(
    'The group attribute of the resource associated with the status StatusReason.',
  ),
  'kind?': type('string').describe(
    'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'name?': type('string').describe(
    'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
  ),
  'retryAfterSeconds?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
  ),
  'uid?': type('string').describe(
    'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
  ),
}).describe(
  'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
)

export type IoK8sApimachineryPkgApisMetaV1StatusDetails =
  typeof IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema.infer

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = type({
  'apiVersion?': type('string').describe(
    'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
  ),
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Suggested HTTP return code for this status, 0 if not set.',
  ),
  'details?': IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema.describe(
    'Extended data associated with the reason.  Each reason may define its own extended details. This field is optional and the data returned is not guaranteed to conform to any schema except that defined by the reason type.',
  ),
  'kind?': type('string').describe(
    'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'message?': type('string').describe(
    'A human-readable description of the status of this operation.',
  ),
  'metadata?': IoK8sApimachineryPkgApisMetaV1ListMetaSchema.describe(
    'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  ),
  'reason?': type('string').describe(
    'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
  ),
  'status?': type('string').describe(
    'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
  ),
}).describe("Status is a return value for calls that don't return other objects.")

export type IoK8sApimachineryPkgApisMetaV1Status =
  typeof IoK8sApimachineryPkgApisMetaV1StatusSchema.infer

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = type({}).describe(
  'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
)

export type IoK8sApimachineryPkgRuntimeRawExtension =
  typeof IoK8sApimachineryPkgRuntimeRawExtensionSchema.infer

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = type({
  object: IoK8sApimachineryPkgRuntimeRawExtensionSchema.describe(
    'Object is:\n * If Type is Added or Modified: the new state of the object.\n * If Type is Deleted: the state of the object immediately before deletion.\n * If Type is Error: *Status is recommended; other types may make sense\n   depending on context.',
  ),
  type: 'string',
}).describe('Event represents a single event to a watched resource.')

export type IoK8sApimachineryPkgApisMetaV1WatchEvent =
  typeof IoK8sApimachineryPkgApisMetaV1WatchEventSchema.infer

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}

export const getApisAutoscalingV2IndexHandler = defineHandler({
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1APIResourceListSchema['~standard'] },
})

export const getApisAutoscalingV2HorizontalpodautoscalersHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema['~standard'] },
})

export const getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersHandler = defineHandler(
  {
    param: { '~standard': type({ namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema['~standard'] },
  },
)

export const postApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      })['~standard'],
    },
    response: { '~standard': IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema['~standard'] },
  })

export const deleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'continue?': 'string',
        'dryRun?': 'string',
        'fieldSelector?': 'string',
        'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'propagationPolicy?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
  })

export const getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
    response: { '~standard': IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema['~standard'] },
  })

export const putApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      })['~standard'],
    },
    response: { '~standard': IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema['~standard'] },
  })

export const deleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'propagationPolicy?': 'string',
      })['~standard'],
    },
    response: { '~standard': IoK8sApimachineryPkgApisMetaV1StatusSchema['~standard'] },
  })

export const patchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
    response: { '~standard': IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema['~standard'] },
  })

export const getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: { '~standard': type({ 'pretty?': 'string' })['~standard'] },
    response: { '~standard': IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema['~standard'] },
  })

export const putApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      })['~standard'],
    },
    response: { '~standard': IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema['~standard'] },
  })

export const patchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    json: { '~standard': IoK8sApimachineryPkgApisMetaV1PatchSchema['~standard'] },
    response: { '~standard': IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema['~standard'] },
  })

export const getApisAutoscalingV2WatchHorizontalpodautoscalersHandler = defineHandler({
  query: {
    '~standard': type({
      'allowWatchBookmarks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'continue?': 'string',
      'fieldSelector?': 'string',
      'labelSelector?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pretty?': 'string',
      'resourceVersion?': 'string',
      'resourceVersionMatch?': 'string',
      'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shardSelector?': 'string',
      'timeoutSeconds?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
})

export const getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersHandler =
  defineHandler({
    param: { '~standard': type({ namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
  })

export const getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameHandler =
  defineHandler({
    param: { '~standard': type({ name: 'string', namespace: 'string' })['~standard'] },
    query: {
      '~standard': type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      })['~standard'],
    },
    response: { '~standard': IoK8sApimachineryPkgApisMetaV1WatchEventSchema['~standard'] },
  })
