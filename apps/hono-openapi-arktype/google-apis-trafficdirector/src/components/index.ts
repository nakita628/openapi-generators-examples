import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PipeSchema = type({
  'mode?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'The mode for the Pipe. Not applicable for abstract sockets.',
  ),
  'path?': type('string').describe(
    "Unix Domain Socket path. On Linux, paths starting with '@' will use the abstract namespace. The starting '@' is replaced by a null byte by Envoy. Paths starting with '@' will result in an error in environments other than Linux.",
  ),
}).configure({ ref: 'Pipe' })

export type Pipe = typeof PipeSchema.infer

export const SocketAddressSchema = type({
  'address?': type('string').describe(
    'The address for this socket. :ref:`Listeners ` will bind to the address. An empty address is not allowed. Specify ``0.0.0.0`` or ``::`` to bind to any address. [#comment:TODO(zuercher) reinstate when implemented: It is possible to distinguish a Listener address via the prefix/suffix matching in :ref:`FilterChainMatch `.] When used within an upstream :ref:`BindConfig `, the address controls the source address of outbound connections. For :ref:`clusters `, the cluster type determines whether the address must be an IP (*STATIC* or *EDS* clusters) or a hostname resolved by DNS (*STRICT_DNS* or *LOGICAL_DNS* clusters). Address resolution can be customized via :ref:`resolver_name `.',
  ),
  'ipv4Compat?': type('boolean').describe(
    'When binding to an IPv6 address above, this enables `IPv4 compatibility `_. Binding to ``::`` will allow both IPv4 and IPv6 connections, with peer IPv4 addresses mapped into IPv6 space as ``::FFFF:``.',
  ),
  'namedPort?': type('string').describe(
    'This is only valid if :ref:`resolver_name ` is specified below and the named resolver is capable of named port resolution.',
  ),
  'portValue?': 'number.integer >= 0 & number.integer <= 4294967295',
  'protocol?': "'TCP' | 'UDP'",
  'resolverName?': type('string').describe(
    'The name of the custom resolver. This must have been registered with Envoy. If this is empty, a context dependent default applies. If the address is a concrete IP address, no resolution will occur. If address is a hostname this should be set for resolution other than DNS. Specifying a custom resolver with *STRICT_DNS* or *LOGICAL_DNS* will generate an error at runtime.',
  ),
})
  .describe('[#next-free-field: 7]')
  .configure({ ref: 'SocketAddress' })

export type SocketAddress = typeof SocketAddressSchema.infer

export const AddressSchema = type({ 'pipe?': PipeSchema, 'socketAddress?': SocketAddressSchema })
  .describe(
    'Addresses specify either a logical or physical address and port, which are used to tell Envoy where to bind/listen, connect to upstream and find management servers.',
  )
  .configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const SemanticVersionSchema = type({
  'majorNumber?': 'number.integer >= 0 & number.integer <= 4294967295',
  'minorNumber?': 'number.integer >= 0 & number.integer <= 4294967295',
  'patch?': 'number.integer >= 0 & number.integer <= 4294967295',
})
  .describe(
    'Envoy uses SemVer (https://semver.org/). Major/minor versions indicate expected behaviors and APIs, the patch version field is used only for security fixes and can be generally ignored.',
  )
  .configure({ ref: 'SemanticVersion' })

export type SemanticVersion = typeof SemanticVersionSchema.infer

export const BuildVersionSchema = type({
  'metadata?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Free-form build information. Envoy defines several well known keys in the source/common/version/version.h file',
  ),
  'version?': SemanticVersionSchema.describe('SemVer version of extension.'),
})
  .describe(
    "BuildVersion combines SemVer version of extension with free-form build information (i.e. 'alpha', 'private-build') as a set of strings.",
  )
  .configure({ ref: 'BuildVersion' })

export type BuildVersion = typeof BuildVersionSchema.infer

