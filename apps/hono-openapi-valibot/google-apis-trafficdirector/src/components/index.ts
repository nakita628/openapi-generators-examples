import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PipeSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.description('The mode for the Pipe. Not applicable for abstract sockets.'),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          "Unix Domain Socket path. On Linux, paths starting with '@' will use the abstract namespace. The starting '@' is replaced by a null byte by Envoy. Paths starting with '@' will result in an error in environments other than Linux.",
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Pipe' }),
)

export type Pipe = v.InferOutput<typeof PipeSchema>

export const SocketAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description(
            'The address for this socket. :ref:`Listeners ` will bind to the address. An empty address is not allowed. Specify ``0.0.0.0`` or ``::`` to bind to any address. [#comment:TODO(zuercher) reinstate when implemented: It is possible to distinguish a Listener address via the prefix/suffix matching in :ref:`FilterChainMatch `.] When used within an upstream :ref:`BindConfig `, the address controls the source address of outbound connections. For :ref:`clusters `, the cluster type determines whether the address must be an IP (*STATIC* or *EDS* clusters) or a hostname resolved by DNS (*STRICT_DNS* or *LOGICAL_DNS* clusters). Address resolution can be customized via :ref:`resolver_name `.',
          ),
        ),
        ipv4Compat: v.pipe(
          v.boolean(),
          v.description(
            'When binding to an IPv6 address above, this enables `IPv4 compatibility `_. Binding to ``::`` will allow both IPv4 and IPv6 connections, with peer IPv4 addresses mapped into IPv6 space as ``::FFFF:``.',
          ),
        ),
        namedPort: v.pipe(
          v.string(),
          v.description(
            'This is only valid if :ref:`resolver_name ` is specified below and the named resolver is capable of named port resolution.',
          ),
        ),
        portValue: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        protocol: v.picklist(['TCP', 'UDP']),
        resolverName: v.pipe(
          v.string(),
          v.description(
            'The name of the custom resolver. This must have been registered with Envoy. If this is empty, a context dependent default applies. If the address is a concrete IP address, no resolution will occur. If address is a hostname this should be set for resolution other than DNS. Specifying a custom resolver with *STRICT_DNS* or *LOGICAL_DNS* will generate an error at runtime.',
          ),
        ),
      }),
    ),
    v.description('[#next-free-field: 7]'),
  ),
  v.metadata({ ref: 'SocketAddress' }),
)

export type SocketAddress = v.InferOutput<typeof SocketAddressSchema>

export const AddressSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ pipe: PipeSchema, socketAddress: SocketAddressSchema })),
    v.description(
      'Addresses specify either a logical or physical address and port, which are used to tell Envoy where to bind/listen, connect to upstream and find management servers.',
    ),
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const SemanticVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        majorNumber: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        minorNumber: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        patch: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
      }),
    ),
    v.description(
      'Envoy uses SemVer (https://semver.org/). Major/minor versions indicate expected behaviors and APIs, the patch version field is used only for security fixes and can be generally ignored.',
    ),
  ),
  v.metadata({ ref: 'SemanticVersion' }),
)

export type SemanticVersion = v.InferOutput<typeof SemanticVersionSchema>

export const BuildVersionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        metadata: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Free-form build information. Envoy defines several well known keys in the source/common/version/version.h file',
          ),
        ),
        version: v.pipe(SemanticVersionSchema, v.description('SemVer version of extension.')),
      }),
    ),
    v.description(
      "BuildVersion combines SemVer version of extension with free-form build information (i.e. 'alpha', 'private-build') as a set of strings.",
    ),
  ),
  v.metadata({ ref: 'BuildVersion' }),
)

export type BuildVersion = v.InferOutput<typeof BuildVersionSchema>

export const ExtensionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.string(),
          v.description(
            'Category of the extension. Extension category names use reverse DNS notation. For instance "envoy.filters.listener" for Envoy\'s built-in listener filters or "com.acme.filters.http" for HTTP filters from acme.com vendor. [#comment:',
          ),
        ),
        disabled: v.pipe(
          v.boolean(),
          v.description(
            'Indicates that the extension is present but was disabled via dynamic configuration.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'This is the name of the Envoy filter as specified in the Envoy configuration, e.g. envoy.filters.http.router, com.acme.widget.',
          ),
        ),
        typeDescriptor: v.pipe(
          v.string(),
          v.description(
            '[#not-implemented-hide:] Type descriptor of extension configuration proto. [#comment:',
          ),
        ),
        version: v.pipe(
          BuildVersionSchema,
          v.description(
            'The version is a property of the extension and maintained independently of other extensions and the Envoy API. This field is not set when extension did not provide version information.',
          ),
        ),
      }),
    ),
    v.description('Version and identification for an Envoy extension. [#next-free-field: 6]'),
  ),
  v.metadata({ ref: 'Extension' }),
)

