import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IoK8sApiCoreV1NodeSelectorRequirementSchema = Schema.Struct({
  key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'key is the label key that the selector applies to.',
  }),
  operator: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      "operator represents a key's relationship to a set of values. Valid operators are In, NotIn, Exists, DoesNotExist. Gt, and Lt.",
  }),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'values is an array of string values. If the operator is In or NotIn, the values array must be non-empty. If the operator is Exists or DoesNotExist, the values array must be empty. If the operator is Gt or Lt, the values array must have a single element, which will be interpreted as an integer. This array is replaced during a strategic merge patch.',
    }),
  ),
}).annotate({
  description:
    'A node selector requirement is a selector that contains values, a key, and an operator that relates the key and values.',
})

export type IoK8sApiCoreV1NodeSelectorRequirement = Schema.Schema.Type<
  typeof IoK8sApiCoreV1NodeSelectorRequirementSchema
>

export const IoK8sApiCoreV1NodeSelectorTermSchema = Schema.Struct({
  matchExpressions: Schema.optionalKey(
    Schema.Array(IoK8sApiCoreV1NodeSelectorRequirementSchema).annotate({
      description: "matchExpressions is a list of node selector requirements by node's labels.",
    }),
  ),
  matchFields: Schema.optionalKey(
    Schema.Array(IoK8sApiCoreV1NodeSelectorRequirementSchema).annotate({
      description: "matchFields is a list of node selector requirements by node's fields.",
    }),
  ),
}).annotate({
  description:
    'A null or empty node selector term matches no objects. The requirements of them are ANDed. The TopologySelectorTerm type implements a subset of the NodeSelectorTerm.',
})

export type IoK8sApiCoreV1NodeSelectorTerm = Schema.Schema.Type<
  typeof IoK8sApiCoreV1NodeSelectorTermSchema
>

export const IoK8sApiCoreV1NodeSelectorSchema = Schema.Struct({
  nodeSelectorTerms: Schema.Array(IoK8sApiCoreV1NodeSelectorTermSchema).annotate({
    description:
      'nodeSelectorTerms is a list of node selector terms. The terms are ORed. Required. A list of node selector terms. The terms are ORed.',
  }),
}).annotate({
  description:
    'A node selector represents the union of the results of one or more label queries over a set of nodes; that is, it represents the OR of the selectors represented by the node selector terms.',
})

export type IoK8sApiCoreV1NodeSelector = Schema.Schema.Type<typeof IoK8sApiCoreV1NodeSelectorSchema>

export const IoK8sApimachineryPkgApisMetaV1TimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({
  description:
    'Time is a wrapper around time.Time which supports correct marshaling to YAML and JSON.  Wrappers are provided for many of the factory methods that the time package offers.',
})

export type IoK8sApimachineryPkgApisMetaV1Time = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1TimeSchema
>

export const IoK8sApimachineryPkgApisMetaV1ConditionSchema = Schema.Struct({
  lastTransitionTime: IoK8sApimachineryPkgApisMetaV1TimeSchema.annotate({
    description:
      'lastTransitionTime is the last time the condition transitioned from one status to another. This should be when the underlying condition changed.  If that is not known, then using the time when the API field changed is acceptable.',
  }),
  message: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'message is a human readable message indicating details about the transition. This may be an empty string.',
  }),
  observedGeneration: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'observedGeneration represents the .metadata.generation that the condition was set based upon. For instance, if .metadata.generation is currently 12, but the .status.conditions[x].observedGeneration is 9, the condition is out of date with respect to the current state of the instance.',
      }),
  ),
  reason: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      "reason contains a programmatic identifier indicating the reason for the condition's last transition. Producers of specific condition types may define expected values and meanings for this field, and whether the values are considered a guaranteed API. The value should be a CamelCase string. This field may not be empty.",
  }),
  status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'status of the condition, one of True, False, Unknown.',
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'type of condition in CamelCase or in foo.example.com/CamelCase.',
  }),
}).annotate({
  description:
    'Condition contains details for one aspect of the current state of this API Resource.',
})

export type IoK8sApimachineryPkgApisMetaV1Condition = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1ConditionSchema
>

export const IoK8sApimachineryPkgRuntimeRawExtensionSchema = Schema.Struct({}).annotate({
  description:
    'RawExtension is used to hold extensions in external versions.\n\nTo use this, make a field which has RawExtension as its type in your external, versioned struct, and Object in your internal struct. You also need to register your various plugin types.\n\n// Internal package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.Object `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// External package:\n\n\ttype MyAPIObject struct {\n\t\truntime.TypeMeta `json:""`\n\t\tMyPlugin runtime.RawExtension `json:"myPlugin"`\n\t}\n\n\ttype PluginA struct {\n\t\tAOption string `json:"aOption"`\n\t}\n\n// On the wire, the JSON will look something like this:\n\n\t{\n\t\t"kind":"MyAPIObject",\n\t\t"apiVersion":"v1",\n\t\t"myPlugin": {\n\t\t\t"kind":"PluginA",\n\t\t\t"aOption":"foo",\n\t\t},\n\t}\n\nSo what happens? Decode first uses json or yaml to unmarshal the serialized data into your external MyAPIObject. That causes the raw JSON to be stored, but not unpacked. The next step is to copy (using pkg/conversion) into the internal struct. The runtime package\'s DefaultScheme has conversion functions installed which will unpack the JSON stored in RawExtension, turning it into the correct object type, and storing it in the Object. (TODO: In the case where the object is of an unknown type, a runtime.Unknown object will be created and stored.)',
})

export type IoK8sApimachineryPkgRuntimeRawExtension = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgRuntimeRawExtensionSchema
>

export const IoK8sApiResourceV1NetworkDeviceDataSchema = Schema.Struct({
  hardwareAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "hardwareAddress represents the hardware address (e.g. MAC Address) of the device's network interface.\n\nMust not be longer than 128 bytes.",
    }),
  ),
  interfaceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'interfaceName specifies the name of the network interface associated with the allocated device. This might be the name of a physical or virtual network interface being configured in the pod.\n\nMust not be longer than 256 bytes.',
    }),
  ),
  ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'ips lists the network addresses assigned to the device\'s network interface. This can include both IPv4 and IPv6 addresses. The IPs are in the CIDR notation, which includes both the address and the associated subnet mask. e.g.: "192.0.2.5/24" for IPv4 and "2001:db8::5/64" for IPv6.',
    }),
  ),
}).annotate({
  description:
    'NetworkDeviceData provides network-related details for the allocated device. This information may be filled by drivers or other components to configure or identify the device within a network context.',
})

export type IoK8sApiResourceV1NetworkDeviceData = Schema.Schema.Type<
  typeof IoK8sApiResourceV1NetworkDeviceDataSchema
>

export const IoK8sApiResourceV1AllocatedDeviceStatusSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1ConditionSchema).annotate({
      description:
        "Conditions contains the latest observation of the device's state. If the device has been configured according to the class and claim config references, the `Ready` condition should be True.\n\nMust not contain more than 8 entries.",
    }),
  ),
  data: Schema.optionalKey(
    IoK8sApimachineryPkgRuntimeRawExtensionSchema.annotate({
      description:
        'Data contains arbitrary driver-specific data.\n\nThe length of the raw data must be smaller or equal to 10 Ki.',
    }),
  ),
  device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      "Device references one device instance via its name in the driver's resource pool. It must be a DNS label.",
  }),
  driver: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Driver specifies the name of the DRA driver whose kubelet plugin should be invoked to process the allocation once the claim is needed on a node.\n\nMust be a DNS subdomain and should end with a DNS domain owned by the vendor of the driver. It should use only lower case characters.',
  }),
  networkData: Schema.optionalKey(
    IoK8sApiResourceV1NetworkDeviceDataSchema.annotate({
      description: 'NetworkData contains network-related information specific to the device.',
    }),
  ),
  pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'This name together with the driver name and the device name field identify which device was allocated (`<driver name>/<pool name>/<device name>`).\n\nMust not be longer than 253 characters and may contain one or more DNS sub-domains separated by slashes.',
  }),
  shareID: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ShareID uniquely identifies an individual allocation share of the device.',
    }),
  ),
}).annotate({
  description:
    'AllocatedDeviceStatus contains the status of an allocated device, if the driver chooses to report it. This may include driver-specific information.\n\nThe combination of Driver, Pool, Device, and ShareID must match the corresponding key in Status.Allocation.Devices.',
})

export type IoK8sApiResourceV1AllocatedDeviceStatus = Schema.Schema.Type<
  typeof IoK8sApiResourceV1AllocatedDeviceStatusSchema
>

export const IoK8sApiResourceV1OpaqueDeviceConfigurationSchema = Schema.Struct({
  driver: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'driver is used to determine which kubelet plugin needs to be passed these configuration parameters.\n\nAn admission policy provided by the driver developer could use this to decide whether it needs to validate them.\n\nMust be a DNS subdomain and should end with a DNS domain owned by the vendor of the driver. It should use only lower case characters.',
  }),
  parameters: IoK8sApimachineryPkgRuntimeRawExtensionSchema.annotate({
    description:
      'parameters can contain arbitrary data. It is the responsibility of the driver developer to handle validation and versioning. Typically this includes self-identification and a version ("kind" + "apiVersion" for Kubernetes types), with conversion between different versions.\n\nThe length of the raw data must be smaller or equal to 10 Ki.',
  }),
}).annotate({
  description:
    'OpaqueDeviceConfiguration contains configuration parameters for a driver in a format defined by the driver vendor.',
})

export type IoK8sApiResourceV1OpaqueDeviceConfiguration = Schema.Schema.Type<
  typeof IoK8sApiResourceV1OpaqueDeviceConfigurationSchema
>

export const IoK8sApiResourceV1DeviceAllocationConfigurationSchema = Schema.Struct({
  opaque: Schema.optionalKey(
    IoK8sApiResourceV1OpaqueDeviceConfigurationSchema.annotate({
      description: 'opaque provides driver-specific configuration parameters.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'requests lists the names of requests where the configuration applies. If empty, its applies to all requests.\n\nReferences to subrequests must include the name of the main request and may include the subrequest using the format <main request>[/<subrequest>]. If just the main request is given, the configuration applies to all subrequests.',
    }),
  ),
  source: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'source records whether the configuration comes from a class and thus is not something that a normal user would have been able to set or from a claim.',
  }),
}).annotate({ description: 'DeviceAllocationConfiguration gets embedded in an AllocationResult.' })

export type IoK8sApiResourceV1DeviceAllocationConfiguration = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceAllocationConfigurationSchema
>

export const IoK8sApimachineryPkgApiResourceQuantitySchema = Schema.Union([
  Schema.String,
  Schema.Number,
]).annotate({
  description:
    'Quantity is a fixed-point representation of a number. It provides convenient marshaling/unmarshaling in JSON and YAML, in addition to String() and AsInt64() accessors.\n\nThe serialization format is:\n\n- `<quantity>`: `<signedNumber><suffix>`\n\n- `<digit>`: `0 | 1 | ... | 9`\n\n- `<digits>`: `<digit> | <digit><digits>`\n\n- `<number>`: `<digits> | <digits>.<digits> | <digits>. | .<digits>`\n\n- `<sign>`: `"+" | "-"`\n\n- `<signedNumber>`: `<number> | <sign><number>`\n\n- `<signedDigits>`: `<digits> | <sign><digits>`\n\n- `<suffix>`: `<binarySI> | <decimalExponent> | <decimalSI>`\n\n- `<binarySI>`: `Ki | Mi | Gi | Ti | Pi | Ei`\n\n- `<decimalSI>`: `n | u | m | "" | k | M | G | T | P | E`\n\n- `<decimalExponent>`: `"e" <signedDigits> | "E" <signedDigits>`\n\nNote that `<suffix>` may be empty, from the `""` case in `<decimalSI>`. For `<binarySI>`, 1024 = 1Ki but 1000 = 1k; I didn\'t choose the capitalization. See http://physics.nist.gov/cuu/Units/binary.html.\n\nA decimal quantity is not capped at 2^63-1 in magnitude, and no quantity is limited to three decimal places: "18446744073709551616" keeps its value, and "1.2345" keeps its precision (String reports it as "1234500u"). Parsing does cap a binarySI quantity, silently, at 2^63-1: "8Ei" parses as 2^63-1. Parsing keeps at most 29 significant digits, enough for any int64 value at nano precision, and rounds any precision beyond this away from zero. Parsing also preserves a value only down to nano, rounding a finer non-zero value away from zero, so "0.9n" becomes "1n". Parsing saturates the exponent to [-2147483647, 2147483647] after accounting for any digits after the decimal point, so "0.01e2147483649" keeps its value but "1e4294967297" parses as 1e2147483647. The int64 accessors round and may overflow on top of that: see Value, MilliValue and ScaledValue.\n\nWhen a Quantity is parsed from a string, it will remember the type of suffix it had, and will use the same type again when it is serialized.\n\nBefore serializing, Quantity will be put in "canonical form". This means that Exponent/suffix will be adjusted up or down (with a corresponding increase or decrease in Mantissa) such that:\n\n- No precision is lost\n\n- No fractional digits will be emitted\n\n- The exponent (or suffix) is as large as possible.\n\nThe sign will be omitted unless the number is negative.\n\nExamples:\n\n- 1.5 will be serialized as "1500m"\n\n- 1.5Gi will be serialized as "1536Mi"\n\nNote that the quantity will NEVER be internally represented by a floating point number. That is the whole point of this exercise.\n\nNon-canonical values will still parse as long as they are well formed, but will be re-emitted in their canonical form. (So always use canonical form, or don\'t diff.)\n\nThis format is intended to make it difficult to use these numbers without writing some sort of special handling code in the hopes that that will cause implementors to also use a fixed point implementation.',
})

export type IoK8sApimachineryPkgApiResourceQuantity = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApiResourceQuantitySchema
>

export const IoK8sApiResourceV1CounterSetConsumptionSchema = Schema.Struct({
  counterSet: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'counterSet identifies a counter set in the pool named by the containing allocation result.',
  }),
  counters: Schema.Record(Schema.String, IoK8sApimachineryPkgApiResourceQuantitySchema).annotate({
    description:
      "counters records this allocation's resolved quantity for each counter in the set. The map contains at most 32 counters; each quantity must be non-negative.",
  }),
}).annotate({
  description:
    'CounterSetConsumption records one allocation\'s resolved valueFrom consumption from one counter set. The containing DeviceRequestAllocationResult identifies the allocated device and its pool.\n\nFor example, two allocations sharing a device may consume 2Gi and 3Gi from a "memory" counter. Each result records only its own amount; together they consume 5Gi. Releasing the first allocation leaves 3Gi charged. If the device also consumes one fixed "slots" counter, that charge is accounted for separately from current ResourceSlices. With unchanged slice definitions, the fixed charge remains until the last non-admin allocation is released.',
})

