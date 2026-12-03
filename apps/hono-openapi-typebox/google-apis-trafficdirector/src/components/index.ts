import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PipeSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Integer({ description: 'The mode for the Pipe. Not applicable for abstract sockets.' }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          "Unix Domain Socket path. On Linux, paths starting with '@' will use the abstract namespace. The starting '@' is replaced by a null byte by Envoy. Paths starting with '@' will result in an error in environments other than Linux.",
      }),
    ),
  },
  { ref: 'Pipe' },
)

export type Pipe = Static<typeof PipeSchema>

export const SocketAddressSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description:
          'The address for this socket. :ref:`Listeners ` will bind to the address. An empty address is not allowed. Specify ``0.0.0.0`` or ``::`` to bind to any address. [#comment:TODO(zuercher) reinstate when implemented: It is possible to distinguish a Listener address via the prefix/suffix matching in :ref:`FilterChainMatch `.] When used within an upstream :ref:`BindConfig `, the address controls the source address of outbound connections. For :ref:`clusters `, the cluster type determines whether the address must be an IP (*STATIC* or *EDS* clusters) or a hostname resolved by DNS (*STRICT_DNS* or *LOGICAL_DNS* clusters). Address resolution can be customized via :ref:`resolver_name `.',
      }),
    ),
    ipv4Compat: Type.Optional(
      Type.Boolean({
        description:
          'When binding to an IPv6 address above, this enables `IPv4 compatibility `_. Binding to ``::`` will allow both IPv4 and IPv6 connections, with peer IPv4 addresses mapped into IPv6 space as ``::FFFF:``.',
      }),
    ),
    namedPort: Type.Optional(
      Type.String({
        description:
          'This is only valid if :ref:`resolver_name ` is specified below and the named resolver is capable of named port resolution.',
      }),
    ),
    portValue: Type.Optional(Type.Integer()),
    protocol: Type.Optional(Type.Union([Type.Literal('TCP'), Type.Literal('UDP')])),
    resolverName: Type.Optional(
      Type.String({
        description:
          'The name of the custom resolver. This must have been registered with Envoy. If this is empty, a context dependent default applies. If the address is a concrete IP address, no resolution will occur. If address is a hostname this should be set for resolution other than DNS. Specifying a custom resolver with *STRICT_DNS* or *LOGICAL_DNS* will generate an error at runtime.',
      }),
    ),
  },
  { ref: 'SocketAddress', description: '[#next-free-field: 7]' },
)

export type SocketAddress = Static<typeof SocketAddressSchema>

export const AddressSchema = Type.Object(
  { pipe: Type.Optional(PipeSchema), socketAddress: Type.Optional(SocketAddressSchema) },
  {
    ref: 'Address',
    description:
      'Addresses specify either a logical or physical address and port, which are used to tell Envoy where to bind/listen, connect to upstream and find management servers.',
  },
)

export type Address = Static<typeof AddressSchema>

export const SemanticVersionSchema = Type.Object(
  {
    majorNumber: Type.Optional(Type.Integer()),
    minorNumber: Type.Optional(Type.Integer()),
    patch: Type.Optional(Type.Integer()),
  },
  {
    ref: 'SemanticVersion',
    description:
      'Envoy uses SemVer (https://semver.org/). Major/minor versions indicate expected behaviors and APIs, the patch version field is used only for security fixes and can be generally ignored.',
  },
)

export type SemanticVersion = Static<typeof SemanticVersionSchema>

export const BuildVersionSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Free-form build information. Envoy defines several well known keys in the source/common/version/version.h file',
      }),
    ),
    version: Type.Optional(SemanticVersionSchema),
  },
  {
    ref: 'BuildVersion',
    description:
      "BuildVersion combines SemVer version of extension with free-form build information (i.e. 'alpha', 'private-build') as a set of strings.",
  },
)

export type BuildVersion = Static<typeof BuildVersionSchema>