export type Extension = v.InferOutput<typeof ExtensionSchema>

export const LocalitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        region: v.pipe(v.string(), v.description('Region this :ref:`zone ` belongs to.')),
        subZone: v.pipe(
          v.string(),
          v.description(
            'When used for locality of upstream hosts, this field further splits zone into smaller chunks of sub-zones so they can be load balanced independently.',
          ),
        ),
        zone: v.pipe(
          v.string(),
          v.description(
            'Defines the local service zone where Envoy is running. Though optional, it should be set if discovery service routing is used and the discovery service exposes :ref:`zone data `, either in this message or via :option:`--service-zone`. The meaning of zone is context dependent, e.g. `Availability Zone (AZ) `_ on AWS, `Zone `_ on GCP, etc.',
          ),
        ),
      }),
    ),
    v.description('Identifies location of where either Envoy runs or where upstream hosts run.'),
  ),
  v.metadata({ ref: 'Locality' }),
)

export type Locality = v.InferOutput<typeof LocalitySchema>

export const NodeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buildVersion: v.pipe(
          v.string(),
          v.description(
            'This is motivated by informing a management server during canary which version of Envoy is being tested in a heterogeneous fleet. This will be set by Envoy in management server RPCs. This field is deprecated in favor of the user_agent_name and user_agent_version values.',
          ),
        ),
        clientFeatures: v.pipe(
          v.array(v.string()),
          v.description(
            'Client feature support list. These are well known features described in the Envoy API repository for a given major version of an API. Client features use reverse DNS naming scheme, for example `com.acme.feature`. See :ref:`the list of features ` that xDS client may support.',
          ),
        ),
        cluster: v.pipe(
          v.string(),
          v.description(
            'Defines the local service cluster name where Envoy is running. Though optional, it should be set if any of the following features are used: :ref:`statsd `, :ref:`health check cluster verification `, :ref:`runtime override directory `, :ref:`user agent addition `, :ref:`HTTP global rate limiting `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-cluster`.',
          ),
        ),
        extensions: v.pipe(
          v.array(ExtensionSchema),
          v.description('List of extensions and their versions supported by the node.'),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'An opaque node identifier for the Envoy node. This also provides the local service node name. It should be set if any of the following features are used: :ref:`statsd `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-node`.',
          ),
        ),
        listeningAddresses: v.pipe(
          v.array(AddressSchema),
          v.description(
            'Known listening ports on the node as a generic hint to the management server for filtering :ref:`listeners ` to be returned. For example, if there is a listener bound to port 80, the list can optionally contain the SocketAddress `(0.0.0.0,80)`. The field is optional and just a hint.',
          ),
        ),
        locality: v.pipe(
          LocalitySchema,
          v.description('Locality specifying where the Envoy instance is running.'),
        ),
        metadata: v.pipe(
          v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
          v.description(
            'Opaque metadata extending the node identifier. Envoy will pass this directly to the management server.',
          ),
        ),
        userAgentBuildVersion: v.pipe(
          BuildVersionSchema,
          v.description('Structured version of the entity requesting config.'),
        ),
        userAgentName: v.pipe(
          v.string(),
          v.description(
            'Free-form string that identifies the entity requesting config. E.g. "envoy" or "grpc"',
          ),
        ),
        userAgentVersion: v.pipe(
          v.string(),
          v.description(
            'Free-form string that identifies the version of the entity requesting config. E.g. "1.12.2" or "abcd1234", or "SpecialEnvoyBuild"',
          ),
        ),
      }),
    ),
    v.description(
      'Identifies a specific Envoy instance. The node identifier is presented to the management server, which may use this identifier to distinguish per Envoy configuration for serving. [#next-free-field: 12]',
    ),
  ),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const DynamicClusterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cluster: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description('The cluster config.'),
        ),
        lastUpdated: v.pipe(
          v.string(),
          v.description('The timestamp when the Cluster was last updated.'),
        ),
        versionInfo: v.pipe(
          v.string(),
          v.description(
            'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the cluster was loaded. In the future, discrete per-cluster versions may be supported by the API.',
          ),
        ),
      }),
    ),
    v.description('Describes a dynamically loaded cluster via the CDS API.'),
  ),
  v.metadata({ ref: 'DynamicCluster' }),
)

