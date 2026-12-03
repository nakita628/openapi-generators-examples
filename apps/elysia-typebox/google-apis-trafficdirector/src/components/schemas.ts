import { t } from 'elysia'

export const PipeSchema = t.Object({
  mode: t.Optional(
    t.Integer({
      format: 'uint32',
      maximum: 9007199254740991,
      description: 'The mode for the Pipe. Not applicable for abstract sockets.',
    }),
  ),
  path: t.Optional(
    t.String({
      description:
        "Unix Domain Socket path. On Linux, paths starting with '@' will use the abstract namespace. The starting '@' is replaced by a null byte by Envoy. Paths starting with '@' will result in an error in environments other than Linux.",
    }),
  ),
})

export const SocketAddressSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        description:
          'The address for this socket. :ref:`Listeners ` will bind to the address. An empty address is not allowed. Specify ``0.0.0.0`` or ``::`` to bind to any address. [#comment:TODO(zuercher) reinstate when implemented: It is possible to distinguish a Listener address via the prefix/suffix matching in :ref:`FilterChainMatch `.] When used within an upstream :ref:`BindConfig `, the address controls the source address of outbound connections. For :ref:`clusters `, the cluster type determines whether the address must be an IP (*STATIC* or *EDS* clusters) or a hostname resolved by DNS (*STRICT_DNS* or *LOGICAL_DNS* clusters). Address resolution can be customized via :ref:`resolver_name `.',
      }),
    ),
    ipv4Compat: t.Optional(
      t.Boolean({
        description:
          'When binding to an IPv6 address above, this enables `IPv4 compatibility `_. Binding to ``::`` will allow both IPv4 and IPv6 connections, with peer IPv4 addresses mapped into IPv6 space as ``::FFFF:``.',
      }),
    ),
    namedPort: t.Optional(
      t.String({
        description:
          'This is only valid if :ref:`resolver_name ` is specified below and the named resolver is capable of named port resolution.',
      }),
    ),
    portValue: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    protocol: t.Optional(t.UnionEnum(['TCP', 'UDP'], { default: undefined })),
    resolverName: t.Optional(
      t.String({
        description:
          'The name of the custom resolver. This must have been registered with Envoy. If this is empty, a context dependent default applies. If the address is a concrete IP address, no resolution will occur. If address is a hostname this should be set for resolution other than DNS. Specifying a custom resolver with *STRICT_DNS* or *LOGICAL_DNS* will generate an error at runtime.',
      }),
    ),
  },
  { description: '[#next-free-field: 7]' },
)

export const AddressSchema = t.Object(
  { pipe: t.Optional(PipeSchema), socketAddress: t.Optional(SocketAddressSchema) },
  {
    description:
      'Addresses specify either a logical or physical address and port, which are used to tell Envoy where to bind/listen, connect to upstream and find management servers.',
  },
)

export const SemanticVersionSchema = t.Object(
  {
    majorNumber: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    minorNumber: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
    patch: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  },
  {
    description:
      'Envoy uses SemVer (https://semver.org/). Major/minor versions indicate expected behaviors and APIs, the patch version field is used only for security fixes and can be generally ignored.',
  },
)

export const BuildVersionSchema = t.Object(
  {
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Free-form build information. Envoy defines several well known keys in the source/common/version/version.h file',
      }),
    ),
    version: t.Optional(SemanticVersionSchema),
  },
  {
    description:
      "BuildVersion combines SemVer version of extension with free-form build information (i.e. 'alpha', 'private-build') as a set of strings.",
  },
)

export const ExtensionSchema = t.Object(
  {
    category: t.Optional(
      t.String({
        description:
          'Category of the extension. Extension category names use reverse DNS notation. For instance "envoy.filters.listener" for Envoy\'s built-in listener filters or "com.acme.filters.http" for HTTP filters from acme.com vendor. [#comment:',
      }),
    ),
    disabled: t.Optional(
      t.Boolean({
        description:
          'Indicates that the extension is present but was disabled via dynamic configuration.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'This is the name of the Envoy filter as specified in the Envoy configuration, e.g. envoy.filters.http.router, com.acme.widget.',
      }),
    ),
    typeDescriptor: t.Optional(
      t.String({
        description:
          '[#not-implemented-hide:] Type descriptor of extension configuration proto. [#comment:',
      }),
    ),
    version: t.Optional(BuildVersionSchema),
  },
  { description: 'Version and identification for an Envoy extension. [#next-free-field: 6]' },
)

