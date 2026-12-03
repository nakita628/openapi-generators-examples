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

export const BearerProtectionValueSchema = Type.String({
  ref: 'bearerProtectionValue',
  pattern:
    '^(?:[oO][nN]|[oO][fF][fF]|[tT][rR][uU][eE]|[fF][aA][lL][sS][eE]|[yY][eE][sS]|[nN][oO])?$',
  description:
    '`on`, `true` or `yes` enable; `off`, `false` or `no` disable; matched case-insensitively. Empty means no change.',
})

export type BearerProtectionValue = Static<typeof BearerProtectionValueSchema>

export const InfoSchema = Type.Object(
  {
    version: Type.Optional(
      Type.String({ description: 'netdata version of the server.', examples: ['1.11.1_rolling'] }),
    ),
    uid: Type.Optional(
      Type.String({
        description: 'netdata unique id of the server.',
        examples: ['24e9fe3c-f2ac-11e8-bafc-0242ac110002'],
      }),
    ),
    mirrored_hosts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of hosts mirrored of the server (include itself).',
        examples: [['host1.example.com', 'host2.example.com']],
      }),
    ),
    mirrored_hosts_status: Type.Optional(
      Type.Array(
        Type.Object(
          {
            guid: Type.Optional(
              Type.String({
                format: 'uuid',
                description: 'Host unique GUID from `netdata.public.unique.id`.',
                examples: ['245e4bff-3b34-47c1-a6e5-5c535a9abfb2'],
              }),
            ),
            reachable: Type.Optional(
              Type.Boolean({
                description: 'Current state of streaming. Always true for localhost/self.',
              }),
            ),
            claim_id: Type.Optional(
              Type.Union([
                Type.String({
                  format: 'uuid',
                  description:
                    'Cloud GUID/identifier in case the host is claimed. If child status unknown or unclaimed this field is set to `null`',
                  examples: ['c3b2a66a-3052-498c-ac52-7fe9e8cccb0c'],
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Host data' },
        ),
        {
          description:
            'List of details of hosts mirrored to this served (including self). Indexes correspond to indexes in "mirrored_hosts".',
        },
      ),
    ),
    os_name: Type.Optional(
      Type.String({ description: 'Operating System Name.', examples: ['Manjaro Linux'] }),
    ),
    os_id: Type.Optional(
      Type.String({ description: 'Operating System ID.', examples: ['manjaro'] }),
    ),
    os_id_like: Type.Optional(
      Type.String({ description: 'Known OS similar to this OS.', examples: ['arch'] }),
    ),
    os_version: Type.Optional(
      Type.String({ description: 'Operating System Version.', examples: ['18.0.4'] }),
    ),
    os_version_id: Type.Optional(
      Type.String({ description: 'Operating System Version ID.', examples: ['unknown'] }),
    ),
    os_detection: Type.Optional(
      Type.String({ description: 'OS parameters detection method.', examples: ['Mixed'] }),
    ),
    kernel_name: Type.Optional(Type.String({ description: 'Kernel Name.', examples: ['Linux'] })),
    kernel_version: Type.Optional(
      Type.String({ description: 'Kernel Version.', examples: ['4.19.32-1-MANJARO'] }),
    ),
    is_k8s_node: Type.Optional(
      Type.Boolean({ description: 'Netdata is running on a K8s node.', examples: [false] }),
    ),
    architecture: Type.Optional(
      Type.String({ description: 'Kernel architecture.', examples: ['x86_64'] }),
    ),
    virtualization: Type.Optional(
      Type.String({
        description:
          'Virtualization Type. Linux/macOS values follow the systemd-detect-virt taxonomy (kvm, qemu, vmware, xen, microsoft, oracle, amazon, ...). Windows agents emit the same canonical values when the windows-api probe chain can identify the hypervisor (for example microsoft for Hyper-V guests including Microsoft Hv markers, vmware for VMware guests, oracle for VirtualBox, kvm/qemu for KVM/QEMU guests, none for bare metal) and emit unknown when Windows confirms virtualization but cannot safely name the platform.',
        examples: ['kvm'],
      }),
    ),
    virt_detection: Type.Optional(
      Type.String({
        description:
          'Virtualization detection method. systemd-detect-virt on Linux, lscpu/dmidecode/sysctl fallbacks on Linux, windows-api on Windows.',
        examples: ['systemd-detect-virt'],
      }),
    ),
    container: Type.Optional(
      Type.String({
        description:
          'Container technology. Linux values follow the systemd-detect-virt -c taxonomy (docker, lxc, systemd-nspawn, ...) plus heuristics (container, docker, jail); Windows agents emit container for Kubernetes pods or windows-container for Windows Server containers.',
        examples: ['docker'],
      }),
    ),
    container_detection: Type.Optional(
      Type.String({
        description:
          'Container technology detection method. Linux values include systemd-detect-virt, dockerenv, containerenv, kubernetes, process, /bin/running-in-container, sysctl; Windows values include kubernetes (env-var probe) and windows-api (WMI container marker).',
        examples: ['dockerenv'],
      }),
    ),
    stream_compression: Type.Optional(
      Type.Boolean({ description: 'Stream transmission compression method.', examples: [true] }),
    ),
    labels: Type.Optional(
      Type.Object(
        { app: Type.Optional(Type.String({ description: 'Host label.', examples: ['netdata'] })) },
        { description: 'List of host labels.' },
      ),
    ),
    collectors: Type.Optional(
      Type.Array(
        Type.Object(
          {
            plugin: Type.Optional(
              Type.String({ description: 'Collector plugin.', examples: ['python.d.plugin'] }),
            ),
            module: Type.Optional(
              Type.String({
                description: 'Module of the collector plugin.',
                examples: ['dockerd'],
              }),
            ),
          },
          { description: 'Array of collector plugins and modules.' },
        ),
      ),
    ),
    alarms: Type.Optional(
      Type.Object(
        {
          normal: Type.Optional(Type.Integer({ description: 'Number of alarms in normal state.' })),
          warning: Type.Optional(
            Type.Integer({ description: 'Number of alarms in warning state.' }),
          ),
          critical: Type.Optional(
            Type.Integer({ description: 'Number of alarms in critical state.' }),
          ),
        },
        { description: 'Number of alarms in the server.' },
      ),
    ),
  },
  { ref: 'info' },
)

export type Info = Static<typeof InfoSchema>

export const ChartVariablesSchema = Type.Object(
  { varname1: Type.Optional(Type.Number()), varname2: Type.Optional(Type.Number()) },
  { ref: 'chart_variables' },
)

export type ChartVariables = Static<typeof ChartVariablesSchema>

export const ChartSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The unique id of the chart.' })),
    name: Type.Optional(Type.String({ description: 'The name of the chart.' })),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the chart. Types are not handled by netdata. You can use this field for anything you like.',
      }),
    ),
    family: Type.Optional(
      Type.String({
        description:
          'The family of the chart. Families are not handled by netdata. You can use this field for anything you like.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the chart.' })),
    priority: Type.Optional(
      Type.Number({
        description:
          'The relative priority of the chart. Netdata does not care about priorities. This is just an indication of importance for the chart viewers to sort charts of higher priority (lower number) closer to the top. Priority sorting should only be used among charts of the same type or family.',
      }),
    ),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'True when the chart is enabled. Disabled charts do not currently collect values, but they may have historical values available.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description: 'The unit of measurement for the values of all dimensions of the chart.',
      }),
    ),
    data_url: Type.Optional(
      Type.String({
        description:
          'The absolute path to get data values for this chart. You are expected to use this path as the base when constructing the URL to fetch data values for this chart.',
      }),
    ),
    chart_type: Type.Optional(
      Type.Union([Type.Literal('line'), Type.Literal('area'), Type.Literal('stacked')], {
        description: 'The chart type.',
      }),
    ),
    duration: Type.Optional(
      Type.Number({
        description: 'The duration, in seconds, of the round robin database maintained by netdata.',
      }),
    ),
    first_entry: Type.Optional(
      Type.Number({
        description:
          'The UNIX timestamp of the first entry (the oldest) in the round robin database.',
      }),
    ),
    last_entry: Type.Optional(
      Type.Number({
        description: 'The UNIX timestamp of the latest entry in the round robin database.',
      }),
    ),
    update_every: Type.Optional(
      Type.Number({
        description:
          'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database.',
      }),
    ),
    dimensions: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          name: Type.Optional(Type.String({ description: 'The name of the dimension' })),
        }),
        {
          description:
            'An object containing all the chart dimensions available for the chart. This is used as an indexed array. For each pair in the dictionary: the key is the id of the dimension and the value is a dictionary containing the name."\n',
        },
      ),
    ),
    chart_variables: Type.Optional(Type.Record(Type.String(), ChartVariablesSchema)),
    green: Type.Optional(
      Type.Union([Type.Number({ description: 'Chart health green threshold.' }), Type.Null()]),
    ),
    red: Type.Optional(
      Type.Union([Type.Number({ description: 'Chart health red threshold.' }), Type.Null()]),
    ),
  },
  { ref: 'chart' },
)

export type Chart = Static<typeof ChartSchema>