export const ExtensionSchema = type({
  'category?': type('string').describe(
    'Category of the extension. Extension category names use reverse DNS notation. For instance "envoy.filters.listener" for Envoy\'s built-in listener filters or "com.acme.filters.http" for HTTP filters from acme.com vendor. [#comment:',
  ),
  'disabled?': type('boolean').describe(
    'Indicates that the extension is present but was disabled via dynamic configuration.',
  ),
  'name?': type('string').describe(
    'This is the name of the Envoy filter as specified in the Envoy configuration, e.g. envoy.filters.http.router, com.acme.widget.',
  ),
  'typeDescriptor?': type('string').describe(
    '[#not-implemented-hide:] Type descriptor of extension configuration proto. [#comment:',
  ),
  'version?': BuildVersionSchema.describe(
    'The version is a property of the extension and maintained independently of other extensions and the Envoy API. This field is not set when extension did not provide version information.',
  ),
})
  .describe('Version and identification for an Envoy extension. [#next-free-field: 6]')
  .configure({ ref: 'Extension' })

export type Extension = typeof ExtensionSchema.infer

export const LocalitySchema = type({
  'region?': type('string').describe('Region this :ref:`zone ` belongs to.'),
  'subZone?': type('string').describe(
    'When used for locality of upstream hosts, this field further splits zone into smaller chunks of sub-zones so they can be load balanced independently.',
  ),
  'zone?': type('string').describe(
    'Defines the local service zone where Envoy is running. Though optional, it should be set if discovery service routing is used and the discovery service exposes :ref:`zone data `, either in this message or via :option:`--service-zone`. The meaning of zone is context dependent, e.g. `Availability Zone (AZ) `_ on AWS, `Zone `_ on GCP, etc.',
  ),
})
  .describe('Identifies location of where either Envoy runs or where upstream hosts run.')
  .configure({ ref: 'Locality' })

export type Locality = typeof LocalitySchema.infer

export const NodeSchema = type({
  'buildVersion?': type('string').describe(
    'This is motivated by informing a management server during canary which version of Envoy is being tested in a heterogeneous fleet. This will be set by Envoy in management server RPCs. This field is deprecated in favor of the user_agent_name and user_agent_version values.',
  ),
  'clientFeatures?': type('string[]').describe(
    'Client feature support list. These are well known features described in the Envoy API repository for a given major version of an API. Client features use reverse DNS naming scheme, for example `com.acme.feature`. See :ref:`the list of features ` that xDS client may support.',
  ),
  'cluster?': type('string').describe(
    'Defines the local service cluster name where Envoy is running. Though optional, it should be set if any of the following features are used: :ref:`statsd `, :ref:`health check cluster verification `, :ref:`runtime override directory `, :ref:`user agent addition `, :ref:`HTTP global rate limiting `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-cluster`.',
  ),
  'extensions?': type(ExtensionSchema)
    .array()
    .describe('List of extensions and their versions supported by the node.'),
  'id?': type('string').describe(
    'An opaque node identifier for the Envoy node. This also provides the local service node name. It should be set if any of the following features are used: :ref:`statsd `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-node`.',
  ),
  'listeningAddresses?': type(AddressSchema)
    .array()
    .describe(
      'Known listening ports on the node as a generic hint to the management server for filtering :ref:`listeners ` to be returned. For example, if there is a listener bound to port 80, the list can optionally contain the SocketAddress `(0.0.0.0,80)`. The field is optional and just a hint.',
    ),
  'locality?': LocalitySchema.describe('Locality specifying where the Envoy instance is running.'),
  'metadata?': type({ '[string]': type('unknown').describe('Properties of the object.') }).describe(
    'Opaque metadata extending the node identifier. Envoy will pass this directly to the management server.',
  ),
  'userAgentBuildVersion?': BuildVersionSchema.describe(
    'Structured version of the entity requesting config.',
  ),
  'userAgentName?': type('string').describe(
    'Free-form string that identifies the entity requesting config. E.g. "envoy" or "grpc"',
  ),
  'userAgentVersion?': type('string').describe(
    'Free-form string that identifies the version of the entity requesting config. E.g. "1.12.2" or "abcd1234", or "SpecialEnvoyBuild"',
  ),
})
  .describe(
    'Identifies a specific Envoy instance. The node identifier is presented to the management server, which may use this identifier to distinguish per Envoy configuration for serving. [#next-free-field: 12]',
  )
  .configure({ ref: 'Node' })