export const LocalitySchema = t.Object(
  {
    region: t.Optional(t.String({ description: 'Region this :ref:`zone ` belongs to.' })),
    subZone: t.Optional(
      t.String({
        description:
          'When used for locality of upstream hosts, this field further splits zone into smaller chunks of sub-zones so they can be load balanced independently.',
      }),
    ),
    zone: t.Optional(
      t.String({
        description:
          'Defines the local service zone where Envoy is running. Though optional, it should be set if discovery service routing is used and the discovery service exposes :ref:`zone data `, either in this message or via :option:`--service-zone`. The meaning of zone is context dependent, e.g. `Availability Zone (AZ) `_ on AWS, `Zone `_ on GCP, etc.',
      }),
    ),
  },
  { description: 'Identifies location of where either Envoy runs or where upstream hosts run.' },
)

export const NodeSchema = t.Object(
  {
    buildVersion: t.Optional(
      t.String({
        description:
          'This is motivated by informing a management server during canary which version of Envoy is being tested in a heterogeneous fleet. This will be set by Envoy in management server RPCs. This field is deprecated in favor of the user_agent_name and user_agent_version values.',
      }),
    ),
    clientFeatures: t.Optional(
      t.Array(t.String(), {
        description:
          'Client feature support list. These are well known features described in the Envoy API repository for a given major version of an API. Client features use reverse DNS naming scheme, for example `com.acme.feature`. See :ref:`the list of features ` that xDS client may support.',
      }),
    ),
    cluster: t.Optional(
      t.String({
        description:
          'Defines the local service cluster name where Envoy is running. Though optional, it should be set if any of the following features are used: :ref:`statsd `, :ref:`health check cluster verification `, :ref:`runtime override directory `, :ref:`user agent addition `, :ref:`HTTP global rate limiting `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-cluster`.',
      }),
    ),
    extensions: t.Optional(
      t.Array(ExtensionSchema, {
        description: 'List of extensions and their versions supported by the node.',
      }),
    ),
    id: t.Optional(
      t.String({
        description:
          'An opaque node identifier for the Envoy node. This also provides the local service node name. It should be set if any of the following features are used: :ref:`statsd `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-node`.',
      }),
    ),
    listeningAddresses: t.Optional(
      t.Array(AddressSchema, {
        description:
          'Known listening ports on the node as a generic hint to the management server for filtering :ref:`listeners ` to be returned. For example, if there is a listener bound to port 80, the list can optionally contain the SocketAddress `(0.0.0.0,80)`. The field is optional and just a hint.',
      }),
    ),
    locality: t.Optional(LocalitySchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Opaque metadata extending the node identifier. Envoy will pass this directly to the management server.',
      }),
    ),
    userAgentBuildVersion: t.Optional(BuildVersionSchema),
    userAgentName: t.Optional(
      t.String({
        description:
          'Free-form string that identifies the entity requesting config. E.g. "envoy" or "grpc"',
      }),
    ),
    userAgentVersion: t.Optional(
      t.String({
        description:
          'Free-form string that identifies the version of the entity requesting config. E.g. "1.12.2" or "abcd1234", or "SpecialEnvoyBuild"',
      }),
    ),
  },
  {
    description:
      'Identifies a specific Envoy instance. The node identifier is presented to the management server, which may use this identifier to distinguish per Envoy configuration for serving. [#next-free-field: 12]',
  },
)

export const DynamicClusterSchema = t.Object(
  {
    cluster: t.Optional(t.Record(t.String(), t.Unknown(), { description: 'The cluster config.' })),
    lastUpdated: t.Optional(
      t.String({ description: 'The timestamp when the Cluster was last updated.' }),
    ),
    versionInfo: t.Optional(
      t.String({
        description:
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the cluster was loaded. In the future, discrete per-cluster versions may be supported by the API.',
      }),
    ),
  },
  { description: 'Describes a dynamically loaded cluster via the CDS API.' },
)