export const ChartSummarySchema = Type.Object(
  {
    hostname: Type.Optional(Type.String({ description: 'The hostname of the netdata server.' })),
    version: Type.Optional(Type.String({ description: 'netdata version of the server.' })),
    release_channel: Type.Optional(
      Type.String({
        description: 'The release channel of the build on the server.',
        examples: ['nightly'],
      }),
    ),
    timezone: Type.Optional(Type.String({ description: 'The current timezone on the server.' })),
    os: Type.Optional(
      Type.Union([Type.Literal('macos'), Type.Literal('linux'), Type.Literal('freebsd')], {
        description: 'The netdata server host operating system.',
      }),
    ),
    history: Type.Optional(
      Type.Number({
        description: 'The duration, in seconds, of the round robin database maintained by netdata.',
      }),
    ),
    memory_mode: Type.Optional(
      Type.String({ description: 'The name of the database memory mode on the server.' }),
    ),
    update_every: Type.Optional(
      Type.Number({
        description:
          'The default update frequency of the netdata server. All charts have an update frequency equal or bigger than this.',
      }),
    ),
    charts: Type.Optional(
      Type.Record(Type.String(), ChartSchema, {
        description:
          'An object containing all the chart objects available at the netdata server. This is used as an indexed array. The key of each chart object is the id of the chart.',
      }),
    ),
    charts_count: Type.Optional(Type.Number({ description: 'The number of charts.' })),
    dimensions_count: Type.Optional(
      Type.Number({ description: 'The total number of dimensions.' }),
    ),
    alarms_count: Type.Optional(Type.Number({ description: 'The number of alarms.' })),
    rrd_memory_bytes: Type.Optional(
      Type.Number({ description: 'The size of the round robin database in bytes.' }),
    ),
  },
  { ref: 'chart_summary' },
)

export type ChartSummary = Static<typeof ChartSummarySchema>

export const ContextSchema = Type.Object(
  {
    version: Type.Optional(
      Type.String({
        description:
          'The version of this context. The number are not sequential, but bigger numbers depict a newer object.',
      }),
    ),
    hub_version: Type.Optional(
      Type.String({ description: 'The version of this context, as known by hub.' }),
    ),
    family: Type.Optional(
      Type.String({
        description:
          'The family of the context. When multiple charts of a context have different families, the netdata server replaces the different parts with [x], so that the context can have only one family.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description:
          'The title of the context. When multiple charts of a context have different titles, the netdata server replaces the different parts with [x], so that the context can have only one title.',
      }),
    ),
    priority: Type.Optional(
      Type.Number({
        description:
          'The relative priority of the context. When multiple contexts have different priorities, the minimum among them is selected as the priority of the context.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The unit of measurement for the values of all dimensions of the context. If multiple charts of context have different units, the latest collected is selected.',
      }),
    ),
    chart_type: Type.Optional(
      Type.Union([Type.Literal('line'), Type.Literal('area'), Type.Literal('stacked')], {
        description: 'The chart type.',
      }),
    ),
    first_time_t: Type.Optional(
      Type.Number({
        description: 'The UNIX timestamp of the first entry (the oldest) in the database.',
      }),
    ),
    last_time_t: Type.Optional(
      Type.Number({ description: 'The UNIX timestamp of the latest entry in the database.' }),
    ),
    charts: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'An object containing all the charts available for the chart. This is used as an indexed array. For each pair in the dictionary, the key is the id of the chart and the value provides all details about the chart.',
        },
      ),
    ),
  },
  { ref: 'context' },
)

export type Context = Static<typeof ContextSchema>

export const ContextSummarySchema = Type.Object(
  {
    hostname: Type.Optional(Type.String({ description: 'The hostname of the netdata server.' })),
    machine_guid: Type.Optional(
      Type.String({ description: 'The unique installation id of this netdata server.' }),
    ),
    node_id: Type.Optional(
      Type.String({
        description: 'The unique node id of this netdata server at the hub.',
        examples: ['nightly'],
      }),
    ),
    claim_id: Type.Optional(
      Type.String({ description: 'The unique handshake id of this netdata server and the hub.' }),
    ),
    host_labels: Type.Optional(
      Type.Object({}, { description: 'The host labels associated with this netdata server.' }),
    ),
    context: Type.Optional(
      Type.Record(Type.String(), ContextSchema, {
        description:
          'An object containing all the context objects available at the netdata server. This is used as an indexed array. The key of each context object is the id of the context.',
      }),
    ),
  },
  { ref: 'context_summary' },
)

export type ContextSummary = Static<typeof ContextSummarySchema>

export const AlarmVariablesSchema = Type.Object(
  {
    chart: Type.Optional(Type.String({ description: 'The unique id of the chart.' })),
    chart_name: Type.Optional(Type.String({ description: 'The name of the chart.' })),
    cnart_context: Type.Optional(
      Type.String({
        description:
          'The context of the chart. It is shared across multiple monitored software or hardware instances and used in alarm templates.',
      }),
    ),
    family: Type.Optional(Type.String({ description: 'The family of the chart.' })),
    host: Type.Optional(Type.String({ description: 'The host containing the chart.' })),
    chart_variables: Type.Optional(Type.Record(Type.String(), ChartVariablesSchema)),
    family_variables: Type.Optional(
      Type.Object({
        varname1: Type.Optional(Type.Number()),
        varname2: Type.Optional(Type.Number()),
      }),
    ),
    host_variables: Type.Optional(
      Type.Object({
        varname1: Type.Optional(Type.Number()),
        varname2: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'alarm_variables' },
)

export type AlarmVariables = Static<typeof AlarmVariablesSchema>

export const ApiSchema = Type.Integer({ ref: 'api', description: 'The version of the API used.' })

export type Api = Static<typeof ApiSchema>

export const AgentsSchema = Type.Array(
  Type.Object({
    mg: Type.Optional(Type.String({ format: 'uuid', description: 'The Agent machine GUID.' })),
    nd: Type.Optional(Type.String({ format: 'uuid', description: 'The Agent cloud node ID.' })),
    nm: Type.Optional(Type.String({ description: 'The Agent hostname.' })),
    ai: Type.Optional(
      Type.Integer({ description: 'The Agent index ID for this Agent, in this response.' }),
    ),
    now: Type.Optional(
      Type.Integer({ description: 'The current unix epoch timestamp of this Agent.' }),
    ),
  }),
  {
    ref: 'agents',
    description: 'An array of Agent definitions consulted to compose this response.\n',
  },
)

export type Agents = Static<typeof AgentsSchema>

export const VersionsSchema = Type.Object(
  {
    nodes_hard_hash: Type.Optional(
      Type.Integer({
        description:
          'An auto-increment value that reflects the number of changes to the number of nodes maintained by the server. Everytime a node is added or removed, this number gets incremented.\n',
      }),
    ),
    contexts_hard_hash: Type.Optional(
      Type.Integer({
        description:
          'An auto-increment value that reflects the number of changes to the number of contexts maintained by the server. Everytime a context is added or removed, this number gets incremented.\n',
      }),
    ),
    contexts_soft_hash: Type.Optional(
      Type.Integer({
        description:
          'An auto-increment value that reflects the number of changes to the queue that sends contexts updates to Netdata Cloud. Everytime the contents of a context are updated, this number gets incremented.\n',
      }),
    ),
    alerts_hard_hash: Type.Optional(
      Type.Integer({
        description:
          'An auto-increment value that reflects the number of changes to the number of alerts. Everytime an alert is added or removed, this number gets incremented.\n',
      }),
    ),
    alerts_soft_hash: Type.Optional(
      Type.Integer({
        description:
          'An auto-increment value that reflects the number of alerts transitions. Everytime an alert transitions to a new state, this number gets incremented.\n',
      }),
    ),
  },
  {
    ref: 'versions',
    description:
      'Hashes that allow the caller to detect important database changes of Netdata Agents.\n',
  },
)

export type Versions = Static<typeof VersionsSchema>

export const NodeBasicSchema = Type.Object(
  {
    mg: Type.Optional(
      Type.String({
        description:
          'The machine guid of the node. May not be available if the request is served by the Netdata Cloud.',
      }),
    ),
    nd: Type.Optional(
      Type.String({
        description:
          'The node id of the node. May not be available if the node is not registered to Netdata Cloud.',
      }),
    ),
    nm: Type.Optional(Type.String({ description: 'The name (hostname) of the node.' })),
    ni: Type.Integer({
      description: 'The node index id, a number that uniquely identifies this node for this query.',
    }),
    st: Type.Object(
      {
        ai: Type.Optional(
          Type.Integer({
            description: 'The Agent index id that has been contacted for this node.',
          }),
        ),
        code: Type.Optional(
          Type.Integer({
            description:
              'The HTTP response code of the response for this node. When working directly with an Agent, this is always 200. If the `code` is missing, it should be assumed to be 200.',
          }),
        ),
        msg: Type.Optional(
          Type.String({
            description:
              'A human readable description of the error, if any. If `msg` is missing, or is the empty string `""` or is `null`, there is no description associated with the current status.',
          }),
        ),
        ms: Type.Optional(
          Type.Number({
            description:
              'The time in milliseconds this node took to respond, or if the local Agent responded for this node, the time it needed to execute the query. If `ms` is missing, the time that was required to query this node is unknown.',
          }),
        ),
      },
      { description: 'Status information about the communication with this node.' },
    ),
  },
  { ref: 'nodeBasic', description: 'Basic information about a node.' },
)

export type NodeBasic = Static<typeof NodeBasicSchema>

export const Jsonwrap2ItemsCountSchema = Type.Object(
  {
    sl: Type.Optional(
      Type.Integer({
        description: 'The number of items `selected` to query. If absent it is zero.',
      }),
    ),
    ex: Type.Optional(
      Type.Integer({
        description: 'The number of items `excluded` from querying. If absent it is zero.',
      }),
    ),
    qr: Type.Optional(
      Type.Integer({
        description:
          'The number of items (out of `selected`) the query successfully `queried`.  If absent it is zero.',
      }),
    ),
    fl: Type.Optional(
      Type.Integer({
        description:
          'The number of items (from `selected`) that `failed` to be queried.  If absent it is zero.',
      }),
    ),
  },
  {
    ref: 'jsonwrap2_items_count',
    description:
      'Depending on the placement of this object, `items` may be `nodes`, `contexts`, `instances`, `dimensions`, `label keys`, `label key-value pairs`. Furthermore, if the whole object is missing it should be assumed that all its members are zero.\n',
  },
)

export type Jsonwrap2ItemsCount = Static<typeof Jsonwrap2ItemsCountSchema>

export const Jsonwrap2AlertsCountSchema = Type.Object(
  {
    nm: Type.Optional(
      Type.String({
        description:
          'The name of the alert. Can be absent when the counters refer to more than one alert instances.',
      }),
    ),
    cl: Type.Optional(
      Type.Integer({ description: 'The number of CLEAR alerts. If absent, it is zero.' }),
    ),
    wr: Type.Optional(
      Type.Integer({ description: 'The number of WARNING alerts. If absent, it is zero.' }),
    ),
    cr: Type.Optional(
      Type.Integer({ description: 'The number of CRITICAL alerts. If absent, it is zero.' }),
    ),
    ot: Type.Optional(
      Type.Integer({
        description:
          'The number of alerts that are not CLEAR, WARNING, CRITICAL (so, they are "other").  If absent, it is zero.\n',
      }),
    ),
  },
  {
    ref: 'jsonwrap2_alerts_count',
    description:
      'Counters about alert statuses. If this object is missing, it is assumed that all its members are zero.\n',
  },
)

export type Jsonwrap2AlertsCount = Static<typeof Jsonwrap2AlertsCountSchema>

export const Jsonwrap2StsSchema = Type.Object(
  {
    min: Type.Optional(Type.Number({ description: 'The minimum value of all metrics aggregated' })),
    max: Type.Optional(Type.Number({ description: 'The maximum value of all metrics aggregated' })),
    avg: Type.Optional(Type.Number({ description: 'The average value of all metrics aggregated' })),
    arp: Type.Optional(
      Type.Number({ description: 'The average anomaly rate of all metrics aggregated' }),
    ),
    con: Type.Optional(
      Type.Number({ description: 'The contribution percentage of all the metrics aggregated' }),
    ),
  },
  { ref: 'jsonwrap2_sts', description: 'Statistical values\n' },
)

export type Jsonwrap2Sts = Static<typeof Jsonwrap2StsSchema>

export const Jsonwrap2StsRawSchema = Type.Object(
  {
    min: Type.Optional(Type.Number({ description: 'The minimum value of all metrics aggregated' })),
    max: Type.Optional(Type.Number({ description: 'The maximum value of all metrics aggregated' })),
    sum: Type.Optional(Type.Number({ description: 'The sum value of all metrics aggregated' })),
    ars: Type.Optional(
      Type.Number({ description: 'The sum anomaly rate of all metrics aggregated' }),
    ),
    vol: Type.Optional(Type.Number({ description: 'The volume of all the metrics aggregated' })),
    cnt: Type.Optional(Type.Integer({ description: 'The count of all metrics aggregated' })),
  },
  { ref: 'jsonwrap2_sts_raw', description: 'Statistical values when `raw` option is given.\n' },
)

export type Jsonwrap2StsRaw = Static<typeof Jsonwrap2StsRawSchema>

export const NodeWithDataStatisticsSchema = Type.Intersect(
  [
    NodeBasicSchema,
    Type.Object(
      {
        is: Type.Optional(Jsonwrap2ItemsCountSchema),
        ds: Type.Optional(Jsonwrap2ItemsCountSchema),
        al: Type.Optional(Jsonwrap2AlertsCountSchema),
        sts: Type.Optional(Type.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
      },
      {
        description:
          '`is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
      },
    ),
  ],
  { ref: 'nodeWithDataStatistics' },
)

export type NodeWithDataStatistics = Static<typeof NodeWithDataStatisticsSchema>

export const DataJson2Schema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of the dimensions returned. The first is always `time`.\n',
      }),
    ),
    point: Type.Optional(
      Type.Object(
        {
          value: Type.Optional(
            Type.Integer({ description: 'The index of the value in each point.\n' }),
          ),
          arp: Type.Optional(
            Type.Integer({ description: 'The index of the anomaly rate in each point.\n' }),
          ),
          pa: Type.Optional(
            Type.Integer({
              description:
                'The index of the point annotations in each point.\nThis is a bitmap. `EMPTY = 1`, `RESET = 2`, `PARTIAL = 4`.\n`EMPTY` means the point has no value.\n`RESET` means that at least one metric aggregated experienced an overflow (a counter that wrapped).\n`PARTIAL` means that this point should have more metrics aggregated into it, but not all metrics had data.\n',
            }),
          ),
          count: Type.Optional(
            Type.Integer({
              description:
                'The number of metrics aggregated into this point.\nThis exists only when the option `raw` is given to the query and the final aggregation point is NOT `percentage`.\n',
            }),
          ),
          hidden: Type.Optional(
            Type.Any({
              description:
                'The sum of the non-selected dimensions aggregated for this group item point.\nThis exists only when the option `raw` is given to the query and the final aggregation method is `percentage`.\n',
            }),
          ),
        },
        { description: 'The format of each point returned.\n' },
      ),
    ),
    data: Type.Optional(Type.Array(Type.Union([Type.Integer(), Type.Array(Type.Number())]))),
  },
  { ref: 'data_json2' },
)