export const ExtensionSchema = Type.Object(
  {
    category: Type.Optional(
      Type.String({
        description:
          'Category of the extension. Extension category names use reverse DNS notation. For instance "envoy.filters.listener" for Envoy\'s built-in listener filters or "com.acme.filters.http" for HTTP filters from acme.com vendor. [#comment:',
      }),
    ),
    disabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the extension is present but was disabled via dynamic configuration.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'This is the name of the Envoy filter as specified in the Envoy configuration, e.g. envoy.filters.http.router, com.acme.widget.',
      }),
    ),
    typeDescriptor: Type.Optional(
      Type.String({
        description:
          '[#not-implemented-hide:] Type descriptor of extension configuration proto. [#comment:',
      }),
    ),
    version: Type.Optional(BuildVersionSchema),
  },
  {
    ref: 'Extension',
    description: 'Version and identification for an Envoy extension. [#next-free-field: 6]',
  },
)

export type Extension = Static<typeof ExtensionSchema>

export const LocalitySchema = Type.Object(
  {
    region: Type.Optional(Type.String({ description: 'Region this :ref:`zone ` belongs to.' })),
    subZone: Type.Optional(
      Type.String({
        description:
          'When used for locality of upstream hosts, this field further splits zone into smaller chunks of sub-zones so they can be load balanced independently.',
      }),
    ),
    zone: Type.Optional(
      Type.String({
        description:
          'Defines the local service zone where Envoy is running. Though optional, it should be set if discovery service routing is used and the discovery service exposes :ref:`zone data `, either in this message or via :option:`--service-zone`. The meaning of zone is context dependent, e.g. `Availability Zone (AZ) `_ on AWS, `Zone `_ on GCP, etc.',
      }),
    ),
  },
  {
    ref: 'Locality',
    description: 'Identifies location of where either Envoy runs or where upstream hosts run.',
  },
)

export type Locality = Static<typeof LocalitySchema>

export const NodeSchema = Type.Object(
  {
    buildVersion: Type.Optional(
      Type.String({
        description:
          'This is motivated by informing a management server during canary which version of Envoy is being tested in a heterogeneous fleet. This will be set by Envoy in management server RPCs. This field is deprecated in favor of the user_agent_name and user_agent_version values.',
      }),
    ),
    clientFeatures: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Client feature support list. These are well known features described in the Envoy API repository for a given major version of an API. Client features use reverse DNS naming scheme, for example `com.acme.feature`. See :ref:`the list of features ` that xDS client may support.',
      }),
    ),
    cluster: Type.Optional(
      Type.String({
        description:
          'Defines the local service cluster name where Envoy is running. Though optional, it should be set if any of the following features are used: :ref:`statsd `, :ref:`health check cluster verification `, :ref:`runtime override directory `, :ref:`user agent addition `, :ref:`HTTP global rate limiting `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-cluster`.',
      }),
    ),
    extensions: Type.Optional(
      Type.Array(ExtensionSchema, {
        description: 'List of extensions and their versions supported by the node.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'An opaque node identifier for the Envoy node. This also provides the local service node name. It should be set if any of the following features are used: :ref:`statsd `, :ref:`CDS `, and :ref:`HTTP tracing `, either in this message or via :option:`--service-node`.',
      }),
    ),
    listeningAddresses: Type.Optional(
      Type.Array(AddressSchema, {
        description:
          'Known listening ports on the node as a generic hint to the management server for filtering :ref:`listeners ` to be returned. For example, if there is a listener bound to port 80, the list can optionally contain the SocketAddress `(0.0.0.0,80)`. The field is optional and just a hint.',
      }),
    ),
    locality: Type.Optional(LocalitySchema),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.Any({ description: 'Properties of the object.' }), {
        description:
          'Opaque metadata extending the node identifier. Envoy will pass this directly to the management server.',
      }),
    ),
    userAgentBuildVersion: Type.Optional(BuildVersionSchema),
    userAgentName: Type.Optional(
      Type.String({
        description:
          'Free-form string that identifies the entity requesting config. E.g. "envoy" or "grpc"',
      }),
    ),
    userAgentVersion: Type.Optional(
      Type.String({
        description:
          'Free-form string that identifies the version of the entity requesting config. E.g. "1.12.2" or "abcd1234", or "SpecialEnvoyBuild"',
      }),
    ),
  },
  {
    ref: 'Node',
    description:
      'Identifies a specific Envoy instance. The node identifier is presented to the management server, which may use this identifier to distinguish per Envoy configuration for serving. [#next-free-field: 12]',
  },
)