export type IoK8sApiResourceV1CounterSetConsumption = Schema.Schema.Type<
  typeof IoK8sApiResourceV1CounterSetConsumptionSchema
>

export const IoK8sApiResourceV1DeviceTolerationSchema = Schema.Struct({
  effect: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'effect indicates the taint effect to match. Empty means match all taint effects. When specified, allowed values are NoSchedule and NoExecute.',
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'key is the taint key that the toleration applies to. Empty means match all taint keys. If the key is empty, operator must be Exists; this combination means to match all values and all keys. Must be a label name.',
    }),
  ),
  operator: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Equal'))).annotate({
    description:
      "operator represents a key's relationship to the value. Valid operators are Exists and Equal. Defaults to Equal. Exists is equivalent to wildcard for value, so that a ResourceClaim can tolerate all taints of a particular category.",
  }),
  tolerationSeconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'tolerationSeconds represents the period of time the toleration (which must be of effect NoExecute, otherwise this field is ignored) tolerates the taint. By default, it is not set, which means tolerate the taint forever (do not evict). Zero and negative values will be treated as 0 (evict immediately) by the system. If larger than zero, the time when the pod needs to be evicted is calculated as <time when taint was adedd> + <toleration seconds>.',
      }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'value is the taint value the toleration matches to. If the operator is Exists, the value must be empty, otherwise just a regular string. Must be a label value.',
    }),
  ),
}).annotate({
  description:
    'The ResourceClaim this DeviceToleration is attached to tolerates any taint that matches the triple <key,value,effect> using the matching operator <operator>.',
})

export type IoK8sApiResourceV1DeviceToleration = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceTolerationSchema
>

export const IoK8sApiResourceV1DeviceRequestAllocationResultSchema = Schema.Struct({
  adminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'adminAccess indicates that this device was allocated for administrative access. See the corresponding request field for a definition of mode.\n\nAdmin access is disabled if this field is unset or set to false, otherwise it is enabled.',
    }),
  ),
  bindingConditions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'bindingConditions contains a copy of the BindingConditions from the corresponding ResourceSlice at the time of allocation.',
    }),
  ),
  bindingFailureConditions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'bindingFailureConditions contains a copy of the BindingFailureConditions from the corresponding ResourceSlice at the time of allocation.',
    }),
  ),
  consumedCapacity: Schema.optionalKey(
    Schema.Record(Schema.String, IoK8sApimachineryPkgApiResourceQuantitySchema).annotate({
      description:
        "consumedCapacity tracks the amount of capacity consumed per device as part of the claim request. The consumed amount may differ from the requested amount: it is rounded up to the nearest valid value based on the device’s requestPolicy if applicable (i.e., may not be less than the requested amount).\n\nThe total consumed capacity for each device must not exceed the DeviceCapacity's Value.\n\nThis field is populated only for devices that allow multiple allocations. All capacity entries are included, even if the consumed amount is zero. The domain prefix in the capacity name may be omitted if it is the same as the driver name.\n\nConsumedCapacity may have at most 32 entries. The values must not be negative.",
    }),
  ),
  consumedCounters: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1CounterSetConsumptionSchema).annotate({
      description:
        "consumedCounters records resolved valueFrom consumption for the single device identified by this allocation result, grouped by counter set in that device's pool. Each result records only its own request-dependent amounts. The scheduler sums these amounts across non-admin allocation results, including multiple shares of the same device. Releasing one allocation releases its recorded amounts without changing those of other allocations.\n\nQuantities are resolved at allocation time from the matching claim capacity requests, including consumptionPolicy rounding. They may therefore be greater than the requested amounts. If the claim omits a mapped capacity request, consumption uses the shared counter's policy default, or its full value when no default is defined. All resolved valueFrom counters are included, even when their quantity is zero.\n\nThe recorded amounts and counter set references remain authoritative if ResourceSlice mappings, defaults, or policies change. A mapping change does not move an existing allocation's consumption to a different counter set. DRA drivers can use these amounts without access to ResourceSlices.\n\nFixed counter consumption is not recorded here. The scheduler determines fixed consumption from current ResourceSlices, including consumptionPolicy rounding, and counts it once per (driver, pool, device) with at least one non-admin allocation. If the device definition is missing, its fixed consumption is not counted. Current fixed consumption is added to the recorded request-dependent consumption; changing a counter from valueFrom to value does not replace the recorded amounts.\n\nCurrent counter values still define the total budget. Reducing a counter below its recorded consumption prevents further counter consumption; existing allocation results are not changed. Recorded amounts are still counted if the allocated device is no longer present in current ResourceSlices. Amounts that refer to a missing counter set or counter are ignored.\n\nResourceSlice updates do not resize or revoke existing allocations. Drivers must ensure that updates remain compatible with existing allocations, or arrange for affected allocations to be released first.\n\nThis field is populated only for non-admin allocations when DRASharedConsumableCapacity is enabled. An absent field means that no request-dependent consumption was recorded, including for allocations made before the feature was enabled. If this field is absent, the scheduler counts this allocation's request-dependent counter consumption as zero. It does not reconstruct that consumption from the device's current valueFrom mappings.\n\nThe list contains at most 2 counter sets (the maximum a device may consume in a ResourceSlice), keyed by counter set name. Its order has no correspondence to the order of counter sets or devices in ResourceSlices.",
    }),
  ),
  device: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      "device references one device instance via its name in the driver's resource pool. It must be a DNS label.",
  }),
  driver: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'driver specifies the name of the DRA driver whose kubelet plugin should be invoked to process the allocation once the claim is needed on a node.\n\nMust be a DNS subdomain and should end with a DNS domain owned by the vendor of the driver. It should use only lower case characters.',
  }),
  pool: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'pool specifies the name together with the driver name and the device name field identify which device was allocated (`<driver name>/<pool name>/<device name>`).\n\nMust not be longer than 253 characters and may contain one or more DNS sub-domains separated by slashes.',
  }),
  request: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'request is the name of the request in the claim which caused this device to be allocated. If it references a subrequest in the firstAvailable list on a DeviceRequest, this field must include both the name of the main request and the subrequest using the format <main request>/<subrequest>.\n\nMultiple devices may have been allocated per request.',
  }),
  shareID: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'shareID uniquely identifies an individual allocation share of the device, used when the device supports multiple simultaneous allocations. It serves as an additional map key to differentiate concurrent shares of the same device.',
    }),
  ),
  skipNodeOperations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'skipNodeOperations lists node-local resource operations (gRPC calls) that will be skipped for this allocated device when determining whether operations are necessary on the node. If all allocated devices for a driver in a claim skip an operation, that gRPC call will be skipped. It is a copy of the ResourceSlice.spec.skipNodeOperations value at the time when the device was allocated.',
    }),
  ),
  tolerations: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceTolerationSchema).annotate({
      description:
        'tolerations is a copy of all tolerations specified in the request at the time when the device got allocated.\n\nThe maximum number of tolerations is 16.\n\nThis is a beta field and requires enabling the DRADeviceTaints feature gate.',
    }),
  ),
}).annotate({
  description: 'DeviceRequestAllocationResult contains the allocation result for one request.',
})

export type IoK8sApiResourceV1DeviceRequestAllocationResult = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceRequestAllocationResultSchema
>

export const IoK8sApiResourceV1DeviceAllocationResultSchema = Schema.Struct({
  config: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceAllocationConfigurationSchema).annotate({
      description:
        'config is a combination of all the claim and class configuration parameters. Drivers can distinguish between those based on a flag.\n\nThis includes configuration parameters for drivers which have no allocated devices in the result because it is up to the drivers which configuration parameters they support. They can silently ignore unknown configuration parameters.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceRequestAllocationResultSchema).annotate({
      description: 'results lists all allocated devices.',
    }),
  ),
}).annotate({ description: 'DeviceAllocationResult is the result of allocating devices.' })

export type IoK8sApiResourceV1DeviceAllocationResult = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceAllocationResultSchema
>

export const IoK8sApiResourceV1AllocationResultSchema = Schema.Struct({
  allocationTimestamp: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1TimeSchema.annotate({
      description:
        'allocationTimestamp stores the time when the resources were allocated. This field is not guaranteed to be set, in which case that time is unknown.',
    }),
  ),
  devices: IoK8sApiResourceV1DeviceAllocationResultSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'devices is the result of allocating devices.' }),
  nodeSelector: Schema.optionalKey(
    IoK8sApiCoreV1NodeSelectorSchema.annotate({
      description:
        'nodeSelector defines where the allocated resources are available. If unset, they are available everywhere.',
    }),
  ),
}).annotate({ description: 'AllocationResult contains attributes of an allocated resource.' })

export type IoK8sApiResourceV1AllocationResult = Schema.Schema.Type<
  typeof IoK8sApiResourceV1AllocationResultSchema
>

export const IoK8sApiResourceV1CELDeviceSelectorSchema = Schema.Struct({
  expression: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'expression is a CEL expression which evaluates a single device. It must evaluate to true when the device under consideration satisfies the desired criteria, and false when it does not. Any other result is an error and causes allocation of devices to abort.\n\nThe expression\'s input is an object named "device", which carries the following properties:\n - driver (string): the name of the driver which defines this device.\n - attributes (map[string]object): the device\'s attributes, grouped by prefix\n   (e.g. device.attributes["dra.example.com"] evaluates to an object with all\n   of the attributes which were prefixed by "dra.example.com").\n - capacity (map[string]object): the device\'s capacities, grouped by prefix.\n - allowMultipleAllocations (bool): the allowMultipleAllocations property of the device\n   (v1.34+ with the DRAConsumableCapacity feature enabled).\n\nExample: Consider a device with driver="dra.example.com", which exposes two attributes named "model" and "ext.example.com/family" and which exposes one capacity named "modules". This input to this expression would have the following fields:\n\n    device.driver\n    device.attributes["dra.example.com"].model\n    device.attributes["ext.example.com"].family\n    device.capacity["dra.example.com"].modules\n\nThe device.driver field can be used to check for a specific driver, either as a high-level precondition (i.e. you only want to consider devices from this driver) or as part of a multi-clause expression that is meant to consider devices from different drivers.\n\nThe value type of each attribute is defined by the device definition, and users who write these expressions must consult the documentation for their specific drivers. The value type of each capacity is Quantity.\n\nIf an unknown prefix is used as a lookup in either device.attributes or device.capacity, an empty map will be returned. Any reference to an unknown field will cause an evaluation error and allocation to abort.\n\nA robust expression should check for the existence of attributes before referencing them.\n\nCommon errors: - "no such key": Use optional chaining (.? followed by orValue())\n  or guarding the check with has() for optional fields.\n  See CEL Optional Types for details:\n  https://pkg.go.dev/github.com/google/cel-go@v0.17.4/cel#OptionalTypes\n\nFor more CEL expression syntax and examples, see: https://kubernetes.io/docs/reference/using-api/cel/\n\nFor ease of use, the cel.bind() function is enabled, and can be used to simplify expressions that access multiple attributes with the same domain. For example:\n\n    cel.bind(dra, device.attributes["dra.example.com"], dra.someBool && dra.anotherBool)\n\nWhen the DRAListTypeAttributes feature gate is enabled, the includes() helper is available and it can work for both scalar and list-type attributes. It was introduced to support smooth migration from scalar attributes to list-type attributes while keeping CEL expressions simple. For example:\n\n    device.attributes["dra.example.com"].models.includes("some-model")\n\nThe length of the expression must be smaller or equal to 10 Ki. The cost of evaluating it is also limited based on the estimated number of logical steps.',
  }),
}).annotate({ description: 'CELDeviceSelector contains a CEL expression for selecting a device.' })

export type IoK8sApiResourceV1CELDeviceSelector = Schema.Schema.Type<
  typeof IoK8sApiResourceV1CELDeviceSelectorSchema
>

export const IoK8sApiResourceV1CapacityRequestPolicyRangeSchema = Schema.Struct({
  max: Schema.optionalKey(
    IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
      description:
        'max defines the upper limit for capacity that can be requested.\n\nMax must be less than or equal to the capacity value. Min and requestPolicy.default must be less than or equal to the maximum.',
    }),
  ),
  min: IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
    description:
      'min specifies the minimum capacity allowed for a consumption request.\n\nMin must be greater than or equal to zero, and less than or equal to the capacity value. requestPolicy.default must be more than or equal to the minimum.',
  }),
  step: Schema.optionalKey(
    IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
      description:
        'step defines the step size between valid capacity amounts within the range.\n\nMax (if set) and requestPolicy.default must be a multiple of Step. Min + Step must be less than or equal to the capacity value.',
    }),
  ),
}).annotate({
  description:
    'CapacityRequestPolicyRange defines a valid range for consumable capacity values.\n\nIf the DRAFractionalCapacityRange feature gate is enabled and at least one of Min, Max, or Step is a fractional quantity (i.e. its value is not an integer), milli-unit arithmetic is used instead, supporting values with up to 3 decimal places (e.g. 100m = 0.1). The largest supported value then is 1000 times smaller compared to using 64-bit integers. Otherwise, all comparisons use 64-bit integer arithmetic via resource.Quantity.Value().\n\n  - If the requested amount is less than Min, it is rounded up to the Min value.\n  - If Step is set and the requested amount is between Min and Max but not aligned with Step,\n    it will be rounded up to the next value equal to Min + (n * Step).\n  - If Step is not set, the requested amount is used as-is if it falls within the range Min to Max (if set).\n  - If the requested or rounded amount exceeds Max (if set), the request does not satisfy the policy,\n    and the device cannot be allocated.',
})

export type IoK8sApiResourceV1CapacityRequestPolicyRange = Schema.Schema.Type<
  typeof IoK8sApiResourceV1CapacityRequestPolicyRangeSchema
>