export type DataJson2 = Static<typeof DataJson2Schema>

export const DataJsonSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(Type.String(), { description: 'The dimensions retrieved from the chart.' }),
    ),
    data: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'The data requested, one element per sample with each element containing the values of the dimensions described in the labels value.\n',
      }),
    ),
  },
  { ref: 'data_json', description: 'Data response in `json` format.' },
)

export type DataJson = Static<typeof DataJsonSchema>

export const DataDatatableSchema = Type.Object(
  {
    cols: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Any({ description: 'Always empty - for future use.' }),
          label: Type.Any({ description: 'The dimension returned from the chart.' }),
          pattern: Type.Any({ description: 'Always empty - for future use.' }),
          type: Type.Any({ description: 'The type of data in the column / chart-dimension.' }),
          p: Type.Optional(Type.Any({ description: 'Contains any annotations for the column.' })),
        }),
      ),
    ),
    rows: Type.Optional(
      Type.Array(
        Type.Object({
          c: Type.Optional(
            Type.Array(
              Type.Object({
                v: Type.Optional(
                  Type.Any({
                    description:
                      'Each value in the row is represented by an object named `c` with five v fields: data, null, null, 0, the value. This format is fixed by the Google Charts API."\n',
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
  },
  {
    ref: 'data_datatable',
    description: 'Data response in datatable / datasource formats (suitable for Google Charts).\n',
  },
)

export type DataDatatable = Static<typeof DataDatatableSchema>

export const DataCsvjsonarraySchema = Type.Array(Type.Array(Type.Any()), {
  ref: 'data_csvjsonarray',
  description:
    'The first inner array contains strings showing the labels of each column, each subsequent array contains the values for each point in time.\n',
})

export type DataCsvjsonarray = Static<typeof DataCsvjsonarraySchema>

export const DataArraySchema = Type.Array(Type.Number(), {
  ref: 'data_array',
  description: 'Data response in `array` format.',
})

export type DataArray = Static<typeof DataArraySchema>

export const DataTxtSchema = Type.String({
  ref: 'data_txt',
  description:
    'Data response in `csv`, `tsv`, `tsv-excel`, `ssv`, `ssv-comma`, `markdown`, `html` formats.\n',
})

export type DataTxt = Static<typeof DataTxtSchema>

export const DataJsonFormats1Schema = Type.Union(
  [DataJsonSchema, DataDatatableSchema, DataCsvjsonarraySchema, DataArraySchema, DataTxtSchema],
  {
    ref: 'data_json_formats1',
    description:
      'Depending on the `format` given to a data query, any of the following may be returned.\n',
  },
)

export type DataJsonFormats1 = Static<typeof DataJsonFormats1Schema>

export const DataJsonFormats2Schema = Type.Union([DataJson2Schema, DataJsonFormats1Schema], {
  ref: 'data_json_formats2',
  description:
    'Depending on the `format` given to a data query, any of the following may be returned.\n',
})

export type DataJsonFormats2 = Static<typeof DataJsonFormats2Schema>

export const Jsonwrap2Schema = Type.Object(
  {
    api: Type.Optional(ApiSchema),
    agents: Type.Optional(AgentsSchema),
    versions: Type.Optional(VersionsSchema),
    summary: Type.Optional(
      Type.Object(
        {
          nodes: Type.Optional(Type.Array(NodeWithDataStatisticsSchema)),
          contexts: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(Type.String({ description: 'the context id.' })),
                  is: Type.Optional(Jsonwrap2ItemsCountSchema),
                  ds: Type.Optional(Jsonwrap2ItemsCountSchema),
                  al: Type.Optional(Jsonwrap2AlertsCountSchema),
                  sts: Type.Optional(Type.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
                },
                {
                  description:
                    'An object describing a unique context. `is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
                },
              ),
            ),
          ),
          instances: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(Type.String({ description: 'the id of the instance.' })),
                  nm: Type.Optional(
                    Type.String({
                      description:
                        'the name of the instance (may be absent when it is the same with the id)',
                    }),
                  ),
                  ni: Type.Optional(
                    Type.Any({
                      description:
                        'the node index id this instance belongs to. The UI uses this to compone the fully qualified name of the instance, using the node hostname to present it to users and its machine guid to add it to filters.',
                    }),
                  ),
                  ds: Type.Optional(Jsonwrap2ItemsCountSchema),
                  al: Type.Optional(Jsonwrap2AlertsCountSchema),
                  sts: Type.Optional(Type.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
                },
                {
                  description:
                    'An object describing an instance. `ds` stands for dimensions, `al` for alerts, `sts` for statistics.\n',
                },
              ),
            ),
          ),
          dimensions: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(Type.String({ description: 'the id of the dimension.' })),
                  nm: Type.Optional(
                    Type.String({
                      description:
                        'the name of the dimension (may be absent when it is the same with the id)',
                    }),
                  ),
                  ds: Type.Optional(Jsonwrap2ItemsCountSchema),
                  sts: Type.Optional(Type.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
                },
                {
                  description:
                    'An object describing a unique dimension. `ds` stands for `dimensions`, `sts` for statistics.\n',
                },
              ),
            ),
          ),
          labels: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  id: Type.Optional(Type.String({ description: 'the key of the label.' })),
                  ds: Type.Optional(Jsonwrap2ItemsCountSchema),
                  sts: Type.Optional(Type.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
                  vl: Type.Optional(
                    Type.Array(
                      Type.Object({
                        id: Type.Optional(Type.String({ description: 'The value string' })),
                        ds: Type.Optional(Jsonwrap2ItemsCountSchema),
                        sts: Type.Optional(Type.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
                      }),
                      { description: 'An array of values for this key.\n' },
                    ),
                  ),
                },
                {
                  description:
                    'An object describing a label key. `ds` stands for `dimensions`, `sts` for statistics.\n',
                },
              ),
            ),
          ),
          alerts: Type.Optional(
            Type.Array(Jsonwrap2AlertsCountSchema, {
              description:
                'An array of all the unique alerts running, grouped by alert name (`nm` is available here)\n',
            }),
          ),
        },
        {
          description:
            'Summarized information about nodes, contexts, instances, labels, alerts, and dimensions. The items returned are determined by the scope of the query only, however the statistical data in them are influenced by the filters of the query. Using this information the dashboard allows users to slice and dice the data by filtering and grouping.\n',
        },
      ),
    ),
    totals: Type.Optional(
      Type.Object({
        nodes: Type.Optional(Jsonwrap2ItemsCountSchema),
        contexts: Type.Optional(Jsonwrap2ItemsCountSchema),
        instances: Type.Optional(Jsonwrap2ItemsCountSchema),
        dimensions: Type.Optional(Jsonwrap2ItemsCountSchema),
        label_keys: Type.Optional(Jsonwrap2ItemsCountSchema),
        label_key_values: Type.Optional(Jsonwrap2ItemsCountSchema),
      }),
    ),
    functions: Type.Optional(Type.Array(Type.String())),
    db: Type.Optional(
      Type.Object({
        tiers: Type.Optional(
          Type.Integer({ description: 'The number of tiers this server is using.\n' }),
        ),
        update_every: Type.Optional(
          Type.Integer({
            description:
              'The minimum update every, in seconds, for all tiers and all metrics aggregated into this query.\n',
          }),
        ),
        first_entry: Type.Optional(
          Type.Integer({
            description:
              'The minimum unix epoch timestamp of the retention across all tiers for all metrics aggregated into this query.\n',
          }),
        ),
        last_entry: Type.Optional(
          Type.Integer({
            description:
              'The maximum unix epoch timestamp of the retention across all tier for all metrics aggregated into this query.\n',
          }),
        ),
        per_tier: Type.Optional(
          Type.Array(
            Type.Object({
              tier: Type.Optional(
                Type.Integer({ description: 'The tier number of this tier, starting at 0.\n' }),
              ),
              queries: Type.Optional(
                Type.Integer({
                  description:
                    'The number of queries executed on this tier. Usually one query per metric is made, but the query may cross multiple tier, in which case more than one query per metric is made.\n',
                }),
              ),
              points: Type.Optional(
                Type.Integer({ description: 'The number of points read from this tier.\n' }),
              ),
              update_every: Type.Optional(
                Type.Integer({
                  description: 'The minimum resolution of all metrics queried on this tier.\n',
                }),
              ),
              first_entry: Type.Optional(
                Type.Integer({
                  description:
                    "The minimum unix epoch timestamp available across all metrics that used this tier. This reflects the oldest timestamp of the tier's retention.\n",
                }),
              ),
              last_entry: Type.Optional(
                Type.Any({
                  description:
                    "The maximum unix epoch timestamp available across all metrics that used this tier. This reflects the newest timestamp of the tier's retention.\n",
                }),
              ),
            }),
            {
              description:
                'An array with information for each of the tiers available, related to this query.\n',
            },
          ),
        ),
        units: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description: 'The units of the database data\n',
          }),
        ),
        dimensions: Type.Optional(
          Type.Object({
            ids: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'An array with the dimension ids that uniquely identify the dimensions for this query. It is the same with `view.dimensions.ids`.\n',
              }),
            ),
            units: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'An array with the units each dimension has in the database (independent of group-by aggregation that may override the units).\n',
              }),
            ),
            sts: Type.Optional(
              Type.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema], {
                description:
                  'Statistics about the data collection points used for each dimension.\n',
              }),
            ),
          }),
        ),
      }),
    ),
    view: Type.Optional(
      Type.Object({
        title: Type.Optional(Type.String({ description: 'The title the chart should have.\n' })),
        format: Type.Optional(
          Type.String({
            description:
              'The format the `result` top level member has. Available on when `debug` flag is set.\n',
          }),
        ),
        options: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array presenting all the options given to the query. Available on when `debug` flag is set.\n',
          }),
        ),
        time_group: Type.Optional(
          Type.String({
            description:
              'The same as the parameter `time_group`. Available on when `debug` flag is set.\n',
          }),
        ),
        after: Type.Optional(
          Type.Integer({
            description: 'The oldest unix epoch timestamp of the data returned in the `result`.\n',
          }),
        ),
        before: Type.Optional(
          Type.Integer({
            description: 'The newest unix epoch timestamp of the data returned in the `result`.\n',
          }),
        ),
        cardinality: Type.Optional(
          Type.Object(
            {
              folded: Type.Integer({
                description: 'The number of dimensions folded into the `remaining` aggregate.',
              }),
              cut: Type.Number({
                description: 'The largest folded absolute sum contribution - the ranking cut.',
              }),
            },
            {
              description:
                "Present only when the query's `cardinality_limit` (or `limit`) folded dimensions into the `remaining` aggregate.\nAggregators merging limited responses from many agents use `cut` to prove whether their merged top-N is exact: a dimension this agent did not return contributes at most `cut`, so when the N-th ranked merged candidate exceeds the sum of all agents' cuts, no hidden dimension can outrank it.\n",
            },
          ),
        ),
        partial_data_trimming: Type.Optional(
          Type.Object(
            {
              max_update_every: Type.Optional(
                Type.Integer({
                  description:
                    'The live-tail trimming budget in seconds, computed as two times the maximum `update_every` for all metrics aggregated into the query.\nTrimming is by default enabled at `view.before - max_update_every`, but only when `view.before >= now - max_update_every`.\n',
                }),
              ),
              expected_after: Type.Optional(
                Type.Integer({
                  description:
                    'The timestamp at which trimming can be enabled.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
                }),
              ),
              trimmed_after: Type.Optional(
                Type.Integer({
                  description:
                    'The timestamp at which trimming has been applied.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
                }),
              ),
            },
            {
              description:
                'Information related to trimming of the last few points of the `result`, that was required to remove (increasing) partial data.\nFinal trimming is disabled when the `raw` option is given to the query, but this metadata is still available for raw responses.\nThis object is available when the `debug` or `raw` flag is set.\n',
            },
          ),
        ),
        points: Type.Optional(
          Type.Integer({
            description: 'The number of points in `result`. Available only when `raw` is given.\n',
          }),
        ),
        units: Type.Optional(
          Type.Union([Type.String(), Type.Array(Type.String())], {
            description: 'The units of the query.\n',
          }),
        ),
        chart_type: Type.Optional(
          Type.Union([Type.Literal('line'), Type.Literal('area'), Type.Literal('stacked')], {
            description: 'The default chart type of the query.\n',
          }),
        ),
        dimensions: Type.Optional(
          Type.Object(
            {
              grouped_by: Type.Optional(
                Type.Array(
                  Type.Union([
                    Type.Literal('selected'),
                    Type.Literal('dimension'),
                    Type.Literal('instance'),
                    Type.Literal('node'),
                    Type.Literal('context'),
                    Type.Literal('units'),
                    Type.Literal('label:key1'),
                    Type.Literal('label:key2'),
                    Type.Literal('label:keyN'),
                  ]),
                  { description: 'An array with the order of the groupings performed.\n' },
                ),
              ),
              ids: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'An array with the dimension ids that uniquely identify the dimensions for this query.\n',
                }),
              ),
              names: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'An array with the dimension names to be presented to users. Names may be overlapping, but IDs are not.\n',
                }),
              ),
              priorities: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    'An array with the relative priorities of the dimensions.\nNumbers may not be sequential or unique. The application is expected to order by this and then by name.\n',
                }),
              ),
              aggregated: Type.Optional(
                Type.Array(Type.Integer(), {
                  description:
                    'An array with the number of source metrics aggregated into each dimension.\n',
                }),
              ),
              units: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'An array with the units each dimension has.\n',
                }),
              ),
              sts: Type.Optional(
                Type.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema], {
                  description: 'Statistics about the view points for each dimension.\n',
                }),
              ),
              labels: Type.Optional(
                Type.Object(
                  {
                    label_key1: Type.Optional(
                      Type.Array(
                        Type.Array(Type.String(), {
                          description:
                            'An array having one entry for each of the values this label key has for the given dimension.\n',
                        }),
                        {
                          description:
                            'An array having one entry for each of the dimensions of the query.\n',
                        },
                      ),
                    ),
                  },
                  {
                    description:
                      'The labels associated with each dimension in the query.\nThis object is only available when the `group-by-labels` option is given to the query.\n',
                  },
                ),
              ),
            },
            {
              description:
                'Detailed information about the chart dimensions included in the `result`.\n',
            },
          ),
        ),
        min: Type.Optional(
          Type.Number({
            description: 'The minimum value of all points included in the `result`.\n',
          }),
        ),
        max: Type.Optional(
          Type.Number({
            description: 'The maximum value of all points included in the `result`.\n',
          }),
        ),
      }),
    ),
    result: Type.Optional(DataJsonFormats2Schema),
    timings: Type.Optional(Type.Object({})),
  },
  { ref: 'jsonwrap2', description: 'Data response with `format=json2`\n' },
)

