import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const PipeSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description: 'The mode for the Pipe. Not applicable for abstract sockets.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unix Domain Socket path. On Linux, paths starting with '@' will use the abstract namespace. The starting '@' is replaced by a null byte by Envoy. Paths starting with '@' will result in an error in environments other than Linux.",
    }),
  ),
}).annotate({ identifier: 'Pipe' })

export type Pipe = Schema.Schema.Type<typeof PipeSchema>

export const SocketAddressSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The address for this socket. :ref:`Listeners ` will bind to the address. An empty address is not allowed. Specify ``0.0.0.0`` or ``::`` to bind to any address. [#comment:TODO(zuercher) reinstate when implemented: It is possible to distinguish a Listener address via the prefix/suffix matching in :ref:`FilterChainMatch `.] When used within an upstream :ref:`BindConfig `, the address controls the source address of outbound connections. For :ref:`clusters `, the cluster type determines whether the address must be an IP (*STATIC* or *EDS* clusters) or a hostname resolved by DNS (*STRICT_DNS* or *LOGICAL_DNS* clusters). Address resolution can be customized via :ref:`resolver_name `.',
    }),
  ),
  ipv4Compat: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'When binding to an IPv6 address above, this enables `IPv4 compatibility `_. Binding to ``::`` will allow both IPv4 and IPv6 connections, with peer IPv4 addresses mapped into IPv6 space as ``::FFFF:``.',
    }),
  ),
  namedPort: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is only valid if :ref:`resolver_name ` is specified below and the named resolver is capable of named port resolution.',
    }),
  ),
  portValue: Schema.optionalKey(Schema.Number.check(Schema.isUint32())),
  protocol: Schema.optionalKey(Schema.Literals(['TCP', 'UDP'])),
  resolverName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the custom resolver. This must have been registered with Envoy. If this is empty, a context dependent default applies. If the address is a concrete IP address, no resolution will occur. If address is a hostname this should be set for resolution other than DNS. Specifying a custom resolver with *STRICT_DNS* or *LOGICAL_DNS* will generate an error at runtime.',
    }),
  ),
})
  .annotate({ description: '[#next-free-field: 7]' })
  .annotate({ identifier: 'SocketAddress' })

export type SocketAddress = Schema.Schema.Type<typeof SocketAddressSchema>

export const AddressSchema = Schema.Struct({
  pipe: Schema.optionalKey(PipeSchema),
  socketAddress: Schema.optionalKey(SocketAddressSchema),
})
  .annotate({
    description:
      'Addresses specify either a logical or physical address and port, which are used to tell Envoy where to bind/listen, connect to upstream and find management servers.',
  })
  .annotate({ identifier: 'Address' })

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const SemanticVersionSchema = Schema.Struct({
  majorNumber: Schema.optionalKey(Schema.Number.check(Schema.isUint32())),
  minorNumber: Schema.optionalKey(Schema.Number.check(Schema.isUint32())),
  patch: Schema.optionalKey(Schema.Number.check(Schema.isUint32())),
})
  .annotate({
    description:
      'Envoy uses SemVer (https://semver.org/). Major/minor versions indicate expected behaviors and APIs, the patch version field is used only for security fixes and can be generally ignored.',
  })
  .annotate({ identifier: 'SemanticVersion' })

export type SemanticVersion = Schema.Schema.Type<typeof SemanticVersionSchema>

export const BuildVersionSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Free-form build information. Envoy defines several well known keys in the source/common/version/version.h file',
    }),
  ),
  version: Schema.optionalKey(
    SemanticVersionSchema.annotate({ description: 'SemVer version of extension.' }),
  ),
})
  .annotate({
    description:
      "BuildVersion combines SemVer version of extension with free-form build information (i.e. 'alpha', 'private-build') as a set of strings.",
  })
  .annotate({ identifier: 'BuildVersion' })

export type BuildVersion = Schema.Schema.Type<typeof BuildVersionSchema>