export const IoK8sApiResourceV1CapacityRequestPolicySchema = Schema.Struct({
  default: Schema.optionalKey(
    IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
      description:
        "default specifies how much of this capacity is consumed by a request that does not contain an entry for it in DeviceRequest's Capacity.",
    }),
  ),
  validRange: Schema.optionalKey(
    IoK8sApiResourceV1CapacityRequestPolicyRangeSchema.annotate({
      description:
        "validRange defines an acceptable quantity value range in consuming requests.\n\nIf this field is set, Default must be defined and it must fall within the defined ValidRange.\n\nIf the requested amount does not fall within the defined range, the request violates the policy, and this device cannot be allocated.\n\nIf the request doesn't contain this capacity entry, Default value is used.",
    }),
  ),
  validValues: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApiResourceQuantitySchema).annotate({
      description:
        'validValues defines a set of acceptable quantity values in consuming requests.\n\nMust not contain more than 10 entries. Must be sorted in ascending order.\n\nIf this field is set, Default must be defined and it must be included in ValidValues list.\n\nIf the requested amount does not match any valid value but smaller than some valid values, the scheduler calculates the smallest valid value that is greater than or equal to the request. That is: min(ceil(requestedValue) ∈ validValues), where requestedValue ≤ max(validValues).\n\nIf the requested amount exceeds all valid values, the request violates the policy, and this device cannot be allocated.',
    }),
  ),
}).annotate({
  description:
    "CapacityRequestPolicy defines how requests consume device capacity and how devices consume counters.\n\nIt is used by DeviceCapacity.RequestPolicy and Counter.ConsumptionPolicy. For counter consumption, capacity means the available counter value, and a request means the device's required counter amount. Both use the same default selection, rounding and range arithmetic, including the DRAFractionalCapacityRange feature gate and the rules described by CapacityRequestPolicyRange.\n\nMust not set more than one ValidRequestValues.",
})

export type IoK8sApiResourceV1CapacityRequestPolicy = Schema.Schema.Type<
  typeof IoK8sApiResourceV1CapacityRequestPolicySchema
>

export const IoK8sApiResourceV1CapacityRequirementsSchema = Schema.Struct({
  requests: Schema.optionalKey(
    Schema.Record(Schema.String, IoK8sApimachineryPkgApiResourceQuantitySchema).annotate({
      description:
        'requests represent individual device capacity requests for distinct resources. Each requested name must be defined as a device capacity and/or a shared capacity (referenced by a device through consumesCounters).\n\nFor a per-device capacity, this value is used as an additional filtering condition against the available capacity on the device. This is semantically equivalent to a CEL selector with `device.capacity[<domain>].<name>.compareTo(quantity(<request quantity>)) >= 0`. For example, device.capacity[\'test-driver.cdi.k8s.io\'].counters.compareTo(quantity(\'2\')) >= 0.\n\nWith DRASharedConsumableCapacity enabled, a requested capacity may be provided as a shared capacity instead of a per-device capacity. If it is defined as both, the request must be satisfied by both independently.\n\nThe domain prefix can be omitted, in which case it defaults to the driver of the device under evaluation. For example, "bandwidth: 1Gi" is equivalent to "<driver>/bandwidth: 1Gi" for a device published by driver "<driver>", regardless of which other, differently-domained "bandwidth" capacities that device might also have. To request one of those, the domain must be given explicitly, for example "example.com/bandwidth". Requesting the same driver capacity with and without the driver name as domain, for example "bandwidth: 1Gi" and "<driver>/bandwidth: 2Gi", is ambiguous and causes scheduling to fail with an error. For the sake of consistency there\'s no exception for such a conflict where the value is the same - that is still an error.\n\nWhen a requestPolicy is defined, the requested amount is adjusted upward to the nearest valid value based on the policy. If the requested amount cannot be adjusted to a valid value—because it exceeds what the requestPolicy allows— the device is considered ineligible for allocation.\n\nFor any capacity that is not explicitly requested: - If no requestPolicy is set, the default consumed capacity is equal to the full device capacity\n  (i.e., the whole device is claimed).\n- If a requestPolicy is set, the default consumed capacity is determined according to that policy.\n\nIf the device allows multiple allocation, the aggregated amount across all requests must not exceed the capacity value. The consumed capacity, which may be adjusted based on the requestPolicy if defined, is recorded in the resource claim\'s status.devices[*].consumedCapacity field.\n\nRequests may have at most 32 entries. The values must not be negative.',
    }),
  ),
}).annotate({
  description:
    'CapacityRequirements defines the capacity requirements for a specific device request.',
})

export type IoK8sApiResourceV1CapacityRequirements = Schema.Schema.Type<
  typeof IoK8sApiResourceV1CapacityRequirementsSchema
>

export const IoK8sApiResourceV1CounterSchema = Schema.Struct({
  consumptionPolicy: Schema.optionalKey(
    IoK8sApiResourceV1CapacityRequestPolicySchema.annotate({
      description:
        "consumptionPolicy defines how devices consume this counter. The consumed amount is rounded up according to the policy and must satisfy its limits.\n\nIf unset, devices can consume any amount up to the available counter value. If and only if the required amount is unspecified, then the policy default is used (if set) or the full counter value (if not set).\n\nFixed consumption of already allocated devices is resolved using the current policy and counted even if it violates the policy's limits.",
    }),
  ),
  value: IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
    description: 'value defines how much of a certain device counter is available.',
  }),
}).annotate({ description: 'Counter describes a quantity that is available in a counter set.' })

export type IoK8sApiResourceV1Counter = Schema.Schema.Type<typeof IoK8sApiResourceV1CounterSchema>

export const IoK8sApiResourceV1CounterValueFromSchema = Schema.Struct({
  capacityName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      "capacityName is the name of a capacity that can be requested in a ResourceClaim. The counter value then defines a capacity that is shared between devices, in contrast to the per-device capacity defined in the device's capacity map. Typically a capacity is either shared or per-device, but it is also valid to use the same capacity name in both places. Requests then need to be satisfied by both.\n\nIf this name has no domain prefix, the driver name from the ResourceSlice is used as the domain when matching against capacity requests.",
  }),
}).annotate({
  description:
    'CounterValueFrom looks up the requested capacity value in a ResourceClaim via the capacity name.',
})

export type IoK8sApiResourceV1CounterValueFrom = Schema.Schema.Type<
  typeof IoK8sApiResourceV1CounterValueFromSchema
>

export const IoK8sApiResourceV1CounterRequirementSchema = Schema.Struct({
  value: Schema.optionalKey(
    IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
      description:
        'value defines the statically consumed amount.\n\nExactly one of value or valueFrom must be specified.',
    }),
  ),
  valueFrom: Schema.optionalKey(
    IoK8sApiResourceV1CounterValueFromSchema.annotate({
      description:
        'valueFrom looks up the requested capacity value in a ResourceClaim via the capacity name. That value is then consumed from the counter instead of using a static value defined by the driver.\n\nExactly one of value or valueFrom must be specified.',
    }),
  ),
}).annotate({
  description: 'CounterRequirement describes how much of a counter a device consumes.',
})

export type IoK8sApiResourceV1CounterRequirement = Schema.Schema.Type<
  typeof IoK8sApiResourceV1CounterRequirementSchema
>

export const IoK8sApiResourceV1CounterSetSchema = Schema.Struct({
  counters: Schema.Record(Schema.String, IoK8sApiResourceV1CounterSchema).annotate({
    description:
      'counters defines the set of counters for this CounterSet The name of each counter must be unique in that set and must be a DNS label.\n\nThe maximum number of counters is 32.',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'name defines the name of the counter set. It must be a DNS label.',
  }),
}).annotate({
  description:
    'CounterSet defines a named set of counters that are available to be used by devices defined in the ResourcePool.\n\nThe counters are not allocatable by themselves, but can be referenced by devices. When a device is allocated, the portion of counters it uses will no longer be available for use by other devices.',
})

export type IoK8sApiResourceV1CounterSet = Schema.Schema.Type<
  typeof IoK8sApiResourceV1CounterSetSchema
>

export const IoK8sApiResourceV1DeviceAttributeSchema = Schema.Struct({
  bool: Schema.optionalKey(Schema.Boolean.annotate({ description: 'bool is a true/false value.' })),
  bools: Schema.optionalKey(
    Schema.Array(Schema.Boolean).annotate({
      description:
        'bools is a non-empty list of true/false values.\n\nThis is a beta field and requires enabling the DRAListTypeAttributes feature gate (enabled by default).',
    }),
  ),
  int: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'int is a number.' }),
  ),
  ints: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ).annotate({
      description:
        'ints is a non-empty list of numbers.\n\nThis is a beta field and requires enabling the DRAListTypeAttributes feature gate (enabled by default).',
    }),
  ),
  string: Schema.optionalKey(
    Schema.String.annotate({
      description: 'string is a string. Must not be longer than 64 characters.',
    }),
  ),
  strings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'strings is a non-empty list of strings. Each string must not be longer than 64 characters.\n\nThis is a beta field and requires enabling the DRAListTypeAttributes feature gate (enabled by default).',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'version is a semantic version according to semver.org spec 2.0.0. Must not be longer than 64 characters.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'versions is a non-empty list of semantic versions according to semver.org spec 2.0.0. Each version string must not be longer than 64 characters.\n\nThis is a beta field and requires enabling the DRAListTypeAttributes feature gate (enabled by default).',
    }),
  ),
}).annotate({ description: 'DeviceAttribute must have exactly one field set.' })

export type IoK8sApiResourceV1DeviceAttribute = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceAttributeSchema
>

export const IoK8sApiResourceV1DeviceCapacitySchema = Schema.Struct({
  requestPolicy: Schema.optionalKey(
    IoK8sApiResourceV1CapacityRequestPolicySchema.annotate({
      description:
        "requestPolicy defines how this DeviceCapacity must be consumed when the device is allowed to be shared by multiple allocations.\n\nThe Device must have allowMultipleAllocations set to true in order to set a requestPolicy.\n\nIf unset, capacity requests are unconstrained: requests can consume any amount of capacity, as long as the total consumed across all allocations does not exceed the device's defined capacity. If request is also unset, default is the full capacity value.",
    }),
  ),
  value: IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
    description:
      'value defines how much of a certain capacity that device has.\n\nThis field reflects the fixed total capacity and does not change. The consumed amount is tracked separately by scheduler and does not affect this value.',
  }),
}).annotate({ description: 'DeviceCapacity describes a quantity associated with a device.' })

export type IoK8sApiResourceV1DeviceCapacity = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceCapacitySchema
>

export const IoK8sApiResourceV1DeviceCounterConsumptionSchema = Schema.Struct({
  compatibilityGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'compatibilityGroups is a list of opaque group names for this counter set consumption.\n\nDevices that consume counters from the same counter set may only be allocated at the same time ("co-allocated") if they all share at least one common group: the intersection of the CompatibilityGroups of all co-allocated devices on that counter set must be non-empty. Devices that consume from different counter sets are never compared via this field.\n\nAn unset field, an explicit nil, and an empty list are equivalent and mean "no groups": such a device is only co-allocatable with sibling devices on the same counter set that also have no groups, and is never co-allocatable with a device that declares one or more groups.\n\nGroup names are opaque and meaningful only within the publishing driver\'s pool.\n\nThe maximum number of groups is 2, and the names must be unique.',
    }),
  ),
  counterSet: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'counterSet is the name of the set from which the counters defined will be consumed.',
  }),
  counters: Schema.Record(Schema.String, IoK8sApiResourceV1CounterRequirementSchema).annotate({
    description:
      'counters defines the counters that will be consumed by the device.\n\nThe maximum number of counters is 32.',
  }),
}).annotate({
  description:
    'DeviceCounterConsumption defines a set of counters that a device will consume from a CounterSet.',
})

export type IoK8sApiResourceV1DeviceCounterConsumption = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceCounterConsumptionSchema
>

export const IoK8sApiResourceV1NodeAllocatableMappingSchema = Schema.Struct({
  capacityKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'capacityKey references a capacity name defined as a key in the `spec.devices[*].capacity` map. When this field is set, the value associated with this key in the `status.allocation.devices.results[*].consumedCapacity` map (for a specific claim allocation) determines the base quantity for the node allocatable resource. `capacityMultiplier` must also be set and is multiplied with the base quantity.\n\nFor example, if `spec.devices[*].capacity` has an entry "dra.example.com/memory": "128Gi", and this field is set to "dra.example.com/memory", then for a claim allocation that consumes { "dra.example.com/memory": "4Gi" } the base quantity for the node allocatable resource mapping will be "4Gi". The final node allocatable resource amount is `consumedCapacity[capacityKey]` * `capacityMultiplier`.\n\nIn this example, "dra.example.com/memory" is a fictional standardized capacity name. For driver-specific capacities the driver name can be omitted. As defined for consumedCapacity, the capacity consumption may be recorded there with or without the driver name.',
    }),
  ),
  capacityMultiplier: Schema.optionalKey(
    IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
      description:
        'capacityMultiplier is used as a multiplier for the allocated capacity consumed. It is only valid if `capacityKey` is set. The final node allocatable resource amount is `consumedCapacity[capacityKey]` * `capacityMultiplier`. For example, if a Device\'s capacity "dra.example.com/cores" is consumed, and each "core" provides 2 "cpu"s, the mapping would be: {ResourceName: "cpu", capacityKey: "dra.example.com/cores", capacityMultiplier: "2"}. If a claim consumes 8 "dra.example.com/cores", the CPU footprint is 8 * 2 = 16.',
    }),
  ),
  deviceMultiplier: Schema.optionalKey(
    IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
      description:
        'deviceMultiplier is used as a multiplier for the allocated device count in the claim. The final node allocatable resource amount is `deviceCount` * `deviceMultiplier`. For example, a DRA driver representing each cache complex (CCX) as a device would have {ResourceName: "cpu", deviceMultiplier: "8"} in its `nodeAllocatableResources`. If 2 devices (CCX) are allocated to the claim, 2 * 8 = 16 CPUs would be considered as allocated. It is only valid when `capacityKey` and `capacityMultiplier` are not set.',
    }),
  ),
}).annotate({
  description:
    "NodeAllocatableMapping defines how a DRA allocation directly translates into a node allocatable resource quantity. The mapping can be derived from either the count of allocated devices (via deviceMultiplier) or the specific capacity consumed (via capacityKey and capacityMultiplier). These options are mutually exclusive. The scheduler records the mapped quantity in the pod's `status.extraNodeAllocatableResources`: once in the requests and limits of the pod level entry, and in the limits of the container entry of each container referencing the claim, so that each of these containers can use all of it while the pod level entry caps their total usage.",
})

export type IoK8sApiResourceV1NodeAllocatableMapping = Schema.Schema.Type<
  typeof IoK8sApiResourceV1NodeAllocatableMappingSchema
>