export const StaticClusterSchema = t.Object(
  {
    cluster: t.Optional(t.Record(t.String(), t.Unknown(), { description: 'The cluster config.' })),
    lastUpdated: t.Optional(
      t.String({ description: 'The timestamp when the Cluster was last updated.' }),
    ),
  },
  { description: 'Describes a statically loaded cluster.' },
)

export const ClustersConfigDumpSchema = t.Object(
  {
    dynamicActiveClusters: t.Optional(
      t.Array(DynamicClusterSchema, {
        description:
          'The dynamically loaded active clusters. These are clusters that are available to service data plane traffic.',
      }),
    ),
    dynamicWarmingClusters: t.Optional(
      t.Array(DynamicClusterSchema, {
        description:
          'The dynamically loaded warming clusters. These are clusters that are currently undergoing warming in preparation to service data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the warming clusters should generally be discarded.',
      }),
    ),
    staticClusters: t.Optional(
      t.Array(StaticClusterSchema, { description: 'The statically loaded cluster configs.' }),
    ),
    versionInfo: t.Optional(
      t.String({
        description:
          'This is the :ref:`version_info ` in the last processed CDS discovery response. If there are only static bootstrap clusters, this field will be "".',
      }),
    ),
  },
  {
    description:
      "Envoy's cluster manager fills this message with all currently known clusters. Cluster configuration information can be used to recreate an Envoy configuration by populating all clusters as static clusters or by returning them in a CDS response.",
  },
)

export const DynamicListenerStateSchema = t.Object({
  lastUpdated: t.Optional(
    t.String({ description: 'The timestamp when the Listener was last successfully updated.' }),
  ),
  listener: t.Optional(t.Record(t.String(), t.Unknown(), { description: 'The listener config.' })),
  versionInfo: t.Optional(
    t.String({
      description:
        'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the listener was loaded. In the future, discrete per-listener versions may be supported by the API.',
    }),
  ),
})

export const UpdateFailureStateSchema = t.Object({
  details: t.Optional(t.String({ description: 'Details about the last failed update attempt.' })),
  failedConfiguration: t.Optional(
    t.Record(t.String(), t.Unknown(), {
      description: 'What the component configuration would have been if the update had succeeded.',
    }),
  ),
  lastUpdateAttempt: t.Optional(
    t.String({ description: 'Time of the latest failed update attempt.' }),
  ),
})

export const DynamicListenerSchema = t.Object(
  {
    activeState: t.Optional(DynamicListenerStateSchema),
    drainingState: t.Optional(DynamicListenerStateSchema),
    errorState: t.Optional(UpdateFailureStateSchema),
    name: t.Optional(
      t.String({
        description:
          'The name or unique id of this listener, pulled from the DynamicListenerState config.',
      }),
    ),
    warmingState: t.Optional(DynamicListenerStateSchema),
  },
  { description: 'Describes a dynamically loaded listener via the LDS API. [#next-free-field: 6]' },
)

export const StaticListenerSchema = t.Object(
  {
    lastUpdated: t.Optional(
      t.String({ description: 'The timestamp when the Listener was last successfully updated.' }),
    ),
    listener: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'The listener config.' }),
    ),
  },
  { description: 'Describes a statically loaded listener.' },
)

export const ListenersConfigDumpSchema = t.Object(
  {
    dynamicListeners: t.Optional(
      t.Array(DynamicListenerSchema, {
        description: 'State for any warming, active, or draining listeners.',
      }),
    ),
    staticListeners: t.Optional(
      t.Array(StaticListenerSchema, { description: 'The statically loaded listener configs.' }),
    ),
    versionInfo: t.Optional(
      t.String({
        description:
          'This is the :ref:`version_info ` in the last processed LDS discovery response. If there are only static bootstrap listeners, this field will be "".',
      }),
    ),
  },
  {
    description:
      "Envoy's listener manager fills this message with all currently known listeners. Listener configuration information can be used to recreate an Envoy configuration by populating all listeners as static listeners or by returning them in a LDS response.",
  },
)