export type Node = typeof NodeSchema.infer

export const DynamicClusterSchema = type({
  'cluster?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('The cluster config.'),
  'lastUpdated?': type('string').describe('The timestamp when the Cluster was last updated.'),
  'versionInfo?': type('string').describe(
    'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the cluster was loaded. In the future, discrete per-cluster versions may be supported by the API.',
  ),
})
  .describe('Describes a dynamically loaded cluster via the CDS API.')
  .configure({ ref: 'DynamicCluster' })

export type DynamicCluster = typeof DynamicClusterSchema.infer

export const StaticClusterSchema = type({
  'cluster?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('The cluster config.'),
  'lastUpdated?': type('string').describe('The timestamp when the Cluster was last updated.'),
})
  .describe('Describes a statically loaded cluster.')
  .configure({ ref: 'StaticCluster' })

export type StaticCluster = typeof StaticClusterSchema.infer

export const ClustersConfigDumpSchema = type({
  'dynamicActiveClusters?': type(DynamicClusterSchema)
    .array()
    .describe(
      'The dynamically loaded active clusters. These are clusters that are available to service data plane traffic.',
    ),
  'dynamicWarmingClusters?': type(DynamicClusterSchema)
    .array()
    .describe(
      'The dynamically loaded warming clusters. These are clusters that are currently undergoing warming in preparation to service data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the warming clusters should generally be discarded.',
    ),
  'staticClusters?': type(StaticClusterSchema)
    .array()
    .describe('The statically loaded cluster configs.'),
  'versionInfo?': type('string').describe(
    'This is the :ref:`version_info ` in the last processed CDS discovery response. If there are only static bootstrap clusters, this field will be "".',
  ),
})
  .describe(
    "Envoy's cluster manager fills this message with all currently known clusters. Cluster configuration information can be used to recreate an Envoy configuration by populating all clusters as static clusters or by returning them in a CDS response.",
  )
  .configure({ ref: 'ClustersConfigDump' })

export type ClustersConfigDump = typeof ClustersConfigDumpSchema.infer

export const DynamicListenerStateSchema = type({
  'lastUpdated?': type('string').describe(
    'The timestamp when the Listener was last successfully updated.',
  ),
  'listener?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('The listener config.'),
  'versionInfo?': type('string').describe(
    'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the listener was loaded. In the future, discrete per-listener versions may be supported by the API.',
  ),
}).configure({ ref: 'DynamicListenerState' })

export type DynamicListenerState = typeof DynamicListenerStateSchema.infer

export const UpdateFailureStateSchema = type({
  'details?': type('string').describe('Details about the last failed update attempt.'),
  'failedConfiguration?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('What the component configuration would have been if the update had succeeded.'),
  'lastUpdateAttempt?': type('string').describe('Time of the latest failed update attempt.'),
}).configure({ ref: 'UpdateFailureState' })

export type UpdateFailureState = typeof UpdateFailureStateSchema.infer

export const DynamicListenerSchema = type({
  'activeState?': DynamicListenerStateSchema.describe(
    'The listener state for any active listener by this name. These are listeners that are available to service data plane traffic.',
  ),
  'drainingState?': DynamicListenerStateSchema.describe(
    'The listener state for any draining listener by this name. These are listeners that are currently undergoing draining in preparation to stop servicing data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the draining listeners should generally be discarded.',
  ),
  'errorState?': UpdateFailureStateSchema.describe(
    'Set if the last update failed, cleared after the next successful update.',
  ),
  'name?': type('string').describe(
    'The name or unique id of this listener, pulled from the DynamicListenerState config.',
  ),
  'warmingState?': DynamicListenerStateSchema.describe(
    'The listener state for any warming listener by this name. These are listeners that are currently undergoing warming in preparation to service data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the warming listeners should generally be discarded.',
  ),
})
  .describe('Describes a dynamically loaded listener via the LDS API. [#next-free-field: 6]')
  .configure({ ref: 'DynamicListener' })

export type DynamicListener = typeof DynamicListenerSchema.infer