export const IoK8sApiResourceV1NodeAllocatableOverheadSchema = Schema.Struct({
  perContainer: Schema.optionalKey(
    IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
      description:
        "perContainer is applied per container reference to the claim. This models overhead scaling linearly with the number of containers actively using the device. When both PerPod and PerContainer are specified, the total overhead allocated for each pod referencing the claim is computed as: Quantity = PerPod + (PerContainer * NumReferences) The scheduler records this overhead in the pod's `status.extraNodeAllocatableResources`: - The pod level entry (requests and limits) gets PerPod + (PerContainer * NumReferences).\n  PerContainer of a non-restartable init container counts towards the pod's peak resource\n  calculation (see Pod `spec.initContainers`), not for the pod's entire duration.\n- The container entry of each referencing container gets PerContainer in its requests,\n  and PerPod + PerContainer in its limits.\nThis allows any single container to use the pod level overhead, while the pod level entry caps the total usage to account for PerPod exactly once.",
    }),
  ),
  perPod: Schema.optionalKey(
    IoK8sApimachineryPkgApiResourceQuantitySchema.annotate({
      description:
        'perPod is overhead applied once per pod referencing the claim on this node. This is a flat overhead incurred for every pod referencing the claim.',
    }),
  ),
}).annotate({
  description:
    "NodeAllocatableOverhead defines auxiliary resource overheads incurred when allocating a device. Overheads can be specified as a fixed cost per pod referencing the claim, a variable cost per container reference, or both. The scheduler records the overhead in the pod's `status.extraNodeAllocatableResources`, as described for perContainer.",
})

export type IoK8sApiResourceV1NodeAllocatableOverhead = Schema.Schema.Type<
  typeof IoK8sApiResourceV1NodeAllocatableOverheadSchema
>

export const IoK8sApiResourceV1NodeAllocatableResourceSchema = Schema.Struct({
  mapping: Schema.optionalKey(
    IoK8sApiResourceV1NodeAllocatableMappingSchema.annotate({
      description:
        'mapping is used when the device directly models a node allocatable resource like standard CPU or memory (e.g., with a CPU DRA driver). The calculated quantity is accounted for exactly once per claim instance on the node. To prevent node cgroup isolation friction, the scheduler explicitly blocks sharing mapped device claims across multiple pods.',
    }),
  ),
  overhead: Schema.optionalKey(
    IoK8sApiResourceV1NodeAllocatableOverheadSchema.annotate({
      description:
        "overhead contains fields for modeling auxiliary overhead incurred on node allocatable resources when allocating devices that are not themselves modeling a node allocatable resource (e.g., host memory overhead for GPUs). Sharing overhead-mapped claims across multiple pods is allowed. The node allocatable overhead is accounted for individually for each pod referencing the claim. Overhead is always subtracted from the node's allocatable capacity for the resource, even when mapping is specified for the same resource. Eg: If a device models memory capacity per socket as a consumable capacity pool via Mapping (with CapacityKey), any overhead specified for the same resource will be subtracted from the node's general allocatable capacity and not from the per-socket capacity pool in Mapping.",
    }),
  ),
}).annotate({
  description:
    'NodeAllocatableResource defines the translation between the DRA device/capacity units requested to the corresponding quantity of the node allocatable resource. At least one of Mapping or Overhead must be specified. Not specifying either is an invalid configuration.',
})

export type IoK8sApiResourceV1NodeAllocatableResource = Schema.Schema.Type<
  typeof IoK8sApiResourceV1NodeAllocatableResourceSchema
>

export const IoK8sApiResourceV1DeviceTaintSchema = Schema.Struct({
  effect: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'effect is the effect of the taint on claims that do not tolerate the taint and through such claims on the pods using them.\n\nValid effects are None, NoSchedule and NoExecute. PreferNoSchedule as used for nodes is not valid here. More effects may get added in the future. Consumers must treat unknown effects like None.',
  }),
  key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'key is the taint key to be applied to a device. Must be a label name.',
  }),
  timeAdded: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1TimeSchema.annotate({
      description:
        'timeAdded represents the time at which the taint was added or (only in a DeviceTaintRule) the effect was modified. Added automatically during create or update if not set.\n\nIn addition, in a DeviceTaintRule a value provided during an update gets replaced with the current time if the provided value is the same as the old one and the new effect is different. Changing the key and/or value while keeping the effect unchanged is possible and does not update the time stamp because the eviction which uses it is either already started (NoExecute) or not started yet (NoEffect, NoSchedule).',
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'value is the taint value corresponding to the taint key. Must be a label value.',
    }),
  ),
}).annotate({
  description:
    'The device this taint is attached to has the "effect" on any claim which does not tolerate the taint and, through the claim, to pods using the claim.',
})

export type IoK8sApiResourceV1DeviceTaint = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceTaintSchema
>

export const IoK8sApiResourceV1DeviceSchema = Schema.Struct({
  allNodes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'allNodes indicates that all nodes have access to the device.\n\nMust only be set if Spec.PerDeviceNodeSelection is set to true. At most one of NodeName, NodeSelector and AllNodes can be set.',
    }),
  ),
  allowMultipleAllocations: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'allowMultipleAllocations marks whether the device is allowed to be allocated to multiple DeviceRequests.\n\nIf AllowMultipleAllocations is set to true, the device can be allocated more than once, and all of its capacity is consumable, regardless of whether the requestPolicy is defined or not.',
    }),
  ),
  attributes: Schema.optionalKey(
    Schema.Record(Schema.String, IoK8sApiResourceV1DeviceAttributeSchema).annotate({
      description:
        'attributes defines the set of attributes for this device. The name of each attribute must be unique in that set.\n\nThe maximum number of attributes and capacities combined is 32.',
    }),
  ),
  bindingConditions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'bindingConditions defines the conditions for proceeding with binding. All of these conditions must be set in the per-device status conditions with a value of True to proceed with binding the pod to the node while scheduling the pod.\n\nThe maximum number of binding conditions is 4.\n\nThe conditions must be a valid condition type string.',
    }),
  ),
  bindingFailureConditions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'bindingFailureConditions defines the conditions for binding failure. They may be set in the per-device status conditions. If any is set to "True", a binding failure occurred.\n\nThe maximum number of binding failure conditions is 4.\n\nThe conditions must be a valid condition type string.',
    }),
  ),
  bindsToNode: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'bindsToNode indicates if the usage of an allocation involving this device has to be limited to exactly the node that was chosen when allocating the claim. If set to true, the scheduler will set the ResourceClaim.Status.Allocation.NodeSelector to match the node where the allocation was made.',
    }),
  ),
  capacity: Schema.optionalKey(
    Schema.Record(Schema.String, IoK8sApiResourceV1DeviceCapacitySchema).annotate({
      description:
        'capacity defines the set of capacities for this device. The name of each capacity must be unique in that set.\n\nThe maximum number of attributes and capacities combined is 32.',
    }),
  ),
  consumesCounters: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceCounterConsumptionSchema).annotate({
      description:
        'consumesCounters defines a list of references to sharedCounters and the set of counters that the device will consume from those counter sets.\n\nThere can only be a single entry per counterSet.\n\nThe maximum number of device counter consumptions per device is 2.',
    }),
  ),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'name is unique identifier among all devices managed by the driver in the pool. It must be a DNS label.',
  }),
  nodeAllocatableResources: Schema.optionalKey(
    Schema.Record(Schema.String, IoK8sApiResourceV1NodeAllocatableResourceSchema).annotate({
      description:
        'nodeAllocatableResources defines the mapping of node resources that are managed by the DRA driver exposing this device. This includes resources currently reported in v1.Node `status.allocatable` that are not extended resources (see https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/#extended-resources). Examples include "cpu", "memory", "ephemeral-storage", and hugepages. In addition to standard requests made through the Pod `spec`, these resources can also be requested through claims and allocated by the DRA driver. For example, a CPU DRA driver might allocate exclusive CPUs or auxiliary node memory dependencies of an accelerator device. When the device is allocated for a pod\'s claim, the scheduler records these resources in the pod\'s `status.extraNodeAllocatableResources`, as described for mapping and overhead. The keys of this map are the node-allocatable resource names (e.g., "cpu", "memory"). Extended resource names are not permitted as keys.',
    }),
  ),
  nodeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'nodeName identifies the node where the device is available.\n\nMust only be set if Spec.PerDeviceNodeSelection is set to true. At most one of NodeName, NodeSelector and AllNodes can be set.',
    }),
  ),
  nodeSelector: Schema.optionalKey(
    IoK8sApiCoreV1NodeSelectorSchema.annotate({
      description:
        'nodeSelector defines the nodes where the device is available.\n\nMust use exactly one term.\n\nMust only be set if Spec.PerDeviceNodeSelection is set to true. At most one of NodeName, NodeSelector and AllNodes can be set.',
    }),
  ),
  taints: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceTaintSchema).annotate({
      description:
        'taints if specified, these are the driver-defined taints.\n\nThe maximum number of taints is 16. If taints are set for any device in a ResourceSlice, then the maximum number of allowed devices per ResourceSlice is 64 instead of 128.\n\nThis is a beta field and requires enabling the DRADeviceTaints feature gate.',
    }),
  ),
}).annotate({
  description:
    'Device represents one individual hardware instance that can be selected based on its attributes. Besides the name, exactly one field must be set.',
})

export type IoK8sApiResourceV1Device = Schema.Schema.Type<typeof IoK8sApiResourceV1DeviceSchema>

export const IoK8sApiResourceV1DeviceClaimConfigurationSchema = Schema.Struct({
  opaque: Schema.optionalKey(
    IoK8sApiResourceV1OpaqueDeviceConfigurationSchema.annotate({
      description: 'opaque provides driver-specific configuration parameters.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'requests lists the names of requests where the configuration applies. If empty, it applies to all requests.\n\nReferences to subrequests must include the name of the main request and may include the subrequest using the format <main request>[/<subrequest>]. If just the main request is given, the configuration applies to all subrequests.',
    }),
  ),
}).annotate({
  description: 'DeviceClaimConfiguration is used for configuration parameters in DeviceClaim.',
})

export type IoK8sApiResourceV1DeviceClaimConfiguration = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceClaimConfigurationSchema
>

export const IoK8sApiResourceV1DeviceConstraintSchema = Schema.Struct({
  distinctAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'distinctAttribute requires that all devices in question have this attribute and that its type and value are unique across those devices.\n\nWhen the DRAListTypeAttributes feature gate is enabled, comparison uses set semantics (i.e., element order and duplicates are ignored): list-valued attributes must be pairwise disjoint across devices. Scalar values are treated as singleton sets for backward compatibility.\n\nThis acts as the inverse of MatchAttribute.\n\nThis constraint is used to avoid allocating multiple requests to the same device by ensuring attribute-level differentiation.\n\nThis is useful for scenarios where resource requests must be fulfilled by separate physical devices. For example, a container requests two network interfaces that must be allocated from two different physical NICs.',
    }),
  ),
  matchAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'matchAttribute requires that all devices in question have this attribute and that its type and value are the same across those devices.\n\nFor example, if you specified "dra.example.com/numa" (a hypothetical example!), then only devices in the same NUMA node will be chosen. A device which does not have that attribute will not be chosen. All devices should use a value of the same type for this attribute because that is part of its specification, but if one device doesn\'t, then it also will not be chosen.\n\nWhen the DRAListTypeAttributes feature gate is enabled, comparison uses set semantics(i.e., element order and duplicates are ignored): list-valued attributes match when the intersection across all devices is non-empty. Scalar values are treated as single-element lists for backward compatibility.\n\nMust include the domain qualifier.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'requests is a list of the one or more requests in this claim which must co-satisfy this constraint. If a request is fulfilled by multiple devices, then all of the devices must satisfy the constraint. If this is not specified, this constraint applies to all requests in this claim.\n\nReferences to subrequests must include the name of the main request and may include the subrequest using the format <main request>[/<subrequest>]. If just the main request is given, the constraint applies to all subrequests.',
    }),
  ),
}).annotate({ description: 'DeviceConstraint must have exactly one field set besides Requests.' })

export type IoK8sApiResourceV1DeviceConstraint = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceConstraintSchema
>

export const IoK8sApiResourceV1DeviceDerivedAttributeSchema = Schema.Struct({
  expression: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'expression is a CEL expression evaluated against each candidate device. The expression must evaluate to a primitive scalar (string, integer, boolean, or semver) or a list of these scalars ([]string, []int64, []bool, []semver) to act as a virtual grouping key. Any other return type is an error and causes CEL evaluation for the device to fail.\n\nThe expression\'s input is an object named "device", which carries the same properties as in a CELDeviceSelector.\n\nWhen pod scheduling encounters CEL runtime errors (such as looking up an attribute that isn\'t defined) for some devices, it will abort allocation and fail scheduling for the Pod. Surfacing evaluation errors immediately prevents silent topology matching failures that are extremely hard to detect. A robust expression should, for example, check for the existence of attributes before referencing them to avoid runtime evaluation errors.\n\nThe expression gets evaluated after a device has passed the other selector expressions for the request in which this expression is used. This allows writing expressions that are tailored towards the specific devices being requested (for example, by assuming the device is from a certain vendor and skipping those checks).\n\nThe length of the expression must be smaller or equal to 10 Ki. The cost of evaluating it is also limited based on the estimated number of logical steps; the combined cost of all derived attributes in a claim is capped by a shared CEL cost budget.',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'name is the identifier for this derived attribute, used in constraints.\n\nIt must be a DNS subdomain followed by a slash ("/") followed by a C identifier (e.g. "example.com/numaNode" or "derived/numaNode").\n\nIf the chosen name matches an existing physical attribute from a driver, the derived attribute\'s expression will shadow the physical attribute, and its evaluated value will be used in constraints instead. When the goal is to define a derived attribute that is only used within the ResourceClaim and not meant to shadow an existing attribute, use a domain prefix that no DRA driver should be using (e.g. "derived/myAttribute").\n\nIt is not valid to define a derived attribute that isn\'t used in at least one constraint.',
  }),
}).annotate({ description: 'DeviceDerivedAttribute defines a derived attribute computed via CEL.' })

export type IoK8sApiResourceV1DeviceDerivedAttribute = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceDerivedAttributeSchema
>

export const IoK8sApiResourceV1DeviceSelectorSchema = Schema.Struct({
  cel: Schema.optionalKey(
    IoK8sApiResourceV1CELDeviceSelectorSchema.annotate({
      description: 'cel contains a CEL expression for selecting a device.',
    }),
  ),
}).annotate({ description: 'DeviceSelector must have exactly one field set.' })

export type IoK8sApiResourceV1DeviceSelector = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceSelectorSchema
>

