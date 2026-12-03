import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const PipeSchema = z
  .object({
    mode: z
      .uint32()
      .meta({ description: 'The mode for the Pipe. Not applicable for abstract sockets.' })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description:
          "Unix Domain Socket path. On Linux, paths starting with '@' will use the abstract namespace. The starting '@' is replaced by a null byte by Envoy. Paths starting with '@' will result in an error in environments other than Linux.",
      })
      .exactOptional(),
  })
  .meta({ ref: 'Pipe' })

export type Pipe = z.infer<typeof PipeSchema>

export const SocketAddressSchema = z
  .object({
    address: z
      .string()
      .meta({
        description:
          'The address for this socket. :ref:`Listeners ` will bind to the address. An empty address is not allowed. Specify ``0.0.0.0`` or ``::`` to bind to any address. [#comment:TODO(zuercher) reinstate when implemented: It is possible to distinguish a Listener address via the prefix/suffix matching in :ref:`FilterChainMatch `.] When used within an upstream :ref:`BindConfig `, the address controls the source address of outbound connections. For :ref:`clusters `, the cluster type determines whether the address must be an IP (*STATIC* or *EDS* clusters) or a hostname resolved by DNS (*STRICT_DNS* or *LOGICAL_DNS* clusters). Address resolution can be customized via :ref:`resolver_name `.',
      })
      .exactOptional(),
    ipv4Compat: z
      .boolean()
      .meta({
        description:
          'When binding to an IPv6 address above, this enables `IPv4 compatibility `_. Binding to ``::`` will allow both IPv4 and IPv6 connections, with peer IPv4 addresses mapped into IPv6 space as ``::FFFF:``.',
      })
      .exactOptional(),
    namedPort: z
      .string()
      .meta({
        description:
          'This is only valid if :ref:`resolver_name ` is specified below and the named resolver is capable of named port resolution.',
      })
      .exactOptional(),
    portValue: z.uint32().exactOptional(),
    protocol: z.enum(['TCP', 'UDP']).exactOptional(),
    resolverName: z
      .string()
      .meta({
        description:
          'The name of the custom resolver. This must have been registered with Envoy. If this is empty, a context dependent default applies. If the address is a concrete IP address, no resolution will occur. If address is a hostname this should be set for resolution other than DNS. Specifying a custom resolver with *STRICT_DNS* or *LOGICAL_DNS* will generate an error at runtime.',
      })
      .exactOptional(),
  })
  .meta({ description: '[#next-free-field: 7]' })
  .meta({ ref: 'SocketAddress' })

export type SocketAddress = z.infer<typeof SocketAddressSchema>

export const AddressSchema = z
  .object({ pipe: PipeSchema.exactOptional(), socketAddress: SocketAddressSchema.exactOptional() })
  .meta({
    description:
      'Addresses specify either a logical or physical address and port, which are used to tell Envoy where to bind/listen, connect to upstream and find management servers.',
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const SemanticVersionSchema = z
  .object({
    majorNumber: z.uint32().exactOptional(),
    minorNumber: z.uint32().exactOptional(),
    patch: z.uint32().exactOptional(),
  })
  .meta({
    description:
      'Envoy uses SemVer (https://semver.org/). Major/minor versions indicate expected behaviors and APIs, the patch version field is used only for security fixes and can be generally ignored.',
  })
  .meta({ ref: 'SemanticVersion' })

export type SemanticVersion = z.infer<typeof SemanticVersionSchema>

export const BuildVersionSchema = z
  .object({
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Free-form build information. Envoy defines several well known keys in the source/common/version/version.h file',
      })
      .exactOptional(),
    version: SemanticVersionSchema.meta({
      description: 'SemVer version of extension.',
    }).exactOptional(),
  })
  .meta({
    description:
      "BuildVersion combines SemVer version of extension with free-form build information (i.e. 'alpha', 'private-build') as a set of strings.",
  })
  .meta({ ref: 'BuildVersion' })

export type BuildVersion = z.infer<typeof BuildVersionSchema>