export const ExtensionSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Category of the extension. Extension category names use reverse DNS notation. For instance "envoy.filters.listener" for Envoy\'s built-in listener filters or "com.acme.filters.http" for HTTP filters from acme.com vendor. [#comment:',
    }),
  ),
  disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that the extension is present but was disabled via dynamic configuration.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the name of the Envoy filter as specified in the Envoy configuration, e.g. envoy.filters.http.router, com.acme.widget.',
    }),
  ),
  typeDescriptor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[#not-implemented-hide:] Type descriptor of extension configuration proto. [#comment:',
    }),
  ),
  version: Schema.optionalKey(
    BuildVersionSchema.annotate({
      description:
        'The version is a property of the extension and maintained independently of other extensions and the Envoy API. This field is not set when extension did not provide version information.',
    }),
  ),
})
  .annotate({
    description: 'Version and identification for an Envoy extension. [#next-free-field: 6]',
  })
  .annotate({ identifier: 'Extension' })

export type Extension = Schema.Schema.Type<typeof ExtensionSchema>

export const LocalitySchema = Schema.Struct({
  region: Schema.optionalKey(
    Schema.String.annotate({ description: 'Region this :ref:`zone ` belongs to.' }),
  ),
  subZone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'When used for locality of upstream hosts, this field further splits zone into smaller chunks of sub-zones so they can be load balanced independently.',
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines the local service zone where Envoy is running. Though optional, it should be set if discovery service routing is used and the discovery service exposes :ref:`zone data `, either in this message or via :option:`--service-zone`. The meaning of zone is context dependent, e.g. `Availability Zone (AZ) `_ on AWS, `Zone `_ on GCP, etc.',
    }),
  ),
})
  .annotate({
    description: 'Identifies location of where either Envoy runs or where upstream hosts run.',
  })
  .annotate({ identifier: 'Locality' })

export type Locality = Schema.Schema.Type<typeof LocalitySchema>

export const NodeSchema = Schema.Struct({
  buildVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is motivated by informing a management server during canary which version of Envoy is being tested in a heterogeneous fleet. This will be set by Envoy in management server RPCs. This field is deprecated in favor of the user_agent_name and user_agent_version values.',
    }),
  ),
  clientFeatures: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Client feature support list. These are well known features described in the Envoy API repository for a given major version of an API. Client features use reverse DNS naming scheme, for example `com.acme.feature`. See :ref:`the list of features ` that xDS client may support.',
    }),
  ),
  cluster: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines the local service cluster name where Envoy is running. Though optional, it should be set if any of the following features are used: :ref:`statsd `, :ref:`health check cluster verification `, :ref:`runtime override directory `, :ref:`user agent addition `, :ref:`HTTP global rate limiting `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-cluster`.',
    }),
  ),
  extensions: Schema.optionalKey(
    Schema.Array(ExtensionSchema).annotate({
      description: 'List of extensions and their versions supported by the node.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An opaque node identifier for the Envoy node. This also provides the local service node name. It should be set if any of the following features are used: :ref:`statsd `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-node`.',
    }),
  ),
  listeningAddresses: Schema.optionalKey(
    Schema.Array(AddressSchema).annotate({
      description:
        'Known listening ports on the node as a generic hint to the management server for filtering :ref:`listeners ` to be returned. For example, if there is a listener bound to port 80, the list can optionally contain the SocketAddress `(0.0.0.0,80)`. The field is optional and just a hint.',
    }),
  ),
  locality: Schema.optionalKey(
    LocalitySchema.annotate({
      description: 'Locality specifying where the Envoy instance is running.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({
      description:
        'Opaque metadata extending the node identifier. Envoy will pass this directly to the management server.',
    }),
  ),
  userAgentBuildVersion: Schema.optionalKey(
    BuildVersionSchema.annotate({
      description: 'Structured version of the entity requesting config.',
    }),
  ),
  userAgentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form string that identifies the entity requesting config. E.g. "envoy" or "grpc"',
    }),
  ),
  userAgentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Free-form string that identifies the version of the entity requesting config. E.g. "1.12.2" or "abcd1234", or "SpecialEnvoyBuild"',
    }),
  ),
})
  .annotate({
    description:
      'Identifies a specific Envoy instance. The node identifier is presented to the management server, which may use this identifier to distinguish per Envoy configuration for serving. [#next-free-field: 12]',
  })
  .annotate({ identifier: 'Node' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const DynamicClusterSchema = Schema.Struct({
  cluster: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'The cluster config.' }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when the Cluster was last updated.' }),
  ),
  versionInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the cluster was loaded. In the future, discrete per-cluster versions may be supported by the API.',
    }),
  ),
})
  .annotate({ description: 'Describes a dynamically loaded cluster via the CDS API.' })
  .annotate({ identifier: 'DynamicCluster' })