export type Node = Static<typeof NodeSchema>

export const DynamicClusterSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'The cluster config.' },
      ),
    ),
    lastUpdated: Type.Optional(
      Type.String({ description: 'The timestamp when the Cluster was last updated.' }),
    ),
    versionInfo: Type.Optional(
      Type.String({
        description:
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the cluster was loaded. In the future, discrete per-cluster versions may be supported by the API.',
      }),
    ),
  },
  { ref: 'DynamicCluster', description: 'Describes a dynamically loaded cluster via the CDS API.' },
)

export type DynamicCluster = Static<typeof DynamicClusterSchema>

export const StaticClusterSchema = Type.Object(
  {
    cluster: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'The cluster config.' },
      ),
    ),
    lastUpdated: Type.Optional(
      Type.String({ description: 'The timestamp when the Cluster was last updated.' }),
    ),
  },
  { ref: 'StaticCluster', description: 'Describes a statically loaded cluster.' },
)

export type StaticCluster = Static<typeof StaticClusterSchema>

export const ClustersConfigDumpSchema = Type.Object(
  {
    dynamicActiveClusters: Type.Optional(
      Type.Array(DynamicClusterSchema, {
        description:
          'The dynamically loaded active clusters. These are clusters that are available to service data plane traffic.',
      }),
    ),
    dynamicWarmingClusters: Type.Optional(
      Type.Array(DynamicClusterSchema, {
        description:
          'The dynamically loaded warming clusters. These are clusters that are currently undergoing warming in preparation to service data plane traffic. Note that if attempting to recreate an Envoy configuration from a configuration dump, the warming clusters should generally be discarded.',
      }),
    ),
    staticClusters: Type.Optional(
      Type.Array(StaticClusterSchema, { description: 'The statically loaded cluster configs.' }),
    ),
    versionInfo: Type.Optional(
      Type.String({
        description:
          'This is the :ref:`version_info ` in the last processed CDS discovery response. If there are only static bootstrap clusters, this field will be "".',
      }),
    ),
  },
  {
    ref: 'ClustersConfigDump',
    description:
      "Envoy's cluster manager fills this message with all currently known clusters. Cluster configuration information can be used to recreate an Envoy configuration by populating all clusters as static clusters or by returning them in a CDS response.",
  },
)

export type ClustersConfigDump = Static<typeof ClustersConfigDumpSchema>

export const DynamicListenerStateSchema = Type.Object(
  {
    lastUpdated: Type.Optional(
      Type.String({
        description: 'The timestamp when the Listener was last successfully updated.',
      }),
    ),
    listener: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'The listener config.' },
      ),
    ),
    versionInfo: Type.Optional(
      Type.String({
        description:
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the listener was loaded. In the future, discrete per-listener versions may be supported by the API.',
      }),
    ),
  },
  { ref: 'DynamicListenerState' },
)

export type DynamicListenerState = Static<typeof DynamicListenerStateSchema>

export const UpdateFailureStateSchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({ description: 'Details about the last failed update attempt.' }),
    ),
    failedConfiguration: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'What the component configuration would have been if the update had succeeded.',
        },
      ),
    ),
    lastUpdateAttempt: Type.Optional(
      Type.String({ description: 'Time of the latest failed update attempt.' }),
    ),
  },
  { ref: 'UpdateFailureState' },
)

export type UpdateFailureState = Static<typeof UpdateFailureStateSchema>

export const DynamicListenerSchema = Type.Object(
  {
    activeState: Type.Optional(DynamicListenerStateSchema),
    drainingState: Type.Optional(DynamicListenerStateSchema),
    errorState: Type.Optional(UpdateFailureStateSchema),
    name: Type.Optional(
      Type.String({
        description:
          'The name or unique id of this listener, pulled from the DynamicListenerState config.',
      }),
    ),
    warmingState: Type.Optional(DynamicListenerStateSchema),
  },
  {
    ref: 'DynamicListener',
    description: 'Describes a dynamically loaded listener via the LDS API. [#next-free-field: 6]',
  },
)

export type DynamicListener = Static<typeof DynamicListenerSchema>