export const DynamicRouteConfigSchema = t.Object({
  lastUpdated: t.Optional(
    t.String({ description: 'The timestamp when the Route was last updated.' }),
  ),
  routeConfig: t.Optional(t.Record(t.String(), t.Unknown(), { description: 'The route config.' })),
  versionInfo: t.Optional(
    t.String({
      description:
        'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the route configuration was loaded.',
    }),
  ),
})

export const StaticRouteConfigSchema = t.Object({
  lastUpdated: t.Optional(
    t.String({ description: 'The timestamp when the Route was last updated.' }),
  ),
  routeConfig: t.Optional(t.Record(t.String(), t.Unknown(), { description: 'The route config.' })),
})

export const RoutesConfigDumpSchema = t.Object(
  {
    dynamicRouteConfigs: t.Optional(
      t.Array(DynamicRouteConfigSchema, { description: 'The dynamically loaded route configs.' }),
    ),
    staticRouteConfigs: t.Optional(
      t.Array(StaticRouteConfigSchema, { description: 'The statically loaded route configs.' }),
    ),
  },
  {
    description:
      "Envoy's RDS implementation fills this message with all currently loaded routes, as described by their RouteConfiguration objects. Static routes that are either defined in the bootstrap configuration or defined inline while configuring listeners are separated from those configured dynamically via RDS. Route configuration information can be used to recreate an Envoy configuration by populating all routes as static routes or by returning them in RDS responses.",
  },
)

export const DynamicScopedRouteConfigsSchema = t.Object({
  lastUpdated: t.Optional(
    t.String({ description: 'The timestamp when the scoped route config set was last updated.' }),
  ),
  name: t.Optional(
    t.String({ description: 'The name assigned to the scoped route configurations.' }),
  ),
  scopedRouteConfigs: t.Optional(
    t.Array(t.Record(t.String(), t.Unknown()), { description: 'The scoped route configurations.' }),
  ),
  versionInfo: t.Optional(
    t.String({
      description:
        'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the scoped routes configuration was loaded.',
    }),
  ),
})

export const InlineScopedRouteConfigsSchema = t.Object({
  lastUpdated: t.Optional(
    t.String({ description: 'The timestamp when the scoped route config set was last updated.' }),
  ),
  name: t.Optional(
    t.String({ description: 'The name assigned to the scoped route configurations.' }),
  ),
  scopedRouteConfigs: t.Optional(
    t.Array(t.Record(t.String(), t.Unknown()), { description: 'The scoped route configurations.' }),
  ),
})

export const ScopedRoutesConfigDumpSchema = t.Object(
  {
    dynamicScopedRouteConfigs: t.Optional(
      t.Array(DynamicScopedRouteConfigsSchema, {
        description: 'The dynamically loaded scoped route configs.',
      }),
    ),
    inlineScopedRouteConfigs: t.Optional(
      t.Array(InlineScopedRouteConfigsSchema, {
        description: 'The statically loaded scoped route configs.',
      }),
    ),
  },
  {
    description:
      "Envoy's scoped RDS implementation fills this message with all currently loaded route configuration scopes (defined via ScopedRouteConfigurationsSet protos). This message lists both the scopes defined inline with the higher order object (i.e., the HttpConnectionManager) and the dynamically obtained scopes via the SRDS API.",
  },
)

export const PerXdsConfigSchema = t.Object(
  {
    clusterConfig: t.Optional(ClustersConfigDumpSchema),
    listenerConfig: t.Optional(ListenersConfigDumpSchema),
    routeConfig: t.Optional(RoutesConfigDumpSchema),
    scopedRouteConfig: t.Optional(ScopedRoutesConfigDumpSchema),
    status: t.Optional(
      t.UnionEnum(['UNKNOWN', 'SYNCED', 'NOT_SENT', 'STALE', 'ERROR'], { default: undefined }),
    ),
  },
  { description: 'Detailed config (per xDS) with status. [#next-free-field: 6]' },
)