export type DynamicCluster = Schema.Schema.Type<typeof DynamicClusterSchema>

export const StaticClusterSchema = Schema.Struct({
  cluster: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'The cluster config.' }),
  ),
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when the Cluster was last updated.' }),
  ),
})
  .annotate({ description: 'Describes a statically loaded cluster.' })
  .annotate({ identifier: 'StaticCluster' })

export type StaticCluster = Schema.Schema.Type<typeof StaticClusterSchema>

export const ClustersConfigDumpSchema = Schema.Struct({
  dynamicActiveClusters: Schema.optionalKey(
    Schema.Array(DynamicClusterSchema).annotate({
      description:
        'The dynamically loaded active clusters. These are clusters that are available to service data plane traffic.',
    }),
  ),
  dynamicWarmingClusters: Schema.optionalKey(
    Schema.Array(DynamicClusterSchema).annotate({
      description:
        'The dynamically loaded warming clusters. These are clusters that are currently undergoing warming in preparation to service data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the warming clusters should generally be discarded.',
    }),
  ),
  staticClusters: Schema.optionalKey(
    Schema.Array(StaticClusterSchema).annotate({
      description: 'The statically loaded cluster configs.',
    }),
  ),
  versionInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the :ref:`version_info ` in the last processed CDS discovery response. If there are only static bootstrap clusters, this field will be "".',
    }),
  ),
})
  .annotate({
    description:
      "Envoy's cluster manager fills this message with all currently known clusters. Cluster configuration information can be used to recreate an Envoy configuration by populating all clusters as static clusters or by returning them in a CDS response.",
  })
  .annotate({ identifier: 'ClustersConfigDump' })

export type ClustersConfigDump = Schema.Schema.Type<typeof ClustersConfigDumpSchema>

export const DynamicListenerStateSchema = Schema.Struct({
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the Listener was last successfully updated.',
    }),
  ),
  listener: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'The listener config.' }),
  ),
  versionInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the listener was loaded. In the future, discrete per-listener versions may be supported by the API.',
    }),
  ),
}).annotate({ identifier: 'DynamicListenerState' })

export type DynamicListenerState = Schema.Schema.Type<typeof DynamicListenerStateSchema>

export const UpdateFailureStateSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details about the last failed update attempt.' }),
  ),
  failedConfiguration: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description: 'What the component configuration would have been if the update had succeeded.',
    }),
  ),
  lastUpdateAttempt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Time of the latest failed update attempt.' }),
  ),
}).annotate({ identifier: 'UpdateFailureState' })

export type UpdateFailureState = Schema.Schema.Type<typeof UpdateFailureStateSchema>

export const DynamicListenerSchema = Schema.Struct({
  activeState: Schema.optionalKey(
    DynamicListenerStateSchema.annotate({
      description:
        'The listener state for any active listener by this name. These are listeners that are available to service data plane traffic.',
    }),
  ),
  drainingState: Schema.optionalKey(
    DynamicListenerStateSchema.annotate({
      description:
        'The listener state for any draining listener by this name. These are listeners that are currently undergoing draining in preparation to stop servicing data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the draining listeners should generally be discarded.',
    }),
  ),
  errorState: Schema.optionalKey(
    UpdateFailureStateSchema.annotate({
      description: 'Set if the last update failed, cleared after the next successful update.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name or unique id of this listener, pulled from the DynamicListenerState config.',
    }),
  ),
  warmingState: Schema.optionalKey(
    DynamicListenerStateSchema.annotate({
      description:
        'The listener state for any warming listener by this name. These are listeners that are currently undergoing warming in preparation to service data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the warming listeners should generally be discarded.',
    }),
  ),
})
  .annotate({
    description: 'Describes a dynamically loaded listener via the LDS API. [#next-free-field: 6]',
  })
  .annotate({ identifier: 'DynamicListener' })

export type DynamicListener = Schema.Schema.Type<typeof DynamicListenerSchema>