export const StaticListenerSchema = type({
  'lastUpdated?': type('string').describe(
    'The timestamp when the Listener was last successfully updated.',
  ),
  'listener?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('The listener config.'),
})
  .describe('Describes a statically loaded listener.')
  .configure({ ref: 'StaticListener' })

export type StaticListener = typeof StaticListenerSchema.infer

export const ListenersConfigDumpSchema = type({
  'dynamicListeners?': type(DynamicListenerSchema)
    .array()
    .describe('State for any warming, active, or draining listeners.'),
  'staticListeners?': type(StaticListenerSchema)
    .array()
    .describe('The statically loaded listener configs.'),
  'versionInfo?': type('string').describe(
    'This is the :ref:`version_info ` in the last processed LDS discovery response. If there are only static bootstrap listeners, this field will be "".',
  ),
})
  .describe(
    "Envoy's listener manager fills this message with all currently known listeners. Listener configuration information can be used to recreate an Envoy configuration by populating all listeners as static listeners or by returning them in a LDS response.",
  )
  .configure({ ref: 'ListenersConfigDump' })

export type ListenersConfigDump = typeof ListenersConfigDumpSchema.infer

export const DynamicRouteConfigSchema = type({
  'lastUpdated?': type('string').describe('The timestamp when the Route was last updated.'),
  'routeConfig?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('The route config.'),
  'versionInfo?': type('string').describe(
    'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the route configuration was loaded.',
  ),
}).configure({ ref: 'DynamicRouteConfig' })

export type DynamicRouteConfig = typeof DynamicRouteConfigSchema.infer

export const StaticRouteConfigSchema = type({
  'lastUpdated?': type('string').describe('The timestamp when the Route was last updated.'),
  'routeConfig?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('The route config.'),
}).configure({ ref: 'StaticRouteConfig' })

export type StaticRouteConfig = typeof StaticRouteConfigSchema.infer

export const RoutesConfigDumpSchema = type({
  'dynamicRouteConfigs?': type(DynamicRouteConfigSchema)
    .array()
    .describe('The dynamically loaded route configs.'),
  'staticRouteConfigs?': type(StaticRouteConfigSchema)
    .array()
    .describe('The statically loaded route configs.'),
})
  .describe(
    "Envoy's RDS implementation fills this message with all currently loaded routes, as described by their RouteConfiguration objects. Static routes that are either defined in the bootstrap configuration or defined inline while configuring listeners are separated from those configured dynamically via RDS. Route configuration information can be used to recreate an Envoy configuration by populating all routes as static routes or by returning them in RDS responses.",
  )
  .configure({ ref: 'RoutesConfigDump' })

export type RoutesConfigDump = typeof RoutesConfigDumpSchema.infer

export const DynamicScopedRouteConfigsSchema = type({
  'lastUpdated?': type('string').describe(
    'The timestamp when the scoped route config set was last updated.',
  ),
  'name?': type('string').describe('The name assigned to the scoped route configurations.'),
  'scopedRouteConfigs?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe('The scoped route configurations.'),
  'versionInfo?': type('string').describe(
    'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the scoped routes configuration was loaded.',
  ),
}).configure({ ref: 'DynamicScopedRouteConfigs' })

export type DynamicScopedRouteConfigs = typeof DynamicScopedRouteConfigsSchema.infer

export const InlineScopedRouteConfigsSchema = type({
  'lastUpdated?': type('string').describe(
    'The timestamp when the scoped route config set was last updated.',
  ),
  'name?': type('string').describe('The name assigned to the scoped route configurations.'),
  'scopedRouteConfigs?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe('The scoped route configurations.'),
}).configure({ ref: 'InlineScopedRouteConfigs' })

export type InlineScopedRouteConfigs = typeof InlineScopedRouteConfigsSchema.infer