export type Jsonwrap2 = Static<typeof Jsonwrap2Schema>

export const NodeFullSchema = Type.Intersect(
  [
    NodeBasicSchema,
    Type.Object({
      version: Type.Optional(
        Type.String({ description: 'The version of the Netdata Agent the node runs.' }),
      ),
      hops: Type.Optional(
        Type.Integer({
          description:
            'How many hops away from the origin node, the queried one is. 0 means the Agent itself is the origin node.',
        }),
      ),
      state: Type.Optional(
        Type.Union([Type.Literal('reachable'), Type.Literal('stale'), Type.Literal('offline')], {
          description: 'The current state of the node on this Agent.',
        }),
      ),
    }),
  ],
  { ref: 'nodeFull' },
)

export type NodeFull = Static<typeof NodeFullSchema>

export const Context2BasicSchema = Type.Object(
  {
    family: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    first_entry: Type.Optional(Type.Integer()),
    last_entry: Type.Optional(Type.Integer()),
    live: Type.Optional(Type.Boolean()),
  },
  { ref: 'context2Basic' },
)

export type Context2Basic = Static<typeof Context2BasicSchema>

export const Contexts2Schema = Type.Object(
  {
    api: Type.Optional(ApiSchema),
    agents: Type.Optional(AgentsSchema),
    versions: Type.Optional(VersionsSchema),
    contexts: Type.Optional(Type.Record(Type.String(), Context2BasicSchema)),
  },
  {
    ref: 'contexts2',
    description:
      '`/api/v2/contexts` and `/api/v2/q` response about multi-node contexts hosted by a Netdata Agent.\n',
  },
)