export type DynamicCluster = v.InferOutput<typeof DynamicClusterSchema>

export const StaticClusterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        cluster: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description('The cluster config.'),
        ),
        lastUpdated: v.pipe(
          v.string(),
          v.description('The timestamp when the Cluster was last updated.'),
        ),
      }),
    ),
    v.description('Describes a statically loaded cluster.'),
  ),
  v.metadata({ ref: 'StaticCluster' }),
)

export type StaticCluster = v.InferOutput<typeof StaticClusterSchema>

export const ClustersConfigDumpSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dynamicActiveClusters: v.pipe(
          v.array(DynamicClusterSchema),
          v.description(
            'The dynamically loaded active clusters. These are clusters that are available to service data plane traffic.',
          ),
        ),
        dynamicWarmingClusters: v.pipe(
          v.array(DynamicClusterSchema),
          v.description(
            'The dynamically loaded warming clusters. These are clusters that are currently undergoing warming in preparation to service data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the warming clusters should generally be discarded.',
          ),
        ),
        staticClusters: v.pipe(
          v.array(StaticClusterSchema),
          v.description('The statically loaded cluster configs.'),
        ),
        versionInfo: v.pipe(
          v.string(),
          v.description(
            'This is the :ref:`version_info ` in the last processed CDS discovery response. If there are only static bootstrap clusters, this field will be "".',
          ),
        ),
      }),
    ),
    v.description(
      "Envoy's cluster manager fills this message with all currently known clusters. Cluster configuration information can be used to recreate an Envoy configuration by populating all clusters as static clusters or by returning them in a CDS response.",
    ),
  ),
  v.metadata({ ref: 'ClustersConfigDump' }),
)

export type ClustersConfigDump = v.InferOutput<typeof ClustersConfigDumpSchema>

export const DynamicListenerStateSchema = v.pipe(
  v.partial(
    v.object({
      lastUpdated: v.pipe(
        v.string(),
        v.description('The timestamp when the Listener was last successfully updated.'),
      ),
      listener: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('The listener config.'),
      ),
      versionInfo: v.pipe(
        v.string(),
        v.description(
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the listener was loaded. In the future, discrete per-listener versions may be supported by the API.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DynamicListenerState' }),
)

export type DynamicListenerState = v.InferOutput<typeof DynamicListenerStateSchema>

export const UpdateFailureStateSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(v.string(), v.description('Details about the last failed update attempt.')),
      failedConfiguration: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'What the component configuration would have been if the update had succeeded.',
        ),
      ),
      lastUpdateAttempt: v.pipe(
        v.string(),
        v.description('Time of the latest failed update attempt.'),
      ),
    }),
  ),
  v.metadata({ ref: 'UpdateFailureState' }),
)

export type UpdateFailureState = v.InferOutput<typeof UpdateFailureStateSchema>

export const DynamicListenerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activeState: v.pipe(
          DynamicListenerStateSchema,
          v.description(
            'The listener state for any active listener by this name. These are listeners that are available to service data plane traffic.',
          ),
        ),
        drainingState: v.pipe(
          DynamicListenerStateSchema,
          v.description(
            'The listener state for any draining listener by this name. These are listeners that are currently undergoing draining in preparation to stop servicing data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the draining listeners should generally be discarded.',
          ),
        ),
        errorState: v.pipe(
          UpdateFailureStateSchema,
          v.description('Set if the last update failed, cleared after the next successful update.'),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name or unique id of this listener, pulled from the DynamicListenerState config.',
          ),
        ),
        warmingState: v.pipe(
          DynamicListenerStateSchema,
          v.description(
            'The listener state for any warming listener by this name. These are listeners that are currently undergoing warming in preparation to service data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the warming listeners should generally be discarded.',
          ),
        ),
      }),
    ),
    v.description('Describes a dynamically loaded listener via the LDS API. [#next-free-field: 6]'),
  ),
  v.metadata({ ref: 'DynamicListener' }),
)