export const StaticListenerSchema = Schema.Struct({
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the Listener was last successfully updated.',
    }),
  ),
  listener: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'The listener config.' }),
  ),
})
  .annotate({ description: 'Describes a statically loaded listener.' })
  .annotate({ identifier: 'StaticListener' })

export type StaticListener = Schema.Schema.Type<typeof StaticListenerSchema>

export const ListenersConfigDumpSchema = Schema.Struct({
  dynamicListeners: Schema.optionalKey(
    Schema.Array(DynamicListenerSchema).annotate({
      description: 'State for any warming, active, or draining listeners.',
    }),
  ),
  staticListeners: Schema.optionalKey(
    Schema.Array(StaticListenerSchema).annotate({
      description: 'The statically loaded listener configs.',
    }),
  ),
  versionInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the :ref:`version_info ` in the last processed LDS discovery response. If there are only static bootstrap listeners, this field will be "".',
    }),
  ),
})
  .annotate({
    description:
      "Envoy's listener manager fills this message with all currently known listeners. Listener configuration information can be used to recreate an Envoy configuration by populating all listeners as static listeners or by returning them in a LDS response.",
  })
  .annotate({ identifier: 'ListenersConfigDump' })

export type ListenersConfigDump = Schema.Schema.Type<typeof ListenersConfigDumpSchema>

export const DynamicRouteConfigSchema = Schema.Struct({
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when the Route was last updated.' }),
  ),
  routeConfig: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'The route config.' }),
  ),
  versionInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the route configuration was loaded.',
    }),
  ),
}).annotate({ identifier: 'DynamicRouteConfig' })

export type DynamicRouteConfig = Schema.Schema.Type<typeof DynamicRouteConfigSchema>

export const StaticRouteConfigSchema = Schema.Struct({
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timestamp when the Route was last updated.' }),
  ),
  routeConfig: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'The route config.' }),
  ),
}).annotate({ identifier: 'StaticRouteConfig' })

export type StaticRouteConfig = Schema.Schema.Type<typeof StaticRouteConfigSchema>

export const RoutesConfigDumpSchema = Schema.Struct({
  dynamicRouteConfigs: Schema.optionalKey(
    Schema.Array(DynamicRouteConfigSchema).annotate({
      description: 'The dynamically loaded route configs.',
    }),
  ),
  staticRouteConfigs: Schema.optionalKey(
    Schema.Array(StaticRouteConfigSchema).annotate({
      description: 'The statically loaded route configs.',
    }),
  ),
})
  .annotate({
    description:
      "Envoy's RDS implementation fills this message with all currently loaded routes, as described by their RouteConfiguration objects. Static routes that are either defined in the bootstrap configuration or defined inline while configuring listeners are separated from those configured dynamically via RDS. Route configuration information can be used to recreate an Envoy configuration by populating all routes as static routes or by returning them in RDS responses.",
  })
  .annotate({ identifier: 'RoutesConfigDump' })

export type RoutesConfigDump = Schema.Schema.Type<typeof RoutesConfigDumpSchema>

export const DynamicScopedRouteConfigsSchema = Schema.Struct({
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the scoped route config set was last updated.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name assigned to the scoped route configurations.',
    }),
  ),
  scopedRouteConfigs: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({ description: 'The scoped route configurations.' }),
  ),
  versionInfo: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the scoped routes configuration was loaded.',
    }),
  ),
}).annotate({ identifier: 'DynamicScopedRouteConfigs' })

export type DynamicScopedRouteConfigs = Schema.Schema.Type<typeof DynamicScopedRouteConfigsSchema>

export const InlineScopedRouteConfigsSchema = Schema.Struct({
  lastUpdated: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The timestamp when the scoped route config set was last updated.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name assigned to the scoped route configurations.',
    }),
  ),
  scopedRouteConfigs: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({ description: 'The scoped route configurations.' }),
  ),
}).annotate({ identifier: 'InlineScopedRouteConfigs' })

export type InlineScopedRouteConfigs = Schema.Schema.Type<typeof InlineScopedRouteConfigsSchema>