export const StaticListenerSchema = Type.Object(
  {
    lastUpdated: Type.Optional(
      Type.String({
        description: 'The timestamp when the Listener was last successfully updated.',
      }),
    ),
    listener: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'The listener config.' },
      ),
    ),
  },
  { ref: 'StaticListener', description: 'Describes a statically loaded listener.' },
)

export type StaticListener = Static<typeof StaticListenerSchema>

export const ListenersConfigDumpSchema = Type.Object(
  {
    dynamicListeners: Type.Optional(
      Type.Array(DynamicListenerSchema, {
        description: 'State for any warming, active, or draining listeners.',
      }),
    ),
    staticListeners: Type.Optional(
      Type.Array(StaticListenerSchema, { description: 'The statically loaded listener configs.' }),
    ),
    versionInfo: Type.Optional(
      Type.String({
        description:
          'This is the :ref:`version_info ` in the last processed LDS discovery response. If there are only static bootstrap listeners, this field will be "".',
      }),
    ),
  },
  {
    ref: 'ListenersConfigDump',
    description:
      "Envoy's listener manager fills this message with all currently known listeners. Listener configuration information can be used to recreate an Envoy configuration by populating all listeners as static listeners or by returning them in a LDS response.",
  },
)

export type ListenersConfigDump = Static<typeof ListenersConfigDumpSchema>

export const DynamicRouteConfigSchema = Type.Object(
  {
    lastUpdated: Type.Optional(
      Type.String({ description: 'The timestamp when the Route was last updated.' }),
    ),
    routeConfig: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'The route config.' },
      ),
    ),
    versionInfo: Type.Optional(
      Type.String({
        description:
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the route configuration was loaded.',
      }),
    ),
  },
  { ref: 'DynamicRouteConfig' },
)

export type DynamicRouteConfig = Static<typeof DynamicRouteConfigSchema>

export const StaticRouteConfigSchema = Type.Object(
  {
    lastUpdated: Type.Optional(
      Type.String({ description: 'The timestamp when the Route was last updated.' }),
    ),
    routeConfig: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'The route config.' },
      ),
    ),
  },
  { ref: 'StaticRouteConfig' },
)

export type StaticRouteConfig = Static<typeof StaticRouteConfigSchema>

export const RoutesConfigDumpSchema = Type.Object(
  {
    dynamicRouteConfigs: Type.Optional(
      Type.Array(DynamicRouteConfigSchema, {
        description: 'The dynamically loaded route configs.',
      }),
    ),
    staticRouteConfigs: Type.Optional(
      Type.Array(StaticRouteConfigSchema, { description: 'The statically loaded route configs.' }),
    ),
  },
  {
    ref: 'RoutesConfigDump',
    description:
      "Envoy's RDS implementation fills this message with all currently loaded routes, as described by their RouteConfiguration objects. Static routes that are either defined in the bootstrap configuration or defined inline while configuring listeners are separated from those configured dynamically via RDS. Route configuration information can be used to recreate an Envoy configuration by populating all routes as static routes or by returning them in RDS responses.",
  },
)

export type RoutesConfigDump = Static<typeof RoutesConfigDumpSchema>

export const DynamicScopedRouteConfigsSchema = Type.Object(
  {
    lastUpdated: Type.Optional(
      Type.String({
        description: 'The timestamp when the scoped route config set was last updated.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name assigned to the scoped route configurations.' }),
    ),
    scopedRouteConfigs: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        { description: 'The scoped route configurations.' },
      ),
    ),
    versionInfo: Type.Optional(
      Type.String({
        description:
          'This is the per-resource version information. This version is currently taken from the :ref:`version_info ` field at the time that the scoped routes configuration was loaded.',
      }),
    ),
  },
  { ref: 'DynamicScopedRouteConfigs' },
)

export type DynamicScopedRouteConfigs = Static<typeof DynamicScopedRouteConfigsSchema>

export const InlineScopedRouteConfigsSchema = Type.Object(
  {
    lastUpdated: Type.Optional(
      Type.String({
        description: 'The timestamp when the scoped route config set was last updated.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name assigned to the scoped route configurations.' }),
    ),
    scopedRouteConfigs: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        { description: 'The scoped route configurations.' },
      ),
    ),
  },
  { ref: 'InlineScopedRouteConfigs' },
)

export type InlineScopedRouteConfigs = Static<typeof InlineScopedRouteConfigsSchema>