export type Contexts2 = Static<typeof Contexts2Schema>

export const Jsonwrap1Schema = Type.Object(
  {
    api: Type.Optional(Type.Number({ description: 'The API version this conforms to.' })),
    id: Type.Optional(Type.String({ description: 'The unique id of the chart.' })),
    name: Type.Optional(Type.String({ description: 'The name of the chart.' })),
    update_every: Type.Optional(
      Type.Number({
        description:
          'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database (independently of the current view).',
      }),
    ),
    view_update_every: Type.Optional(
      Type.Number({
        description:
          'The current view appropriate update frequency of this chart, in seconds. There is no point to request chart refreshes, using the same settings, more frequently than this.',
      }),
    ),
    first_entry: Type.Optional(
      Type.Number({
        description:
          'The UNIX timestamp of the first entry (the oldest) in the round robin database (independently of the current view).',
      }),
    ),
    last_entry: Type.Optional(
      Type.Number({
        description:
          'The UNIX timestamp of the latest entry in the round robin database (independently of the current view).',
      }),
    ),
    after: Type.Optional(
      Type.Number({
        description:
          'The UNIX timestamp of the first entry (the oldest) returned in this response.',
      }),
    ),
    before: Type.Optional(
      Type.Number({
        description: 'The UNIX timestamp of the latest entry returned in this response.',
      }),
    ),
    min: Type.Optional(
      Type.Number({
        description:
          'The minimum value returned in the current view. This can be used to size the y-series of the chart.',
      }),
    ),
    max: Type.Optional(
      Type.Number({
        description:
          'The maximum value returned in the current view. This can be used to size the y-series of the chart.',
      }),
    ),
    dimension_names: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The dimension names of the chart as returned in the current view.',
      }),
    ),
    dimension_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The dimension IDs of the chart as returned in the current view.',
      }),
    ),
    latest_values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The latest values collected for the chart (independently of the current view).',
      }),
    ),
    view_latest_values: Type.Optional(
      Type.Array(Type.String(), { description: 'The latest values returned with this response.' }),
    ),
    dimensions: Type.Optional(Type.Number({ description: 'The number of dimensions returned.' })),
    points: Type.Optional(Type.Number({ description: 'The number of rows / points returned.' })),
    format: Type.Optional(Type.String({ description: 'The format of the result returned.' })),
    chart_variables: Type.Optional(Type.Record(Type.String(), ChartVariablesSchema)),
    result: Type.Optional(DataJsonFormats1Schema),
  },
  {
    ref: 'jsonwrap1',
    description:
      'Response will contain the appropriate subtype, e.g. data_json depending on the requested format.',
  },
)

export type Jsonwrap1 = Static<typeof Jsonwrap1Schema>

export const AlarmsSchema = Type.Object(
  {
    hostname: Type.Optional(Type.String()),
    latest_alarm_log_unique_id: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.Boolean()),
    now: Type.Optional(Type.Integer()),
    alarms: Type.Optional(
      Type.Object({
        'chart-name.alarm-name': Type.Optional(
          Type.Object({
            id: Type.Optional(Type.Integer()),
            name: Type.Optional(Type.String({ description: 'Full alarm name.' })),
            chart: Type.Optional(Type.String()),
            family: Type.Optional(Type.String()),
            active: Type.Optional(
              Type.Boolean({
                description: 'Will be false only if the alarm is disabled in the configuration.',
              }),
            ),
            disabled: Type.Optional(
              Type.Boolean({
                description:
                  'Whether the health check for this alarm has been disabled via a health command API DISABLE command.',
              }),
            ),
            silenced: Type.Optional(
              Type.Boolean({
                description:
                  'Whether notifications for this alarm have been silenced via a health command API SILENCE command.',
              }),
            ),
            exec: Type.Optional(Type.String()),
            recipient: Type.Optional(Type.String()),
            source: Type.Optional(Type.String()),
            units: Type.Optional(Type.String()),
            info: Type.Optional(Type.String()),
            status: Type.Optional(Type.String()),
            last_status_change: Type.Optional(Type.Integer()),
            last_updated: Type.Optional(Type.Integer()),
            next_update: Type.Optional(Type.Integer()),
            update_every: Type.Optional(Type.Integer()),
            delay_up_duration: Type.Optional(Type.Integer()),
            delay_down_duration: Type.Optional(Type.Integer()),
            delay_max_duration: Type.Optional(Type.Integer()),
            delay_multiplier: Type.Optional(Type.Integer()),
            delay: Type.Optional(Type.Integer()),
            delay_up_to_timestamp: Type.Optional(Type.Integer()),
            value_string: Type.Optional(Type.String()),
            no_clear_notification: Type.Optional(Type.Boolean()),
            lookup_dimensions: Type.Optional(Type.String()),
            db_after: Type.Optional(Type.Integer()),
            db_before: Type.Optional(Type.Integer()),
            lookup_method: Type.Optional(Type.String()),
            lookup_after: Type.Optional(Type.Integer()),
            lookup_before: Type.Optional(Type.Integer()),
            lookup_options: Type.Optional(Type.String()),
            calc: Type.Optional(Type.String()),
            calc_parsed: Type.Optional(Type.String()),
            warn: Type.Optional(Type.String()),
            warn_parsed: Type.Optional(Type.String()),
            crit: Type.Optional(Type.String()),
            crit_parsed: Type.Optional(Type.String()),
            warn_repeat_every: Type.Optional(Type.Integer()),
            crit_repeat_every: Type.Optional(Type.Integer()),
            green: Type.Optional(Type.String()),
            red: Type.Optional(Type.String()),
            value: Type.Optional(Type.Number()),
          }),
        ),
      }),
    ),
  },
  { ref: 'alarms' },
)

export type Alarms = Static<typeof AlarmsSchema>

export const AlarmLogEntrySchema = Type.Object(
  {
    hostname: Type.Optional(Type.String()),
    unique_id: Type.Optional(Type.Integer()),
    alarm_id: Type.Optional(Type.Integer()),
    alarm_event_id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String()),
    chart: Type.Optional(Type.String()),
    family: Type.Optional(Type.String()),
    processed: Type.Optional(Type.Boolean()),
    updated: Type.Optional(Type.Boolean()),
    exec_run: Type.Optional(Type.Integer()),
    exec_failed: Type.Optional(Type.Boolean()),
    exec: Type.Optional(Type.String()),
    recipient: Type.Optional(Type.String()),
    exec_code: Type.Optional(Type.Integer()),
    source: Type.Optional(Type.String()),
    units: Type.Optional(Type.String()),
    when: Type.Optional(Type.Integer()),
    duration: Type.Optional(Type.Integer()),
    non_clear_duration: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    old_status: Type.Optional(Type.String()),
    delay: Type.Optional(Type.Integer()),
    delay_up_to_timestamp: Type.Optional(Type.Integer()),
    updated_by_id: Type.Optional(Type.Integer()),
    updates_id: Type.Optional(Type.Integer()),
    value_string: Type.Optional(Type.String()),
    old_value_string: Type.Optional(Type.String()),
    silenced: Type.Optional(Type.String()),
    info: Type.Optional(Type.String()),
    value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    old_value: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'alarm_log_entry' },
)