export const ClientConfigSchema = t.Object(
  { node: t.Optional(NodeSchema), xdsConfig: t.Optional(t.Array(PerXdsConfigSchema)) },
  { description: 'All xds configs for a particular client.' },
)

export const GoogleRE2Schema = t.Object(
  {
    maxProgramSize: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'This field controls the RE2 "program size" which is a rough estimate of how complex a compiled regex is to evaluate. A regex that has a program size greater than the configured value will fail to compile. In this case, the configured max program size can be increased or the regex can be simplified. If not specified, the default is 100. This field is deprecated; regexp validation should be performed on the management server instead of being done by each individual client.',
      }),
    ),
  },
  {
    description:
      "Google's `RE2 `_ regex engine. The regex string must adhere to the documented `syntax `_. The engine is designed to complete execution in linear time as well as limit the amount of memory used. Envoy supports program size checking via runtime. The runtime keys ``re2.max_program_size.error_level`` and ``re2.max_program_size.warn_level`` can be set to integers as the maximum program size or complexity that a compiled regex can have before an exception is thrown or a warning is logged, respectively. ``re2.max_program_size.error_level`` defaults to 100, and ``re2.max_program_size.warn_level`` has no default if unset (will not check/log a warning). Envoy emits two stats for tracking the program size of regexes: the histogram `re2.program_size`, which records the program size, and the counter `re2.exceeded_warn_level`, which is incremented each time the program size exceeds the warn level threshold.",
  },
)

export const RegexMatcherSchema = t.Object(
  {
    googleRe2: t.Optional(GoogleRE2Schema),
    regex: t.Optional(
      t.String({
        description:
          'The regex match string. The string must be supported by the configured engine.',
      }),
    ),
  },
  { description: 'A regex matcher designed for safety when used with untrusted input.' },
)

export const StringMatcherSchema = t.Object(
  {
    exact: t.Optional(
      t.String({
        description:
          'The input string must match exactly the string specified here. Examples: * *abc* only matches the value *abc*.',
      }),
    ),
    ignoreCase: t.Optional(
      t.Boolean({
        description:
          'If true, indicates the exact/prefix/suffix matching should be case insensitive. This has no effect for the safe_regex match. For example, the matcher *data* will match both input string *Data* and *data* if set to true.',
      }),
    ),
    prefix: t.Optional(
      t.String({
        description:
          'The input string must have the prefix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *abc.xyz*',
      }),
    ),
    regex: t.Optional(
      t.String({
        description:
          'The input string must match the regular expression specified here. The regex grammar is defined `here `_. Examples: * The regex ``\\d{3}`` matches the value *123* * The regex ``\\d{3}`` does not match the value *1234* * The regex ``\\d{3}`` does not match the value *123.456* .. attention:: This field has been deprecated in favor of `safe_regex` as it is not safe for use with untrusted input in all cases.',
      }),
    ),
    safeRegex: t.Optional(RegexMatcherSchema),
    suffix: t.Optional(
      t.String({
        description:
          'The input string must have the suffix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *xyz.abc*',
      }),
    ),
  },
  { description: 'Specifies the way to match a string. [#next-free-field: 7]' },
)

export const PathSegmentSchema = t.Object(
  {
    key: t.Optional(
      t.String({ description: 'If specified, use the key to retrieve the value in a Struct.' }),
    ),
  },
  { description: 'Specifies the segment in a path to retrieve value from Struct.' },
)

export const DoubleRangeSchema = t.Object(
  {
    end: t.Optional(t.Number({ format: 'double', description: 'end of the range (exclusive)' })),
    start: t.Optional(
      t.Number({ format: 'double', description: 'start of the range (inclusive)' }),
    ),
  },
  {
    description:
      'Specifies the double start and end of the range using half-open interval semantics [start, end).',
  },
)

export const DoubleMatcherSchema = t.Object(
  {
    exact: t.Optional(
      t.Number({
        format: 'double',
        description:
          'If specified, the input double value must be equal to the value specified here.',
      }),
    ),
    range: t.Optional(DoubleRangeSchema),
  },
  { description: 'Specifies the way to match a double value.' },
)

export const NullMatchSchema = t.Object(
  {},
  { description: 'NullMatch is an empty message to specify a null value.' },
)