export type DynamicListener = v.InferOutput<typeof DynamicListenerSchema>

export const StaticListenerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        lastUpdated: v.pipe(
          v.string(),
          v.description('The timestamp when the Listener was last successfully updated.'),
        ),
        listener: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description('The listener config.'),
        ),
      }),
    ),
    v.description('Describes a statically loaded listener.'),
  ),
  v.metadata({ ref: 'StaticListener' }),
)

export type StaticListener = v.InferOutput<typeof StaticListenerSchema>

export const ListenersConfigDumpSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dynamicListeners: v.pipe(
          v.array(DynamicListenerSchema),
          v.description('State for any warming, active, or draining listeners.'),
        ),
        staticListeners: v.pipe(
          v.array(StaticListenerSchema),
          v.description('The statically loaded listener configs.'),
        ),
        versionInfo: v.pipe(
          v.string(),
          v.description(
            'This is the :ref:`version_info ` in the last processed LDS discovery response. If there are only static bootstrap listeners, this field will be "".',
          ),
        ),
      }),
    ),
    v.description(
      "Envoy's listener manager fills this message with all currently known listeners. Listener configuration information can be used to recreate an Envoy configuration by populating all listeners as static listeners or by returning them in a LDS response.",
    ),
  ),
  v.metadata({ ref: 'ListenersConfigDump' }),
)

export type ListenersConfigDump = v.InferOutput<typeof ListenersConfigDumpSchema>

export const DynamicRouteConfigSchema = v.pipe(
  v.partial(
    v.object({
      lastUpdated: v.pipe(
        v.string(),
        v.description('The timestamp when the Route was last updated.'),
      ),
      routeConfig: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('The route config.'),
      ),
      versionInfo: v.pipe(
        v.string(),
        v.description(
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the route configuration was loaded.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DynamicRouteConfig' }),
)

export type DynamicRouteConfig = v.InferOutput<typeof DynamicRouteConfigSchema>

export const StaticRouteConfigSchema = v.pipe(
  v.partial(
    v.object({
      lastUpdated: v.pipe(
        v.string(),
        v.description('The timestamp when the Route was last updated.'),
      ),
      routeConfig: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description('The route config.'),
      ),
    }),
  ),
  v.metadata({ ref: 'StaticRouteConfig' }),
)

export type StaticRouteConfig = v.InferOutput<typeof StaticRouteConfigSchema>

export const RoutesConfigDumpSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dynamicRouteConfigs: v.pipe(
          v.array(DynamicRouteConfigSchema),
          v.description('The dynamically loaded route configs.'),
        ),
        staticRouteConfigs: v.pipe(
          v.array(StaticRouteConfigSchema),
          v.description('The statically loaded route configs.'),
        ),
      }),
    ),
    v.description(
      "Envoy's RDS implementation fills this message with all currently loaded routes, as described by their RouteConfiguration objects. Static routes that are either defined in the bootstrap configuration or defined inline while configuring listeners are separated from those configured dynamically via RDS. Route configuration information can be used to recreate an Envoy configuration by populating all routes as static routes or by returning them in RDS responses.",
    ),
  ),
  v.metadata({ ref: 'RoutesConfigDump' }),
)

export type RoutesConfigDump = v.InferOutput<typeof RoutesConfigDumpSchema>