export const ScopedRoutesConfigDumpSchema = Schema.Struct({
  dynamicScopedRouteConfigs: Schema.optionalKey(
    Schema.Array(DynamicScopedRouteConfigsSchema).annotate({
      description: 'The dynamically loaded scoped route configs.',
    }),
  ),
  inlineScopedRouteConfigs: Schema.optionalKey(
    Schema.Array(InlineScopedRouteConfigsSchema).annotate({
      description: 'The statically loaded scoped route configs.',
    }),
  ),
})
  .annotate({
    description:
      "Envoy's scoped RDS implementation fills this message with all currently loaded route configuration scopes (defined via ScopedRouteConfigurationsSet protos). This message lists both the scopes defined inline with the higher order object (i.e., the HttpConnectionManager) and the dynamically obtained scopes via the SRDS API.",
  })
  .annotate({ identifier: 'ScopedRoutesConfigDump' })

export type ScopedRoutesConfigDump = Schema.Schema.Type<typeof ScopedRoutesConfigDumpSchema>

export const PerXdsConfigSchema = Schema.Struct({
  clusterConfig: Schema.optionalKey(ClustersConfigDumpSchema),
  listenerConfig: Schema.optionalKey(ListenersConfigDumpSchema),
  routeConfig: Schema.optionalKey(RoutesConfigDumpSchema),
  scopedRouteConfig: Schema.optionalKey(ScopedRoutesConfigDumpSchema),
  status: Schema.optionalKey(Schema.Literals(['UNKNOWN', 'SYNCED', 'NOT_SENT', 'STALE', 'ERROR'])),
})
  .annotate({ description: 'Detailed config (per xDS) with status. [#next-free-field: 6]' })
  .annotate({ identifier: 'PerXdsConfig' })

export type PerXdsConfig = Schema.Schema.Type<typeof PerXdsConfigSchema>

export const ClientConfigSchema = Schema.Struct({
  node: Schema.optionalKey(NodeSchema.annotate({ description: 'Node for a particular client.' })),
  xdsConfig: Schema.optionalKey(Schema.Array(PerXdsConfigSchema)),
})
  .annotate({ description: 'All xds configs for a particular client.' })
  .annotate({ identifier: 'ClientConfig' })

export type ClientConfig = Schema.Schema.Type<typeof ClientConfigSchema>

export const GoogleRE2Schema = Schema.Struct({
  maxProgramSize: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({
      description:
        'This field controls the RE2 "program size" which is a rough estimate of how complex a compiled regex is to evaluate. A regex that has a program size greater than the configured value will fail to compile. In this case, the configured max program size can be increased or the regex can be simplified. If not specified, the default is 100. This field is deprecated; regexp validation should be performed on the management server instead of being done by each individual client.',
    }),
  ),
})
  .annotate({
    description:
      "Google's `RE2 `_ regex engine. The regex string must adhere to the documented `syntax `_. The engine is designed to complete execution in linear time as well as limit the amount of memory used. Envoy supports program size checking via runtime. The runtime keys ``re2.max_program_size.error_level`` and ``re2.max_program_size.warn_level`` can be set to integers as the maximum program size or complexity that a compiled regex can have before an exception is thrown or a warning is logged, respectively. ``re2.max_program_size.error_level`` defaults to 100, and ``re2.max_program_size.warn_level`` has no default if unset (will not check/log a warning). Envoy emits two stats for tracking the program size of regexes: the histogram `re2.program_size`, which records the program size, and the counter `re2.exceeded_warn_level`, which is incremented each time the program size exceeds the warn level threshold.",
  })
  .annotate({ identifier: 'GoogleRE2' })

export type GoogleRE2 = Schema.Schema.Type<typeof GoogleRE2Schema>

export const RegexMatcherSchema = Schema.Struct({
  googleRe2: Schema.optionalKey(
    GoogleRE2Schema.annotate({ description: "Google's RE2 regex engine." }),
  ),
  regex: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The regex match string. The string must be supported by the configured engine.',
    }),
  ),
})
  .annotate({ description: 'A regex matcher designed for safety when used with untrusted input.' })
  .annotate({ identifier: 'RegexMatcher' })

export type RegexMatcher = Schema.Schema.Type<typeof RegexMatcherSchema>