export const ScopedRoutesConfigDumpSchema = type({
  'dynamicScopedRouteConfigs?': type(DynamicScopedRouteConfigsSchema)
    .array()
    .describe('The dynamically loaded scoped route configs.'),
  'inlineScopedRouteConfigs?': type(InlineScopedRouteConfigsSchema)
    .array()
    .describe('The statically loaded scoped route configs.'),
})
  .describe(
    "Envoy's scoped RDS implementation fills this message with all currently loaded route configuration scopes (defined via ScopedRouteConfigurationsSet protos). This message lists both the scopes defined inline with the higher order object (i.e., the HttpConnectionManager) and the dynamically obtained scopes via the SRDS API.",
  )
  .configure({ ref: 'ScopedRoutesConfigDump' })

export type ScopedRoutesConfigDump = typeof ScopedRoutesConfigDumpSchema.infer

export const PerXdsConfigSchema = type({
  'clusterConfig?': ClustersConfigDumpSchema,
  'listenerConfig?': ListenersConfigDumpSchema,
  'routeConfig?': RoutesConfigDumpSchema,
  'scopedRouteConfig?': ScopedRoutesConfigDumpSchema,
  'status?': "'UNKNOWN' | 'SYNCED' | 'NOT_SENT' | 'STALE' | 'ERROR'",
})
  .describe('Detailed config (per xDS) with status. [#next-free-field: 6]')
  .configure({ ref: 'PerXdsConfig' })

export type PerXdsConfig = typeof PerXdsConfigSchema.infer

export const ClientConfigSchema = type({
  'node?': NodeSchema.describe('Node for a particular client.'),
  'xdsConfig?': type(PerXdsConfigSchema).array(),
})
  .describe('All xds configs for a particular client.')
  .configure({ ref: 'ClientConfig' })

export type ClientConfig = typeof ClientConfigSchema.infer

export const GoogleRE2Schema = type({
  'maxProgramSize?': type('number.integer >= 0 & number.integer <= 4294967295').describe(
    'This field controls the RE2 "program size" which is a rough estimate of how complex a compiled regex is to evaluate. A regex that has a program size greater than the configured value will fail to compile. In this case, the configured max program size can be increased or the regex can be simplified. If not specified, the default is 100. This field is deprecated; regexp validation should be performed on the management server instead of being done by each individual client.',
  ),
})
  .describe(
    "Google's `RE2 `_ regex engine. The regex string must adhere to the documented `syntax `_. The engine is designed to complete execution in linear time as well as limit the amount of memory used. Envoy supports program size checking via runtime. The runtime keys ``re2.max_program_size.error_level`` and ``re2.max_program_size.warn_level`` can be set to integers as the maximum program size or complexity that a compiled regex can have before an exception is thrown or a warning is logged, respectively. ``re2.max_program_size.error_level`` defaults to 100, and ``re2.max_program_size.warn_level`` has no default if unset (will not check/log a warning). Envoy emits two stats for tracking the program size of regexes: the histogram `re2.program_size`, which records the program size, and the counter `re2.exceeded_warn_level`, which is incremented each time the program size exceeds the warn level threshold.",
  )
  .configure({ ref: 'GoogleRE2' })

export type GoogleRE2 = typeof GoogleRE2Schema.infer

export const RegexMatcherSchema = type({
  'googleRe2?': GoogleRE2Schema.describe("Google's RE2 regex engine."),
  'regex?': type('string').describe(
    'The regex match string. The string must be supported by the configured engine.',
  ),
})
  .describe('A regex matcher designed for safety when used with untrusted input.')
  .configure({ ref: 'RegexMatcher' })

export type RegexMatcher = typeof RegexMatcherSchema.infer

export const StringMatcherSchema = type({
  'exact?': type('string').describe(
    'The input string must match exactly the string specified here. Examples: * *abc* only matches the value *abc*.',
  ),
  'ignoreCase?': type('boolean').describe(
    'If true, indicates the exact/prefix/suffix matching should be case insensitive. This has no effect for the safe_regex match. For example, the matcher *data* will match both input string *Data* and *data* if set to true.',
  ),
  'prefix?': type('string').describe(
    'The input string must have the prefix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *abc.xyz*',
  ),
  'regex?': type('string').describe(
    'The input string must match the regular expression specified here. The regex grammar is defined `here `_. Examples: * The regex ``\\d{3}`` matches the value *123* * The regex ``\\d{3}`` does not match the value *1234* * The regex ``\\d{3}`` does not match the value *123.456* .. attention:: This field has been deprecated in favor of `safe_regex` as it is not safe for use with untrusted input in all cases.',
  ),
  'safeRegex?': RegexMatcherSchema.describe(
    'The input string must match the regular expression specified here.',
  ),
  'suffix?': type('string').describe(
    'The input string must have the suffix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *xyz.abc*',
  ),
})
  .describe('Specifies the way to match a string. [#next-free-field: 7]')
  .configure({ ref: 'StringMatcher' })