export const ScopedRoutesConfigDumpSchema = Type.Object(
  {
    dynamicScopedRouteConfigs: Type.Optional(
      Type.Array(DynamicScopedRouteConfigsSchema, {
        description: 'The dynamically loaded scoped route configs.',
      }),
    ),
    inlineScopedRouteConfigs: Type.Optional(
      Type.Array(InlineScopedRouteConfigsSchema, {
        description: 'The statically loaded scoped route configs.',
      }),
    ),
  },
  {
    ref: 'ScopedRoutesConfigDump',
    description:
      "Envoy's scoped RDS implementation fills this message with all currently loaded route configuration scopes (defined via ScopedRouteConfigurationsSet protos). This message lists both the scopes defined inline with the higher order object (i.e., the HttpConnectionManager) and the dynamically obtained scopes via the SRDS API.",
  },
)

export type ScopedRoutesConfigDump = Static<typeof ScopedRoutesConfigDumpSchema>

export const PerXdsConfigSchema = Type.Object(
  {
    clusterConfig: Type.Optional(ClustersConfigDumpSchema),
    listenerConfig: Type.Optional(ListenersConfigDumpSchema),
    routeConfig: Type.Optional(RoutesConfigDumpSchema),
    scopedRouteConfig: Type.Optional(ScopedRoutesConfigDumpSchema),
    status: Type.Optional(
      Type.Union([
        Type.Literal('UNKNOWN'),
        Type.Literal('SYNCED'),
        Type.Literal('NOT_SENT'),
        Type.Literal('STALE'),
        Type.Literal('ERROR'),
      ]),
    ),
  },
  {
    ref: 'PerXdsConfig',
    description: 'Detailed config (per xDS) with status. [#next-free-field: 6]',
  },
)

export type PerXdsConfig = Static<typeof PerXdsConfigSchema>

export const ClientConfigSchema = Type.Object(
  { node: Type.Optional(NodeSchema), xdsConfig: Type.Optional(Type.Array(PerXdsConfigSchema)) },
  { ref: 'ClientConfig', description: 'All xds configs for a particular client.' },
)

export type ClientConfig = Static<typeof ClientConfigSchema>

export const GoogleRE2Schema = Type.Object(
  {
    maxProgramSize: Type.Optional(
      Type.Integer({
        description:
          'This field controls the RE2 "program size" which is a rough estimate of how complex a compiled regex is to evaluate. A regex that has a program size greater than the configured value will fail to compile. In this case, the configured max program size can be increased or the regex can be simplified. If not specified, the default is 100. This field is deprecated; regexp validation should be performed on the management server instead of being done by each individual client.',
      }),
    ),
  },
  {
    ref: 'GoogleRE2',
    description:
      "Google's `RE2 `_ regex engine. The regex string must adhere to the documented `syntax `_. The engine is designed to complete execution in linear time as well as limit the amount of memory used. Envoy supports program size checking via runtime. The runtime keys ``re2.max_program_size.error_level`` and ``re2.max_program_size.warn_level`` can be set to integers as the maximum program size or complexity that a compiled regex can have before an exception is thrown or a warning is logged, respectively. ``re2.max_program_size.error_level`` defaults to 100, and ``re2.max_program_size.warn_level`` has no default if unset (will not check/log a warning). Envoy emits two stats for tracking the program size of regexes: the histogram `re2.program_size`, which records the program size, and the counter `re2.exceeded_warn_level`, which is incremented each time the program size exceeds the warn level threshold.",
  },
)

export type GoogleRE2 = Static<typeof GoogleRE2Schema>

export const RegexMatcherSchema = Type.Object(
  {
    googleRe2: Type.Optional(GoogleRE2Schema),
    regex: Type.Optional(
      Type.String({
        description:
          'The regex match string. The string must be supported by the configured engine.',
      }),
    ),
  },
  {
    ref: 'RegexMatcher',
    description: 'A regex matcher designed for safety when used with untrusted input.',
  },
)

export type RegexMatcher = Static<typeof RegexMatcherSchema>