export const ExtensionSchema = z
  .object({
    category: z
      .string()
      .meta({
        description:
          'Category of the extension. Extension category names use reverse DNS notation. For instance "envoy.filters.listener" for Envoy\'s built-in listener filters or "com.acme.filters.http" for HTTP filters from acme.com vendor. [#comment:',
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({
        description:
          'Indicates that the extension is present but was disabled via dynamic configuration.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'This is the name of the Envoy filter as specified in the Envoy configuration, e.g. envoy.filters.http.router, com.acme.widget.',
      })
      .exactOptional(),
    typeDescriptor: z
      .string()
      .meta({
        description:
          '[#not-implemented-hide:] Type descriptor of extension configuration proto. [#comment:',
      })
      .exactOptional(),
    version: BuildVersionSchema.meta({
      description:
        'The version is a property of the extension and maintained independently of other extensions and the Envoy API. This field is not set when extension did not provide version information.',
    }).exactOptional(),
  })
  .meta({ description: 'Version and identification for an Envoy extension. [#next-free-field: 6]' })
  .meta({ ref: 'Extension' })

export type Extension = z.infer<typeof ExtensionSchema>

export const LocalitySchema = z
  .object({
    region: z
      .string()
      .meta({ description: 'Region this :ref:`zone ` belongs to.' })
      .exactOptional(),
    subZone: z
      .string()
      .meta({
        description:
          'When used for locality of upstream hosts, this field further splits zone into smaller chunks of sub-zones so they can be load balanced independently.',
      })
      .exactOptional(),
    zone: z
      .string()
      .meta({
        description:
          'Defines the local service zone where Envoy is running. Though optional, it should be set if discovery service routing is used and the discovery service exposes :ref:`zone data `, either in this message or via :option:`--service-zone`. The meaning of zone is context dependent, e.g. `Availability Zone (AZ) `_ on AWS, `Zone `_ on GCP, etc.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Identifies location of where either Envoy runs or where upstream hosts run.',
  })
  .meta({ ref: 'Locality' })

export type Locality = z.infer<typeof LocalitySchema>

export const NodeSchema = z
  .object({
    buildVersion: z
      .string()
      .meta({
        description:
          'This is motivated by informing a management server during canary which version of Envoy is being tested in a heterogeneous fleet. This will be set by Envoy in management server RPCs. This field is deprecated in favor of the user_agent_name and user_agent_version values.',
      })
      .exactOptional(),
    clientFeatures: z
      .array(z.string())
      .meta({
        description:
          'Client feature support list. These are well known features described in the Envoy API repository for a given major version of an API. Client features use reverse DNS naming scheme, for example `com.acme.feature`. See :ref:`the list of features ` that xDS client may support.',
      })
      .exactOptional(),
    cluster: z
      .string()
      .meta({
        description:
          'Defines the local service cluster name where Envoy is running. Though optional, it should be set if any of the following features are used: :ref:`statsd `, :ref:`health check cluster verification `, :ref:`runtime override directory `, :ref:`user agent addition `, :ref:`HTTP global rate limiting `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-cluster`.',
      })
      .exactOptional(),
    extensions: z
      .array(ExtensionSchema)
      .meta({ description: 'List of extensions and their versions supported by the node.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'An opaque node identifier for the Envoy node. This also provides the local service node name. It should be set if any of the following features are used: :ref:`statsd `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-node`.',
      })
      .exactOptional(),
    listeningAddresses: z
      .array(AddressSchema)
      .meta({
        description:
          'Known listening ports on the node as a generic hint to the management server for filtering :ref:`listeners ` to be returned. For example, if there is a listener bound to port 80, the list can optionally contain the SocketAddress `(0.0.0.0,80)`. The field is optional and just a hint.',
      })
      .exactOptional(),
    locality: LocalitySchema.meta({
      description: 'Locality specifying where the Envoy instance is running.',
    }).exactOptional(),
    metadata: z
      .record(z.string(), z.any().meta({ description: 'Properties of the object.' }))
      .meta({
        description:
          'Opaque metadata extending the node identifier. Envoy will pass this directly to the management server.',
      })
      .exactOptional(),
    userAgentBuildVersion: BuildVersionSchema.meta({
      description: 'Structured version of the entity requesting config.',
    }).exactOptional(),
    userAgentName: z
      .string()
      .meta({
        description:
          'Free-form string that identifies the entity requesting config. E.g. "envoy" or "grpc"',
      })
      .exactOptional(),
    userAgentVersion: z
      .string()
      .meta({
        description:
          'Free-form string that identifies the version of the entity requesting config. E.g. "1.12.2" or "abcd1234", or "SpecialEnvoyBuild"',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Identifies a specific Envoy instance. The node identifier is presented to the management server, which may use this identifier to distinguish per Envoy configuration for serving. [#next-free-field: 12]',
  })
  .meta({ ref: 'Node' })

export type Node = z.infer<typeof NodeSchema>

export const DynamicClusterSchema = z
  .object({
    cluster: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'The cluster config.' })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({ description: 'The timestamp when the Cluster was last updated.' })
      .exactOptional(),
    versionInfo: z
      .string()
      .meta({
        description:
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the cluster was loaded. In the future, discrete per-cluster versions may be supported by the API.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes a dynamically loaded cluster via the CDS API.' })
  .meta({ ref: 'DynamicCluster' })

export type DynamicCluster = z.infer<typeof DynamicClusterSchema>

export const StaticClusterSchema = z
  .object({
    cluster: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'The cluster config.' })
      .exactOptional(),
    lastUpdated: z
      .string()
      .meta({ description: 'The timestamp when the Cluster was last updated.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes a statically loaded cluster.' })
  .meta({ ref: 'StaticCluster' })

export type StaticCluster = z.infer<typeof StaticClusterSchema>

export const ClustersConfigDumpSchema = z
  .object({
    dynamicActiveClusters: z
      .array(DynamicClusterSchema)
      .meta({
        description:
          'The dynamically loaded active clusters. These are clusters that are available to service data plane traffic.',
      })
      .exactOptional(),
    dynamicWarmingClusters: z
      .array(DynamicClusterSchema)
      .meta({
        description:
          'The dynamically loaded warming clusters. These are clusters that are currently undergoing warming in preparation to service data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the warming clusters should generally be discarded.',
      })
      .exactOptional(),
    staticClusters: z
      .array(StaticClusterSchema)
      .meta({ description: 'The statically loaded cluster configs.' })
      .exactOptional(),
    versionInfo: z
      .string()
      .meta({
        description:
          'This is the :ref:`version_info ` in the last processed CDS discovery response. If there are only static bootstrap clusters, this field will be "".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Envoy's cluster manager fills this message with all currently known clusters. Cluster configuration information can be used to recreate an Envoy configuration by populating all clusters as static clusters or by returning them in a CDS response.",
  })
  .meta({ ref: 'ClustersConfigDump' })

export type ClustersConfigDump = z.infer<typeof ClustersConfigDumpSchema>

export const DynamicListenerStateSchema = z
  .object({
    lastUpdated: z
      .string()
      .meta({ description: 'The timestamp when the Listener was last successfully updated.' })
      .exactOptional(),
    listener: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'The listener config.' })
      .exactOptional(),
    versionInfo: z
      .string()
      .meta({
        description:
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the listener was loaded. In the future, discrete per-listener versions may be supported by the API.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DynamicListenerState' })

export type DynamicListenerState = z.infer<typeof DynamicListenerStateSchema>

export const UpdateFailureStateSchema = z
  .object({
    details: z
      .string()
      .meta({ description: 'Details about the last failed update attempt.' })
      .exactOptional(),
    failedConfiguration: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'What the component configuration would have been if the update had succeeded.',
      })
      .exactOptional(),
    lastUpdateAttempt: z
      .string()
      .meta({ description: 'Time of the latest failed update attempt.' })
      .exactOptional(),
  })
  .meta({ ref: 'UpdateFailureState' })

export type UpdateFailureState = z.infer<typeof UpdateFailureStateSchema>

export const DynamicListenerSchema = z
  .object({
    activeState: DynamicListenerStateSchema.meta({
      description:
        'The listener state for any active listener by this name. These are listeners that are available to service data plane traffic.',
    }).exactOptional(),
    drainingState: DynamicListenerStateSchema.meta({
      description:
        'The listener state for any draining listener by this name. These are listeners that are currently undergoing draining in preparation to stop servicing data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the draining listeners should generally be discarded.',
    }).exactOptional(),
    errorState: UpdateFailureStateSchema.meta({
      description: 'Set if the last update failed, cleared after the next successful update.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The name or unique id of this listener, pulled from the DynamicListenerState config.',
      })
      .exactOptional(),
    warmingState: DynamicListenerStateSchema.meta({
      description:
        'The listener state for any warming listener by this name. These are listeners that are currently undergoing warming in preparation to service data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the warming listeners should generally be discarded.',
    }).exactOptional(),
  })
  .meta({
    description: 'Describes a dynamically loaded listener via the LDS API. [#next-free-field: 6]',
  })
  .meta({ ref: 'DynamicListener' })

export type DynamicListener = z.infer<typeof DynamicListenerSchema>

export const StaticListenerSchema = z
  .object({
    lastUpdated: z
      .string()
      .meta({ description: 'The timestamp when the Listener was last successfully updated.' })
      .exactOptional(),
    listener: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'The listener config.' })
      .exactOptional(),
  })
  .meta({ description: 'Describes a statically loaded listener.' })
  .meta({ ref: 'StaticListener' })

export type StaticListener = z.infer<typeof StaticListenerSchema>

export const ListenersConfigDumpSchema = z
  .object({
    dynamicListeners: z
      .array(DynamicListenerSchema)
      .meta({ description: 'State for any warming, active, or draining listeners.' })
      .exactOptional(),
    staticListeners: z
      .array(StaticListenerSchema)
      .meta({ description: 'The statically loaded listener configs.' })
      .exactOptional(),
    versionInfo: z
      .string()
      .meta({
        description:
          'This is the :ref:`version_info ` in the last processed LDS discovery response. If there are only static bootstrap listeners, this field will be "".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Envoy's listener manager fills this message with all currently known listeners. Listener configuration information can be used to recreate an Envoy configuration by populating all listeners as static listeners or by returning them in a LDS response.",
  })
  .meta({ ref: 'ListenersConfigDump' })

export type ListenersConfigDump = z.infer<typeof ListenersConfigDumpSchema>

export const DynamicRouteConfigSchema = z
  .object({
    lastUpdated: z
      .string()
      .meta({ description: 'The timestamp when the Route was last updated.' })
      .exactOptional(),
    routeConfig: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'The route config.' })
      .exactOptional(),
    versionInfo: z
      .string()
      .meta({
        description:
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the route configuration was loaded.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DynamicRouteConfig' })

export type DynamicRouteConfig = z.infer<typeof DynamicRouteConfigSchema>

export const StaticRouteConfigSchema = z
  .object({
    lastUpdated: z
      .string()
      .meta({ description: 'The timestamp when the Route was last updated.' })
      .exactOptional(),
    routeConfig: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: 'The route config.' })
      .exactOptional(),
  })
  .meta({ ref: 'StaticRouteConfig' })

export type StaticRouteConfig = z.infer<typeof StaticRouteConfigSchema>

export const RoutesConfigDumpSchema = z
  .object({
    dynamicRouteConfigs: z
      .array(DynamicRouteConfigSchema)
      .meta({ description: 'The dynamically loaded route configs.' })
      .exactOptional(),
    staticRouteConfigs: z
      .array(StaticRouteConfigSchema)
      .meta({ description: 'The statically loaded route configs.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Envoy's RDS implementation fills this message with all currently loaded routes, as described by their RouteConfiguration objects. Static routes that are either defined in the bootstrap configuration or defined inline while configuring listeners are separated from those configured dynamically via RDS. Route configuration information can be used to recreate an Envoy configuration by populating all routes as static routes or by returning them in RDS responses.",
  })
  .meta({ ref: 'RoutesConfigDump' })

export type RoutesConfigDump = z.infer<typeof RoutesConfigDumpSchema>

export const DynamicScopedRouteConfigsSchema = z
  .object({
    lastUpdated: z
      .string()
      .meta({ description: 'The timestamp when the scoped route config set was last updated.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name assigned to the scoped route configurations.' })
      .exactOptional(),
    scopedRouteConfigs: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({ description: 'The scoped route configurations.' })
      .exactOptional(),
    versionInfo: z
      .string()
      .meta({
        description:
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the scoped routes configuration was loaded.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'DynamicScopedRouteConfigs' })

export type DynamicScopedRouteConfigs = z.infer<typeof DynamicScopedRouteConfigsSchema>

export const InlineScopedRouteConfigsSchema = z
  .object({
    lastUpdated: z
      .string()
      .meta({ description: 'The timestamp when the scoped route config set was last updated.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name assigned to the scoped route configurations.' })
      .exactOptional(),
    scopedRouteConfigs: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({ description: 'The scoped route configurations.' })
      .exactOptional(),
  })
  .meta({ ref: 'InlineScopedRouteConfigs' })

export type InlineScopedRouteConfigs = z.infer<typeof InlineScopedRouteConfigsSchema>

export const ScopedRoutesConfigDumpSchema = z
  .object({
    dynamicScopedRouteConfigs: z
      .array(DynamicScopedRouteConfigsSchema)
      .meta({ description: 'The dynamically loaded scoped route configs.' })
      .exactOptional(),
    inlineScopedRouteConfigs: z
      .array(InlineScopedRouteConfigsSchema)
      .meta({ description: 'The statically loaded scoped route configs.' })
      .exactOptional(),
  })
  .meta({
    description:
      "Envoy's scoped RDS implementation fills this message with all currently loaded route configuration scopes (defined via ScopedRouteConfigurationsSet protos). This message lists both the scopes defined inline with the higher order object (i.e., the HttpConnectionManager) and the dynamically obtained scopes via the SRDS API.",
  })
  .meta({ ref: 'ScopedRoutesConfigDump' })

export type ScopedRoutesConfigDump = z.infer<typeof ScopedRoutesConfigDumpSchema>

export const PerXdsConfigSchema = z
  .object({
    clusterConfig: ClustersConfigDumpSchema.exactOptional(),
    listenerConfig: ListenersConfigDumpSchema.exactOptional(),
    routeConfig: RoutesConfigDumpSchema.exactOptional(),
    scopedRouteConfig: ScopedRoutesConfigDumpSchema.exactOptional(),
    status: z.enum(['UNKNOWN', 'SYNCED', 'NOT_SENT', 'STALE', 'ERROR']).exactOptional(),
  })
  .meta({ description: 'Detailed config (per xDS) with status. [#next-free-field: 6]' })
  .meta({ ref: 'PerXdsConfig' })

export type PerXdsConfig = z.infer<typeof PerXdsConfigSchema>

export const ClientConfigSchema = z
  .object({
    node: NodeSchema.meta({ description: 'Node for a particular client.' }).exactOptional(),
    xdsConfig: z.array(PerXdsConfigSchema).exactOptional(),
  })
  .meta({ description: 'All xds configs for a particular client.' })
  .meta({ ref: 'ClientConfig' })

export type ClientConfig = z.infer<typeof ClientConfigSchema>

export const GoogleRE2Schema = z
  .object({
    maxProgramSize: z
      .uint32()
      .meta({
        description:
          'This field controls the RE2 "program size" which is a rough estimate of how complex a compiled regex is to evaluate. A regex that has a program size greater than the configured value will fail to compile. In this case, the configured max program size can be increased or the regex can be simplified. If not specified, the default is 100. This field is deprecated; regexp validation should be performed on the management server instead of being done by each individual client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Google's `RE2 `_ regex engine. The regex string must adhere to the documented `syntax `_. The engine is designed to complete execution in linear time as well as limit the amount of memory used. Envoy supports program size checking via runtime. The runtime keys ``re2.max_program_size.error_level`` and ``re2.max_program_size.warn_level`` can be set to integers as the maximum program size or complexity that a compiled regex can have before an exception is thrown or a warning is logged, respectively. ``re2.max_program_size.error_level`` defaults to 100, and ``re2.max_program_size.warn_level`` has no default if unset (will not check/log a warning). Envoy emits two stats for tracking the program size of regexes: the histogram `re2.program_size`, which records the program size, and the counter `re2.exceeded_warn_level`, which is incremented each time the program size exceeds the warn level threshold.",
  })
  .meta({ ref: 'GoogleRE2' })

export type GoogleRE2 = z.infer<typeof GoogleRE2Schema>

export const RegexMatcherSchema = z
  .object({
    googleRe2: GoogleRE2Schema.meta({ description: "Google's RE2 regex engine." }).exactOptional(),
    regex: z
      .string()
      .meta({
        description:
          'The regex match string. The string must be supported by the configured engine.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A regex matcher designed for safety when used with untrusted input.' })
  .meta({ ref: 'RegexMatcher' })

export type RegexMatcher = z.infer<typeof RegexMatcherSchema>

export const StringMatcherSchema = z
  .object({
    exact: z
      .string()
      .meta({
        description:
          'The input string must match exactly the string specified here. Examples: * *abc* only matches the value *abc*.',
      })
      .exactOptional(),
    ignoreCase: z
      .boolean()
      .meta({
        description:
          'If true, indicates the exact/prefix/suffix matching should be case insensitive. This has no effect for the safe_regex match. For example, the matcher *data* will match both input string *Data* and *data* if set to true.',
      })
      .exactOptional(),
    prefix: z
      .string()
      .meta({
        description:
          'The input string must have the prefix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *abc.xyz*',
      })
      .exactOptional(),
    regex: z
      .string()
      .meta({
        description:
          'The input string must match the regular expression specified here. The regex grammar is defined `here `_. Examples: * The regex ``\\d{3}`` matches the value *123* * The regex ``\\d{3}`` does not match the value *1234* * The regex ``\\d{3}`` does not match the value *123.456* .. attention:: This field has been deprecated in favor of `safe_regex` as it is not safe for use with untrusted input in all cases.',
      })
      .exactOptional(),
    safeRegex: RegexMatcherSchema.meta({
      description: 'The input string must match the regular expression specified here.',
    }).exactOptional(),
    suffix: z
      .string()
      .meta({
        description:
          'The input string must have the suffix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *xyz.abc*',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the way to match a string. [#next-free-field: 7]' })
  .meta({ ref: 'StringMatcher' })

export type StringMatcher = z.infer<typeof StringMatcherSchema>

export const PathSegmentSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'If specified, use the key to retrieve the value in a Struct.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the segment in a path to retrieve value from Struct.' })
  .meta({ ref: 'PathSegment' })

export type PathSegment = z.infer<typeof PathSegmentSchema>

export const DoubleRangeSchema = z
  .object({
    end: z.number().meta({ description: 'end of the range (exclusive)' }).exactOptional(),
    start: z.number().meta({ description: 'start of the range (inclusive)' }).exactOptional(),
  })
  .meta({
    description:
      'Specifies the double start and end of the range using half-open interval semantics [start, end).',
  })
  .meta({ ref: 'DoubleRange' })

export type DoubleRange = z.infer<typeof DoubleRangeSchema>

export const DoubleMatcherSchema = z
  .object({
    exact: z
      .number()
      .meta({
        description:
          'If specified, the input double value must be equal to the value specified here.',
      })
      .exactOptional(),
    range: DoubleRangeSchema.meta({
      description:
        'If specified, the input double value must be in the range specified here. Note: The range is using half-open interval semantics [start, end).',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies the way to match a double value.' })
  .meta({ ref: 'DoubleMatcher' })

export type DoubleMatcher = z.infer<typeof DoubleMatcherSchema>

export const NullMatchSchema = z
  .object({})
  .meta({ description: 'NullMatch is an empty message to specify a null value.' })
  .meta({ ref: 'NullMatch' })

export type NullMatch = z.infer<typeof NullMatchSchema>

type ValueMatcherType = {
  boolMatch?: boolean
  doubleMatch?: z.infer<typeof DoubleMatcherSchema>
  listMatch?: z.infer<typeof ListMatcherSchema>
  nullMatch?: z.infer<typeof NullMatchSchema>
  presentMatch?: boolean
  stringMatch?: z.infer<typeof StringMatcherSchema>
}

export const ValueMatcherSchema: z.ZodType<ValueMatcherType> = z
  .object({
    boolMatch: z
      .boolean()
      .meta({
        description:
          'If specified, a match occurs if and only if the target value is a bool value and is equal to this field.',
      })
      .exactOptional(),
    doubleMatch: DoubleMatcherSchema.meta({
      description:
        'If specified, a match occurs if and only if the target value is a double value and is matched to this field.',
    }).exactOptional(),
    listMatch: z
      .lazy(() => ListMatcherSchema)
      .meta({
        description:
          'If specified, a match occurs if and only if the target value is a list value and is matched to this field.',
      })
      .exactOptional(),
    nullMatch: NullMatchSchema.meta({
      description: 'If specified, a match occurs if and only if the target value is a NullValue.',
    }).exactOptional(),
    presentMatch: z
      .boolean()
      .meta({
        description:
          'If specified, value match will be performed based on whether the path is referring to a valid primitive value in the metadata. If the path is referring to a non-primitive value, the result is always not matched.',
      })
      .exactOptional(),
    stringMatch: StringMatcherSchema.meta({
      description:
        'If specified, a match occurs if and only if the target value is a string value and is matched to this field.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Specifies the way to match a ProtobufWkt::Value. Primitive values and ListValue are supported. StructValue is not supported and is always not matched. [#next-free-field: 7]',
  })
  .meta({ ref: 'ValueMatcher' })

export type ValueMatcher = z.infer<typeof ValueMatcherSchema>

type ListMatcherType = { oneOf?: z.infer<typeof ValueMatcherSchema> }

export const ListMatcherSchema: z.ZodType<ListMatcherType> = z
  .object({
    oneOf: z
      .lazy(() => ValueMatcherSchema)
      .meta({
        description:
          'If specified, at least one of the values in the list must match the value specified.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the way to match a list value.' })
  .meta({ ref: 'ListMatcher' })

export type ListMatcher = z.infer<typeof ListMatcherSchema>

export const StructMatcherSchema = z
  .object({
    path: z
      .array(PathSegmentSchema)
      .meta({ description: 'The path to retrieve the Value from the Struct.' })
      .exactOptional(),
    value: ValueMatcherSchema.meta({
      description:
        'The StructMatcher is matched if the value retrieved by path is matched to this value.',
    }).exactOptional(),
  })
  .meta({
    description:
      'StructMatcher provides a general interface to check if a given value is matched in google.protobuf.Struct. It uses `path` to retrieve the value from the struct and then check if it\'s matched to the specified value. For example, for the following Struct: .. code-block:: yaml fields: a: struct_value: fields: b: struct_value: fields: c: string_value: pro t: list_value: values: - string_value: m - string_value: n The following MetadataMatcher is matched as the path [a, b, c] will retrieve a string value "pro" from the Metadata which is matched to the specified prefix match. .. code-block:: yaml path: - key: a - key: b - key: c value: string_match: prefix: pr The following StructMatcher is matched as the code will match one of the string values in the list at the path [a, t]. .. code-block:: yaml path: - key: a - key: t value: list_match: one_of: string_match: exact: m An example use of StructMatcher is to match metadata in envoy.v*.core.Node.',
  })
  .meta({ ref: 'StructMatcher' })

export type StructMatcher = z.infer<typeof StructMatcherSchema>

export const NodeMatcherSchema = z
  .object({
    nodeId: StringMatcherSchema.meta({
      description: 'Specifies match criteria on the node id.',
    }).exactOptional(),
    nodeMetadatas: z
      .array(StructMatcherSchema)
      .meta({ description: 'Specifies match criteria on the node metadata.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies the way to match a Node. The match follows AND semantics.' })
  .meta({ ref: 'NodeMatcher' })

export type NodeMatcher = z.infer<typeof NodeMatcherSchema>

export const ClientStatusRequestSchema = z
  .object({
    nodeMatchers: z
      .array(NodeMatcherSchema)
      .meta({
        description:
          'Management server can use these match criteria to identify clients. The match follows OR semantics.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request for client status of clients identified by a list of NodeMatchers.',
  })
  .meta({ ref: 'ClientStatusRequest' })

export type ClientStatusRequest = z.infer<typeof ClientStatusRequestSchema>

export const ClientStatusResponseSchema = z
  .object({
    config: z
      .array(ClientConfigSchema)
      .meta({ description: 'Client configs for the clients specified in the ClientStatusRequest.' })
      .exactOptional(),
  })
  .meta({ ref: 'ClientStatusResponse' })

export type ClientStatusResponse = z.infer<typeof ClientStatusResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