export const IoK8sApiResourceV1ExactDeviceRequestSchema = Schema.Struct({
  adminAccess: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'adminAccess indicates that this is a claim for administrative access to the device(s). Claims with AdminAccess are expected to be used for monitoring or other management services for a device.  They ignore all ordinary claims to the device with respect to access modes and any resource allocations.\n\nAdmin access is disabled if this field is unset or set to false, otherwise it is enabled.',
    }),
  ),
  allocationMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'allocationMode and its related fields define how devices are allocated to satisfy this request. Supported values are:\n\n- ExactCount: This request is for a specific number of devices.\n  This is the default. The exact number is provided in the\n  count field.\n\n- All: This request is for all of the matching devices in a pool.\n  At least one device must exist on the node for the allocation to succeed.\n  Allocation will fail if some devices are already allocated,\n  unless adminAccess is requested.\n\nIf AllocationMode is not specified, the default mode is ExactCount. If the mode is ExactCount and count is not specified, the default count is one. Any other requests must specify this field.\n\nMore modes may get added in the future. Clients must refuse to handle requests with unknown modes.',
    }),
  ),
  capacity: Schema.optionalKey(
    IoK8sApiResourceV1CapacityRequirementsSchema.annotate({
      description:
        "capacity define resource requirements against each capacity.\n\nIf this field is unset and the device supports multiple allocations, the default value will be applied to each capacity according to requestPolicy. For the capacity that has no requestPolicy, default is the full capacity value.\n\nApplies to each device allocation. If Count > 1, the request fails if there aren't enough devices that meet the requirements. If AllocationMode is set to All, the request fails if there are devices that otherwise match the request, and have this capacity, with a value >= the requested amount, but which cannot be allocated to this request.",
    }),
  ),
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'count is used only when the count mode is "ExactCount". Must be greater than zero. If AllocationMode is ExactCount and this field is not specified, the default is one.',
      }),
  ),
  derivedAttributes: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceDerivedAttributeSchema).annotate({
      description:
        'derivedAttributes defines a set of virtual attributes computed via CEL expressions for each candidate device. These virtual attributes can be referenced in `.devices.constraints` to align and match different devices (e.g., co-allocating a GPU and a NIC on the same NUMA node) even if their drivers publish different attributes. Derived attributes are not available via `device.attributes` in the CEL environment when evaluating selector expressions.\n\nDerived attributes allow you to extract, transform, or normalize topology information (such as extracting a NUMA index from a complex topology string or renaming a vendor-specific attribute) into a common virtual attribute name at scheduling time. The scheduler then evaluates these virtual attributes exactly like static attributes when matching constraints.\n\nEvery derived attribute defined in this list must be referenced by at least one MatchAttribute or DistinctAttribute constraint in the `.devices.constraints` list.\n\nThe maximum number of derived attributes is 32.\n\nThis is an alpha field and requires enabling the DRADerivedAttributes feature gate.',
    }),
  ),
  deviceClassName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'deviceClassName references a specific DeviceClass, which can define additional configuration and selectors to be inherited by this request.\n\nA DeviceClassName is required.\n\nAdministrators may use this to restrict which devices may get requested by only installing classes with selectors for permitted devices. If users are free to request anything without restrictions, then administrators can create an empty DeviceClass for users to reference.',
  }),
  selectors: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceSelectorSchema).annotate({
      description:
        'selectors define criteria which must be satisfied by a specific device in order for that device to be considered for this request. All selectors must be satisfied for a device to be considered.',
    }),
  ),
  tolerations: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceTolerationSchema).annotate({
      description:
        "tolerations if specified, the request's tolerations.\n\nTolerations for NoSchedule are required to allocate a device which has a taint with that effect. The same applies to NoExecute.\n\nIn addition, should any of the allocated devices get tainted with NoExecute after allocation and that effect is not tolerated, then all pods consuming the ResourceClaim get deleted to evict them. The scheduler will not let new pods reserve the claim while it has these tainted devices. Once all pods are evicted, the claim will get deallocated.\n\nThe maximum number of tolerations is 16.\n\nThis is a beta field and requires enabling the DRADeviceTaints feature gate.",
    }),
  ),
}).annotate({ description: 'ExactDeviceRequest is a request for one or more identical devices.' })

export type IoK8sApiResourceV1ExactDeviceRequest = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ExactDeviceRequestSchema
>

export const IoK8sApiResourceV1DeviceSubRequestSchema = Schema.Struct({
  allocationMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'allocationMode and its related fields define how devices are allocated to satisfy this subrequest. Supported values are:\n\n- ExactCount: This request is for a specific number of devices.\n  This is the default. The exact number is provided in the\n  count field.\n\n- All: This subrequest is for all of the matching devices in a pool.\n  Allocation will fail if some devices are already allocated,\n  unless adminAccess is requested.\n\nIf AllocationMode is not specified, the default mode is ExactCount. If the mode is ExactCount and count is not specified, the default count is one. Any other subrequests must specify this field.\n\nMore modes may get added in the future. Clients must refuse to handle requests with unknown modes.',
    }),
  ),
  capacity: Schema.optionalKey(
    IoK8sApiResourceV1CapacityRequirementsSchema.annotate({
      description:
        "capacity define resource requirements against each capacity.\n\nIf this field is unset and the device supports multiple allocations, the default value will be applied to each capacity according to requestPolicy. For the capacity that has no requestPolicy, default is the full capacity value.\n\nApplies to each device allocation. If Count > 1, the request fails if there aren't enough devices that meet the requirements. If AllocationMode is set to All, the request fails if there are devices that otherwise match the request, and have this capacity, with a value >= the requested amount, but which cannot be allocated to this request.",
    }),
  ),
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'count is used only when the count mode is "ExactCount". Must be greater than zero. If AllocationMode is ExactCount and this field is not specified, the default is one.',
      }),
  ),
  derivedAttributes: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceDerivedAttributeSchema).annotate({
      description:
        'derivedAttributes defines a set of virtual attributes computed via CEL expressions for each candidate device. These virtual attributes can be referenced in `.devices.constraints` to align and match different devices (e.g., co-allocating a GPU and a NIC on the same NUMA node) even if their drivers publish different attributes. Derived attributes are not available via `device.attributes` in the CEL environment when evaluating selector expressions.\n\nDerived attributes allow you to extract, transform, or normalize topology information (such as extracting a NUMA index from a complex topology string or renaming a vendor-specific attribute) into a common virtual attribute name at scheduling time. The scheduler then evaluates these virtual attributes exactly like static attributes when matching constraints.\n\nEvery derived attribute defined in this list must be referenced by at least one MatchAttribute or DistinctAttribute constraint in the `.devices.constraints` list.\n\nThe maximum number of derived attributes is 32.\n\nThis is an alpha field and requires enabling the DRADerivedAttributes feature gate.',
    }),
  ),
  deviceClassName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'deviceClassName references a specific DeviceClass, which can define additional configuration and selectors to be inherited by this subrequest.\n\nA class is required. Which classes are available depends on the cluster.\n\nAdministrators may use this to restrict which devices may get requested by only installing classes with selectors for permitted devices. If users are free to request anything without restrictions, then administrators can create an empty DeviceClass for users to reference.',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'name can be used to reference this subrequest in the list of constraints or the list of configurations for the claim. References must use the format <main request>/<subrequest>.\n\nMust be a DNS label.',
  }),
  selectors: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceSelectorSchema).annotate({
      description:
        'selectors define criteria which must be satisfied by a specific device in order for that device to be considered for this subrequest. All selectors must be satisfied for a device to be considered.',
    }),
  ),
  tolerations: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceTolerationSchema).annotate({
      description:
        "tolerations if specified, the request's tolerations.\n\nTolerations for NoSchedule are required to allocate a device which has a taint with that effect. The same applies to NoExecute.\n\nIn addition, should any of the allocated devices get tainted with NoExecute after allocation and that effect is not tolerated, then all pods consuming the ResourceClaim get deleted to evict them. The scheduler will not let new pods reserve the claim while it has these tainted devices. Once all pods are evicted, the claim will get deallocated.\n\nThe maximum number of tolerations is 16.\n\nThis is a beta field and requires enabling the DRADeviceTaints feature gate.",
    }),
  ),
}).annotate({
  description:
    "DeviceSubRequest describes a request for device provided in the claim.spec.devices.requests[].firstAvailable array. Each is typically a request for a single resource like a device, but can also ask for several identical devices.\n\nDeviceSubRequest is similar to ExactDeviceRequest, but doesn't expose the AdminAccess field as that one is only supported when requesting a specific device.",
})

export type IoK8sApiResourceV1DeviceSubRequest = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceSubRequestSchema
>

export const IoK8sApiResourceV1DeviceRequestSchema = Schema.Struct({
  exactly: Schema.optionalKey(
    IoK8sApiResourceV1ExactDeviceRequestSchema.annotate({
      description:
        'exactly specifies the details for a single request that must be met exactly for the request to be satisfied.\n\nOne of Exactly or FirstAvailable must be set.',
    }),
  ),
  firstAvailable: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceSubRequestSchema).annotate({
      description:
        'firstAvailable contains subrequests, of which exactly one will be selected by the scheduler. It tries to satisfy them in the order in which they are listed here. So if there are two entries in the list, the scheduler will only check the second one if it determines that the first one can not be used.\n\nDRA does not yet implement scoring, so the scheduler will select the first set of devices that satisfies all the requests in the claim. And if the requirements can be satisfied on more than one node, other scheduling features will determine which node is chosen. This means that the set of devices allocated to a claim might not be the optimal set available to the cluster. Scoring will be implemented later.',
    }),
  ),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'name can be used to reference this request in a pod.spec.containers[].resources.claims entry and in a constraint of the claim.\n\nReferences using the name in the DeviceRequest will uniquely identify a request when the Exactly field is set. When the FirstAvailable field is set, a reference to the name of the DeviceRequest will match whatever subrequest is chosen by the scheduler.\n\nMust be a DNS label.',
  }),
}).annotate({
  description:
    'DeviceRequest is a request for devices required for a claim. This is typically a request for a single resource like a device, but can also ask for several identical devices. With FirstAvailable it is also possible to provide a prioritized list of requests.',
})

export type IoK8sApiResourceV1DeviceRequest = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceRequestSchema
>

export const IoK8sApiResourceV1DeviceClaimSchema = Schema.Struct({
  config: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceClaimConfigurationSchema).annotate({
      description:
        'config holds configuration for multiple potential drivers which could satisfy requests in this claim. It is ignored while allocating the claim.',
    }),
  ),
  constraints: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceConstraintSchema).annotate({
      description:
        'constraints must be satisfied by the set of devices that get allocated for the claim.',
    }),
  ),
  requests: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceRequestSchema).annotate({
      description:
        'requests represent individual requests for distinct devices which must all be satisfied. If empty, nothing needs to be allocated.',
    }),
  ),
}).annotate({ description: 'DeviceClaim defines how to request devices with a ResourceClaim.' })

export type IoK8sApiResourceV1DeviceClaim = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceClaimSchema
>

export const IoK8sApimachineryPkgApisMetaV1FieldsV1Schema = Schema.Struct({}).annotate({
  description:
    "FieldsV1 stores a set of fields in a data structure like a Trie, in JSON format.\n\nEach key is either a '.' representing the field itself, and will always map to an empty set, or a string representing a sub-field or item. The string will follow one of these four formats: 'f:<name>', where <name> is the name of a field in a struct, or key in a map 'v:<value>', where <value> is the exact json formatted value of a list item 'i:<index>', where <index> is position of a item in a list 'k:<keys>', where <keys> is a map of  a list item's key fields to their unique values If a key maps to an empty Fields value, the field that key represents is part of the set.\n\nThe exact format is defined in sigs.k8s.io/structured-merge-diff",
})

export type IoK8sApimachineryPkgApisMetaV1FieldsV1 = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1FieldsV1Schema
>

export const IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the version of this resource that this field set applies to. The format is "group/version" just like the top-level APIVersion field. It is necessary to track the version of a field set because it cannot be automatically converted.',
    }),
  ),
  fieldsType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'FieldsType is the discriminator for the different fields format and version. There is currently only one possible value: "FieldsV1"',
    }),
  ),
  fieldsV1: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1FieldsV1Schema.annotate({
      description:
        'FieldsV1 holds the first JSON version format as described in the "FieldsV1" type.',
    }),
  ),
  manager: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Manager is an identifier of the workflow managing these fields.',
    }),
  ),
  operation: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Operation is the type of operation which lead to this ManagedFieldsEntry being created. The only valid values for this field are 'Apply' and 'Update'.",
    }),
  ),
  subresource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subresource is the name of the subresource used to update that object, or empty string if the object was updated through the main resource. The value of this field is used to distinguish between managers, even if they share the same name. For example, a status update will be distinct from a regular update using the same manager name. Note that the APIVersion field is not related to the Subresource field and it always corresponds to the version of the main resource.',
    }),
  ),
  time: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1TimeSchema.annotate({
      description:
        'Time is the timestamp of when the ManagedFields entry was added. The timestamp will also be updated if a field is added, the manager changes any of the owned fields value or removes a field. The timestamp does not update when a field is removed from the entry because another manager took it over.',
    }),
  ),
}).annotate({
  description:
    'ManagedFieldsEntry is a workflow-id, a FieldSet and the group version of the resource that the fieldset applies to.',
})

export type IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntry = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema
>

export const IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema = Schema.Struct({
  apiVersion: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'API version of the referent.',
  }),
  blockOwnerDeletion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, AND if the owner has the "foregroundDeletion" finalizer, then the owner cannot be deleted from the key-value store until this reference is removed. See https://kubernetes.io/docs/concepts/architecture/garbage-collection/#foreground-deletion for how the garbage collector interacts with this field and enforces the foreground deletion. Defaults to false. To set this field, a user needs "delete" permission of the owner, otherwise 422 (Unprocessable Entity) will be returned.',
    }),
  ),
  controller: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, this reference points to the managing controller.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Kind of the referent. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'Name of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
  }),
  uid: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'UID of the referent. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
  }),
}).annotate({
  description:
    'OwnerReference contains enough information to let you identify an owning object. An owning object must be in the same namespace as the dependent, or be cluster-scoped, so there is no namespace field.',
})

export type IoK8sApimachineryPkgApisMetaV1OwnerReference = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema
>

