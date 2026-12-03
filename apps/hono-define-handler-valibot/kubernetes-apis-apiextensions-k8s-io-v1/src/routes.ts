import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceColumnDefinitionSchema =
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('description is a human readable description of this column.'),
        ),
      ),
      format: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "format is an optional OpenAPI type definition for this column. The 'name' format is applied to the primary identifier column to assist in clients identifying column is the resource name. See https://github.com/OAI/OpenAPI-Specification/blob/master/versions/2.0.md#data-types for details.",
          ),
        ),
      ),
      jsonPath: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'jsonPath is a simple JSON path (i.e. with array notation) which is evaluated against each custom resource to produce the value for this column.',
        ),
      ),
      name: v.pipe(
        v.optional(v.string(), ''),
        v.description('name is a human readable name for the column.'),
      ),
      priority: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'priority is an integer defining the relative importance of this column compared to others. Lower numbers are considered higher priority. Columns that may be omitted in limited space scenarios should be given a priority greater than 0.',
          ),
        ),
      ),
      type: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'type is an OpenAPI type definition for this column. See https://github.com/OAI/OpenAPI-Specification/blob/master/versions/2.0.md#data-types for details.',
        ),
      ),
    }),
    v.description('CustomResourceColumnDefinition specifies a column for server side printing.'),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceColumnDefinition =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceColumnDefinitionSchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1ServiceReferenceSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.optional(v.string(), ''),
      v.description('name is the name of the service. Required'),
    ),
    namespace: v.pipe(
      v.optional(v.string(), ''),
      v.description('namespace is the namespace of the service. Required'),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description('path is an optional URL path at which the webhook will be contacted.'),
      ),
    ),
    port: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'port is an optional service port at which the webhook will be contacted. `port` should be a valid port number (1-65535, inclusive). Defaults to 443 for backward compatibility.',
        ),
      ),
    ),
  }),
  v.description('ServiceReference holds a reference to Service.legacy.k8s.io'),
)

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1ServiceReference = v.InferOutput<
  typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1ServiceReferenceSchema
>

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookClientConfigSchema = v.pipe(
  v.partial(
    v.object({
      caBundle: v.pipe(
        v.string(),
        v.description(
          "caBundle is a PEM encoded CA bundle which will be used to validate the webhook's server certificate. If unspecified, system trust roots on the apiserver are used.",
        ),
      ),
      service: v.pipe(
        IoK8sApiextensionsApiserverPkgApisApiextensionsV1ServiceReferenceSchema,
        v.description(
          'service is a reference to the service for this webhook. Either service or url must be specified.\n\nIf the webhook is running within the cluster, then you should use `service`.',
        ),
      ),
      url: v.pipe(
        v.string(),
        v.description(
          'url gives the location of the webhook, in standard URL form (`scheme://host:port/path`). Exactly one of `url` or `service` must be specified.\n\nThe `host` should not refer to a service running in the cluster; use the `service` field instead. The host might be resolved via external DNS in some apiservers (e.g., `kube-apiserver` cannot resolve in-cluster DNS as that would be a layering violation). `host` may also be an IP address.\n\nPlease note that using `localhost` or `127.0.0.1` as a `host` is risky unless you take great care to run this webhook on all hosts which run an apiserver which might need to make calls to this webhook. Such installs are likely to be non-portable, i.e., not easy to turn up in a new cluster.\n\nThe scheme must be "https"; the URL must begin with "https://".\n\nA path is optional, and if present may be any string permissible in a URL. You may use the path to pass an arbitrary string to the webhook, for example, a cluster identifier.\n\nAttempting to use a user or basic auth e.g. "user:password@" is not allowed. Fragments ("#...") and query parameters ("?...") are not allowed, either.',
        ),
      ),
    }),
  ),
  v.description(
    'WebhookClientConfig contains the information to make a TLS connection with the webhook.',
  ),
)

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookClientConfig = v.InferOutput<
  typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookClientConfigSchema
>

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookConversionSchema = v.pipe(
  v.object({
    clientConfig: v.optional(
      v.pipe(
        IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookClientConfigSchema,
        v.description(
          'clientConfig is the instructions for how to call the webhook if strategy is `Webhook`.',
        ),
      ),
    ),
    conversionReviewVersions: v.pipe(
      v.array(v.string()),
      v.description(
        'conversionReviewVersions is an ordered list of preferred `ConversionReview` versions the Webhook expects. The API server will use the first version in the list which it supports. If none of the versions specified in this list are supported by API server, conversion will fail for the custom resource. If a persisted Webhook configuration specifies allowed versions and does not include any versions known to the API Server, calls to the webhook will fail.',
      ),
    ),
  }),
  v.description('WebhookConversion describes how to call a conversion webhook'),
)

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookConversion = v.InferOutput<
  typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookConversionSchema
>

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceConversionSchema =
  v.pipe(
    v.object({
      strategy: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'strategy specifies how custom resources are converted between versions. Allowed values are: - `"None"`: The converter only change the apiVersion and would not touch any other field in the custom resource. - `"Webhook"`: API Server will call to an external webhook to do the conversion. Additional information\n  is needed for this option. This requires spec.preserveUnknownFields to be false, and spec.conversion.webhook to be set.',
        ),
      ),
      webhook: v.optional(
        v.pipe(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1WebhookConversionSchema,
          v.description(
            'webhook describes how to call the conversion webhook. Required when `strategy` is set to `"Webhook"`.',
          ),
        ),
      ),
    }),
    v.description('CustomResourceConversion describes how to convert different versions of a CR.'),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceConversion =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceConversionSchema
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

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionNamesSchema =
  v.pipe(
    v.object({
      categories: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "categories is a list of grouped resources this custom resource belongs to (e.g. 'all'). This is published in API discovery documents, and used by clients to support invocations like `kubectl get all`.",
          ),
        ),
      ),
      kind: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'kind is the serialized kind of the resource. It is normally CamelCase and singular. Custom resource instances will use this value as the `kind` attribute in API calls.',
        ),
      ),
      listKind: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'listKind is the serialized kind of the list for this resource. Defaults to "`kind`List".',
          ),
        ),
      ),
      plural: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'plural is the plural name of the resource to serve. The custom resources are served under `/apis/<group>/<version>/.../<plural>`. Must match the name of the CustomResourceDefinition (in the form `<names.plural>.<group>`). Must be all lowercase.',
        ),
      ),
      shortNames: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'shortNames are short names for the resource, exposed in API discovery documents, and used by clients to support invocations like `kubectl get <shortname>`. It must be all lowercase.',
          ),
        ),
      ),
      singular: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'singular is the singular name of the resource. It must be all lowercase. Defaults to lowercased `kind`.',
          ),
        ),
      ),
    }),
    v.description(
      'CustomResourceDefinitionNames indicates the names to serve this CustomResourceDefinition',
    ),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionNames =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionNamesSchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrBoolSchema = v.pipe(
  v.any(),
  v.description(
    'JSONSchemaPropsOrBool represents JSONSchemaProps or a boolean value. Defaults to true for the boolean property.',
  ),
)

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrBool = v.InferOutput<
  typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrBoolSchema
>

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchema = v.pipe(
  v.any(),
  v.description(
    'JSON represents any valid JSON value. These types are supported: bool, int64, float64, string, []interface{}, map[string]interface{} and nil.',
  ),
)

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSON = v.InferOutput<
  typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchema
>

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrStringArraySchema =
  v.pipe(
    v.any(),
    v.description('JSONSchemaPropsOrStringArray represents a JSONSchemaProps or a string array.'),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrStringArray =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrStringArraySchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1ExternalDocumentationSchema = v.pipe(
  v.partial(v.object({ description: v.string(), url: v.string() })),
  v.description(
    'ExternalDocumentation allows referencing an external resource for extended documentation.',
  ),
)

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1ExternalDocumentation = v.InferOutput<
  typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1ExternalDocumentationSchema
>

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrArraySchema = v.pipe(
  v.any(),
  v.description(
    'JSONSchemaPropsOrArray represents a value that can either be a JSONSchemaProps or an array of JSONSchemaProps. Mainly here for serialization purposes.',
  ),
)

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrArray = v.InferOutput<
  typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrArraySchema
>

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1ValidationRuleSchema = v.pipe(
  v.object({
    fieldPath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "fieldPath represents the field path returned when the validation fails. It must be a relative JSON path (i.e. with array notation) scoped to the location of this x-kubernetes-validations extension in the schema and refer to an existing field. e.g. when validation checks if a specific attribute `foo` under a map `testMap`, the fieldPath could be set to `.testMap.foo` If the validation checks two lists must have unique attributes, the fieldPath could be set to either of the list: e.g. `.testList` It does not support list numeric index. It supports child operation to refer to an existing field currently. Refer to [JSONPath support in Kubernetes](https://kubernetes.io/docs/reference/kubectl/jsonpath/) for more info. Numeric index of array is not supported. For field name which contains special characters, use `['specialName']` to refer the field name. e.g. for attribute `foo.34$` appears in a list `testList`, the fieldPath could be set to `.testList['foo.34$']`",
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Message represents the message displayed when validation fails. The message is required if the Rule contains line breaks. The message must not contain line breaks. If unset, the message is "failed rule: {Rule}". e.g. "must be a URL with the host matching spec.host"',
        ),
      ),
    ),
    messageExpression: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'MessageExpression declares a CEL expression that evaluates to the validation failure message that is returned when this rule fails. Since messageExpression is used as a failure message, it must evaluate to a string. If both message and messageExpression are present on a rule, then messageExpression will be used if validation fails. If messageExpression results in a runtime error, the runtime error is logged, and the validation failure message is produced as if the messageExpression field were unset. If messageExpression evaluates to an empty string, a string with only spaces, or a string that contains line breaks, then the validation failure message will also be produced as if the messageExpression field were unset, and the fact that messageExpression produced an empty string/string with only spaces/string with line breaks will be logged. messageExpression has access to all the same variables as the rule; the only difference is the return type. Example: "x must be less than max ("+string(self.max)+")"',
        ),
      ),
    ),
    optionalOldSelf: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'optionalOldSelf is used to opt a transition rule into evaluation even when the object is first created, or if the old object is missing the value.\n\nWhen enabled `oldSelf` will be a CEL optional whose value will be `None` if there is no old value, or when the object is initially created.\n\nYou may check for presence of oldSelf using `oldSelf.hasValue()` and unwrap it after checking using `oldSelf.value()`. Check the CEL documentation for Optional types for more information: https://pkg.go.dev/github.com/google/cel-go/cel#OptionalTypes\n\nMay not be set unless `oldSelf` is used in `rule`.',
        ),
      ),
    ),
    reason: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'reason provides a machine-readable validation failure reason that is returned to the caller when a request fails this validation rule. The HTTP status code returned to the caller will match the reason of the reason of the first failed validation rule. The currently supported reasons are: "FieldValueInvalid", "FieldValueForbidden", "FieldValueRequired", "FieldValueDuplicate". If not set, default to use "FieldValueInvalid". All future added reasons must be accepted by clients when reading this value and unknown reasons should be treated as FieldValueInvalid.',
        ),
      ),
    ),
    rule: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'Rule represents the expression which will be evaluated by CEL. ref: https://github.com/google/cel-spec The Rule is scoped to the location of the x-kubernetes-validations extension in the schema. The `self` variable in the CEL expression is bound to the scoped value. Example: - Rule scoped to the root of a resource with a status subresource: {"rule": "self.status.actual <= self.spec.maxDesired"}\n\nIf the Rule is scoped to an object with properties, the accessible properties of the object are field selectable via `self.field` and field presence can be checked via `has(self.field)`. Null valued fields are treated as absent fields in CEL expressions. If the Rule is scoped to an object with additionalProperties (i.e. a map) the value of the map are accessible via `self[mapKey]`, map containment can be checked via `mapKey in self` and all entries of the map are accessible via CEL macros and functions such as `self.all(...)`. If the Rule is scoped to an array, the elements of the array are accessible via `self[i]` and also by macros and functions. If the Rule is scoped to a scalar, `self` is bound to the scalar value. Examples: - Rule scoped to a map of objects: {"rule": "self.components[\'Widget\'].priority < 10"} - Rule scoped to a list of integers: {"rule": "self.values.all(value, value >= 0 && value < 100)"} - Rule scoped to a string value: {"rule": "self.startsWith(\'kube\')"}\n\nThe `apiVersion`, `kind`, `metadata.name` and `metadata.generateName` are always accessible from the root of the object and from any x-kubernetes-embedded-resource annotated objects. No other metadata properties are accessible.\n\nUnknown data preserved in custom resources via x-kubernetes-preserve-unknown-fields is not accessible in CEL expressions. This includes: - Unknown field values that are preserved by object schemas with x-kubernetes-preserve-unknown-fields. - Object properties where the property schema is of an "unknown type". An "unknown type" is recursively defined as:\n  - A schema with no type and x-kubernetes-preserve-unknown-fields set to true\n  - An array where the items schema is of an "unknown type"\n  - An object where the additionalProperties schema is of an "unknown type"\n\nOnly property names of the form `[a-zA-Z_.-/][a-zA-Z0-9_.-/]*` are accessible. Accessible property names are escaped according to the following rules when accessed in the expression: - \'__\' escapes to \'__underscores__\' - \'.\' escapes to \'__dot__\' - \'-\' escapes to \'__dash__\' - \'/\' escapes to \'__slash__\' - Property names that exactly match a CEL RESERVED keyword escape to \'__{keyword}__\'. The keywords are:\n\t  "true", "false", "null", "in", "as", "break", "const", "continue", "else", "for", "function", "if",\n\t  "import", "let", "loop", "package", "namespace", "return".\nExamples:\n  - Rule accessing a property named "namespace": {"rule": "self.__namespace__ > 0"}\n  - Rule accessing a property named "x-prop": {"rule": "self.x__dash__prop > 0"}\n  - Rule accessing a property named "redact__d": {"rule": "self.redact__underscores__d > 0"}\n\nEquality on arrays with x-kubernetes-list-type of \'set\' or \'map\' ignores element order, i.e. [1, 2] == [2, 1]. Concatenation on arrays with x-kubernetes-list-type use the semantics of the list type:\n  - \'set\': `X + Y` performs a union where the array positions of all elements in `X` are preserved and\n    non-intersecting elements in `Y` are appended, retaining their partial order.\n  - \'map\': `X + Y` performs a merge where the array positions of all keys in `X` are preserved but the values\n    are overwritten by values in `Y` when the key sets of `X` and `Y` intersect. Elements in `Y` with\n    non-intersecting keys are appended, retaining their partial order.\n\nIf `rule` makes use of the `oldSelf` variable it is implicitly a `transition rule`.\n\nBy default, the `oldSelf` variable is the same type as `self`. When `optionalOldSelf` is true, the `oldSelf` variable is a CEL optional\n variable whose value() is the same type as `self`.\nSee the documentation for the `optionalOldSelf` field for details.\n\nTransition rules by default are applied only on UPDATE requests and are skipped if an old value could not be found. You can opt a transition rule into unconditional evaluation by setting `optionalOldSelf` to true.',
      ),
    ),
  }),
  v.description(
    'ValidationRule describes a validation rule written in the CEL expression language.',
  ),
)

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1ValidationRule = v.InferOutput<
  typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1ValidationRuleSchema