export const StringMatcherSchema = Schema.Struct({
  exact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The input string must match exactly the string specified here. Examples: * *abc* only matches the value *abc*.',
    }),
  ),
  ignoreCase: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, indicates the exact/prefix/suffix matching should be case insensitive. This has no effect for the safe_regex match. For example, the matcher *data* will match both input string *Data* and *data* if set to true.',
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The input string must have the prefix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *abc.xyz*',
    }),
  ),
  regex: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The input string must match the regular expression specified here. The regex grammar is defined `here `_. Examples: * The regex ``\\d{3}`` matches the value *123* * The regex ``\\d{3}`` does not match the value *1234* * The regex ``\\d{3}`` does not match the value *123.456* .. attention:: This field has been deprecated in favor of `safe_regex` as it is not safe for use with untrusted input in all cases.',
    }),
  ),
  safeRegex: Schema.optionalKey(
    RegexMatcherSchema.annotate({
      description: 'The input string must match the regular expression specified here.',
    }),
  ),
  suffix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The input string must have the suffix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *xyz.abc*',
    }),
  ),
})
  .annotate({ description: 'Specifies the way to match a string. [#next-free-field: 7]' })
  .annotate({ identifier: 'StringMatcher' })

export type StringMatcher = Schema.Schema.Type<typeof StringMatcherSchema>

export const PathSegmentSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If specified, use the key to retrieve the value in a Struct.',
    }),
  ),
})
  .annotate({ description: 'Specifies the segment in a path to retrieve value from Struct.' })
  .annotate({ identifier: 'PathSegment' })

export type PathSegment = Schema.Schema.Type<typeof PathSegmentSchema>

export const DoubleRangeSchema = Schema.Struct({
  end: Schema.optionalKey(Schema.Number.annotate({ description: 'end of the range (exclusive)' })),
  start: Schema.optionalKey(
    Schema.Number.annotate({ description: 'start of the range (inclusive)' }),
  ),
})
  .annotate({
    description:
      'Specifies the double start and end of the range using half-open interval semantics [start, end).',
  })
  .annotate({ identifier: 'DoubleRange' })

export type DoubleRange = Schema.Schema.Type<typeof DoubleRangeSchema>

export const DoubleMatcherSchema = Schema.Struct({
  exact: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'If specified, the input double value must be equal to the value specified here.',
    }),
  ),
  range: Schema.optionalKey(
    DoubleRangeSchema.annotate({
      description:
        'If specified, the input double value must be in the range specified here. Note: The range is using half-open interval semantics [start, end).',
    }),
  ),
})
  .annotate({ description: 'Specifies the way to match a double value.' })
  .annotate({ identifier: 'DoubleMatcher' })

export type DoubleMatcher = Schema.Schema.Type<typeof DoubleMatcherSchema>

export const NullMatchSchema = Schema.Struct({})
  .annotate({ description: 'NullMatch is an empty message to specify a null value.' })
  .annotate({ identifier: 'NullMatch' })

export type NullMatch = Schema.Schema.Type<typeof NullMatchSchema>

type ValueMatcherType = {
  boolMatch?: boolean
  doubleMatch?: Schema.Schema.Type<typeof DoubleMatcherSchema>
  listMatch?: Schema.Schema.Type<typeof ListMatcherSchema>
  nullMatch?: Schema.Schema.Type<typeof NullMatchSchema>
  presentMatch?: boolean
  stringMatch?: Schema.Schema.Type<typeof StringMatcherSchema>
}

export const ValueMatcherSchema: Schema.Codec<ValueMatcherType, unknown> = Schema.Struct({
  boolMatch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If specified, a match occurs if and only if the target value is a bool value and is equal to this field.',
    }),
  ),
  doubleMatch: Schema.optionalKey(
    DoubleMatcherSchema.annotate({
      description:
        'If specified, a match occurs if and only if the target value is a double value and is matched to this field.',
    }),
  ),
  listMatch: Schema.optionalKey(
    Schema.suspend(() => ListMatcherSchema).annotate({
      description:
        'If specified, a match occurs if and only if the target value is a list value and is matched to this field.',
    }),
  ),
  nullMatch: Schema.optionalKey(
    NullMatchSchema.annotate({
      description: 'If specified, a match occurs if and only if the target value is a NullValue.',
    }),
  ),
  presentMatch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If specified, value match will be performed based on whether the path is referring to a valid primitive value in the metadata. If the path is referring to a non-primitive value, the result is always not matched.',
    }),
  ),
  stringMatch: Schema.optionalKey(
    StringMatcherSchema.annotate({
      description:
        'If specified, a match occurs if and only if the target value is a string value and is matched to this field.',
    }),
  ),
})
  .annotate({
    description:
      'Specifies the way to match a ProtobufWkt::Value. Primitive values and ListValue are supported. StructValue is not supported and is always not matched. [#next-free-field: 7]',
  })
  .annotate({ identifier: 'ValueMatcher' })