export type StringMatcher = typeof StringMatcherSchema.infer

export const PathSegmentSchema = type({
  'key?': type('string').describe('If specified, use the key to retrieve the value in a Struct.'),
})
  .describe('Specifies the segment in a path to retrieve value from Struct.')
  .configure({ ref: 'PathSegment' })

export type PathSegment = typeof PathSegmentSchema.infer

export const DoubleRangeSchema = type({
  'end?': type('number').describe('end of the range (exclusive)'),
  'start?': type('number').describe('start of the range (inclusive)'),
})
  .describe(
    'Specifies the double start and end of the range using half-open interval semantics [start, end).',
  )
  .configure({ ref: 'DoubleRange' })

export type DoubleRange = typeof DoubleRangeSchema.infer

export const DoubleMatcherSchema = type({
  'exact?': type('number').describe(
    'If specified, the input double value must be equal to the value specified here.',
  ),
  'range?': DoubleRangeSchema.describe(
    'If specified, the input double value must be in the range specified here. Note: The range is using half-open interval semantics [start, end).',
  ),
})
  .describe('Specifies the way to match a double value.')
  .configure({ ref: 'DoubleMatcher' })

export type DoubleMatcher = typeof DoubleMatcherSchema.infer

export const NullMatchSchema = type({})
  .describe('NullMatch is an empty message to specify a null value.')
  .configure({ ref: 'NullMatch' })

export type NullMatch = typeof NullMatchSchema.infer

export const ValueMatcherSchema = scope({
  DoubleMatcherSchema: DoubleMatcherSchema,
  NullMatchSchema: NullMatchSchema,
  StringMatcherSchema: StringMatcherSchema,
  ValueMatcherSchema: [
    {
      'boolMatch?': [
        'boolean',
        '@',
        'If specified, a match occurs if and only if the target value is a bool value and is equal to this field.',
      ],
      'doubleMatch?': [
        'DoubleMatcherSchema',
        '@',
        'If specified, a match occurs if and only if the target value is a double value and is matched to this field.',
      ],
      'listMatch?': [
        'ListMatcherSchema',
        '@',
        'If specified, a match occurs if and only if the target value is a list value and is matched to this field.',
      ],
      'nullMatch?': [
        'NullMatchSchema',
        '@',
        'If specified, a match occurs if and only if the target value is a NullValue.',
      ],
      'presentMatch?': [
        'boolean',
        '@',
        'If specified, value match will be performed based on whether the path is referring to a valid primitive value in the metadata. If the path is referring to a non-primitive value, the result is always not matched.',
      ],
      'stringMatch?': [
        'StringMatcherSchema',
        '@',
        'If specified, a match occurs if and only if the target value is a string value and is matched to this field.',
      ],
    },
    '@',
    'Specifies the way to match a ProtobufWkt::Value. Primitive values and ListValue are supported. StructValue is not supported and is always not matched. [#next-free-field: 7]',
  ],
  ListMatcherSchema: [
    {
      'oneOf?': [
        'ValueMatcherSchema',
        '@',
        'If specified, at least one of the values in the list must match the value specified.',
      ],
    },
    '@',
    'Specifies the way to match a list value.',
  ],
})
  .export()
  .ValueMatcherSchema.configure({ ref: 'ValueMatcher' })

export type ValueMatcher = typeof ValueMatcherSchema.infer