export const IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema = Schema.Struct({
  annotations: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Annotations is an unstructured key value map stored with a resource that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/annotations',
    }),
  ),
  creationTimestamp: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1TimeSchema.annotate({
      description:
        'CreationTimestamp is a timestamp representing the server time when this object was created. It is not guaranteed to be set in happens-before order across separate operations. Clients may not set this value. It is represented in RFC3339 form and is in UTC.\n\nPopulated by the system. Read-only. Null for lists. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
    }),
  ),
  deletionGracePeriodSeconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Number of seconds allowed for this object to gracefully terminate before it will be removed from the system. Only set when deletionTimestamp is also set. May only be shortened. Read-only.',
      }),
  ),
  deletionTimestamp: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1TimeSchema.annotate({
      description:
        'DeletionTimestamp is RFC 3339 date and time at which this resource will be deleted. This field is set by the server when a graceful deletion is requested by the user, and is not directly settable by a client. The resource is expected to be deleted (no longer visible from resource lists, and not reachable by name) after the time in this field, once the finalizers list is empty. As long as the finalizers list contains items, deletion is blocked. Once the deletionTimestamp is set, this value may not be unset or be set further into the future, although it may be shortened or the resource may be deleted prior to this time. For example, a user may request that a pod is deleted in 30 seconds. The Kubelet will react by sending a graceful termination signal to the containers in the pod. After that 30 seconds, the Kubelet will send a hard termination signal (SIGKILL) to the container and after cleanup, remove the pod from the API. In the presence of network partitions, this object may still exist after this timestamp, until an administrator or automated process can determine the resource is fully terminated. If not set, graceful deletion of the object has not been requested.\n\nPopulated by the system when a graceful deletion is requested. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#metadata',
    }),
  ),
  finalizers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Must be empty before the object is deleted from the registry. Each entry is an identifier for the responsible component that will remove the entry from the list. If the deletionTimestamp of the object is non-nil, entries in this list can only be removed. Finalizers may be processed and removed in any order.  Order is NOT enforced because it introduces significant risk of stuck finalizers. finalizers is a shared field, any actor with permission can reorder it. If the finalizer list is processed in order, then this can lead to a situation in which the component responsible for the first finalizer in the list is waiting for a signal (field value, external system, or other) produced by a component responsible for a finalizer later in the list, resulting in a deadlock. Without enforced ordering finalizers are free to order amongst themselves and are not vulnerable to ordering changes in the list.',
    }),
  ),
  generateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'GenerateName is an optional prefix, used by the server, to generate a unique name ONLY IF the Name field has not been provided. If this field is used, the name returned to the client will be different than the name passed. This value will also be combined with a unique suffix. The provided value has the same validation rules as the Name field, and may be truncated by the length of the suffix required to make the value unique on the server.\n\nIf this field is specified and the generated name exists, the server will return a 409.\n\nApplied only if Name is not specified. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#idempotency',
    }),
  ),
  generation: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'A sequence number representing a specific generation of the desired state. Populated by the system. Read-only.',
      }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Map of string keys and values that can be used to organize and categorize (scope and select) objects. May match selectors of replication controllers and services. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/labels',
    }),
  ),
  managedFields: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1ManagedFieldsEntrySchema).annotate({
      description:
        "ManagedFields maps workflow-id and version to the set of fields that are managed by that workflow. This is mostly for internal housekeeping, and users typically shouldn't need to set or understand this field. A workflow can be the user's name, a controller's name, or the name of a specific apply path like \"ci-cd\". The set of fields is always in the version that the workflow used when modifying the object.",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name must be unique within a namespace. Is required when creating resources, although some resources may allow a client to request the generation of an appropriate name automatically. Name is primarily intended for creation idempotence and configuration definition. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#names',
    }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Namespace defines the space within which each name must be unique. An empty namespace is equivalent to the "default" namespace, but "default" is the canonical representation. Not all objects are required to be scoped to a namespace - the value of this field for those objects will be empty.\n\nMust be a DNS_LABEL. Cannot be updated. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces',
    }),
  ),
  ownerReferences: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1OwnerReferenceSchema).annotate({
      description:
        'List of objects depended by this object. If ALL objects in the list have been deleted, this object will be garbage collected. If this object is managed by a controller, then an entry in this list will point to this controller, with the controller field set to true. There cannot be more than one managing controller.',
    }),
  ),
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque value that represents the internal version of this object that can be used by clients to determine when objects have changed. May be used for optimistic concurrency, change detection, and the watch operation on a resource or set of resources. Clients must treat these values as opaque and passed unmodified back to the server. They may only be valid for a particular resource or set of resources.\n\nPopulated by the system. Read-only. Value must be treated as opaque by clients and . More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UID is the unique in time and space value for this object. It is typically generated by the server on successful creation of a resource and is not allowed to change on PUT operations.\n\nPopulated by the system. Read-only. More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
    }),
  ),
}).annotate({
  description:
    'ObjectMeta is metadata that all persisted resources must have, which includes all objects users must create.',
})

export type IoK8sApimachineryPkgApisMetaV1ObjectMeta = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema
>

export const IoK8sApiResourceV1DeviceClassConfigurationSchema = Schema.Struct({
  opaque: Schema.optionalKey(
    IoK8sApiResourceV1OpaqueDeviceConfigurationSchema.annotate({
      description: 'opaque provides driver-specific configuration parameters.',
    }),
  ),
}).annotate({ description: 'DeviceClassConfiguration is used in DeviceClass.' })

export type IoK8sApiResourceV1DeviceClassConfiguration = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceClassConfigurationSchema
>

export const IoK8sApiResourceV1ExtendedResourceRequestSchema = Schema.Struct({
  capacity: Schema.optionalKey(
    IoK8sApiResourceV1CapacityRequirementsSchema.annotate({
      description:
        'capacity defines the fixed capacity amounts that the scheduler requests on every ResourceClaim it synthesizes to satisfy the extended resource of this class.\n\nThe value is copied, unmodified, onto the capacity of each device request synthesized for this class, so it has the same semantics as DeviceRequest.capacity: it applies to each device allocation. A pod requesting more than one device through the extended resource gets that capacity once per device, not once per pod.\n\nThe devices selected by this class must advertise the referenced capacities. Otherwise the extended resource requests cannot be satisfied, the same way as with a selector that matches no devices.',
    }),
  ),
}).annotate({
  description:
    'ExtendedResourceRequest defines fields which the scheduler copies onto the device request it synthesizes for an extended resource.',
})

export type IoK8sApiResourceV1ExtendedResourceRequest = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ExtendedResourceRequestSchema
>

export const IoK8sApiResourceV1DeviceClassSpecSchema = Schema.Struct({
  config: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceClassConfigurationSchema).annotate({
      description:
        'config defines configuration parameters that apply to each device that is claimed via this class. Some classses may potentially be satisfied by multiple drivers, so each instance of a vendor configuration applies to exactly one driver.\n\nThey are passed to the driver, but are not considered while allocating the claim.',
    }),
  ),
  extendedResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "extendedResourceName is the extended resource name for the devices of this class. The devices of this class can be used to satisfy a pod's extended resource requests. It has the same format as the name of a pod's extended resource. It should be unique among all the device classes in a cluster. If two device classes have the same name, then the class created later is picked to satisfy a pod's extended resource requests. If two classes are created at the same time, then the name of the class lexicographically sorted first is picked.",
    }),
  ),
  extendedResourceRequest: Schema.optionalKey(
    IoK8sApiResourceV1ExtendedResourceRequestSchema.annotate({
      description:
        'extendedResourceRequest defines how the scheduler populates the device request of each ResourceClaim it synthesizes to satisfy the extended resource of this class.\n\nThis is an alpha field and requires enabling the DRAExtendedResourceCapacity feature gate, which depends on DRAConsumableCapacity.',
    }),
  ),
  selectors: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceSelectorSchema).annotate({
      description:
        'selectors is the list of device selectors. Each selector must be satisfied by a device which is claimed via this class.',
    }),
  ),
}).annotate({
  description:
    'DeviceClassSpec is used in a [DeviceClass] to define what can be allocated and how to configure it.',
})

export type IoK8sApiResourceV1DeviceClassSpec = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceClassSpecSchema
>

export const IoK8sApiResourceV1DeviceClassSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "metadata is the standard object's metadata." }),
  spec: IoK8sApiResourceV1DeviceClassSpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec defines what can be allocated and how to configure it.\n\nThis is mutable. Consumers have to be prepared for classes changing at any time, either because they get updated or replaced. Claim allocations are done once based on whatever was set in classes at the time of allocation.\n\nChanging the spec automatically increments the metadata.generation number.',
  }),
}).annotate({
  description:
    'DeviceClass is a vendor- or admin-provided resource that contains device configuration and selectors. It can be referenced in the device requests of a claim to apply these presets. Cluster scoped.',
})

export type IoK8sApiResourceV1DeviceClass = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceClassSchema
>

export const IoK8sApimachineryPkgApisMetaV1ShardInfoSchema = Schema.Struct({
  selector: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'selector is the shard selector string from the request, echoed back so clients can verify which shard they received and merge responses from multiple shards.',
  }),
}).annotate({
  description:
    'ShardInfo describes the shard selector that was applied to produce a list response. Its presence on a list response indicates the list is a filtered subset.',
})

export type IoK8sApimachineryPkgApisMetaV1ShardInfo = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1ShardInfoSchema
>

export const IoK8sApimachineryPkgApisMetaV1ListMetaSchema = Schema.Struct({
  continue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'continue may be set if the user set a limit on the number of items returned, and indicates that the server has more data available. The value is opaque and may be used to issue another request to the endpoint that served this list to retrieve the next set of available objects. Continuing a consistent list may not be possible if the server configuration has changed or more than a few minutes have passed. The resourceVersion field returned when using this continue value will be identical to the value in the first response, unless you have received this token from an error message.',
    }),
  ),
  remainingItemCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'remainingItemCount is the number of subsequent items in the list which are not included in this list response. If the list request contained label or field selectors, then the number of remaining items is unknown and the field will be left unset and omitted during serialization. If the list is complete (either because it is not chunking or because this is the last chunk), then there are no more remaining items and this field will be left unset and omitted during serialization. Servers older than v1.15 do not set this field. The intended use of the remainingItemCount is *estimating* the size of a collection. Clients should not rely on the remainingItemCount to be set or to be exact.',
      }),
  ),
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "String that identifies the server's internal version of this object that can be used by clients to determine when objects have changed. Value must be treated as opaque by clients and passed unmodified back to the server. Populated by the system. Read-only. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#concurrency-control-and-consistency",
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Deprecated: selfLink is a legacy read-only field that is no longer populated by the system.',
    }),
  ),
  shardInfo: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1ShardInfoSchema.annotate({
      description:
        'shardInfo is set when the list is a filtered subset of the full collection, as selected by a shard selector on the request. It echoes back the selector so clients can verify which shard they received and merge sharded responses. Clients should not cache sharded list responses as a full representation of the collection.\n\nThis is a beta field and is enabled by default via the ShardedListAndWatch feature gate.',
    }),
  ),
}).annotate({
  description:
    'ListMeta describes metadata that synthetic resources must have, including lists and various status objects. A resource may have only one of {ObjectMeta, ListMeta}.',
})

export type IoK8sApimachineryPkgApisMetaV1ListMeta = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1ListMetaSchema
>

export const IoK8sApiResourceV1DeviceClassListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiResourceV1DeviceClassSchema).annotate({
    description: 'Items is the list of resource classes.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'Standard list metadata' }),
}).annotate({ description: 'DeviceClassList is a collection of classes.' })

export type IoK8sApiResourceV1DeviceClassList = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceClassListSchema
>

export const IoK8sApiResourceV1DeviceTaintSelectorSchema = Schema.Struct({
  all: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'all explicitly selects every device from every driver in the cluster when set to true. It must not be combined with driver, pool, or device: those must all be unset when all is true.\n\nLeaving driver, pool, and device all unset also selects every device, for historical reasons, but doing so without setting all is deprecated and may be rejected in a future release. Set all explicitly instead.',
    }),
  ),
  device: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'device represents the name of the device. If device is set, only devices with that name are selected. This field corresponds to slice.spec.devices[].name.\n\nSetting also driver and pool may be required to avoid ambiguity, but is not required.',
    }),
  ),
  driver: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'driver is the driver name. If driver is set, only devices from that driver are selected. This fields corresponds to slice.spec.driver.',
    }),
  ),
  pool: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'pool is the pool name. If pool is set, only devices in that pool are selected.\n\nAlso setting the driver name may be useful to avoid ambiguity when different drivers use the same pool name, but this is not required because selecting pools from different drivers may also be useful, for example when drivers with node-local devices use the node name as their pool name.',
    }),
  ),
}).annotate({
  description:
    'DeviceTaintSelector defines which device(s) a DeviceTaintRule applies to. The empty selector matches all devices. Without a selector, no devices are matched.',
})

export type IoK8sApiResourceV1DeviceTaintSelector = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceTaintSelectorSchema
>

export const IoK8sApiResourceV1DeviceTaintRuleSpecSchema = Schema.Struct({
  deviceSelector: Schema.optionalKey(
    IoK8sApiResourceV1DeviceTaintSelectorSchema.annotate({
      description:
        'deviceSelector defines which device(s) the taint is applied to. All selector criteria must be satisfied for a device to match. The empty selector matches all devices. Without a selector, no devices are matches.',
    }),
  ),
  taint: IoK8sApiResourceV1DeviceTaintSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'taint is the taint that gets applied to matching devices.' }),
}).annotate({ description: 'DeviceTaintRuleSpec specifies the selector and one taint.' })

export type IoK8sApiResourceV1DeviceTaintRuleSpec = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceTaintRuleSpecSchema
>

export const IoK8sApiResourceV1DeviceTaintRuleStatusSchema = Schema.Struct({
  conditions: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1ConditionSchema).annotate({
      description:
        "conditions provide information about the state of the DeviceTaintRule and the cluster at some point in time, in a machine-readable and human-readable format.\n\nThe following condition is currently defined as part of this API, more may get added: - Type: EvictionInProgress - Status: True if there are currently pods which need to be evicted, False otherwise\n  (includes the effects which don't cause eviction).\n- Reason: not specified, may change - Message: includes information about number of pending pods and already evicted pods\n  in a human-readable format, updated periodically, may change\n\nFor `effect: None`, the condition above gets set once for each change to the spec, with the message containing information about what would happen if the effect was `NoExecute`. This feedback can be used to decide whether changing the effect to `NoExecute` will work as intended. It only gets set once to avoid having to constantly update the status.\n\nMust have 8 or fewer entries.",
    }),
  ),
}).annotate({
  description: 'DeviceTaintRuleStatus provides information about an on-going pod eviction.',
})

export type IoK8sApiResourceV1DeviceTaintRuleStatus = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceTaintRuleStatusSchema
>

export const IoK8sApiResourceV1DeviceTaintRuleSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "metadata is the standard object's metadata." }),
  spec: IoK8sApiResourceV1DeviceTaintRuleSpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec specifies the selector and one taint.\n\nChanging the spec automatically increments the metadata.generation number.',
  }),
  status: IoK8sApiResourceV1DeviceTaintRuleStatusSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'status provides information about what was requested in the spec.' }),
}).annotate({
  description:
    'DeviceTaintRule adds one taint to all devices which match the selector. This has the same effect as if the taint was specified directly in the ResourceSlice by the DRA driver.',
})

export type IoK8sApiResourceV1DeviceTaintRule = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceTaintRuleSchema
>

export const IoK8sApiResourceV1DeviceTaintRuleListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiResourceV1DeviceTaintRuleSchema).annotate({
    description: 'Items is the list of DeviceTaintRules.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'Standard list metadata' }),
}).annotate({ description: 'DeviceTaintRuleList is a collection of DeviceTaintRules.' })