>

type IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsType = {
  $ref?: string | undefined
  $schema?: string | undefined
  additionalItems?:
    | v.InferOutput<
        typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrBoolSchema
      >
    | undefined
  additionalProperties?:
    | v.InferOutput<
        typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrBoolSchema
      >
    | undefined
  allOf?: IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsType[] | undefined
  anyOf?: IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsType[] | undefined
  default?:
    | v.InferOutput<typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchema>
    | undefined
  definitions?:
    | { [key: string]: IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsType }
    | undefined
  dependencies?:
    | {
        [key: string]: v.InferOutput<
          typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrStringArraySchema
        >
      }
    | undefined
  description?: string | undefined
  enum?:
    | v.InferOutput<typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchema>[]
    | undefined
  example?:
    | v.InferOutput<typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchema>
    | undefined
  exclusiveMaximum?: boolean | undefined
  exclusiveMinimum?: boolean | undefined
  externalDocs?:
    | v.InferOutput<
        typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1ExternalDocumentationSchema
      >
    | undefined
  format?: string | undefined
  id?: string | undefined
  items?:
    | v.InferOutput<
        typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrArraySchema
      >
    | undefined
  maxItems?: number | undefined
  maxLength?: number | undefined
  maxProperties?: number | undefined
  maximum?: number | undefined
  minItems?: number | undefined
  minLength?: number | undefined
  minProperties?: number | undefined
  minimum?: number | undefined
  multipleOf?: number | undefined
  not?: IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsType | undefined
  nullable?: boolean | undefined
  oneOf?: IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsType[] | undefined
  pattern?: string | undefined
  patternProperties?:
    | { [key: string]: IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsType }
    | undefined
  properties?:
    | { [key: string]: IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsType }
    | undefined
  required?: string[] | undefined
  title?: string | undefined
  type?: string | undefined
  uniqueItems?: boolean | undefined
  'x-kubernetes-embedded-resource'?: boolean | undefined
  'x-kubernetes-int-or-string'?: boolean | undefined
  'x-kubernetes-list-map-keys'?: string[] | undefined
  'x-kubernetes-list-type'?: string | undefined
  'x-kubernetes-map-type'?: string | undefined
  'x-kubernetes-preserve-unknown-fields'?: boolean | undefined
  'x-kubernetes-validations'?:
    | v.InferOutput<typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1ValidationRuleSchema>[]
    | undefined
}

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema: v.GenericSchema<IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsType> =
  v.pipe(
    v.partial(
      v.object({
        $ref: v.string(),
        $schema: v.string(),
        additionalItems:
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrBoolSchema,
        additionalProperties:
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrBoolSchema,
        allOf: v.array(
          v.lazy(() => IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema),
        ),
        anyOf: v.array(
          v.lazy(() => IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema),
        ),
        default: v.pipe(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchema,
          v.description(
            'default is a default value for undefined object fields. Defaulting is a beta feature under the CustomResourceDefaulting feature gate. Defaulting requires spec.preserveUnknownFields to be false.',
          ),
        ),
        definitions: v.record(
          v.string(),
          v.lazy(() => IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema),
        ),
        dependencies: v.record(
          v.string(),
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrStringArraySchema,
        ),
        description: v.string(),
        enum: v.array(IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchema),
        example: IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchema,
        exclusiveMaximum: v.boolean(),
        exclusiveMinimum: v.boolean(),
        externalDocs: IoK8sApiextensionsApiserverPkgApisApiextensionsV1ExternalDocumentationSchema,
        format: v.pipe(
          v.string(),
          v.description(
            'format is an OpenAPI v3 format string. Unknown formats are ignored. The following formats are validated:\n\n- bsonobjectid: a bson object ID, i.e. a 24 characters hex string - uri: an URI as parsed by Golang net/url.ParseRequestURI - email: an email address as parsed by Golang net/mail.ParseAddress - hostname: a valid representation for an Internet host name, as defined by RFC 1034, section 3.1 [RFC1034]. - ipv4: an IPv4 IP as parsed by Golang net.ParseIP - ipv6: an IPv6 IP as parsed by Golang net.ParseIP - cidr: a CIDR as parsed by Golang net.ParseCIDR - mac: a MAC address as parsed by Golang net.ParseMAC - uuid: an UUID that allows uppercase defined by the regex (?i)^[0-9a-f]{8}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{4}-?[0-9a-f]{12}$ - uuid3: an UUID3 that allows uppercase defined by the regex (?i)^[0-9a-f]{8}-?[0-9a-f]{4}-?3[0-9a-f]{3}-?[0-9a-f]{4}-?[0-9a-f]{12}$ - uuid4: an UUID4 that allows uppercase defined by the regex (?i)^[0-9a-f]{8}-?[0-9a-f]{4}-?4[0-9a-f]{3}-?[89ab][0-9a-f]{3}-?[0-9a-f]{12}$ - uuid5: an UUID5 that allows uppercase defined by the regex (?i)^[0-9a-f]{8}-?[0-9a-f]{4}-?5[0-9a-f]{3}-?[89ab][0-9a-f]{3}-?[0-9a-f]{12}$ - isbn: an ISBN10 or ISBN13 number string like "0321751043" or "978-0321751041" - isbn10: an ISBN10 number string like "0321751043" - isbn13: an ISBN13 number string like "978-0321751041" - creditcard: a credit card number defined by the regex ^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|6(?:011|5[0-9][0-9])[0-9]{12}|3[47][0-9]{13}|3(?:0[0-5]|[68][0-9])[0-9]{11}|(?:2131|1800|35\\\\d{3})\\\\d{11})$ with any non digit characters mixed in - ssn: a U.S. social security number following the regex ^\\\\d{3}[- ]?\\\\d{2}[- ]?\\\\d{4}$ - hexcolor: an hexadecimal color code like "#FFFFFF: following the regex ^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$ - rgbcolor: an RGB color code like rgb like "rgb(255,255,2559" - byte: base64 encoded binary data - password: any kind of string - date: a date string like "2006-01-02" as defined by full-date in RFC3339 - duration: a duration string like "22 ns" as parsed by Golang time.ParseDuration or compatible with Scala duration format - datetime: a date time string like "2014-12-15T19:30:20.000Z" as defined by date-time in RFC3339.',
          ),
        ),
        id: v.string(),
        items: IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsOrArraySchema,
        maxItems: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        maxLength: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        maxProperties: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        maximum: v.number(),
        minItems: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        minLength: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        minProperties: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        minimum: v.number(),
        multipleOf: v.number(),
        not: v.lazy(() => IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema),
        nullable: v.boolean(),
        oneOf: v.array(
          v.lazy(() => IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema),
        ),
        pattern: v.string(),
        patternProperties: v.record(
          v.string(),
          v.lazy(() => IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema),
        ),
        properties: v.record(
          v.string(),
          v.lazy(() => IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema),
        ),
        required: v.array(v.string()),
        title: v.string(),
        type: v.string(),
        uniqueItems: v.boolean(),
        'x-kubernetes-embedded-resource': v.pipe(
          v.boolean(),
          v.description(
            'x-kubernetes-embedded-resource defines that the value is an embedded Kubernetes runtime.Object, with TypeMeta and ObjectMeta. The type must be object. It is allowed to further restrict the embedded object. kind, apiVersion and metadata are validated automatically. x-kubernetes-preserve-unknown-fields is allowed to be true, but does not have to be if the object is fully specified (up to kind, apiVersion, metadata).',
          ),
        ),
        'x-kubernetes-int-or-string': v.pipe(
          v.boolean(),
          v.description(
            'x-kubernetes-int-or-string specifies that this value is either an integer or a string. If this is true, an empty type is allowed and type as child of anyOf is permitted if following one of the following patterns:\n\n1) anyOf:\n   - type: integer\n   - type: string\n2) allOf:\n   - anyOf:\n     - type: integer\n     - type: string\n   - ... zero or more',
          ),
        ),
        'x-kubernetes-list-map-keys': v.pipe(
          v.array(v.string()),
          v.description(
            'x-kubernetes-list-map-keys annotates an array with the x-kubernetes-list-type `map` by specifying the keys used as the index of the map.\n\nThis tag MUST only be used on lists that have the "x-kubernetes-list-type" extension set to "map". Also, the values specified for this attribute must be a scalar typed field of the child structure (no nesting is supported).\n\nThe properties specified must either be required or have a default value, to ensure those properties are present for all list items.',
          ),
        ),
        'x-kubernetes-list-type': v.pipe(
          v.string(),
          v.description(
            'x-kubernetes-list-type annotates an array to further describe its topology. This extension must only be used on lists and may have 3 possible values:\n\n1) `atomic`: the list is treated as a single entity, like a scalar.\n     Atomic lists will be entirely replaced when updated. This extension\n     may be used on any type of list (struct, scalar, ...).\n2) `set`:\n     Sets are lists that must not have multiple items with the same value. Each\n     value must be a scalar, an object with x-kubernetes-map-type `atomic` or an\n     array with x-kubernetes-list-type `atomic`.\n3) `map`:\n     These lists are like maps in that their elements have a non-index key\n     used to identify them. Order is preserved upon merge. The map tag\n     must only be used on a list with elements of type object.\nDefaults to atomic for arrays.',
          ),
        ),
        'x-kubernetes-map-type': v.pipe(
          v.string(),
          v.description(
            'x-kubernetes-map-type annotates an object to further describe its topology. This extension must only be used when type is object and may have 2 possible values:\n\n1) `granular`:\n     These maps are actual maps (key-value pairs) and each fields are independent\n     from each other (they can each be manipulated by separate actors). This is\n     the default behaviour for all maps.\n2) `atomic`: the list is treated as a single entity, like a scalar.\n     Atomic maps will be entirely replaced when updated.',
          ),
        ),
        'x-kubernetes-preserve-unknown-fields': v.pipe(
          v.boolean(),
          v.description(
            'x-kubernetes-preserve-unknown-fields stops the API server decoding step from pruning fields which are not specified in the validation schema. This affects fields recursively, but switches back to normal pruning behaviour if nested properties or additionalProperties are specified in the schema. This can either be true or undefined. False is forbidden.',
          ),
        ),
        'x-kubernetes-validations': v.pipe(
          v.array(IoK8sApiextensionsApiserverPkgApisApiextensionsV1ValidationRuleSchema),
          v.description(
            'x-kubernetes-validations describes a list of validation rules written in the CEL expression language.',
          ),
        ),
      }),
    ),
    v.description(
      'JSONSchemaProps is a JSON-Schema following Specification Draft 4 (http://json-schema.org/).',
    ),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaProps = v.InferOutput<
  typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema
>

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceValidationSchema =
  v.pipe(
    v.partial(
      v.object({
        openAPIV3Schema: v.pipe(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1JSONSchemaPropsSchema,
          v.description(
            'openAPIV3Schema is the OpenAPI v3 schema to use for validation and pruning.',
          ),
        ),
      }),
    ),
    v.description('CustomResourceValidation is a list of validation methods for CustomResources.'),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceValidation =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceValidationSchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1SelectableFieldSchema = v.pipe(
  v.object({
    jsonPath: v.pipe(
      v.optional(v.string(), ''),
      v.description(
        'jsonPath is a simple JSON path which is evaluated against each custom resource to produce a field selector value. Only JSON paths without the array notation are allowed. Must point to a field of type string, boolean or integer. Types with enum values and strings with formats are allowed. If jsonPath refers to absent field in a resource, the jsonPath evaluates to an empty string. Must not point to metdata fields. Required.',
      ),
    ),
  }),
  v.description(
    'SelectableField specifies the JSON path of a field that may be used with field selectors.',
  ),
)

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1SelectableField = v.InferOutput<
  typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1SelectableFieldSchema
>

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceScaleSchema =
  v.pipe(
    v.object({
      labelSelectorPath: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'labelSelectorPath defines the JSON path inside of a custom resource that corresponds to Scale `status.selector`. Only JSON paths without the array notation are allowed. Must be a JSON Path under `.status` or `.spec`. Must be set to work with HorizontalPodAutoscaler. The field pointed by this JSON path must be a string field (not a complex selector struct) which contains a serialized label selector in string form. More info: https://kubernetes.io/docs/tasks/access-kubernetes-api/custom-resources/custom-resource-definitions#scale-subresource If there is no value under the given path in the custom resource, the `status.selector` value in the `/scale` subresource will default to the empty string.',
          ),
        ),
      ),
      specReplicasPath: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'specReplicasPath defines the JSON path inside of a custom resource that corresponds to Scale `spec.replicas`. Only JSON paths without the array notation are allowed. Must be a JSON Path under `.spec`. If there is no value under the given path in the custom resource, the `/scale` subresource will return an error on GET.',
        ),
      ),
      statusReplicasPath: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'statusReplicasPath defines the JSON path inside of a custom resource that corresponds to Scale `status.replicas`. Only JSON paths without the array notation are allowed. Must be a JSON Path under `.status`. If there is no value under the given path in the custom resource, the `status.replicas` value in the `/scale` subresource will default to 0.',
        ),
      ),
    }),
    v.description(
      'CustomResourceSubresourceScale defines how to serve the scale subresource for CustomResources.',
    ),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceScale =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceScaleSchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceStatusSchema =
  v.pipe(
    v.object({}),
    v.description(
      'CustomResourceSubresourceStatus defines how to serve the status subresource for CustomResources. Status is represented by the `.status` JSON path inside of a CustomResource. When set, * exposes a /status subresource for the custom resource * PUT requests to the /status subresource take a custom resource object, and ignore changes to anything except the status stanza * PUT/POST/PATCH requests to the custom resource ignore changes to the status stanza',
    ),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceStatus =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceStatusSchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourcesSchema =
  v.pipe(
    v.partial(
      v.object({
        scale: v.pipe(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceScaleSchema,
          v.description(
            'scale indicates the custom resource should serve a `/scale` subresource that returns an `autoscaling/v1` Scale object.',
          ),
        ),
        status: v.pipe(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourceStatusSchema,
          v.description(
            'status indicates the custom resource should serve a `/status` subresource. When enabled: 1. requests to the custom resource primary endpoint ignore changes to the `status` stanza of the object. 2. requests to the custom resource `/status` subresource ignore changes to anything other than the `status` stanza of the object.',
          ),
        ),
      }),
    ),
    v.description(
      'CustomResourceSubresources defines the status and scale subresources for CustomResources.',
    ),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresources =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourcesSchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionVersionSchema =
  v.pipe(
    v.object({
      additionalPrinterColumns: v.optional(
        v.pipe(
          v.array(
            IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceColumnDefinitionSchema,
          ),
          v.description(
            'additionalPrinterColumns specifies additional columns returned in Table output. See https://kubernetes.io/docs/reference/using-api/api-concepts/#receiving-resources-as-tables for details. If no columns are specified, a single column displaying the age of the custom resource is used.',
          ),
        ),
      ),
      deprecated: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'deprecated indicates this version of the custom resource API is deprecated. When set to true, API requests to this version receive a warning header in the server response. Defaults to false.',
          ),
        ),
      ),
      deprecationWarning: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'deprecationWarning overrides the default warning returned to API clients. May only be set when `deprecated` is true. The default warning indicates this version is deprecated and recommends use of the newest served version of equal or greater stability, if one exists.',
          ),
        ),
      ),
      name: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'name is the version name, e.g. “v1”, “v2beta1”, etc. The custom resources are served under this version at `/apis/<group>/<version>/...` if `served` is true.',
        ),
      ),
      schema: v.optional(
        v.pipe(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceValidationSchema,
          v.description(
            'schema describes the schema used for validation, pruning, and defaulting of this version of the custom resource.',
          ),
        ),
      ),
      selectableFields: v.optional(
        v.pipe(
          v.array(IoK8sApiextensionsApiserverPkgApisApiextensionsV1SelectableFieldSchema),
          v.description(
            'selectableFields specifies paths to fields that may be used as field selectors. A maximum of 8 selectable fields are allowed. See https://kubernetes.io/docs/concepts/overview/working-with-objects/field-selectors',
          ),
        ),
      ),
      served: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'served is a flag enabling/disabling this version from being served via REST APIs',
        ),
      ),
      storage: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'storage indicates this version should be used when persisting custom resources to storage. There must be exactly one version with storage=true.',
        ),
      ),
      subresources: v.optional(
        v.pipe(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceSubresourcesSchema,
          v.description(
            'subresources specify what subresources this version of the defined custom resource have.',
          ),
        ),
      ),
    }),
    v.description('CustomResourceDefinitionVersion describes a version for CRD.'),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionVersion =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionVersionSchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSpecSchema =
  v.pipe(
    v.object({
      conversion: v.optional(
        v.pipe(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceConversionSchema,
          v.description('conversion defines conversion settings for the CRD.'),
        ),
      ),
      group: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'group is the API group of the defined custom resource. The custom resources are served under `/apis/<group>/...`. Must match the name of the CustomResourceDefinition (in the form `<names.plural>.<group>`).',
        ),
      ),
      names: v.pipe(
        v.optional(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionNamesSchema,
          {},
        ),
        v.description('names specify the resource and kind names for the custom resource.'),
      ),
      preserveUnknownFields: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'preserveUnknownFields indicates that object fields which are not specified in the OpenAPI schema should be preserved when persisting to storage. apiVersion, kind, metadata and known fields inside metadata are always preserved. This field is deprecated in favor of setting `x-preserve-unknown-fields` to true in `spec.versions[*].schema.openAPIV3Schema`. See https://kubernetes.io/docs/tasks/extend-kubernetes/custom-resources/custom-resource-definitions/#field-pruning for details.',
          ),
        ),
      ),
      scope: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'scope indicates whether the defined custom resource is cluster- or namespace-scoped. Allowed values are `Cluster` and `Namespaced`.',
        ),
      ),
      versions: v.pipe(
        v.array(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionVersionSchema,
        ),
        v.description(
          'versions is the list of all API versions of the defined custom resource. Version names are used to compute the order in which served versions are listed in API discovery. If the version string is "kube-like", it will sort above non "kube-like" version strings, which are ordered lexicographically. "Kube-like" versions start with a "v", then are followed by a number (the major version), then optionally the string "alpha" or "beta" and another number (the minor version). These are sorted first by GA > beta > alpha (where GA is a version with no suffix such as beta or alpha), and then by comparing major version, then minor version. An example sorted list of versions: v10, v2, v1, v11beta2, v10beta3, v3beta1, v12alpha1, v11alpha2, foo1, foo10.',
        ),
      ),
    }),
    v.description(
      'CustomResourceDefinitionSpec describes how a user wants their resource to appear',
    ),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSpec =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSpecSchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionConditionSchema =
  v.pipe(
    v.object({
      lastTransitionTime: v.optional(
        v.pipe(
          IoK8sApimachineryPkgApisMetaV1TimeSchema,
          v.description(
            'lastTransitionTime last time the condition transitioned from one status to another.',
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
      observedGeneration: v.optional(
        v.pipe(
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
            'observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance.',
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
      status: v.pipe(
        v.optional(v.string(), ''),
        v.description('status is the status of the condition. Can be True, False, Unknown.'),
      ),
      type: v.pipe(
        v.optional(v.string(), ''),
        v.description(
          'type is the type of the condition. Types include Established, NamesAccepted and Terminating.',
        ),
      ),
    }),
    v.description(
      'CustomResourceDefinitionCondition contains details for the current condition of this pod.',
    ),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionCondition =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionConditionSchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionStatusSchema =
  v.pipe(
    v.object({
      acceptedNames: v.pipe(
        v.optional(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionNamesSchema,
          {},
        ),
        v.description(
          'acceptedNames are the names that are actually being used to serve discovery. They may be different than the names in spec.',
        ),
      ),
      conditions: v.optional(
        v.pipe(
          v.array(
            IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionConditionSchema,
          ),
          v.description(
            'conditions indicate state for particular aspects of a CustomResourceDefinition',
          ),
        ),
      ),
      observedGeneration: v.optional(
        v.pipe(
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
          v.description('The generation observed by the CRD controller.'),
        ),
      ),
      storedVersions: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'storedVersions lists all versions of CustomResources that were ever persisted. Tracking these versions allows a migration path for stored versions in etcd. The field is mutable so a migration controller can finish a migration to another version (ensuring no old objects are left in storage), and then remove the rest of the versions from this list. Versions may not be removed from `spec.versions` while they exist in this list.',
          ),
        ),
      ),
    }),
    v.description(
      'CustomResourceDefinitionStatus indicates the state of the CustomResourceDefinition',
    ),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionStatus =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionStatusSchema
  >

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema =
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
          "Standard object's metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
        ),
      ),
      spec: v.pipe(
        v.optional(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSpecSchema,
          {},
        ),
        v.description('spec describes how the user wants the resources to appear'),
      ),
      status: v.pipe(
        v.optional(
          IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionStatusSchema,
          {},
        ),
        v.description('status indicates the actual state of the CustomResourceDefinition'),
      ),
    }),
    v.description(
      'CustomResourceDefinition represents a resource that should be exposed on the API server.  Its name MUST be in the format <.spec.name>.<.spec.group>.',
    ),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinition =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema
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