export type AlarmLogEntry = Static<typeof AlarmLogEntrySchema>

export const AlarmsValuesSchema = Type.Object(
  {
    hostname: Type.Optional(Type.String()),
    alarms: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          id: Type.Optional(Type.Integer()),
          value: Type.Optional(Type.Integer()),
          last_updated: Type.Optional(Type.Integer()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('REMOVED'),
              Type.Literal('UNDEFINED'),
              Type.Literal('UNINITIALIZED'),
              Type.Literal('CLEAR'),
              Type.Literal('RAISED'),
              Type.Literal('WARNING'),
              Type.Literal('CRITICAL'),
              Type.Literal('UNKNOWN'),
            ]),
          ),
        }),
        { description: 'HashMap with keys being alarm names' },
      ),
    ),
  },
  { ref: 'alarms_values' },
)

export type AlarmsValues = Static<typeof AlarmsValuesSchema>

export const AclkStateSchema = Type.Object(
  {
    'aclk-available': Type.Optional(
      Type.String({
        description:
          'Describes whether this Agent is capable of connection to the Cloud. False means Agent has been built without ACLK component either on purpose (user choice) or due to missing dependency.\n',
      }),
    ),
    'aclk-version': Type.Optional(
      Type.Integer({ description: 'Describes which ACLK version is currently used.' }),
    ),
    'protocols-supported': Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of supported protocols for communication with Cloud.',
      }),
    ),
    'Agent-claimed': Type.Optional(
      Type.Boolean({
        description:
          "Informs whether this Agent has been added to a space in the cloud (User has to perform claiming). If false (user didn't perform claiming) Agent will never attempt any cloud connection.",
      }),
    ),
    claimed_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'Unique ID this Agent uses to identify when connecting to cloud',
      }),
    ),
    online: Type.Optional(
      Type.Boolean({
        description:
          'Informs if this Agent was connected to the cloud at the time this request has been processed.',
      }),
    ),
    'used-cloud-protocol': Type.Optional(
      Type.Union([Type.Literal('Old'), Type.Literal('New')], {
        description: 'Informs which protocol is used to communicate with cloud',
      }),
    ),
  },
  { ref: 'aclk_state' },
)

export type AclkState = Static<typeof AclkStateSchema>

export const WeightsResultLimitSchema = Type.Object(
  {
    limit: Type.Integer({ minimum: 1, description: 'requested cap after alias precedence' }),
    total: Type.Integer({
      minimum: 0,
      description: 'eligible dimensions or complete groups before limiting',
    }),
    returned: Type.Integer({
      minimum: 0,
      description: 'retained dimensions or groups, excluding parent rows',
    }),
    unit: Type.Union([Type.Literal('dimensions'), Type.Literal('groups')]),
    truncated: Type.Boolean({ description: 'true exactly when total is greater than returned' }),
    summary_scope: Type.Literal('all', {
      description:
        'retained parent summaries cover all contributing metrics, including omitted children',
    }),
  },
  {
    ref: 'weightsResultLimit',
    description:
      'Present only for a positive weights result cap. Parent summaries and analyzed counts cover the complete query.',
  },
)

export type WeightsResultLimit = Static<typeof WeightsResultLimitSchema>

export const MetricCorrelationsSchema = Type.Object(
  {
    result_limit: Type.Optional(WeightsResultLimitSchema),
    after: Type.Optional(Type.Integer({ description: 'the start time of the highlighted window' })),
    before: Type.Optional(Type.Integer({ description: 'the end time of the highlighted window' })),
    duration: Type.Optional(
      Type.Integer({ description: 'the duration of the highlighted window' }),
    ),
    points: Type.Optional(Type.Integer({ description: 'the points of the highlighted window' })),
    baseline_after: Type.Optional(
      Type.Integer({ description: 'the start time of the baseline window' }),
    ),
    baseline_before: Type.Optional(
      Type.Integer({ description: 'the end time of the baseline window' }),
    ),
    baseline_duration: Type.Optional(
      Type.Integer({ description: 'the duration of the baseline window' }),
    ),
    baseline_points: Type.Optional(
      Type.Integer({ description: 'the points of the baseline window' }),
    ),
    group: Type.Optional(Type.String({ description: 'the grouping method across time' })),
    method: Type.Optional(Type.String({ description: 'the correlation method used' })),
    options: Type.Optional(
      Type.String({ description: 'a comma separated list of the query options set' }),
    ),
    correlated_dimensions: Type.Optional(
      Type.Any({ description: 'the number of contributing dimensions before result limiting' }),
    ),
    total_dimensions_count: Type.Optional(
      Type.Integer({ description: 'the total number of dimensions evaluated' }),
    ),
    statistics: Type.Optional(
      Type.Object({
        query_time_ms: Type.Optional(Type.Number()),
        db_queries: Type.Optional(Type.Integer()),
        db_points_read: Type.Optional(Type.Integer()),
        query_result_points: Type.Optional(Type.Integer()),
        binary_searches: Type.Optional(Type.Integer()),
      }),
    ),
    correlated_charts: Type.Optional(
      Type.Object(
        {
          'chart-id1': Type.Optional(
            Type.Object({
              context: Type.Optional(Type.String()),
              dimensions: Type.Optional(
                Type.Object({
                  'dimension1-name': Type.Optional(Type.Number()),
                  'dimension2-name': Type.Optional(Type.Number()),
                }),
              ),
            }),
          ),
          'chart-id2': Type.Optional(
            Type.Object({
              context: Type.Optional(Type.String()),
              dimensions: Type.Optional(
                Type.Object({
                  'dimension1-name': Type.Optional(Type.Number()),
                  'dimension2-name': Type.Optional(Type.Number()),
                }),
              ),
            }),
          ),
        },
        { description: 'An object containing chart objects with their metrics correlations.' },
      ),
    ),
  },
  { ref: 'metric_correlations' },
)

export type MetricCorrelations = Static<typeof MetricCorrelationsSchema>

export const Weights2Schema = Type.Object(
  {
    result_limit: Type.Optional(WeightsResultLimitSchema),
    correlated_dimensions: Type.Optional(
      Type.Integer({
        description:
          'the number of contributing physical dimensions before result limiting or grouping',
      }),
    ),
    total_dimensions_count: Type.Optional(
      Type.Integer({
        description: 'the total number of dimensions evaluated before result limiting',
      }),
    ),
  },
  { ref: 'weights2' },
)

export type Weights2 = Static<typeof Weights2Schema>

export const WeightedDimensionSchema = Type.Number({ ref: 'weighted_dimension' })

export type WeightedDimension = Static<typeof WeightedDimensionSchema>

export const WeightedChartSchema = Type.Object(
  {
    weight: Type.Optional(Type.Number({ description: 'The average weight of the context.' })),
    dimensions: Type.Optional(
      Type.Record(Type.String(), WeightedDimensionSchema, {
        description: 'A dictionary of weighted dimensions.',
      }),
    ),
  },
  { ref: 'weighted_chart' },
)

export type WeightedChart = Static<typeof WeightedChartSchema>

export const WeightedContextSchema = Type.Object(
  {
    weight: Type.Optional(Type.Number({ description: 'The average weight of the context.' })),
    charts: Type.Optional(
      Type.Record(Type.String(), WeightedChartSchema, {
        description: 'A dictionary of weighted chart objects.',
      }),
    ),
  },
  { ref: 'weighted_context' },
)

export type WeightedContext = Static<typeof WeightedContextSchema>

export const WeightsSchema = Type.Object(
  {
    result_limit: Type.Optional(WeightsResultLimitSchema),
    after: Type.Optional(Type.Integer({ description: 'the start time of the highlighted window' })),
    before: Type.Optional(Type.Integer({ description: 'the end time of the highlighted window' })),
    duration: Type.Optional(
      Type.Integer({ description: 'the duration of the highlighted window' }),
    ),
    points: Type.Optional(Type.Integer({ description: 'the points of the highlighted window' })),
    baseline_after: Type.Optional(
      Type.Integer({ description: 'the start time of the baseline window' }),
    ),
    baseline_before: Type.Optional(
      Type.Integer({ description: 'the end time of the baseline window' }),
    ),
    baseline_duration: Type.Optional(
      Type.Integer({ description: 'the duration of the baseline window' }),
    ),
    baseline_points: Type.Optional(
      Type.Integer({ description: 'the points of the baseline window' }),
    ),
    group: Type.Optional(Type.String({ description: 'the grouping method across time' })),
    method: Type.Optional(Type.String({ description: 'the correlation method used' })),
    options: Type.Optional(
      Type.String({ description: 'a comma separated list of the query options set' }),
    ),
    correlated_dimensions: Type.Optional(
      Type.Any({ description: 'the number of contributing dimensions before result limiting' }),
    ),
    total_dimensions_count: Type.Optional(
      Type.Integer({ description: 'the total number of dimensions evaluated' }),
    ),
    statistics: Type.Optional(
      Type.Object({
        query_time_ms: Type.Optional(Type.Number()),
        db_queries: Type.Optional(Type.Integer()),
        db_points_read: Type.Optional(Type.Integer()),
        query_result_points: Type.Optional(Type.Integer()),
        binary_searches: Type.Optional(Type.Integer()),
      }),
    ),
    contexts: Type.Optional(
      Type.Record(Type.String(), WeightedContextSchema, {
        description: 'A dictionary of weighted context objects.',
      }),
    ),
  },
  { ref: 'weights' },
)

export type Weights = Static<typeof WeightsSchema>

export const ConfigSchemaSchema = Type.Object(
  {
    jsonSchema: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Standard JSON Schema object describing the schema of each configurable entity.',
        },
      ),
    ),
    uiSchema: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Schema for react-json-schema-form to drive the UI. Provides additional UI-specific configuration.',
        },
      ),
    ),
  },
  { ref: 'config_schema' },
)