export const DynamicScopedRouteConfigsSchema = v.pipe(
  v.partial(
    v.object({
      lastUpdated: v.pipe(
        v.string(),
        v.description('The timestamp when the scoped route config set was last updated.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name assigned to the scoped route configurations.'),
      ),
      scopedRouteConfigs: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description('The scoped route configurations.'),
      ),
      versionInfo: v.pipe(
        v.string(),
        v.description(
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the scoped routes configuration was loaded.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'DynamicScopedRouteConfigs' }),
)

export type DynamicScopedRouteConfigs = v.InferOutput<typeof DynamicScopedRouteConfigsSchema>

export const InlineScopedRouteConfigsSchema = v.pipe(
  v.partial(
    v.object({
      lastUpdated: v.pipe(
        v.string(),
        v.description('The timestamp when the scoped route config set was last updated.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name assigned to the scoped route configurations.'),
      ),
      scopedRouteConfigs: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description('The scoped route configurations.'),
      ),
    }),
  ),
  v.metadata({ ref: 'InlineScopedRouteConfigs' }),
)

export type InlineScopedRouteConfigs = v.InferOutput<typeof InlineScopedRouteConfigsSchema>

export const ScopedRoutesConfigDumpSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dynamicScopedRouteConfigs: v.pipe(
          v.array(DynamicScopedRouteConfigsSchema),
          v.description('The dynamically loaded scoped route configs.'),
        ),
        inlineScopedRouteConfigs: v.pipe(
          v.array(InlineScopedRouteConfigsSchema),
          v.description('The statically loaded scoped route configs.'),
        ),
      }),
    ),
    v.description(
      "Envoy's scoped RDS implementation fills this message with all currently loaded route configuration scopes (defined via ScopedRouteConfigurationsSet protos). This message lists both the scopes defined inline with the higher order object (i.e., the HttpConnectionManager) and the dynamically obtained scopes via the SRDS API.",
    ),
  ),
  v.metadata({ ref: 'ScopedRoutesConfigDump' }),
)

export type ScopedRoutesConfigDump = v.InferOutput<typeof ScopedRoutesConfigDumpSchema>

export const PerXdsConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        clusterConfig: ClustersConfigDumpSchema,
        listenerConfig: ListenersConfigDumpSchema,
        routeConfig: RoutesConfigDumpSchema,
        scopedRouteConfig: ScopedRoutesConfigDumpSchema,
        status: v.picklist(['UNKNOWN', 'SYNCED', 'NOT_SENT', 'STALE', 'ERROR']),
      }),
    ),
    v.description('Detailed config (per xDS) with status. [#next-free-field: 6]'),
  ),
  v.metadata({ ref: 'PerXdsConfig' }),
)

export type PerXdsConfig = v.InferOutput<typeof PerXdsConfigSchema>

export const ClientConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        node: v.pipe(NodeSchema, v.description('Node for a particular client.')),
        xdsConfig: v.array(PerXdsConfigSchema),
      }),
    ),
    v.description('All xds configs for a particular client.'),
  ),
  v.metadata({ ref: 'ClientConfig' }),
)

export type ClientConfig = v.InferOutput<typeof ClientConfigSchema>

export const GoogleRE2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        maxProgramSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
          v.description(
            'This field controls the RE2 "program size" which is a rough estimate of how complex a compiled regex is to evaluate. A regex that has a program size greater than the configured value will fail to compile. In this case, the configured max program size can be increased or the regex can be simplified. If not specified, the default is 100. This field is deprecated; regexp validation should be performed on the management server instead of being done by each individual client.',
          ),
        ),
      }),
    ),
    v.description(
      "Google's `RE2 `_ regex engine. The regex string must adhere to the documented `syntax `_. The engine is designed to complete execution in linear time as well as limit the amount of memory used. Envoy supports program size checking via runtime. The runtime keys ``re2.max_program_size.error_level`` and ``re2.max_program_size.warn_level`` can be set to integers as the maximum program size or complexity that a compiled regex can have before an exception is thrown or a warning is logged, respectively. ``re2.max_program_size.error_level`` defaults to 100, and ``re2.max_program_size.warn_level`` has no default if unset (will not check/log a warning). Envoy emits two stats for tracking the program size of regexes: the histogram `re2.program_size`, which records the program size, and the counter `re2.exceeded_warn_level`, which is incremented each time the program size exceeds the warn level threshold.",
    ),
  ),
  v.metadata({ ref: 'GoogleRE2' }),
)

export type GoogleRE2 = v.InferOutput<typeof GoogleRE2Schema>

export const RegexMatcherSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        googleRe2: v.pipe(GoogleRE2Schema, v.description("Google's RE2 regex engine.")),
        regex: v.pipe(
          v.string(),
          v.description(
            'The regex match string. The string must be supported by the configured engine.',
          ),
        ),
      }),
    ),
    v.description('A regex matcher designed for safety when used with untrusted input.'),
  ),
  v.metadata({ ref: 'RegexMatcher' }),
)

export type RegexMatcher = v.InferOutput<typeof RegexMatcherSchema>