export const ListMatcherSchema = t.Recursive((Self) =>
  t.Object(
    {
      oneOf: t.Optional(
        t.Object(
          {
            boolMatch: t.Optional(
              t.Boolean({
                description:
                  'If specified, a match occurs if and only if the target value is a bool value and is equal to this field.',
              }),
            ),
            doubleMatch: t.Optional(DoubleMatcherSchema),
            listMatch: t.Optional(Self),
            nullMatch: t.Optional(NullMatchSchema),
            presentMatch: t.Optional(
              t.Boolean({
                description:
                  'If specified, value match will be performed based on whether the path is referring to a valid primitive value in the metadata. If the path is referring to a non-primitive value, the result is always not matched.',
              }),
            ),
            stringMatch: t.Optional(StringMatcherSchema),
          },
          {
            description:
              'Specifies the way to match a ProtobufWkt::Value. Primitive values and ListValue are supported. StructValue is not supported and is always not matched. [#next-free-field: 7]',
          },
        ),
      ),
    },
    { description: 'Specifies the way to match a list value.' },
  ),
)

export const ValueMatcherSchema = t.Object(
  {
    boolMatch: t.Optional(
      t.Boolean({
        description:
          'If specified, a match occurs if and only if the target value is a bool value and is equal to this field.',
      }),
    ),
    doubleMatch: t.Optional(DoubleMatcherSchema),
    listMatch: t.Optional(ListMatcherSchema),
    nullMatch: t.Optional(NullMatchSchema),
    presentMatch: t.Optional(
      t.Boolean({
        description:
          'If specified, value match will be performed based on whether the path is referring to a valid primitive value in the metadata. If the path is referring to a non-primitive value, the result is always not matched.',
      }),
    ),
    stringMatch: t.Optional(StringMatcherSchema),
  },
  {
    description:
      'Specifies the way to match a ProtobufWkt::Value. Primitive values and ListValue are supported. StructValue is not supported and is always not matched. [#next-free-field: 7]',
  },
)

export const StructMatcherSchema = t.Object(
  {
    path: t.Optional(
      t.Array(PathSegmentSchema, {
        description: 'The path to retrieve the Value from the Struct.',
      }),
    ),
    value: t.Optional(ValueMatcherSchema),
  },
  {
    description:
      'StructMatcher provides a general interface to check if a given value is matched in google.protobuf.Struct. It uses `path` to retrieve the value from the struct and then check if it\'s matched to the specified value. For example, for the following Struct: .. code-block:: yaml fields: a: struct_value: fields: b: struct_value: fields: c: string_value: pro t: list_value: values: - string_value: m - string_value: n The following MetadataMatcher is matched as the path [a, b, c] will retrieve a string value "pro" from the Metadata which is matched to the specified prefix match. .. code-block:: yaml path: - key: a - key: b - key: c value: string_match: prefix: pr The following StructMatcher is matched as the code will match one of the string values in the list at the path [a, t]. .. code-block:: yaml path: - key: a - key: t value: list_match: one_of: string_match: exact: m An example use of StructMatcher is to match metadata in envoy.v*.core.Node.',
  },
)

export const NodeMatcherSchema = t.Object(
  {
    nodeId: t.Optional(StringMatcherSchema),
    nodeMetadatas: t.Optional(
      t.Array(StructMatcherSchema, {
        description: 'Specifies match criteria on the node metadata.',
      }),
    ),
  },
  { description: 'Specifies the way to match a Node. The match follows AND semantics.' },
)

export const ClientStatusRequestSchema = t.Object(
  {
    nodeMatchers: t.Optional(
      t.Array(NodeMatcherSchema, {
        description:
          'Management server can use these match criteria to identify clients. The match follows OR semantics.',
      }),
    ),
  },
  { description: 'Request for client status of clients identified by a list of NodeMatchers.' },
)

export const ClientStatusResponseSchema = t.Object({
  config: t.Optional(
    t.Array(ClientConfigSchema, {
      description: 'Client configs for the clients specified in the ClientStatusRequest.',
    }),
  ),
})