export type ConfigSchema = Static<typeof ConfigSchemaSchema>

export const ConfigEntitySchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          "Can be 'single' for entities appearing once, 'template' for entities supporting multiple instances, or 'job' for jobs belonging to a template.",
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          "The current status of the entity. Values include 'accepted', 'running', 'failed', 'disabled', 'incomplete', or 'orphan'.",
      }),
    ),
    cmds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of the possible actions supported by this entity.',
      }),
    ),
    source_type: Type.Optional(
      Type.String({
        description:
          "The source type of the configuration (e.g., 'internal', 'stock', 'user', 'discovered', 'dyncfg').",
      }),
    ),
    source: Type.Optional(
      Type.String({
        description:
          'Additional information about the source, formatted as comma-separated name-value pairs.',
      }),
    ),
    sync: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this is an internal module (true) or an external plugin (false).',
      }),
    ),
    user_disabled: Type.Optional(
      Type.Boolean({ description: 'True if the entity is disabled by the user.' }),
    ),
    restart_required: Type.Optional(
      Type.Boolean({
        description: 'True if the entity requires a restart after addition or update.',
      }),
    ),
    plugin_rejected: Type.Optional(
      Type.Boolean({
        description: 'True if a previously saved configuration failed to apply after a restart.',
      }),
    ),
    payload: Type.Optional(
      Type.Object(
        { available: Type.Optional(Type.Boolean()) },
        {
          description:
            "Object containing at least an 'available' boolean indicating if there's a saved configuration for this entity.",
        },
      ),
    ),
    saves: Type.Optional(
      Type.Integer({
        description:
          'The number of times this configuration has been saved to disk by the dynamic configuration manager.',
      }),
    ),
    created_ut: Type.Optional(
      Type.Integer({
        description:
          'The timestamp in microseconds when this dynamic configuration was first created.',
      }),
    ),
    modified_ut: Type.Optional(
      Type.Integer({
        description:
          'The timestamp in microseconds when this dynamic configuration was last modified.',
      }),
    ),
    template: Type.Optional(
      Type.String({
        description: "Shows the template the job belongs to, applicable when type is 'job'.",
      }),
    ),
  },
  { ref: 'config_entity' },
)

export type ConfigEntity = Static<typeof ConfigEntitySchema>

export const ConfigAttentionSchema = Type.Object(
  {
    degraded: Type.Optional(Type.Boolean()),
    restart_required: Type.Optional(Type.Integer()),
    plugin_rejected: Type.Optional(Type.Integer()),
    status_failed: Type.Optional(Type.Integer()),
    status_incomplete: Type.Optional(Type.Integer()),
  },
  { ref: 'config_attention' },
)

export type ConfigAttention = Static<typeof ConfigAttentionSchema>

export const ConfigTreeSchema = Type.Object(
  {
    version: Type.Optional(
      Type.Integer({
        description: 'The version of dynamic configuration supported by the Netdata Agent.',
      }),
    ),
    tree: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), ConfigEntitySchema), {
        description:
          'A map of configuration entity paths, each containing one or more configurable entities.',
      }),
    ),
    attention: Type.Optional(ConfigAttentionSchema),
  },
  { ref: 'config_tree' },
)

export type ConfigTree = Static<typeof ConfigTreeSchema>

export const ConfigDefaultResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code of the response.' })),
    message: Type.Optional(
      Type.String({ description: 'A descriptive message about the response or the action taken.' }),
    ),
    data: Type.Optional(
      Type.Any({
        description:
          'The data payload of the response, contents vary depending on the specific request and action.',
      }),
    ),
  },
  { ref: 'config_default_response' },
)

export type ConfigDefaultResponse = Static<typeof ConfigDefaultResponseSchema>

export const ClaimResponseSchema = Type.Object(
  {
    success: Type.Optional(
      Type.Boolean({
        description:
          'Present only for claim action responses (when key is provided).\ntrue = claiming succeeded, false = claiming failed.\nNot present in info responses (when requesting claim status without key).\n',
      }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'Result message. Present only for claim action responses.\n- Success: "ok"\n- Failure: Reason the claim failed (e.g., "Failed: token is expired, not found, or invalid", "Failed: Netdata Cloud is unavailable")\n- HTTP 400: "invalid key" or "invalid parameters"\n',
      }),
    ),
    cloud: Type.Object(
      {
        id: Type.Integer({ minimum: 0, description: 'Cloud connection ID counter.' }),
        status: Type.Union(
          [
            Type.Literal('available'),
            Type.Literal('offline'),
            Type.Literal('indirect'),
            Type.Literal('online'),
            Type.Literal('banned'),
          ],
          {
            description:
              'Current cloud connection status of the agent.\n- available: Not claimed yet, can be claimed\n- offline: Claimed but currently disconnected\n- indirect: Connected through parent agent\n- online: Claimed and connected (cannot re-claim)\n- banned: Banned from cloud (cannot claim)\n',
          },
        ),
        since: Type.Integer({
          description: 'Unix timestamp of the latest cloud connection state change.',
        }),
        age: Type.Integer({
          description:
            'Signed difference in seconds between response generation time and `since`; may be negative after a backward system-clock adjustment.',
        }),
        url: Type.Union([
          Type.String({
            description:
              'Netdata Cloud URL. Emitted for every status and may be null when the active ACLK URL is unavailable.\nFor banned status, the current runtime emits this member twice from two URL sources; OpenAPI represents it as one logical property.\n',
          }),
          Type.Null(),
        ]),
        reason: Type.String({
          description: 'Status explanation or connection error; an empty string when online.',
        }),
        claim_id: Type.Optional(
          Type.String({
            description:
              'Present for banned, offline, online, and indirect statuses.\nContains the canonical claim UUID when one is available; it can be empty when no claim ID is available.\n',
          }),
        ),
        next_check: Type.Optional(
          Type.Integer({
            description:
              'Unix timestamp of the next connection attempt; present only for offline status when scheduled in the future.',
          }),
        ),
        next_in: Type.Optional(
          Type.Integer({
            minimum: 1,
            description: 'Seconds until `next_check`; present only when `next_check` is present.',
          }),
        ),
      },
      { description: 'Current Netdata Cloud connection state.' },
    ),
    can_be_claimed: Type.Optional(
      Type.Boolean({
        description:
          'Whether the agent can currently be claimed. Present in info and error responses.\ntrue for available/offline/indirect states, false for online/banned.\n',
      }),
    ),
    key_filename: Type.Optional(
      Type.String({
        description:
          'Full path to the file containing the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\nNot present after a successful claim or if no verification key file has ever been published successfully.\nPlatform-specific path (Linux: /var/lib/netdata/..., Windows: C:\\...).\n',
      }),
    ),
    cmd: Type.Optional(
      Type.String({
        description:
          'OS-specific command to retrieve the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n- Linux: "sudo cat /var/lib/netdata/netdata_random_session_id"\n- Docker: "docker exec netdata cat /var/lib/netdata/netdata_random_session_id"\n- Windows: "more C:\\path\\to\\netdata_random_session_id"\n',
      }),
    ),
    help: Type.Optional(
      Type.String({
        description:
          'Human-readable instructions for obtaining the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n',
      }),
    ),
    agent: Type.Object(
      {
        mg: Type.Optional(Type.String({ description: 'Machine GUID.' })),
        nd: Type.Optional(
          Type.Union([
            Type.String({ description: 'Node ID (UUID); null until the node has one.' }),
            Type.Null(),
          ]),
        ),
        nm: Type.Optional(Type.String({ description: 'Hostname.' })),
        now: Type.Optional(
          Type.Integer({ description: 'Unix timestamp the response was generated.' }),
        ),
      },
      { description: 'Identity of this agent. Present in every response.' },
    ),
  },
  { ref: 'claim_response' },
)

export type ClaimResponse = Static<typeof ClaimResponseSchema>