export const StringMatcherSchema = Type.Object(
  {
    exact: Type.Optional(
      Type.String({
        description:
          'The input string must match exactly the string specified here. Examples: * *abc* only matches the value *abc*.',
      }),
    ),
    ignoreCase: Type.Optional(
      Type.Boolean({
        description:
          'If true, indicates the exact/prefix/suffix matching should be case insensitive. This has no effect for the safe_regex match. For example, the matcher *data* will match both input string *Data* and *data* if set to true.',
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'The input string must have the prefix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *abc.xyz*',
      }),
    ),
    regex: Type.Optional(
      Type.String({
        description:
          'The input string must match the regular expression specified here. The regex grammar is defined `here `_. Examples: * The regex ``\\d{3}`` matches the value *123* * The regex ``\\d{3}`` does not match the value *1234* * The regex ``\\d{3}`` does not match the value *123.456* .. attention:: This field has been deprecated in favor of `safe_regex` as it is not safe for use with untrusted input in all cases.',
      }),
    ),
    safeRegex: Type.Optional(RegexMatcherSchema),
    suffix: Type.Optional(
      Type.String({
        description:
          'The input string must have the suffix specified here. Note: empty prefix is not allowed, please use regex instead. Examples: * *abc* matches the value *xyz.abc*',
      }),
    ),
  },
  {
    ref: 'StringMatcher',
    description: 'Specifies the way to match a string. [#next-free-field: 7]',
  },
)

export type StringMatcher = Static<typeof StringMatcherSchema>

export const PathSegmentSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'If specified, use the key to retrieve the value in a Struct.' }),
    ),
  },
  {
    ref: 'PathSegment',
    description: 'Specifies the segment in a path to retrieve value from Struct.',
  },
)

export type PathSegment = Static<typeof PathSegmentSchema>

export const DoubleRangeSchema = Type.Object(
  {
    end: Type.Optional(Type.Number({ description: 'end of the range (exclusive)' })),
    start: Type.Optional(Type.Number({ description: 'start of the range (inclusive)' })),
  },
  {
    ref: 'DoubleRange',
    description:
      'Specifies the double start and end of the range using half-open interval semantics [start, end).',
  },
)

export type DoubleRange = Static<typeof DoubleRangeSchema>

export const DoubleMatcherSchema = Type.Object(
  {
    exact: Type.Optional(
      Type.Number({
        description:
          'If specified, the input double value must be equal to the value specified here.',
      }),
    ),
    range: Type.Optional(DoubleRangeSchema),
  },
  { ref: 'DoubleMatcher', description: 'Specifies the way to match a double value.' },
)

export type DoubleMatcher = Static<typeof DoubleMatcherSchema>

export const NullMatchSchema = Type.Object(
  {},
  { ref: 'NullMatch', description: 'NullMatch is an empty message to specify a null value.' },
)

export type NullMatch = Static<typeof NullMatchSchema>

export const ValueMatcherSchema = Type.Cyclic(
  {
    ListMatcherSchema: Type.Object(
      {
        oneOf: Type.Optional(
          Type.Ref('ValueMatcherSchema', {
            description:
              'If specified, at least one of the values in the list must match the value specified.',
          }),
        ),
      },
      { description: 'Specifies the way to match a list value.' },
    ),
    ValueMatcherSchema: Type.Object(
      {
        boolMatch: Type.Optional(
          Type.Boolean({
            description:
              'If specified, a match occurs if and only if the target value is a bool value and is equal to this field.',
          }),
        ),
        doubleMatch: Type.Optional(DoubleMatcherSchema),
        listMatch: Type.Optional(
          Type.Ref('ListMatcherSchema', {
            description:
              'If specified, a match occurs if and only if the target value is a list value and is matched to this field.',
          }),
        ),
        nullMatch: Type.Optional(NullMatchSchema),
        presentMatch: Type.Optional(
          Type.Boolean({
            description:
              'If specified, value match will be performed based on whether the path is referring to a valid primitive value in the metadata. If the path is referring to a non-primitive value, the result is always not matched.',
          }),
        ),
        stringMatch: Type.Optional(StringMatcherSchema),
      },
      {
        description:
          'Specifies the way to match a ProtobufWkt::Value. Primitive values and ListValue are supported. StructValue is not supported and is always not matched. [#next-free-field: 7]',
      },
    ),
  },
  'ValueMatcherSchema',
  { ref: 'ValueMatcher' },
)