export const ListMatcherSchema = scope({
  DoubleMatcherSchema: DoubleMatcherSchema,
  NullMatchSchema: NullMatchSchema,
  StringMatcherSchema: StringMatcherSchema,
  ValueMatcherSchema: [
    {
      'boolMatch?': [
        'boolean',
        '@',
        'If specified, a match occurs if and only if the target value is a bool value and is equal to this field.',
      ],
      'doubleMatch?': [
        'DoubleMatcherSchema',
        '@',
        'If specified, a match occurs if and only if the target value is a double value and is matched to this field.',
      ],
      'listMatch?': [
        'ListMatcherSchema',
        '@',
        'If specified, a match occurs if and only if the target value is a list value and is matched to this field.',
      ],
      'nullMatch?': [
        'NullMatchSchema',
        '@',
        'If specified, a match occurs if and only if the target value is a NullValue.',
      ],
      'presentMatch?': [
        'boolean',
        '@',
        'If specified, value match will be performed based on whether the path is referring to a valid primitive value in the metadata. If the path is referring to a non-primitive value, the result is always not matched.',
      ],
      'stringMatch?': [
        'StringMatcherSchema',
        '@',
        'If specified, a match occurs if and only if the target value is a string value and is matched to this field.',
      ],
    },
    '@',
    'Specifies the way to match a ProtobufWkt::Value. Primitive values and ListValue are supported. StructValue is not supported and is always not matched. [#next-free-field: 7]',
  ],
  ListMatcherSchema: [
    {
      'oneOf?': [
        'ValueMatcherSchema',
        '@',
        'If specified, at least one of the values in the list must match the value specified.',
      ],
    },
    '@',
    'Specifies the way to match a list value.',
  ],
})
  .export()
  .ListMatcherSchema.configure({ ref: 'ListMatcher' })

export type ListMatcher = typeof ListMatcherSchema.infer

export const StructMatcherSchema = type({
  'path?': type(PathSegmentSchema)
    .array()
    .describe('The path to retrieve the Value from the Struct.'),
  'value?': ValueMatcherSchema.describe(
    'The StructMatcher is matched if the value retrieved by path is matched to this value.',
  ),
})
  .describe(
    'StructMatcher provides a general interface to check if a given value is matched in google.protobuf.Struct. It uses `path` to retrieve the value from the struct and then check if it\'s matched to the specified value. For example, for the following Struct: .. code-block:: yaml fields: a: struct_value: fields: b: struct_value: fields: c: string_value: pro t: list_value: values: - string_value: m - string_value: n The following MetadataMatcher is matched as the path [a, b, c] will retrieve a string value "pro" from the Metadata which is matched to the specified prefix match. .. code-block:: yaml path: - key: a - key: b - key: c value: string_match: prefix: pr The following StructMatcher is matched as the code will match one of the string values in the list at the path [a, t]. .. code-block:: yaml path: - key: a - key: t value: list_match: one_of: string_match: exact: m An example use of StructMatcher is to match metadata in envoy.v*.core.Node.',
  )
  .configure({ ref: 'StructMatcher' })

export type StructMatcher = typeof StructMatcherSchema.infer

export const NodeMatcherSchema = type({
  'nodeId?': StringMatcherSchema.describe('Specifies match criteria on the node id.'),
  'nodeMetadatas?': type(StructMatcherSchema)
    .array()
    .describe('Specifies match criteria on the node metadata.'),
})
  .describe('Specifies the way to match a Node. The match follows AND semantics.')
  .configure({ ref: 'NodeMatcher' })

export type NodeMatcher = typeof NodeMatcherSchema.infer

export const ClientStatusRequestSchema = type({
  'nodeMatchers?': type(NodeMatcherSchema)
    .array()
    .describe(
      'Management server can use these match criteria to identify clients. The match follows OR semantics.',
    ),
})
  .describe('Request for client status of clients identified by a list of NodeMatchers.')
  .configure({ ref: 'ClientStatusRequest' })

export type ClientStatusRequest = typeof ClientStatusRequestSchema.infer

export const ClientStatusResponseSchema = type({
  'config?': type(ClientConfigSchema)
    .array()
    .describe('Client configs for the clients specified in the ClientStatusRequest.'),
}).configure({ ref: 'ClientStatusResponse' })

export type ClientStatusResponse = typeof ClientStatusResponseSchema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