export const ScopeNodesParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const ScopeContextsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const ScopeInstancesParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const ScopeLabelsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const ScopeDimensionsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const FilterNodesParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const FilterContextsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const FilterInstancesParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const FilterLabelsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const FilterAlertsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const FilterDimensionsParamsSchema = resolver(
  toStandardSchemaV1(Type.Optional(Type.String({ default: '*' }))),
)
export const DataFormat1ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('json'),
          Type.Literal('jsonp'),
          Type.Literal('csv'),
          Type.Literal('tsv'),
          Type.Literal('tsv-excel'),
          Type.Literal('ssv'),
          Type.Literal('ssvcomma'),
          Type.Literal('datatable'),
          Type.Literal('datasource'),
          Type.Literal('html'),
          Type.Literal('markdown'),
          Type.Literal('array'),
          Type.Literal('csvjsonarray'),
        ],
        { default: 'json' },
      ),
    ),
  ),
)
export const DataFormat2ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('json'),
          Type.Literal('json2'),
          Type.Literal('jsonp'),
          Type.Literal('csv'),
          Type.Literal('tsv'),
          Type.Literal('tsv-excel'),
          Type.Literal('ssv'),
          Type.Literal('ssvcomma'),
          Type.Literal('datatable'),
          Type.Literal('datasource'),
          Type.Literal('html'),
          Type.Literal('markdown'),
          Type.Literal('array'),
          Type.Literal('csvjsonarray'),
        ],
        { default: 'json2' },
      ),
    ),
  ),
)
export const DataQueryOptionsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('jsonwrap'),
          Type.Literal('raw'),
          Type.Literal('minify'),
          Type.Literal('debug'),
          Type.Literal('nonzero'),
          Type.Literal('null2zero'),
          Type.Literal('abs'),
          Type.Literal('absolute'),
          Type.Literal('display-absolute'),
          Type.Literal('flip'),
          Type.Literal('reversed'),
          Type.Literal('min2max'),
          Type.Literal('percentage'),
          Type.Literal('seconds'),
          Type.Literal('ms'),
          Type.Literal('milliseconds'),
          Type.Literal('unaligned'),
          Type.Literal('match-ids'),
          Type.Literal('match-names'),
          Type.Literal('anomaly-bit'),
          Type.Literal('jw-anomaly-rates'),
          Type.Literal('details'),
          Type.Literal('group-by-labels'),
          Type.Literal('natural-points'),
          Type.Literal('virtual-points'),
          Type.Literal('selected-tier'),
          Type.Literal('all-dimensions'),
          Type.Literal('label-quotes'),
          Type.Literal('objectrows'),
          Type.Literal('google_json'),
          Type.Literal('minimal-stats'),
          Type.Literal('minimal'),
          Type.Literal('long-json-keys'),
          Type.Literal('long-keys'),
          Type.Literal('mcp-info'),
          Type.Literal('rfc3339'),
          Type.Literal('cardinality-limit-all'),
        ]),
        { default: ['seconds', 'jsonwrap'] },
      ),
    ),
  ),
)
export const DataTimeGroup1ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('min'),
          Type.Literal('max'),
          Type.Literal('avg'),
          Type.Literal('average'),
          Type.Literal('median'),
          Type.Literal('stddev'),
          Type.Literal('sum'),
          Type.Literal('incremental-sum'),
          Type.Literal('ses'),
          Type.Literal('des'),
          Type.Literal('cv'),
          Type.Literal('percentage-of-samples'),
          Type.Literal('countif'),
          Type.Literal('percentage-of-time'),
          Type.Literal('number-of-flaps'),
          Type.Literal('number-of-times'),
          Type.Literal('percentile'),
          Type.Literal('percentile25'),
          Type.Literal('percentile50'),
          Type.Literal('percentile75'),
          Type.Literal('percentile80'),
          Type.Literal('percentile90'),
          Type.Literal('percentile95'),
          Type.Literal('percentile97'),
          Type.Literal('percentile98'),
          Type.Literal('percentile99'),
          Type.Literal('trimmed-mean'),
          Type.Literal('trimmed-mean1'),
          Type.Literal('trimmed-mean2'),
          Type.Literal('trimmed-mean3'),
          Type.Literal('trimmed-mean5'),
          Type.Literal('trimmed-mean10'),
          Type.Literal('trimmed-mean15'),
          Type.Literal('trimmed-mean20'),
          Type.Literal('trimmed-mean25'),
          Type.Literal('trimmed-median'),
          Type.Literal('trimmed-median1'),
          Type.Literal('trimmed-median2'),
          Type.Literal('trimmed-median3'),
          Type.Literal('trimmed-median5'),
          Type.Literal('trimmed-median10'),
          Type.Literal('trimmed-median15'),
          Type.Literal('trimmed-median20'),
          Type.Literal('trimmed-median25'),
          Type.Literal('ema'),
          Type.Literal('extremes'),
          Type.Literal('latest'),
        ],
        { default: 'average' },
      ),
    ),
  ),
)
export const DataTimeGroup2ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('min'),
          Type.Literal('max'),
          Type.Literal('avg'),
          Type.Literal('average'),
          Type.Literal('median'),
          Type.Literal('stddev'),
          Type.Literal('sum'),
          Type.Literal('incremental-sum'),
          Type.Literal('ses'),
          Type.Literal('des'),
          Type.Literal('cv'),
          Type.Literal('percentage-of-samples'),
          Type.Literal('countif'),
          Type.Literal('percentage-of-time'),
          Type.Literal('number-of-flaps'),
          Type.Literal('number-of-times'),
          Type.Literal('percentile'),
          Type.Literal('percentile25'),
          Type.Literal('percentile50'),
          Type.Literal('percentile75'),
          Type.Literal('percentile80'),
          Type.Literal('percentile90'),
          Type.Literal('percentile95'),
          Type.Literal('percentile97'),
          Type.Literal('percentile98'),
          Type.Literal('percentile99'),
          Type.Literal('trimmed-mean'),
          Type.Literal('trimmed-mean1'),
          Type.Literal('trimmed-mean2'),
          Type.Literal('trimmed-mean3'),
          Type.Literal('trimmed-mean5'),
          Type.Literal('trimmed-mean10'),
          Type.Literal('trimmed-mean15'),
          Type.Literal('trimmed-mean20'),
          Type.Literal('trimmed-mean25'),
          Type.Literal('trimmed-median'),
          Type.Literal('trimmed-median1'),
          Type.Literal('trimmed-median2'),
          Type.Literal('trimmed-median3'),
          Type.Literal('trimmed-median5'),
          Type.Literal('trimmed-median10'),
          Type.Literal('trimmed-median15'),
          Type.Literal('trimmed-median20'),
          Type.Literal('trimmed-median25'),
          Type.Literal('ema'),
          Type.Literal('extremes'),
          Type.Literal('latest'),
        ],
        { default: 'average' },
      ),
    ),
  ),
)
export const DataTimeGroupOptions1ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DataTimeGroupOptions2ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DataLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 1,
        () => 'must be >= 1',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CardinalityLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10000' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const WeightsLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const WeightsCardinalityLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ContextsQueryOptionsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('minify'),
          Type.Literal('debug'),
          Type.Literal('config'),
          Type.Literal('instances'),
          Type.Literal('values'),
          Type.Literal('summary'),
          Type.Literal('mcp'),
          Type.Literal('dimensions'),
          Type.Literal('labels'),
          Type.Literal('priorities'),
          Type.Literal('titles'),
          Type.Literal('rfc3339'),
        ]),
        { default: [] },
      ),
    ),
  ),
)
export const DataTimeResampling1ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '0',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const DataTimeResampling2ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '0',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TimeoutMSParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '0',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TimeoutSecsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '0',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const BeforeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const AfterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const BaselineBeforeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const BaselineAfterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '-600' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PointsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({
            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
            default: '0',
          }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const TierParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilenameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TqxParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ContextOptions1ParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('full'),
        Type.Literal('all'),
        Type.Literal('charts'),
        Type.Literal('dimensions'),
        Type.Literal('labels'),
        Type.Literal('uuids'),
        Type.Literal('queue'),
        Type.Literal('flags'),
        Type.Literal('deleted'),
        Type.Literal('deepscan'),
        Type.Literal('rfc3339'),
      ]),
    ),
  ),
)
export const ChartParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ContextParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DimensionParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const DimensionsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ChartLabelKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ChartLabelsFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WeightMethodsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('ks2'),
      Type.Literal('volume'),
      Type.Literal('anomaly-rate'),
      Type.Literal('value'),
    ]),
  ),
)

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Bearer token authentication for API access when bearer protection is enabled.\n\n**How to obtain a token:**\n1. Token must be obtained via `/api/v3/bearer_get_token` endpoint\n2. This endpoint is ACLK-only (requires Netdata Cloud access)\n3. Token includes role-based access control and expiration time\n\n**How to use:**\n```\nAuthorization: Bearer <token>\n```\n\n**When required:**\n- When bearer protection is enabled on the agent (via `/api/v3/bearer_protection`)\n- Applies to all APIs with `HTTP_ACCESS_ANONYMOUS_DATA` permission\n- Applies independently of route ACL, including APIs with `HTTP_ACL_NOCHECK` when they require `HTTP_ACCESS_ANONYMOUS_DATA`\n- APIs requiring `HTTP_ACCESS_NONE` do not acquire a generic bearer-token requirement\n- Does not apply to ACLK-only APIs (use cloud authentication)\n\n**Token expiration:**\n- Tokens are time-limited and must be renewed periodically\n- Expired tokens return HTTP 401 Unauthorized\n',
}
export const AclkAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'ACLK-only authentication - these APIs are ONLY accessible via Netdata Cloud (ACLK).\n\n**Access Requirements:**\n- User must be authenticated via Netdata Cloud (`SIGNED_ID`)\n- User and agent must be in the same Netdata Cloud space (`SAME_SPACE`)\n- Additional role-based permissions may apply per endpoint\n\n**NOT accessible via:**\n- Direct HTTP/HTTPS to agent (even with bearer token)\n- Local dashboard\n- External integrations\n\n**Available only through:**\n- Netdata Cloud web interface\n- Netdata Cloud API (ACLK tunnel)\n\n**Development mode:**\n- Can be made available in dev mode with `ACL_DEV_OPEN_ACCESS` flag\n',
}
export const IpAclSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-Forwarded-For',
  description:
    "IP-based Access Control List restrictions (informational only).\n\n**Configuration:**\nAPIs are subject to IP-based ACL restrictions configured in `netdata.conf`:\n\n```conf\n[web]\n    allow connections from = *\n    allow dashboard from = *\n    allow badges from = *\n    allow management from = localhost\n```\n\n**ACL Categories:**\n- `allow dashboard from` - Controls access to metrics, alerts, nodes, functions, config APIs\n- `allow badges from` - Controls access to badge generation APIs\n- `allow management from` - Controls access to management APIs\n\n**Default behavior:**\n- Most APIs allow access from any IP by default\n- Management APIs restrict to localhost by default\n- Can be customized per deployment\n\n**Note:** This is not a standard authentication mechanism but rather IP filtering.\n`HTTP_ACL_NOCHECK` skips only the endpoint's route-table ACL comparison.\nDirect HTTP still passes global connection allowlisting, listener/port ACLs, and coarse API admission.\n",
}