export type ValueMatcher = Static<typeof ValueMatcherSchema>

export const ListMatcherSchema = Type.Cyclic(
  {
    ValueMatcherSchema: Type.Object(
      {
        boolMatch: Type.Optional(
          Type.Boolean({
            description:
              'If specified, a match occurs if and only if the target value is a bool value and is equal to this field.',
          }),
        ),
        doubleMatch: Type.Optional(DoubleMatcherSchema),
        listMatch: Type.Optional(
          Type.Ref('ListMatcherSchema', {
            description:
              'If specified, a match occurs if and only if the target value is a list value and is matched to this field.',
          }),
        ),
        nullMatch: Type.Optional(NullMatchSchema),
        presentMatch: Type.Optional(
          Type.Boolean({
            description:
              'If specified, value match will be performed based on whether the path is referring to a valid primitive value in the metadata. If the path is referring to a non-primitive value, the result is always not matched.',
          }),
        ),
        stringMatch: Type.Optional(StringMatcherSchema),
      },
      {
        description:
          'Specifies the way to match a ProtobufWkt::Value. Primitive values and ListValue are supported. StructValue is not supported and is always not matched. [#next-free-field: 7]',
      },
    ),
    ListMatcherSchema: Type.Object(
      {
        oneOf: Type.Optional(
          Type.Ref('ValueMatcherSchema', {
            description:
              'If specified, at least one of the values in the list must match the value specified.',
          }),
        ),
      },
      { description: 'Specifies the way to match a list value.' },
    ),
  },
  'ListMatcherSchema',
  { ref: 'ListMatcher' },
)

export type ListMatcher = Static<typeof ListMatcherSchema>

export const StructMatcherSchema = Type.Object(
  {
    path: Type.Optional(
      Type.Array(PathSegmentSchema, {
        description: 'The path to retrieve the Value from the Struct.',
      }),
    ),
    value: Type.Optional(ValueMatcherSchema),
  },
  {
    ref: 'StructMatcher',
    description:
      'StructMatcher provides a general interface to check if a given value is matched in google.protobuf.Struct. It uses `path` to retrieve the value from the struct and then check if it\'s matched to the specified value. For example, for the following Struct: .. code-block:: yaml fields: a: struct_value: fields: b: struct_value: fields: c: string_value: pro t: list_value: values: - string_value: m - string_value: n The following MetadataMatcher is matched as the path [a, b, c] will retrieve a string value "pro" from the Metadata which is matched to the specified prefix match. .. code-block:: yaml path: - key: a - key: b - key: c value: string_match: prefix: pr The following StructMatcher is matched as the code will match one of the string values in the list at the path [a, t]. .. code-block:: yaml path: - key: a - key: t value: list_match: one_of: string_match: exact: m An example use of StructMatcher is to match metadata in envoy.v*.core.Node.',
  },
)

export type StructMatcher = Static<typeof StructMatcherSchema>

export const NodeMatcherSchema = Type.Object(
  {
    nodeId: Type.Optional(StringMatcherSchema),
    nodeMetadatas: Type.Optional(
      Type.Array(StructMatcherSchema, {
        description: 'Specifies match criteria on the node metadata.',
      }),
    ),
  },
  {
    ref: 'NodeMatcher',
    description: 'Specifies the way to match a Node. The match follows AND semantics.',
  },
)

export type NodeMatcher = Static<typeof NodeMatcherSchema>

export const ClientStatusRequestSchema = Type.Object(
  {
    nodeMatchers: Type.Optional(
      Type.Array(NodeMatcherSchema, {
        description:
          'Management server can use these match criteria to identify clients. The match follows OR semantics.',
      }),
    ),
  },
  {
    ref: 'ClientStatusRequest',
    description: 'Request for client status of clients identified by a list of NodeMatchers.',
  },
)

export type ClientStatusRequest = Static<typeof ClientStatusRequestSchema>

export const ClientStatusResponseSchema = Type.Object(
  {
    config: Type.Optional(
      Type.Array(ClientConfigSchema, {
        description: 'Client configs for the clients specified in the ClientStatusRequest.',
      }),
    ),
  },
  { ref: 'ClientStatusResponse' },
)

export type ClientStatusResponse = Static<typeof ClientStatusResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