export const StringMatcherSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exact: v.pipe(
          v.string(),
          v.description(
            'The input string must match exactly the string specified here. Examples: * *abc* only matches the value *abc*.',
          ),
        ),
        ignoreCase: v.pipe(
          v.boolean(),
          v.description(
            'If true, indicates the exact/prefix/suffix matching should be case insensitive. This has no effect for the safe_regex match. For example, the matcher *data* will match both input string *Data* and *data* if set to true.',
          ),
        ),
        prefix: v.pipe(
          v.string(),
          v.description(
            'The input string must have the prefix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *abc.xyz*',
          ),
        ),
        regex: v.pipe(
          v.string(),
          v.description(
            'The input string must match the regular expression specified here. The regex grammar is defined `here `_. Examples: * The regex ``\\d{3}`` matches the value *123* * The regex ``\\d{3}`` does not match the value *1234* * The regex ``\\d{3}`` does not match the value *123.456* .. attention:: This field has been deprecated in favor of `safe_regex` as it is not safe for use with untrusted input in all cases.',
          ),
        ),
        safeRegex: v.pipe(
          RegexMatcherSchema,
          v.description('The input string must match the regular expression specified here.'),
        ),
        suffix: v.pipe(
          v.string(),
          v.description(
            'The input string must have the suffix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *xyz.abc*',
          ),
        ),
      }),
    ),
    v.description('Specifies the way to match a string. [#next-free-field: 7]'),
  ),
  v.metadata({ ref: 'StringMatcher' }),
)

export type StringMatcher = v.InferOutput<typeof StringMatcherSchema>

export const PathSegmentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        key: v.pipe(
          v.string(),
          v.description('If specified, use the key to retrieve the value in a Struct.'),
        ),
      }),
    ),
    v.description('Specifies the segment in a path to retrieve value from Struct.'),
  ),
  v.metadata({ ref: 'PathSegment' }),
)

export type PathSegment = v.InferOutput<typeof PathSegmentSchema>

export const DoubleRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        end: v.pipe(v.number(), v.description('end of the range (exclusive)')),
        start: v.pipe(v.number(), v.description('start of the range (inclusive)')),
      }),
    ),
    v.description(
      'Specifies the double start and end of the range using half-open interval semantics [start, end).',
    ),
  ),
  v.metadata({ ref: 'DoubleRange' }),
)

export type DoubleRange = v.InferOutput<typeof DoubleRangeSchema>

export const DoubleMatcherSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exact: v.pipe(
          v.number(),
          v.description(
            'If specified, the input double value must be equal to the value specified here.',
          ),
        ),
        range: v.pipe(
          DoubleRangeSchema,
          v.description(
            'If specified, the input double value must be in the range specified here. Note: The range is using half-open interval semantics [start, end).',
          ),
        ),
      }),
    ),
    v.description('Specifies the way to match a double value.'),
  ),
  v.metadata({ ref: 'DoubleMatcher' }),
)

export type DoubleMatcher = v.InferOutput<typeof DoubleMatcherSchema>

export const NullMatchSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('NullMatch is an empty message to specify a null value.'),
  ),
  v.metadata({ ref: 'NullMatch' }),
)

export type NullMatch = v.InferOutput<typeof NullMatchSchema>

type ValueMatcherType = {
  boolMatch?: boolean | undefined
  doubleMatch?: v.InferOutput<typeof DoubleMatcherSchema> | undefined
  listMatch?: v.InferOutput<typeof ListMatcherSchema> | undefined
  nullMatch?: v.InferOutput<typeof NullMatchSchema> | undefined
  presentMatch?: boolean | undefined
  stringMatch?: v.InferOutput<typeof StringMatcherSchema> | undefined
}