export const IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema =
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
      items: v.pipe(
        v.array(IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema),
        v.description('items list individual CustomResourceDefinition objects'),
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
          "Standard object's metadata More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata",
        ),
      ),
    }),
    v.description('CustomResourceDefinitionList is a list of CustomResourceDefinition objects.'),
  )

export type IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionList =
  v.InferOutput<
    typeof IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema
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

export const getApisApiextensionsK8sIoV1IndexHandler = defineHandler({
  response: IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
})

export const getApisApiextensionsK8sIoV1CustomresourcedefinitionsHandler = defineHandler({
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
  response: IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionListSchema,
})

export const postApisApiextensionsK8sIoV1CustomresourcedefinitionsHandler = defineHandler({
  query: v.partial(
    v.object({
      pretty: v.string(),
      dryRun: v.string(),
      fieldManager: v.string(),
      fieldValidation: v.string(),
    }),
  ),
  response: IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
})

export const deleteApisApiextensionsK8sIoV1CustomresourcedefinitionsHandler = defineHandler({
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

export const getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ pretty: v.string() })),
  response: IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
})

export const putApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.string(),
      dryRun: v.string(),
      fieldManager: v.string(),
      fieldValidation: v.string(),
    }),
  ),
  response: IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
})

export const deleteApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler = defineHandler({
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

export const patchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler = defineHandler({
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
  response: IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
})

export const getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ pretty: v.string() })),
  response: IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
})

export const putApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      pretty: v.string(),
      dryRun: v.string(),
      fieldManager: v.string(),
      fieldValidation: v.string(),
    }),
  ),
  response: IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
})

export const patchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusHandler =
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
    response: IoK8sApiextensionsApiserverPkgApisApiextensionsV1CustomResourceDefinitionSchema,
  })

export const getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsHandler = defineHandler({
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

export const getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameHandler = defineHandler({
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