export type IoK8sApiResourceV1DeviceTaintRuleList = Schema.Schema.Type<
  typeof IoK8sApiResourceV1DeviceTaintRuleListSchema
>

export const IoK8sApiResourceV1ResourceClaimSpecSchema = Schema.Struct({
  devices: IoK8sApiResourceV1DeviceClaimSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'devices defines how to request devices.' }),
}).annotate({
  description:
    'ResourceClaimSpec defines what is being requested in a ResourceClaim and how to configure it.',
})

export type IoK8sApiResourceV1ResourceClaimSpec = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceClaimSpecSchema
>

export const IoK8sApiResourceV1ResourceClaimConsumerReferenceSchema = Schema.Struct({
  apiGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'apiGroup is the group for the resource being referenced. It is empty for the core API. This matches the group in the APIVersion that is used when creating the resources.',
    }),
  ),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'name is the name of resource being referenced.',
  }),
  resource: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'resource is the type of resource being referenced, for example "pods".',
  }),
  uid: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'uid identifies exactly one incarnation of the resource.',
  }),
}).annotate({
  description:
    'ResourceClaimConsumerReference contains enough information to let you locate the consumer of a ResourceClaim. The user must be a resource in the same namespace as the ResourceClaim.',
})

export type IoK8sApiResourceV1ResourceClaimConsumerReference = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceClaimConsumerReferenceSchema
>

export const IoK8sApiResourceV1ResourceClaimStatusSchema = Schema.Struct({
  allocation: Schema.optionalKey(
    IoK8sApiResourceV1AllocationResultSchema.annotate({
      description: 'allocation is set once the claim has been allocated successfully.',
    }),
  ),
  devices: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1AllocatedDeviceStatusSchema).annotate({
      description:
        'devices contains the status of each device allocated for this claim, as reported by the driver. This can include driver-specific information. Entries are owned by their respective drivers.',
    }),
  ),
  reservedFor: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1ResourceClaimConsumerReferenceSchema).annotate({
      description:
        'reservedFor indicates which entities are currently allowed to use the claim. A Pod which references a ResourceClaim which is not reserved for that Pod will not be started. A claim that is in use or might be in use because it has been reserved must not get deallocated.\n\nIn a cluster with multiple scheduler instances, two pods might get scheduled concurrently by different schedulers. When they reference the same ResourceClaim which already has reached its maximum number of consumers, only one pod can be scheduled.\n\nBoth schedulers try to add their pod to the claim.status.reservedFor field, but only the update that reaches the API server first gets stored. The other one fails with an error and the scheduler which issued it knows that it must put the pod back into the queue, waiting for the ResourceClaim to become usable again.\n\nThere can be at most 256 such reservations. This may get increased in the future, but not reduced.',
    }),
  ),
}).annotate({
  description:
    'ResourceClaimStatus tracks whether the resource has been allocated and what the result of that was.',
})

export type IoK8sApiResourceV1ResourceClaimStatus = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceClaimStatusSchema
>

export const IoK8sApiResourceV1ResourceClaimSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'metadata is the standard object metadata.' }),
  spec: IoK8sApiResourceV1ResourceClaimSpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec describes what is being requested and how to configure it. The spec is immutable.',
  }),
  status: IoK8sApiResourceV1ResourceClaimStatusSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description: 'status describes whether the claim is ready to use and what has been allocated.',
  }),
}).annotate({
  description:
    'ResourceClaim describes a request for access to resources in the cluster, for use by workloads. For example, if a workload needs an accelerator device with specific properties, this is how that request is expressed. The status stanza tracks whether this claim has been satisfied and what specific resources have been allocated.',
})

export type IoK8sApiResourceV1ResourceClaim = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceClaimSchema
>

export const IoK8sApiResourceV1ResourceClaimListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiResourceV1ResourceClaimSchema).annotate({
    description: 'Items is the list of resource claims.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'Standard list metadata' }),
}).annotate({ description: 'ResourceClaimList is a collection of claims.' })

export type IoK8sApiResourceV1ResourceClaimList = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceClaimListSchema
>

export const IoK8sApiResourceV1ResourceClaimTemplateSpecSchema = Schema.Struct({
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'metadata may contain labels and annotations that will be copied into the ResourceClaim when creating it. No other fields are allowed and will be rejected during validation.',
  }),
  spec: IoK8sApiResourceV1ResourceClaimSpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec for the ResourceClaim. The entire content is copied unchanged into the ResourceClaim that gets created from this template. The same fields as in a ResourceClaim are also valid here.',
  }),
}).annotate({
  description: 'ResourceClaimTemplateSpec contains the metadata and fields for a ResourceClaim.',
})

export type IoK8sApiResourceV1ResourceClaimTemplateSpec = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceClaimTemplateSpecSchema
>

export const IoK8sApiResourceV1ResourceClaimTemplateSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "metadata is the standard object's metadata." }),
  spec: IoK8sApiResourceV1ResourceClaimTemplateSpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec describes the ResourceClaim that is to be generated.\n\nThis field is immutable. A ResourceClaim will get created by the control plane for a Pod when needed and then not get updated anymore.',
  }),
}).annotate({ description: 'ResourceClaimTemplate is used to produce ResourceClaim objects.' })

export type IoK8sApiResourceV1ResourceClaimTemplate = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceClaimTemplateSchema
>

export const IoK8sApiResourceV1ResourceClaimTemplateListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiResourceV1ResourceClaimTemplateSchema).annotate({
    description: 'Items is the list of resource claim templates.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'Standard list metadata' }),
}).annotate({ description: 'ResourceClaimTemplateList is a collection of claim templates.' })

export type IoK8sApiResourceV1ResourceClaimTemplateList = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceClaimTemplateListSchema
>

export const IoK8sApiResourceV1ResourcePoolSchema = Schema.Struct({
  generation: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'generation tracks the change in a pool over time. Whenever a driver changes something about one or more of the resources in a pool, it must change the generation in all ResourceSlices which are part of that pool. Consumers of ResourceSlices should only consider resources from the pool with the highest generation number. The generation may be reset by drivers, which should be fine for consumers, assuming that all ResourceSlices in a pool are updated to match or deleted.\n\nCombined with ResourceSliceCount, this mechanism enables consumers to detect pools which are comprised of multiple ResourceSlices and are in an incomplete state.',
    }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'name is used to identify the pool. For node-local devices, this is often the node name, but this is not required. A field selector can be used to list only ResourceSlice objects belonging to a certain pool.\n\nIt must not be longer than 253 characters and must consist of one or more DNS sub-domains separated by slashes. This field is immutable.',
  }),
  resourceSliceCount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'resourceSliceCount is the total number of ResourceSlices in the pool at this generation number. Must be greater than zero.\n\nConsumers can use this to check whether they have seen all ResourceSlices belonging to the same pool.',
    }),
}).annotate({ description: 'ResourcePool describes the pool that ResourceSlices belong to.' })

export type IoK8sApiResourceV1ResourcePool = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourcePoolSchema
>

export const IoK8sApiResourceV1ResourceSliceSpecSchema = Schema.Struct({
  allNodes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'allNodes indicates that all nodes have access to the resources in the pool.\n\nExactly one of NodeName, NodeSelector, AllNodes, and PerDeviceNodeSelection must be set.',
    }),
  ),
  devices: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1DeviceSchema).annotate({
      description:
        'devices lists some or all of the devices in this pool.\n\nMust not have more than 128 entries. If any device uses taints or consumes counters the limit is 64.\n\nOnly one of Devices and SharedCounters can be set in a ResourceSlice.',
    }),
  ),
  driver: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'driver identifies the DRA driver providing the capacity information. A field selector can be used to list only ResourceSlice objects with a certain driver name.\n\nMust be a DNS subdomain and should end with a DNS domain owned by the vendor of the driver. It should use only lower case characters. This field is immutable.',
  }),
  nodeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'nodeName identifies the node which provides the resources in this pool. A field selector can be used to list only ResourceSlice objects belonging to a certain node.\n\nThis field can be used to limit access from nodes to ResourceSlices with the same node name. It also indicates to autoscalers that adding new nodes of the same type as some old node might also make new resources available.\n\nExactly one of NodeName, NodeSelector, AllNodes, and PerDeviceNodeSelection must be set. This field is immutable.',
    }),
  ),
  nodeSelector: Schema.optionalKey(
    IoK8sApiCoreV1NodeSelectorSchema.annotate({
      description:
        'nodeSelector defines which nodes have access to the resources in the pool, when that pool is not limited to a single node.\n\nMust use exactly one term.\n\nExactly one of NodeName, NodeSelector, AllNodes, and PerDeviceNodeSelection must be set.',
    }),
  ),
  partitionTypeAttribute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'partitionTypeAttribute names a string device attribute (by fully qualified name, e.g. "gpu.example.com/profile") whose value labels each device with its partition type, such as "Full" or "Half" for a MIG-style GPU.\n\nWhen set, every partitionable device in the slice must carry the attribute and devices sharing a value must share the same ConsumesCounters cost.',
    }),
  ),
  perDeviceNodeSelection: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'perDeviceNodeSelection defines whether the access from nodes to resources in the pool is set on the ResourceSlice level or on each device. If it is set to true, every device defined the ResourceSlice must specify this individually.\n\nExactly one of NodeName, NodeSelector, AllNodes, and PerDeviceNodeSelection must be set.',
    }),
  ),
  pool: IoK8sApiResourceV1ResourcePoolSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'pool describes the pool that this ResourceSlice belongs to.' }),
  sharedCounters: Schema.optionalKey(
    Schema.Array(IoK8sApiResourceV1CounterSetSchema).annotate({
      description:
        'sharedCounters defines a list of counter sets, each of which has a name and a list of counters available.\n\nThe names of the counter sets must be unique in the ResourcePool.\n\nOnly one of Devices and SharedCounters can be set in a ResourceSlice.\n\nThe maximum number of counter sets is 8.',
    }),
  ),
  skipNodeOperations: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'skipNodeOperations lists node-local resource operations (gRPC calls) that will be skipped for the devices in this slice when determining whether operations are necessary on the node. If all allocated devices for a driver in a claim skip an operation, that gRPC call will be skipped. Valid values are:\n\n- "NodePrepareResources": NodePrepareResources gRPC calls are skipped. This\n  value cannot be specified unless "NodeUnprepareResources" is also listed\n  (or "*" is specified).\n- "NodeUnprepareResources": NodeUnprepareResources gRPC calls are skipped. - "*": All node-local resource operations are skipped.\n\nOther values may be added in the future. The kubelet must ignore unknown values.',
    }),
  ),
}).annotate({
  description:
    'ResourceSliceSpec contains the information published by the driver in one ResourceSlice.',
})

export type IoK8sApiResourceV1ResourceSliceSpec = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceSliceSpecSchema
>

export const IoK8sApiResourceV1ResourceSliceSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ObjectMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: "metadata is the standard object's metadata." }),
  spec: IoK8sApiResourceV1ResourceSliceSpecSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'spec contains the information published by the driver.\n\nChanging the spec automatically increments the metadata.generation number.',
  }),
}).annotate({
  description:
    'ResourceSlice represents one or more resources in a pool of similar resources, managed by a common driver. A pool may span more than one ResourceSlice, and exactly how many ResourceSlices comprise a pool is determined by the driver.\n\nAt the moment, the only supported resources are devices with attributes and capacities. Each device in a given pool, regardless of how many ResourceSlices, must have a unique name. The ResourceSlice in which a device gets published may change over time. The unique identifier for a device is the tuple <driver name>, <pool name>, <device name>.\n\nWhenever a driver needs to update a pool, it increments the pool.Spec.Pool.Generation number and updates all ResourceSlices with that new number and new resource definitions. A consumer must only use ResourceSlices with the highest generation number and ignore all others.\n\nWhen allocating all resources in a pool matching certain criteria or when looking for the best solution among several different alternatives, a consumer should check the number of ResourceSlices in a pool (included in each ResourceSlice) to determine whether its view of a pool is complete and if not, should wait until the driver has completed updating the pool.\n\nFor resources that are not local to a node, the node name is not set. Instead, the driver may use a node selector to specify where the devices are available.',
})

export type IoK8sApiResourceV1ResourceSlice = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceSliceSchema
>

export const IoK8sApiResourceV1ResourceSliceListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  items: Schema.Array(IoK8sApiResourceV1ResourceSliceSchema).annotate({
    description: 'Items is the list of resource ResourceSlices.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({ description: 'Standard list metadata' }),
}).annotate({ description: 'ResourceSliceList is a collection of ResourceSlices.' })

export type IoK8sApiResourceV1ResourceSliceList = Schema.Schema.Type<
  typeof IoK8sApiResourceV1ResourceSliceListSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "categories is a list of the grouped resources this resource belongs to (e.g. 'all')",
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'group is the preferred group of the resource.  Empty implies the group of the containing resource list. For subresources, this may have a different value, for example: Scale".',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: "kind is the kind for the resource (e.g. 'Foo' is the kind for a resource 'foo')",
  }),
  name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'name is the plural name of the resource.',
  }),
  namespaced: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'namespaced indicates if a resource is namespaced or not.',
  }),
  shortNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'shortNames is a list of suggested short names of the resource.',
    }),
  ),
  singularName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'singularName is the singular name of the resource.  This allows clients to handle plural and singular opaquely. The singularName is more correct for reporting status on a single item and both singular and plural are allowed from the kubectl CLI interface.',
  }),
  storageVersionHash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hash value of the storage version, the version this resource is converted to when written to the data store. Value must be treated as opaque by clients. Only equality comparison on the value is valid. This is an alpha feature and may change or be removed in the future. The field is populated by the apiserver only if the StorageVersionHash feature gate is enabled. This field will remain optional even if it graduates.',
    }),
  ),
  verbs: Schema.Array(Schema.String).annotate({
    description:
      'verbs is a list of supported kube verbs (this includes get, list, watch, create, update, patch, delete, deletecollection, and proxy)',
  }),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'version is the preferred version of the resource.  Empty implies the version of the containing resource list For subresources, this may have a different value, for example: v1 (while inside a v1beta1 version of the core resource\'s group)".',
    }),
  ),
}).annotate({
  description: 'APIResource specifies the name of a resource and whether it is namespaced.',
})

export type IoK8sApimachineryPkgApisMetaV1APIResource = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceSchema
>