export type ValueMatcher = Schema.Schema.Type<typeof ValueMatcherSchema>

type ListMatcherType = { oneOf?: Schema.Schema.Type<typeof ValueMatcherSchema> }

export const ListMatcherSchema: Schema.Codec<ListMatcherType, unknown> = Schema.Struct({
  oneOf: Schema.optionalKey(
    Schema.suspend(() => ValueMatcherSchema).annotate({
      description:
        'If specified, at least one of the values in the list must match the value specified.',
    }),
  ),
})
  .annotate({ description: 'Specifies the way to match a list value.' })
  .annotate({ identifier: 'ListMatcher' })

export type ListMatcher = Schema.Schema.Type<typeof ListMatcherSchema>

export const StructMatcherSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.Array(PathSegmentSchema).annotate({
      description: 'The path to retrieve the Value from the Struct.',
    }),
  ),
  value: Schema.optionalKey(
    ValueMatcherSchema.annotate({
      description:
        'The StructMatcher is matched if the value retrieved by path is matched to this value.',
    }),
  ),
})
  .annotate({
    description:
      'StructMatcher provides a general interface to check if a given value is matched in google.protobuf.Struct. It uses `path` to retrieve the value from the struct and then check if it\'s matched to the specified value. For example, for the following Struct: .. code-block:: yaml fields: a: struct_value: fields: b: struct_value: fields: c: string_value: pro t: list_value: values: - string_value: m - string_value: n The following MetadataMatcher is matched as the path [a, b, c] will retrieve a string value "pro" from the Metadata which is matched to the specified prefix match. .. code-block:: yaml path: - key: a - key: b - key: c value: string_match: prefix: pr The following StructMatcher is matched as the code will match one of the string values in the list at the path [a, t]. .. code-block:: yaml path: - key: a - key: t value: list_match: one_of: string_match: exact: m An example use of StructMatcher is to match metadata in envoy.v*.core.Node.',
  })
  .annotate({ identifier: 'StructMatcher' })

export type StructMatcher = Schema.Schema.Type<typeof StructMatcherSchema>

export const NodeMatcherSchema = Schema.Struct({
  nodeId: Schema.optionalKey(
    StringMatcherSchema.annotate({ description: 'Specifies match criteria on the node id.' }),
  ),
  nodeMetadatas: Schema.optionalKey(
    Schema.Array(StructMatcherSchema).annotate({
      description: 'Specifies match criteria on the node metadata.',
    }),
  ),
})
  .annotate({ description: 'Specifies the way to match a Node. The match follows AND semantics.' })
  .annotate({ identifier: 'NodeMatcher' })

export type NodeMatcher = Schema.Schema.Type<typeof NodeMatcherSchema>

export const ClientStatusRequestSchema = Schema.Struct({
  nodeMatchers: Schema.optionalKey(
    Schema.Array(NodeMatcherSchema).annotate({
      description:
        'Management server can use these match criteria to identify clients. The match follows OR semantics.',
    }),
  ),
})
  .annotate({
    description: 'Request for client status of clients identified by a list of NodeMatchers.',
  })
  .annotate({ identifier: 'ClientStatusRequest' })

export type ClientStatusRequest = Schema.Schema.Type<typeof ClientStatusRequestSchema>

export const ClientStatusResponseSchema = Schema.Struct({
  config: Schema.optionalKey(
    Schema.Array(ClientConfigSchema).annotate({
      description: 'Client configs for the clients specified in the ClientStatusRequest.',
    }),
  ),
}).annotate({ identifier: 'ClientStatusResponse' })

export type ClientStatusResponse = Schema.Schema.Type<typeof ClientStatusResponseSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