export const ValueMatcherSchema: v.GenericSchema<ValueMatcherType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        boolMatch: v.pipe(
          v.boolean(),
          v.description(
            'If specified, a match occurs if and only if the target value is a bool value and is equal to this field.',
          ),
        ),
        doubleMatch: v.pipe(
          DoubleMatcherSchema,
          v.description(
            'If specified, a match occurs if and only if the target value is a double value and is matched to this field.',
          ),
        ),
        listMatch: v.pipe(
          v.lazy(() => ListMatcherSchema),
          v.description(
            'If specified, a match occurs if and only if the target value is a list value and is matched to this field.',
          ),
        ),
        nullMatch: v.pipe(
          NullMatchSchema,
          v.description(
            'If specified, a match occurs if and only if the target value is a NullValue.',
          ),
        ),
        presentMatch: v.pipe(
          v.boolean(),
          v.description(
            'If specified, value match will be performed based on whether the path is referring to a valid primitive value in the metadata. If the path is referring to a non-primitive value, the result is always not matched.',
          ),
        ),
        stringMatch: v.pipe(
          StringMatcherSchema,
          v.description(
            'If specified, a match occurs if and only if the target value is a string value and is matched to this field.',
          ),
        ),
      }),
    ),
    v.description(
      'Specifies the way to match a ProtobufWkt::Value. Primitive values and ListValue are supported. StructValue is not supported and is always not matched. [#next-free-field: 7]',
    ),
  ),
  v.metadata({ ref: 'ValueMatcher' }),
)

export type ValueMatcher = v.InferOutput<typeof ValueMatcherSchema>

type ListMatcherType = { oneOf?: v.InferOutput<typeof ValueMatcherSchema> | undefined }

export const ListMatcherSchema: v.GenericSchema<ListMatcherType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        oneOf: v.pipe(
          v.lazy(() => ValueMatcherSchema),
          v.description(
            'If specified, at least one of the values in the list must match the value specified.',
          ),
        ),
      }),
    ),
    v.description('Specifies the way to match a list value.'),
  ),
  v.metadata({ ref: 'ListMatcher' }),
)

export type ListMatcher = v.InferOutput<typeof ListMatcherSchema>

export const StructMatcherSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        path: v.pipe(
          v.array(PathSegmentSchema),
          v.description('The path to retrieve the Value from the Struct.'),
        ),
        value: v.pipe(
          ValueMatcherSchema,
          v.description(
            'The StructMatcher is matched if the value retrieved by path is matched to this value.',
          ),
        ),
      }),
    ),
    v.description(
      'StructMatcher provides a general interface to check if a given value is matched in google.protobuf.Struct. It uses `path` to retrieve the value from the struct and then check if it\'s matched to the specified value. For example, for the following Struct: .. code-block:: yaml fields: a: struct_value: fields: b: struct_value: fields: c: string_value: pro t: list_value: values: - string_value: m - string_value: n The following MetadataMatcher is matched as the path [a, b, c] will retrieve a string value "pro" from the Metadata which is matched to the specified prefix match. .. code-block:: yaml path: - key: a - key: b - key: c value: string_match: prefix: pr The following StructMatcher is matched as the code will match one of the string values in the list at the path [a, t]. .. code-block:: yaml path: - key: a - key: t value: list_match: one_of: string_match: exact: m An example use of StructMatcher is to match metadata in envoy.v*.core.Node.',
    ),
  ),
  v.metadata({ ref: 'StructMatcher' }),
)

export type StructMatcher = v.InferOutput<typeof StructMatcherSchema>

export const NodeMatcherSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nodeId: v.pipe(
          StringMatcherSchema,
          v.description('Specifies match criteria on the node id.'),
        ),
        nodeMetadatas: v.pipe(
          v.array(StructMatcherSchema),
          v.description('Specifies match criteria on the node metadata.'),
        ),
      }),
    ),
    v.description('Specifies the way to match a Node. The match follows AND semantics.'),
  ),
  v.metadata({ ref: 'NodeMatcher' }),
)

export type NodeMatcher = v.InferOutput<typeof NodeMatcherSchema>

export const ClientStatusRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nodeMatchers: v.pipe(
          v.array(NodeMatcherSchema),
          v.description(
            'Management server can use these match criteria to identify clients. The match follows OR semantics.',
          ),
        ),
      }),
    ),
    v.description('Request for client status of clients identified by a list of NodeMatchers.'),
  ),
  v.metadata({ ref: 'ClientStatusRequest' }),
)

export type ClientStatusRequest = v.InferOutput<typeof ClientStatusRequestSchema>

export const ClientStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      config: v.pipe(
        v.array(ClientConfigSchema),
        v.description('Client configs for the clients specified in the ClientStatusRequest.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ClientStatusResponse' }),
)

export type ClientStatusResponse = v.InferOutput<typeof ClientStatusResponseSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