export const IoK8sApimachineryPkgApisMetaV1APIResourceListSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  groupVersion: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'groupVersion is the group and version this APIResourceList is for.',
  }),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  resources: Schema.Array(IoK8sApimachineryPkgApisMetaV1APIResourceSchema).annotate({
    description: 'resources contains the name of the resources and if they are namespaced.',
  }),
}).annotate({
  description:
    'APIResourceList is a list of APIResource, it is used to expose the name of the resources supported in a specific group and version, and if the resource is namespaced.',
})

export type IoK8sApimachineryPkgApisMetaV1APIResourceList = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1APIResourceListSchema
>

export const IoK8sApimachineryPkgApisMetaV1PreconditionsSchema = Schema.Struct({
  resourceVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies the target ResourceVersion' }),
  ),
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'Specifies the target UID.' })),
}).annotate({
  description:
    'Preconditions must be fulfilled before an operation (update, delete, etc.) is carried out.',
})

export type IoK8sApimachineryPkgApisMetaV1Preconditions = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1PreconditionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  dryRun: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'When present, indicates that modifications should not be persisted. An invalid or unrecognized dryRun directive will result in an error response and no further processing of the request. Valid values are: - All: all dry run stages will be processed',
    }),
  ),
  gracePeriodSeconds: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The duration in seconds before the object should be deleted. Value must be non-negative integer. The value zero indicates delete immediately. If this value is nil, the default grace period for the specified type will be used. Defaults to a per object value if not specified. zero means delete immediately.',
      }),
  ),
  ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'if set to true, it will trigger an unsafe deletion of the resource in case the normal deletion flow fails with a corrupt object error. A resource is considered corrupt if it can not be retrieved from the underlying storage successfully because of a) its data can not be transformed e.g. decryption failure, or b) it fails to decode into an object. NOTE: unsafe deletion ignores finalizer constraints, skips precondition checks, and removes the object from the storage. WARNING: This may potentially break the cluster if the workload associated with the resource being unsafe-deleted relies on normal deletion flow. Use only if you REALLY know what you are doing. The default value is false, and the user must opt in to enable it',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  orphanDependents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Deprecated: please use the PropagationPolicy, this field will be deprecated in 1.7. Should the dependent objects be orphaned. If true/false, the "orphan" finalizer will be added to/removed from the object\'s finalizers list. Either this field or PropagationPolicy may be set, but not both.',
    }),
  ),
  preconditions: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1PreconditionsSchema.annotate({
      description:
        'Must be fulfilled before a deletion is carried out. If not possible, a 409 Conflict status will be returned.',
    }),
  ),
  propagationPolicy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Whether and how garbage collection will be performed. Either this field or OrphanDependents may be set, but not both. The default policy is decided by the existing finalizer set in the metadata.finalizers and the resource-specific default policy. Acceptable values are: 'Orphan' - orphan the dependents; 'Background' - allow the garbage collector to delete the dependents in the background; 'Foreground' - a cascading policy that deletes all dependents in the foreground.",
    }),
  ),
}).annotate({ description: 'DeleteOptions may be provided when deleting an API object.' })

export type IoK8sApimachineryPkgApisMetaV1DeleteOptions = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1DeleteOptionsSchema
>

export const IoK8sApimachineryPkgApisMetaV1PatchSchema = Schema.Struct({}).annotate({
  description:
    'Patch is provided to give a concrete name and type to the Kubernetes PATCH request body.',
})

export type IoK8sApimachineryPkgApisMetaV1Patch = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1PatchSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusCauseSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The field of the resource that has caused this error, as named by its JSON serialization. May include dot and postfix notation for nested attributes. Arrays are zero-indexed.  Fields may appear more than once in an array of causes due to fields having multiple errors. Optional.\n\nExamples:\n  "name" - the field "name" on the current resource\n  "items[0].name" - the field "name" on the first array entry in "items"',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-readable description of the cause of the error.  This field may be presented as-is to a reader.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A machine-readable description of the cause of the error. If this value is empty there is no information available.',
    }),
  ),
}).annotate({
  description:
    'StatusCause provides more information about an api.Status failure, including cases when multiple errors are encountered.',
})

export type IoK8sApimachineryPkgApisMetaV1StatusCause = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1StatusCauseSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema = Schema.Struct({
  causes: Schema.optionalKey(
    Schema.Array(IoK8sApimachineryPkgApisMetaV1StatusCauseSchema).annotate({
      description:
        'The Causes array includes more details associated with the StatusReason failure. Not all StatusReasons may provide detailed causes.',
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The group attribute of the resource associated with the status StatusReason.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The kind attribute of the resource associated with the status StatusReason. On some operations may differ from the requested resource Kind. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name attribute of the resource associated with the status StatusReason (when there is a single name which can be described).',
    }),
  ),
  retryAfterSeconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'If specified, the time in seconds before the operation should be retried. Some errors may indicate the client must take an alternate action - for those errors this field may indicate how long to wait before taking the alternate action.',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UID of the resource. (when there is a single resource which can be described). More info: https://kubernetes.io/docs/concepts/overview/working-with-objects/names#uids',
    }),
  ),
}).annotate({
  description:
    'StatusDetails is a set of additional properties that MAY be set by the server to provide additional information about a response. The Reason field of a Status object defines what attributes will be set. Clients must ignore fields that do not match the defined type of each attribute, and should assume that any attribute may be empty, invalid, or under defined.',
})

export type IoK8sApimachineryPkgApisMetaV1StatusDetails = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema
>

export const IoK8sApimachineryPkgApisMetaV1StatusSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'APIVersion defines the versioned schema of this representation of an object. Servers should convert recognized schemas to the latest internal value, and may reject unrecognized values. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#resources',
    }),
  ),
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Suggested HTTP return code for this status, 0 if not set.',
    }),
  ),
  details: Schema.optionalKey(
    IoK8sApimachineryPkgApisMetaV1StatusDetailsSchema.annotate({
      description:
        'Extended data associated with the reason.  Each reason may define its own extended details. This field is optional and the data returned is not guaranteed to conform to any schema except that defined by the reason type.',
    }),
  ),
  kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kind is a string value representing the REST resource this object represents. Servers may infer this from the endpoint the client submits requests to. Cannot be updated. In CamelCase. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable description of the status of this operation.',
    }),
  ),
  metadata: IoK8sApimachineryPkgApisMetaV1ListMetaSchema.pipe(
    Schema.withDecodingDefault(Effect.succeed({})),
  ).annotate({
    description:
      'Standard list metadata. More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#types-kinds',
  }),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A machine-readable description of why this operation is in the "Failure" status. If this value is empty there is no information available. A Reason clarifies an HTTP status code but does not override it.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of the operation. One of: "Success" or "Failure". More info: https://git.k8s.io/community/contributors/devel/sig-architecture/api-conventions.md#spec-and-status',
    }),
  ),
}).annotate({ description: "Status is a return value for calls that don't return other objects." })

export type IoK8sApimachineryPkgApisMetaV1Status = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1StatusSchema
>

export const IoK8sApimachineryPkgApisMetaV1WatchEventSchema = Schema.Struct({
  object: IoK8sApimachineryPkgRuntimeRawExtensionSchema.annotate({
    description:
      'Object is:\n * If Type is Added or Modified: the new state of the object.\n * If Type is Deleted: the state of the object immediately before deletion.\n * If Type is Error: *Status is recommended; other types may make sense\n   depending on context.',
  }),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
}).annotate({ description: 'Event represents a single event to a watched resource.' })

export type IoK8sApimachineryPkgApisMetaV1WatchEvent = Schema.Schema.Type<
  typeof IoK8sApimachineryPkgApisMetaV1WatchEventSchema
>

export const BearerTokenSecurityScheme = {
  description: 'Bearer Token authentication',
  in: 'header',
  name: 'authorization',
  type: 'apiKey',
}

export const getApisResourceK8sIoV1IndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
})

export const getApisResourceK8sIoV1DeviceclassesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceClassListSchema),
})

export const postApisResourceK8sIoV1DeviceclassesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema),
})

export const deleteApisResourceK8sIoV1DeviceclassesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      continue: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      orphanDependents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      propagationPolicy: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const getApisResourceK8sIoV1DeviceclassesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema),
})

export const putApisResourceK8sIoV1DeviceclassesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema),
})

export const deleteApisResourceK8sIoV1DeviceclassesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      orphanDependents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      propagationPolicy: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema),
})

export const patchApisResourceK8sIoV1DeviceclassesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema),
})

export const getApisResourceK8sIoV1DevicetaintrulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleListSchema),
})

export const postApisResourceK8sIoV1DevicetaintrulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema),
})

export const deleteApisResourceK8sIoV1DevicetaintrulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      continue: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      orphanDependents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      propagationPolicy: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const getApisResourceK8sIoV1DevicetaintrulesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema),
})

export const putApisResourceK8sIoV1DevicetaintrulesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema),
})

export const deleteApisResourceK8sIoV1DevicetaintrulesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      orphanDependents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      propagationPolicy: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const patchApisResourceK8sIoV1DevicetaintrulesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema),
})

export const getApisResourceK8sIoV1DevicetaintrulesNameStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema),
})

export const putApisResourceK8sIoV1DevicetaintrulesNameStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema),
})

export const patchApisResourceK8sIoV1DevicetaintrulesNameStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema),
})

export const getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema),
})

export const postApisResourceK8sIoV1NamespacesNamespaceResourceclaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema),
})

export const deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      continue: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      orphanDependents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      propagationPolicy: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema),
})

export const putApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema),
})

export const deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      orphanDependents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      propagationPolicy: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema),
})

export const patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, namespace: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema),
})

export const getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema),
  })

export const putApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        fieldManager: Schema.optionalKey(Schema.String),
        fieldValidation: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema),
  })

export const patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        fieldManager: Schema.optionalKey(Schema.String),
        fieldValidation: Schema.optionalKey(Schema.String),
        force: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
    response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema),
  })

export const getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        allowWatchBookmarks: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        continue: Schema.optionalKey(Schema.String),
        fieldSelector: Schema.optionalKey(Schema.String),
        labelSelector: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        resourceVersion: Schema.optionalKey(Schema.String),
        resourceVersionMatch: Schema.optionalKey(Schema.String),
        sendInitialEvents: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        shardSelector: Schema.optionalKey(Schema.String),
        timeoutSeconds: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        watch: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
  },
)

export const postApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        fieldManager: Schema.optionalKey(Schema.String),
        fieldValidation: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema),
  })

export const deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        continue: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        fieldSelector: Schema.optionalKey(Schema.String),
        gracePeriodSeconds: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        labelSelector: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        orphanDependents: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        propagationPolicy: Schema.optionalKey(Schema.String),
        resourceVersion: Schema.optionalKey(Schema.String),
        resourceVersionMatch: Schema.optionalKey(Schema.String),
        sendInitialEvents: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        shardSelector: Schema.optionalKey(Schema.String),
        timeoutSeconds: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
  })

export const getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema),
  })

export const putApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        fieldManager: Schema.optionalKey(Schema.String),
        fieldValidation: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema),
  })

export const deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        gracePeriodSeconds: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        orphanDependents: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        propagationPolicy: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema),
  })

export const patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        pretty: Schema.optionalKey(Schema.String),
        dryRun: Schema.optionalKey(Schema.String),
        fieldManager: Schema.optionalKey(Schema.String),
        fieldValidation: Schema.optionalKey(Schema.String),
        force: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
    response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema),
  })

export const getApisResourceK8sIoV1ResourceclaimsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema),
})

export const getApisResourceK8sIoV1ResourceclaimtemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
})

export const getApisResourceK8sIoV1ResourceslicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceListSchema),
})

export const postApisResourceK8sIoV1ResourceslicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema),
})

export const deleteApisResourceK8sIoV1ResourceslicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      continue: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      orphanDependents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      propagationPolicy: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
})

export const getApisResourceK8sIoV1ResourceslicesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema),
})

export const putApisResourceK8sIoV1ResourceslicesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema),
})

export const deleteApisResourceK8sIoV1ResourceslicesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      gracePeriodSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      orphanDependents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      propagationPolicy: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema),
})

export const patchApisResourceK8sIoV1ResourceslicesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pretty: Schema.optionalKey(Schema.String),
      dryRun: Schema.optionalKey(Schema.String),
      fieldManager: Schema.optionalKey(Schema.String),
      fieldValidation: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema),
  response: Schema.toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema),
})

export const getApisResourceK8sIoV1WatchDeviceclassesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisResourceK8sIoV1WatchDeviceclassesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisResourceK8sIoV1WatchDevicetaintrulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisResourceK8sIoV1WatchDevicetaintrulesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        allowWatchBookmarks: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        continue: Schema.optionalKey(Schema.String),
        fieldSelector: Schema.optionalKey(Schema.String),
        labelSelector: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        pretty: Schema.optionalKey(Schema.String),
        resourceVersion: Schema.optionalKey(Schema.String),
        resourceVersionMatch: Schema.optionalKey(Schema.String),
        sendInitialEvents: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        shardSelector: Schema.optionalKey(Schema.String),
        timeoutSeconds: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        watch: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  })

export const getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String })),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        allowWatchBookmarks: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        continue: Schema.optionalKey(Schema.String),
        fieldSelector: Schema.optionalKey(Schema.String),
        labelSelector: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        pretty: Schema.optionalKey(Schema.String),
        resourceVersion: Schema.optionalKey(Schema.String),
        resourceVersionMatch: Schema.optionalKey(Schema.String),
        sendInitialEvents: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        shardSelector: Schema.optionalKey(Schema.String),
        timeoutSeconds: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        watch: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  })

export const getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, namespace: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        allowWatchBookmarks: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        continue: Schema.optionalKey(Schema.String),
        fieldSelector: Schema.optionalKey(Schema.String),
        labelSelector: Schema.optionalKey(Schema.String),
        limit: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        pretty: Schema.optionalKey(Schema.String),
        resourceVersion: Schema.optionalKey(Schema.String),
        resourceVersionMatch: Schema.optionalKey(Schema.String),
        sendInitialEvents: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        shardSelector: Schema.optionalKey(Schema.String),
        timeoutSeconds: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        watch: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
  })

export const getApisResourceK8sIoV1WatchResourceclaimsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisResourceK8sIoV1WatchResourceclaimtemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisResourceK8sIoV1WatchResourceslicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})

export const getApisResourceK8sIoV1WatchResourceslicesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      allowWatchBookmarks: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      continue: Schema.optionalKey(Schema.String),
      fieldSelector: Schema.optionalKey(Schema.String),
      labelSelector: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pretty: Schema.optionalKey(Schema.String),
      resourceVersion: Schema.optionalKey(Schema.String),
      resourceVersionMatch: Schema.optionalKey(Schema.String),
      sendInitialEvents: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shardSelector: Schema.optionalKey(Schema.String),
      timeoutSeconds: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      watch: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
})
