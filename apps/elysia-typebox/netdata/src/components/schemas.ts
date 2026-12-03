import { t } from 'elysia'

export const BearerProtectionValueSchema = t.String({
  pattern:
    '^(?:[oO][nN]|[oO][fF][fF]|[tT][rR][uU][eE]|[fF][aA][lL][sS][eE]|[yY][eE][sS]|[nN][oO])?$',
  description:
    '`on`, `true` or `yes` enable; `off`, `false` or `no` disable; matched case-insensitively. Empty means no change.',
})

export const InfoSchema = t.Object({
  version: t.Optional(
    t.String({ example: '1.11.1_rolling', description: 'netdata version of the server.' }),
  ),
  uid: t.Optional(
    t.String({
      example: '24e9fe3c-f2ac-11e8-bafc-0242ac110002',
      description: 'netdata unique id of the server.',
    }),
  ),
  mirrored_hosts: t.Optional(
    t.Array(t.String(), {
      example: ['host1.example.com', 'host2.example.com'],
      description: 'List of hosts mirrored of the server (include itself).',
    }),
  ),
  mirrored_hosts_status: t.Optional(
    t.Array(
      t.Object(
        {
          guid: t.Optional(
            t.String({
              format: 'uuid',
              example: '245e4bff-3b34-47c1-a6e5-5c535a9abfb2',
              description: 'Host unique GUID from `netdata.public.unique.id`.',
            }),
          ),
          reachable: t.Optional(
            t.Boolean({
              description: 'Current state of streaming. Always true for localhost/self.',
            }),
          ),
          claim_id: t.Optional(
            t.Union([
              t.String({
                format: 'uuid',
                example: 'c3b2a66a-3052-498c-ac52-7fe9e8cccb0c',
                description:
                  'Cloud GUID/identifier in case the host is claimed. If child status unknown or unclaimed this field is set to `null`',
              }),
              t.Null(),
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
  os_name: t.Optional(
    t.String({ example: 'Manjaro Linux', description: 'Operating System Name.' }),
  ),
  os_id: t.Optional(t.String({ example: 'manjaro', description: 'Operating System ID.' })),
  os_id_like: t.Optional(
    t.String({ example: 'arch', description: 'Known OS similar to this OS.' }),
  ),
  os_version: t.Optional(t.String({ example: '18.0.4', description: 'Operating System Version.' })),
  os_version_id: t.Optional(
    t.String({ example: 'unknown', description: 'Operating System Version ID.' }),
  ),
  os_detection: t.Optional(
    t.String({ example: 'Mixed', description: 'OS parameters detection method.' }),
  ),
  kernel_name: t.Optional(t.String({ example: 'Linux', description: 'Kernel Name.' })),
  kernel_version: t.Optional(
    t.String({ example: '4.19.32-1-MANJARO', description: 'Kernel Version.' }),
  ),
  is_k8s_node: t.Optional(
    t.Boolean({ example: false, description: 'Netdata is running on a K8s node.' }),
  ),
  architecture: t.Optional(t.String({ example: 'x86_64', description: 'Kernel architecture.' })),
  virtualization: t.Optional(
    t.String({
      example: 'kvm',
      description:
        'Virtualization Type. Linux/macOS values follow the systemd-detect-virt taxonomy (kvm, qemu, vmware, xen, microsoft, oracle, amazon, ...). Windows agents emit the same canonical values when the windows-api probe chain can identify the hypervisor (for example microsoft for Hyper-V guests including Microsoft Hv markers, vmware for VMware guests, oracle for VirtualBox, kvm/qemu for KVM/QEMU guests, none for bare metal) and emit unknown when Windows confirms virtualization but cannot safely name the platform.',
    }),
  ),
  virt_detection: t.Optional(
    t.String({
      example: 'systemd-detect-virt',
      description:
        'Virtualization detection method. systemd-detect-virt on Linux, lscpu/dmidecode/sysctl fallbacks on Linux, windows-api on Windows.',
    }),
  ),
  container: t.Optional(
    t.String({
      example: 'docker',
      description:
        'Container technology. Linux values follow the systemd-detect-virt -c taxonomy (docker, lxc, systemd-nspawn, ...) plus heuristics (container, docker, jail); Windows agents emit container for Kubernetes pods or windows-container for Windows Server containers.',
    }),
  ),
  container_detection: t.Optional(
    t.String({
      example: 'dockerenv',
      description:
        'Container technology detection method. Linux values include systemd-detect-virt, dockerenv, containerenv, kubernetes, process, /bin/running-in-container, sysctl; Windows values include kubernetes (env-var probe) and windows-api (WMI container marker).',
    }),
  ),
  stream_compression: t.Optional(
    t.Boolean({ example: true, description: 'Stream transmission compression method.' }),
  ),
  labels: t.Optional(
    t.Object(
      { app: t.Optional(t.String({ example: 'netdata', description: 'Host label.' })) },
      { description: 'List of host labels.' },
    ),
  ),
  collectors: t.Optional(
    t.Array(
      t.Object(
        {
          plugin: t.Optional(
            t.String({ example: 'python.d.plugin', description: 'Collector plugin.' }),
          ),
          module: t.Optional(
            t.String({ example: 'dockerd', description: 'Module of the collector plugin.' }),
          ),
        },
        { description: 'Array of collector plugins and modules.' },
      ),
    ),
  ),
  alarms: t.Optional(
    t.Object(
      {
        normal: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of alarms in normal state.',
          }),
        ),
        warning: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of alarms in warning state.',
          }),
        ),
        critical: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of alarms in critical state.',
          }),
        ),
      },
      { description: 'Number of alarms in the server.' },
    ),
  ),
})

export const ChartVariablesSchema = t.Object({
  varname1: t.Optional(t.Number({ format: 'float' })),
  varname2: t.Optional(t.Number({ format: 'float' })),
})

export const ChartSchema = t.Object({
  id: t.Optional(t.String({ description: 'The unique id of the chart.' })),
  name: t.Optional(t.String({ description: 'The name of the chart.' })),
  type: t.Optional(
    t.String({
      description:
        'The type of the chart. Types are not handled by netdata. You can use this field for anything you like.',
    }),
  ),
  family: t.Optional(
    t.String({
      description:
        'The family of the chart. Families are not handled by netdata. You can use this field for anything you like.',
    }),
  ),
  title: t.Optional(t.String({ description: 'The title of the chart.' })),
  priority: t.Optional(
    t.Number({
      description:
        'The relative priority of the chart. Netdata does not care about priorities. This is just an indication of importance for the chart viewers to sort charts of higher priority (lower number) closer to the top. Priority sorting should only be used among charts of the same type or family.',
    }),
  ),
  enabled: t.Optional(
    t.Boolean({
      description:
        'True when the chart is enabled. Disabled charts do not currently collect values, but they may have historical values available.',
    }),
  ),
  units: t.Optional(
    t.String({
      description: 'The unit of measurement for the values of all dimensions of the chart.',
    }),
  ),
  data_url: t.Optional(
    t.String({
      description:
        'The absolute path to get data values for this chart. You are expected to use this path as the base when constructing the URL to fetch data values for this chart.',
    }),
  ),
  chart_type: t.Optional(
    t.UnionEnum(['line', 'area', 'stacked'], {
      description: 'The chart type.',
      default: undefined,
    }),
  ),
  duration: t.Optional(
    t.Number({
      description: 'The duration, in seconds, of the round robin database maintained by netdata.',
    }),
  ),
  first_entry: t.Optional(
    t.Number({
      description:
        'The UNIX timestamp of the first entry (the oldest) in the round robin database.',
    }),
  ),
  last_entry: t.Optional(
    t.Number({
      description: 'The UNIX timestamp of the latest entry in the round robin database.',
    }),
  ),
  update_every: t.Optional(
    t.Number({
      description:
        'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database.',
    }),
  ),
  dimensions: t.Optional(
    t.Record(
      t.String(),
      t.Object({ name: t.Optional(t.String({ description: 'The name of the dimension' })) }),
      {
        description:
          'An object containing all the chart dimensions available for the chart. This is used as an indexed array. For each pair in the dictionary: the key is the id of the dimension and the value is a dictionary containing the name."\n',
      },
    ),
  ),
  chart_variables: t.Optional(t.Record(t.String(), ChartVariablesSchema)),
  green: t.Optional(
    t.Union([t.Number({ description: 'Chart health green threshold.' }), t.Null()]),
  ),
  red: t.Optional(t.Union([t.Number({ description: 'Chart health red threshold.' }), t.Null()])),
})

export const ChartSummarySchema = t.Object({
  hostname: t.Optional(t.String({ description: 'The hostname of the netdata server.' })),
  version: t.Optional(t.String({ description: 'netdata version of the server.' })),
  release_channel: t.Optional(
    t.String({
      example: 'nightly',
      description: 'The release channel of the build on the server.',
    }),
  ),
  timezone: t.Optional(t.String({ description: 'The current timezone on the server.' })),
  os: t.Optional(
    t.UnionEnum(['macos', 'linux', 'freebsd'], {
      description: 'The netdata server host operating system.',
      default: undefined,
    }),
  ),
  history: t.Optional(
    t.Number({
      description: 'The duration, in seconds, of the round robin database maintained by netdata.',
    }),
  ),
  memory_mode: t.Optional(
    t.String({ description: 'The name of the database memory mode on the server.' }),
  ),
  update_every: t.Optional(
    t.Number({
      description:
        'The default update frequency of the netdata server. All charts have an update frequency equal or bigger than this.',
    }),
  ),
  charts: t.Optional(
    t.Record(t.String(), ChartSchema, {
      description:
        'An object containing all the chart objects available at the netdata server. This is used as an indexed array. The key of each chart object is the id of the chart.',
    }),
  ),
  charts_count: t.Optional(t.Number({ description: 'The number of charts.' })),
  dimensions_count: t.Optional(t.Number({ description: 'The total number of dimensions.' })),
  alarms_count: t.Optional(t.Number({ description: 'The number of alarms.' })),
  rrd_memory_bytes: t.Optional(
    t.Number({ description: 'The size of the round robin database in bytes.' }),
  ),
})

export const ContextSchema = t.Object({
  version: t.Optional(
    t.String({
      description:
        'The version of this context. The number are not sequential, but bigger numbers depict a newer object.',
    }),
  ),
  hub_version: t.Optional(
    t.String({ description: 'The version of this context, as known by hub.' }),
  ),
  family: t.Optional(
    t.String({
      description:
        'The family of the context. When multiple charts of a context have different families, the netdata server replaces the different parts with [x], so that the context can have only one family.',
    }),
  ),
  title: t.Optional(
    t.String({
      description:
        'The title of the context. When multiple charts of a context have different titles, the netdata server replaces the different parts with [x], so that the context can have only one title.',
    }),
  ),
  priority: t.Optional(
    t.Number({
      description:
        'The relative priority of the context. When multiple contexts have different priorities, the minimum among them is selected as the priority of the context.',
    }),
  ),
  units: t.Optional(
    t.String({
      description:
        'The unit of measurement for the values of all dimensions of the context. If multiple charts of context have different units, the latest collected is selected.',
    }),
  ),
  chart_type: t.Optional(
    t.UnionEnum(['line', 'area', 'stacked'], {
      description: 'The chart type.',
      default: undefined,
    }),
  ),
  first_time_t: t.Optional(
    t.Number({
      description: 'The UNIX timestamp of the first entry (the oldest) in the database.',
    }),
  ),
  last_time_t: t.Optional(
    t.Number({ description: 'The UNIX timestamp of the latest entry in the database.' }),
  ),
  charts: t.Optional(
    t.Object(
      {},
      {
        description:
          'An object containing all the charts available for the chart. This is used as an indexed array. For each pair in the dictionary, the key is the id of the chart and the value provides all details about the chart.',
      },
    ),
  ),
})

export const ContextSummarySchema = t.Object({
  hostname: t.Optional(t.String({ description: 'The hostname of the netdata server.' })),
  machine_guid: t.Optional(
    t.String({ description: 'The unique installation id of this netdata server.' }),
  ),
  node_id: t.Optional(
    t.String({
      example: 'nightly',
      description: 'The unique node id of this netdata server at the hub.',
    }),
  ),
  claim_id: t.Optional(
    t.String({ description: 'The unique handshake id of this netdata server and the hub.' }),
  ),
  host_labels: t.Optional(
    t.Object({}, { description: 'The host labels associated with this netdata server.' }),
  ),
  context: t.Optional(
    t.Record(t.String(), ContextSchema, {
      description:
        'An object containing all the context objects available at the netdata server. This is used as an indexed array. The key of each context object is the id of the context.',
    }),
  ),
})

export const AlarmVariablesSchema = t.Object({
  chart: t.Optional(t.String({ description: 'The unique id of the chart.' })),
  chart_name: t.Optional(t.String({ description: 'The name of the chart.' })),
  cnart_context: t.Optional(
    t.String({
      description:
        'The context of the chart. It is shared across multiple monitored software or hardware instances and used in alarm templates.',
    }),
  ),
  family: t.Optional(t.String({ description: 'The family of the chart.' })),
  host: t.Optional(t.String({ description: 'The host containing the chart.' })),
  chart_variables: t.Optional(t.Record(t.String(), ChartVariablesSchema)),
  family_variables: t.Optional(
    t.Object({
      varname1: t.Optional(t.Number({ format: 'float' })),
      varname2: t.Optional(t.Number({ format: 'float' })),
    }),
  ),
  host_variables: t.Optional(
    t.Object({
      varname1: t.Optional(t.Number({ format: 'float' })),
      varname2: t.Optional(t.Number({ format: 'float' })),
    }),
  ),
})

export const ApiSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The version of the API used.',
})

export const AgentsSchema = t.Array(
  t.Object({
    mg: t.Optional(t.String({ format: 'uuid', description: 'The Agent machine GUID.' })),
    nd: t.Optional(t.String({ format: 'uuid', description: 'The Agent cloud node ID.' })),
    nm: t.Optional(t.String({ description: 'The Agent hostname.' })),
    ai: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The Agent index ID for this Agent, in this response.',
      }),
    ),
    now: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The current unix epoch timestamp of this Agent.',
      }),
    ),
  }),
  { description: 'An array of Agent definitions consulted to compose this response.\n' },
)

export const VersionsSchema = t.Object(
  {
    nodes_hard_hash: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'An auto-increment value that reflects the number of changes to the number of nodes maintained by the server. Everytime a node is added or removed, this number gets incremented.\n',
      }),
    ),
    contexts_hard_hash: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'An auto-increment value that reflects the number of changes to the number of contexts maintained by the server. Everytime a context is added or removed, this number gets incremented.\n',
      }),
    ),
    contexts_soft_hash: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'An auto-increment value that reflects the number of changes to the queue that sends contexts updates to Netdata Cloud. Everytime the contents of a context are updated, this number gets incremented.\n',
      }),
    ),
    alerts_hard_hash: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'An auto-increment value that reflects the number of changes to the number of alerts. Everytime an alert is added or removed, this number gets incremented.\n',
      }),
    ),
    alerts_soft_hash: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'An auto-increment value that reflects the number of alerts transitions. Everytime an alert transitions to a new state, this number gets incremented.\n',
      }),
    ),
  },
  {
    description:
      'Hashes that allow the caller to detect important database changes of Netdata Agents.\n',
  },
)

export const NodeBasicSchema = t.Object(
  {
    mg: t.Optional(
      t.String({
        description:
          'The machine guid of the node. May not be available if the request is served by the Netdata Cloud.',
      }),
    ),
    nd: t.Optional(
      t.String({
        description:
          'The node id of the node. May not be available if the node is not registered to Netdata Cloud.',
      }),
    ),
    nm: t.Optional(t.String({ description: 'The name (hostname) of the node.' })),
    ni: t.Integer({
      maximum: 9007199254740991,
      description: 'The node index id, a number that uniquely identifies this node for this query.',
    }),
    st: t.Object(
      {
        ai: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The Agent index id that has been contacted for this node.',
          }),
        ),
        code: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The HTTP response code of the response for this node. When working directly with an Agent, this is always 200. If the `code` is missing, it should be assumed to be 200.',
          }),
        ),
        msg: t.Optional(
          t.String({
            description:
              'A human readable description of the error, if any. If `msg` is missing, or is the empty string `""` or is `null`, there is no description associated with the current status.',
          }),
        ),
        ms: t.Optional(
          t.Number({
            description:
              'The time in milliseconds this node took to respond, or if the local Agent responded for this node, the time it needed to execute the query. If `ms` is missing, the time that was required to query this node is unknown.',
          }),
        ),
      },
      { description: 'Status information about the communication with this node.' },
    ),
  },
  { description: 'Basic information about a node.' },
)

export const Jsonwrap2ItemsCountSchema = t.Object(
  {
    sl: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of items `selected` to query. If absent it is zero.',
      }),
    ),
    ex: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of items `excluded` from querying. If absent it is zero.',
      }),
    ),
    qr: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of items (out of `selected`) the query successfully `queried`.  If absent it is zero.',
      }),
    ),
    fl: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of items (from `selected`) that `failed` to be queried.  If absent it is zero.',
      }),
    ),
  },
  {
    description:
      'Depending on the placement of this object, `items` may be `nodes`, `contexts`, `instances`, `dimensions`, `label keys`, `label key-value pairs`. Furthermore, if the whole object is missing it should be assumed that all its members are zero.\n',
  },
)

export const Jsonwrap2AlertsCountSchema = t.Object(
  {
    nm: t.Optional(
      t.String({
        description:
          'The name of the alert. Can be absent when the counters refer to more than one alert instances.',
      }),
    ),
    cl: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of CLEAR alerts. If absent, it is zero.',
      }),
    ),
    wr: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of WARNING alerts. If absent, it is zero.',
      }),
    ),
    cr: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The number of CRITICAL alerts. If absent, it is zero.',
      }),
    ),
    ot: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The number of alerts that are not CLEAR, WARNING, CRITICAL (so, they are "other").  If absent, it is zero.\n',
      }),
    ),
  },
  {
    description:
      'Counters about alert statuses. If this object is missing, it is assumed that all its members are zero.\n',
  },
)

export const Jsonwrap2StsSchema = t.Object(
  {
    min: t.Optional(t.Number({ description: 'The minimum value of all metrics aggregated' })),
    max: t.Optional(t.Number({ description: 'The maximum value of all metrics aggregated' })),
    avg: t.Optional(t.Number({ description: 'The average value of all metrics aggregated' })),
    arp: t.Optional(
      t.Number({ description: 'The average anomaly rate of all metrics aggregated' }),
    ),
    con: t.Optional(
      t.Number({ description: 'The contribution percentage of all the metrics aggregated' }),
    ),
  },
  { description: 'Statistical values\n' },
)

export const Jsonwrap2StsRawSchema = t.Object(
  {
    min: t.Optional(t.Number({ description: 'The minimum value of all metrics aggregated' })),
    max: t.Optional(t.Number({ description: 'The maximum value of all metrics aggregated' })),
    sum: t.Optional(t.Number({ description: 'The sum value of all metrics aggregated' })),
    ars: t.Optional(t.Number({ description: 'The sum anomaly rate of all metrics aggregated' })),
    vol: t.Optional(t.Number({ description: 'The volume of all the metrics aggregated' })),
    cnt: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The count of all metrics aggregated' }),
    ),
  },
  { description: 'Statistical values when `raw` option is given.\n' },
)

export const NodeWithDataStatisticsSchema = t.Intersect([
  NodeBasicSchema,
  t.Object(
    {
      is: t.Optional(Jsonwrap2ItemsCountSchema),
      ds: t.Optional(Jsonwrap2ItemsCountSchema),
      al: t.Optional(Jsonwrap2AlertsCountSchema),
      sts: t.Optional(t.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
    },
    {
      description:
        '`is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
    },
  ),
])

export const DataJson2Schema = t.Object({
  labels: t.Optional(
    t.Array(t.String(), {
      description: 'The IDs of the dimensions returned. The first is always `time`.\n',
    }),
  ),
  point: t.Optional(
    t.Object(
      {
        value: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The index of the value in each point.\n',
          }),
        ),
        arp: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The index of the anomaly rate in each point.\n',
          }),
        ),
        pa: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The index of the point annotations in each point.\nThis is a bitmap. `EMPTY = 1`, `RESET = 2`, `PARTIAL = 4`.\n`EMPTY` means the point has no value.\n`RESET` means that at least one metric aggregated experienced an overflow (a counter that wrapped).\n`PARTIAL` means that this point should have more metrics aggregated into it, but not all metrics had data.\n',
          }),
        ),
        count: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The number of metrics aggregated into this point.\nThis exists only when the option `raw` is given to the query and the final aggregation point is NOT `percentage`.\n',
          }),
        ),
        hidden: t.Optional(t.Unknown()),
      },
      { description: 'The format of each point returned.\n' },
    ),
  ),
  data: t.Optional(
    t.Array(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Array(t.Number())])),
  ),
})

export const DataJsonSchema = t.Object(
  {
    labels: t.Optional(
      t.Array(t.String(), { description: 'The dimensions retrieved from the chart.' }),
    ),
    data: t.Optional(
      t.Array(t.Number(), {
        description:
          'The data requested, one element per sample with each element containing the values of the dimensions described in the labels value.\n',
      }),
    ),
  },
  { description: 'Data response in `json` format.' },
)

export const DataDatatableSchema = t.Object(
  {
    cols: t.Optional(
      t.Array(
        t.Object({
          id: t.Unknown(),
          label: t.Unknown(),
          pattern: t.Unknown(),
          type: t.Unknown(),
          p: t.Optional(t.Unknown()),
        }),
      ),
    ),
    rows: t.Optional(
      t.Array(t.Object({ c: t.Optional(t.Array(t.Object({ v: t.Optional(t.Unknown()) }))) })),
    ),
  },
  {
    description: 'Data response in datatable / datasource formats (suitable for Google Charts).\n',
  },
)

export const DataCsvjsonarraySchema = t.Array(t.Array(t.Unknown()), {
  description:
    'The first inner array contains strings showing the labels of each column, each subsequent array contains the values for each point in time.\n',
})

export const DataArraySchema = t.Array(t.Number(), {
  description: 'Data response in `array` format.',
})

export const DataTxtSchema = t.String({
  description:
    'Data response in `csv`, `tsv`, `tsv-excel`, `ssv`, `ssv-comma`, `markdown`, `html` formats.\n',
})

export const DataJsonFormats1Schema = t.Union(
  [DataJsonSchema, DataDatatableSchema, DataCsvjsonarraySchema, DataArraySchema, DataTxtSchema],
  {
    description:
      'Depending on the `format` given to a data query, any of the following may be returned.\n',
  },
)

export const DataJsonFormats2Schema = t.Union([DataJson2Schema, DataJsonFormats1Schema], {
  description:
    'Depending on the `format` given to a data query, any of the following may be returned.\n',
})

export const Jsonwrap2Schema = t.Object(
  {
    api: t.Optional(ApiSchema),
    agents: t.Optional(AgentsSchema),
    versions: t.Optional(VersionsSchema),
    summary: t.Optional(
      t.Object(
        {
          nodes: t.Optional(t.Array(NodeWithDataStatisticsSchema)),
          contexts: t.Optional(
            t.Array(
              t.Object(
                {
                  id: t.Optional(t.String({ description: 'the context id.' })),
                  is: t.Optional(Jsonwrap2ItemsCountSchema),
                  ds: t.Optional(Jsonwrap2ItemsCountSchema),
                  al: t.Optional(Jsonwrap2AlertsCountSchema),
                  sts: t.Optional(t.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
                },
                {
                  description:
                    'An object describing a unique context. `is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
                },
              ),
            ),
          ),
          instances: t.Optional(
            t.Array(
              t.Object(
                {
                  id: t.Optional(t.String({ description: 'the id of the instance.' })),
                  nm: t.Optional(
                    t.String({
                      description:
                        'the name of the instance (may be absent when it is the same with the id)',
                    }),
                  ),
                  ni: t.Optional(t.Unknown()),
                  ds: t.Optional(Jsonwrap2ItemsCountSchema),
                  al: t.Optional(Jsonwrap2AlertsCountSchema),
                  sts: t.Optional(t.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
                },
                {
                  description:
                    'An object describing an instance. `ds` stands for dimensions, `al` for alerts, `sts` for statistics.\n',
                },
              ),
            ),
          ),
          dimensions: t.Optional(
            t.Array(
              t.Object(
                {
                  id: t.Optional(t.String({ description: 'the id of the dimension.' })),
                  nm: t.Optional(
                    t.String({
                      description:
                        'the name of the dimension (may be absent when it is the same with the id)',
                    }),
                  ),
                  ds: t.Optional(Jsonwrap2ItemsCountSchema),
                  sts: t.Optional(t.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
                },
                {
                  description:
                    'An object describing a unique dimension. `ds` stands for `dimensions`, `sts` for statistics.\n',
                },
              ),
            ),
          ),
          labels: t.Optional(
            t.Array(
              t.Object(
                {
                  id: t.Optional(t.String({ description: 'the key of the label.' })),
                  ds: t.Optional(Jsonwrap2ItemsCountSchema),
                  sts: t.Optional(t.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
                  vl: t.Optional(
                    t.Array(
                      t.Object({
                        id: t.Optional(t.String({ description: 'The value string' })),
                        ds: t.Optional(Jsonwrap2ItemsCountSchema),
                        sts: t.Optional(t.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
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
          alerts: t.Optional(
            t.Array(Jsonwrap2AlertsCountSchema, {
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
    totals: t.Optional(
      t.Object({
        nodes: t.Optional(Jsonwrap2ItemsCountSchema),
        contexts: t.Optional(Jsonwrap2ItemsCountSchema),
        instances: t.Optional(Jsonwrap2ItemsCountSchema),
        dimensions: t.Optional(Jsonwrap2ItemsCountSchema),
        label_keys: t.Optional(Jsonwrap2ItemsCountSchema),
        label_key_values: t.Optional(Jsonwrap2ItemsCountSchema),
      }),
    ),
    functions: t.Optional(t.Array(t.String())),
    db: t.Optional(
      t.Object({
        tiers: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of tiers this server is using.\n',
          }),
        ),
        update_every: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The minimum update every, in seconds, for all tiers and all metrics aggregated into this query.\n',
          }),
        ),
        first_entry: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The minimum unix epoch timestamp of the retention across all tiers for all metrics aggregated into this query.\n',
          }),
        ),
        last_entry: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The maximum unix epoch timestamp of the retention across all tier for all metrics aggregated into this query.\n',
          }),
        ),
        per_tier: t.Optional(
          t.Array(
            t.Object({
              tier: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The tier number of this tier, starting at 0.\n',
                }),
              ),
              queries: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The number of queries executed on this tier. Usually one query per metric is made, but the query may cross multiple tier, in which case more than one query per metric is made.\n',
                }),
              ),
              points: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of points read from this tier.\n',
                }),
              ),
              update_every: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The minimum resolution of all metrics queried on this tier.\n',
                }),
              ),
              first_entry: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    "The minimum unix epoch timestamp available across all metrics that used this tier. This reflects the oldest timestamp of the tier's retention.\n",
                }),
              ),
              last_entry: t.Optional(t.Unknown()),
            }),
            {
              description:
                'An array with information for each of the tiers available, related to this query.\n',
            },
          ),
        ),
        units: t.Optional(
          t.Union([t.String(), t.Array(t.String())], {
            description: 'The units of the database data\n',
          }),
        ),
        dimensions: t.Optional(
          t.Object({
            ids: t.Optional(
              t.Array(t.String(), {
                description:
                  'An array with the dimension ids that uniquely identify the dimensions for this query. It is the same with `view.dimensions.ids`.\n',
              }),
            ),
            units: t.Optional(
              t.Array(t.String(), {
                description:
                  'An array with the units each dimension has in the database (independent of group-by aggregation that may override the units).\n',
              }),
            ),
            sts: t.Optional(
              t.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema], {
                description:
                  'Statistics about the data collection points used for each dimension.\n',
              }),
            ),
          }),
        ),
      }),
    ),
    view: t.Optional(
      t.Object({
        title: t.Optional(t.String({ description: 'The title the chart should have.\n' })),
        format: t.Optional(
          t.String({
            description:
              'The format the `result` top level member has. Available on when `debug` flag is set.\n',
          }),
        ),
        options: t.Optional(
          t.Array(t.String(), {
            description:
              'An array presenting all the options given to the query. Available on when `debug` flag is set.\n',
          }),
        ),
        time_group: t.Optional(
          t.String({
            description:
              'The same as the parameter `time_group`. Available on when `debug` flag is set.\n',
          }),
        ),
        after: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The oldest unix epoch timestamp of the data returned in the `result`.\n',
          }),
        ),
        before: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The newest unix epoch timestamp of the data returned in the `result`.\n',
          }),
        ),
        cardinality: t.Optional(
          t.Object(
            {
              folded: t.Integer({
                maximum: 9007199254740991,
                description: 'The number of dimensions folded into the `remaining` aggregate.',
              }),
              cut: t.Number({
                description: 'The largest folded absolute sum contribution - the ranking cut.',
              }),
            },
            {
              description:
                "Present only when the query's `cardinality_limit` (or `limit`) folded dimensions into the `remaining` aggregate.\nAggregators merging limited responses from many agents use `cut` to prove whether their merged top-N is exact: a dimension this agent did not return contributes at most `cut`, so when the N-th ranked merged candidate exceeds the sum of all agents' cuts, no hidden dimension can outrank it.\n",
            },
          ),
        ),
        partial_data_trimming: t.Optional(
          t.Object(
            {
              max_update_every: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The live-tail trimming budget in seconds, computed as two times the maximum `update_every` for all metrics aggregated into the query.\nTrimming is by default enabled at `view.before - max_update_every`, but only when `view.before >= now - max_update_every`.\n',
                }),
              ),
              expected_after: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'The timestamp at which trimming can be enabled.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
                }),
              ),
              trimmed_after: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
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
        points: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The number of points in `result`. Available only when `raw` is given.\n',
          }),
        ),
        units: t.Optional(
          t.Union([t.String(), t.Array(t.String())], { description: 'The units of the query.\n' }),
        ),
        chart_type: t.Optional(
          t.UnionEnum(['line', 'area', 'stacked'], {
            description: 'The default chart type of the query.\n',
            default: undefined,
          }),
        ),
        dimensions: t.Optional(
          t.Object(
            {
              grouped_by: t.Optional(
                t.Array(
                  t.UnionEnum(
                    [
                      'selected',
                      'dimension',
                      'instance',
                      'node',
                      'context',
                      'units',
                      'label:key1',
                      'label:key2',
                      'label:keyN',
                    ],
                    { default: undefined },
                  ),
                  { description: 'An array with the order of the groupings performed.\n' },
                ),
              ),
              ids: t.Optional(
                t.Array(t.String(), {
                  description:
                    'An array with the dimension ids that uniquely identify the dimensions for this query.\n',
                }),
              ),
              names: t.Optional(
                t.Array(t.String(), {
                  description:
                    'An array with the dimension names to be presented to users. Names may be overlapping, but IDs are not.\n',
                }),
              ),
              priorities: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'An array with the relative priorities of the dimensions.\nNumbers may not be sequential or unique. The application is expected to order by this and then by name.\n',
                }),
              ),
              aggregated: t.Optional(
                t.Array(t.Integer({ maximum: 9007199254740991 }), {
                  description:
                    'An array with the number of source metrics aggregated into each dimension.\n',
                }),
              ),
              units: t.Optional(
                t.Array(t.String(), {
                  description: 'An array with the units each dimension has.\n',
                }),
              ),
              sts: t.Optional(
                t.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema], {
                  description: 'Statistics about the view points for each dimension.\n',
                }),
              ),
              labels: t.Optional(
                t.Object(
                  {
                    label_key1: t.Optional(
                      t.Array(
                        t.Array(t.String(), {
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
        min: t.Optional(
          t.Number({ description: 'The minimum value of all points included in the `result`.\n' }),
        ),
        max: t.Optional(
          t.Number({ description: 'The maximum value of all points included in the `result`.\n' }),
        ),
      }),
    ),
    result: t.Optional(DataJsonFormats2Schema),
    timings: t.Optional(t.Object({})),
  },
  { description: 'Data response with `format=json2`\n' },
)

export const NodeFullSchema = t.Intersect([
  NodeBasicSchema,
  t.Object({
    version: t.Optional(
      t.String({ description: 'The version of the Netdata Agent the node runs.' }),
    ),
    hops: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'How many hops away from the origin node, the queried one is. 0 means the Agent itself is the origin node.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['reachable', 'stale', 'offline'], {
        description: 'The current state of the node on this Agent.',
        default: undefined,
      }),
    ),
  }),
])

export const Context2BasicSchema = t.Object({
  family: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  first_entry: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_entry: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  live: t.Optional(t.Boolean()),
})

export const Contexts2Schema = t.Object(
  {
    api: t.Optional(ApiSchema),
    agents: t.Optional(AgentsSchema),
    versions: t.Optional(VersionsSchema),
    contexts: t.Optional(t.Record(t.String(), Context2BasicSchema)),
  },
  {
    description:
      '`/api/v2/contexts` and `/api/v2/q` response about multi-node contexts hosted by a Netdata Agent.\n',
  },
)

export const Jsonwrap1Schema = t.Object(
  {
    api: t.Optional(t.Number({ description: 'The API version this conforms to.' })),
    id: t.Optional(t.String({ description: 'The unique id of the chart.' })),
    name: t.Optional(t.String({ description: 'The name of the chart.' })),
    update_every: t.Optional(
      t.Number({
        description:
          'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database (independently of the current view).',
      }),
    ),
    view_update_every: t.Optional(
      t.Number({
        description:
          'The current view appropriate update frequency of this chart, in seconds. There is no point to request chart refreshes, using the same settings, more frequently than this.',
      }),
    ),
    first_entry: t.Optional(
      t.Number({
        description:
          'The UNIX timestamp of the first entry (the oldest) in the round robin database (independently of the current view).',
      }),
    ),
    last_entry: t.Optional(
      t.Number({
        description:
          'The UNIX timestamp of the latest entry in the round robin database (independently of the current view).',
      }),
    ),
    after: t.Optional(
      t.Number({
        description:
          'The UNIX timestamp of the first entry (the oldest) returned in this response.',
      }),
    ),
    before: t.Optional(
      t.Number({
        description: 'The UNIX timestamp of the latest entry returned in this response.',
      }),
    ),
    min: t.Optional(
      t.Number({
        description:
          'The minimum value returned in the current view. This can be used to size the y-series of the chart.',
      }),
    ),
    max: t.Optional(
      t.Number({
        description:
          'The maximum value returned in the current view. This can be used to size the y-series of the chart.',
      }),
    ),
    dimension_names: t.Optional(
      t.Array(t.String(), {
        description: 'The dimension names of the chart as returned in the current view.',
      }),
    ),
    dimension_ids: t.Optional(
      t.Array(t.String(), {
        description: 'The dimension IDs of the chart as returned in the current view.',
      }),
    ),
    latest_values: t.Optional(
      t.Array(t.String(), {
        description:
          'The latest values collected for the chart (independently of the current view).',
      }),
    ),
    view_latest_values: t.Optional(
      t.Array(t.String(), { description: 'The latest values returned with this response.' }),
    ),
    dimensions: t.Optional(t.Number({ description: 'The number of dimensions returned.' })),
    points: t.Optional(t.Number({ description: 'The number of rows / points returned.' })),
    format: t.Optional(t.String({ description: 'The format of the result returned.' })),
    chart_variables: t.Optional(t.Record(t.String(), ChartVariablesSchema)),
    result: t.Optional(DataJsonFormats1Schema),
  },
  {
    description:
      'Response will contain the appropriate subtype, e.g. data_json depending on the requested format.',
  },
)

export const AlarmsSchema = t.Object({
  hostname: t.Optional(t.String()),
  latest_alarm_log_unique_id: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  status: t.Optional(t.Boolean()),
  now: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  alarms: t.Optional(
    t.Object({
      'chart-name.alarm-name': t.Optional(
        t.Object({
          id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
          name: t.Optional(t.String({ description: 'Full alarm name.' })),
          chart: t.Optional(t.String()),
          family: t.Optional(t.String()),
          active: t.Optional(
            t.Boolean({
              description: 'Will be false only if the alarm is disabled in the configuration.',
            }),
          ),
          disabled: t.Optional(
            t.Boolean({
              description:
                'Whether the health check for this alarm has been disabled via a health command API DISABLE command.',
            }),
          ),
          silenced: t.Optional(
            t.Boolean({
              description:
                'Whether notifications for this alarm have been silenced via a health command API SILENCE command.',
            }),
          ),
          exec: t.Optional(t.String()),
          recipient: t.Optional(t.String()),
          source: t.Optional(t.String()),
          units: t.Optional(t.String()),
          info: t.Optional(t.String()),
          status: t.Optional(t.String()),
          last_status_change: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          last_updated: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          next_update: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          update_every: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          delay_up_duration: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          delay_down_duration: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          delay_max_duration: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          delay_multiplier: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          delay: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          delay_up_to_timestamp: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          value_string: t.Optional(t.String()),
          no_clear_notification: t.Optional(t.Boolean()),
          lookup_dimensions: t.Optional(t.String()),
          db_after: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          db_before: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          lookup_method: t.Optional(t.String()),
          lookup_after: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          lookup_before: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          lookup_options: t.Optional(t.String()),
          calc: t.Optional(t.String()),
          calc_parsed: t.Optional(t.String()),
          warn: t.Optional(t.String()),
          warn_parsed: t.Optional(t.String()),
          crit: t.Optional(t.String()),
          crit_parsed: t.Optional(t.String()),
          warn_repeat_every: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          crit_repeat_every: t.Optional(
            t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          ),
          green: t.Optional(t.String()),
          red: t.Optional(t.String()),
          value: t.Optional(t.Number()),
        }),
      ),
    }),
  ),
})

export const AlarmLogEntrySchema = t.Object({
  hostname: t.Optional(t.String()),
  unique_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  alarm_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  alarm_event_id: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  name: t.Optional(t.String()),
  chart: t.Optional(t.String()),
  family: t.Optional(t.String()),
  processed: t.Optional(t.Boolean()),
  updated: t.Optional(t.Boolean()),
  exec_run: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  exec_failed: t.Optional(t.Boolean()),
  exec: t.Optional(t.String()),
  recipient: t.Optional(t.String()),
  exec_code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  source: t.Optional(t.String()),
  units: t.Optional(t.String()),
  when: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  duration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  non_clear_duration: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  status: t.Optional(t.String()),
  old_status: t.Optional(t.String()),
  delay: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  delay_up_to_timestamp: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  updated_by_id: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  updates_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  value_string: t.Optional(t.String()),
  old_value_string: t.Optional(t.String()),
  silenced: t.Optional(t.String()),
  info: t.Optional(t.String()),
  value: t.Optional(t.Union([t.Number(), t.Null()])),
  old_value: t.Optional(t.Union([t.Number(), t.Null()])),
})

export const AlarmsValuesSchema = t.Object({
  hostname: t.Optional(t.String()),
  alarms: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        last_updated: t.Optional(
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        ),
        status: t.Optional(
          t.UnionEnum(
            [
              'REMOVED',
              'UNDEFINED',
              'UNINITIALIZED',
              'CLEAR',
              'RAISED',
              'WARNING',
              'CRITICAL',
              'UNKNOWN',
            ],
            { default: undefined },
          ),
        ),
      }),
      { description: 'HashMap with keys being alarm names' },
    ),
  ),
})

export const AclkStateSchema = t.Object({
  'aclk-available': t.Optional(
    t.String({
      description:
        'Describes whether this Agent is capable of connection to the Cloud. False means Agent has been built without ACLK component either on purpose (user choice) or due to missing dependency.\n',
    }),
  ),
  'aclk-version': t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Describes which ACLK version is currently used.',
    }),
  ),
  'protocols-supported': t.Optional(
    t.Array(t.String(), {
      description: 'List of supported protocols for communication with Cloud.',
    }),
  ),
  'Agent-claimed': t.Optional(
    t.Boolean({
      description:
        "Informs whether this Agent has been added to a space in the cloud (User has to perform claiming). If false (user didn't perform claiming) Agent will never attempt any cloud connection.",
    }),
  ),
  claimed_id: t.Optional(
    t.String({
      format: 'uuid',
      description: 'Unique ID this Agent uses to identify when connecting to cloud',
    }),
  ),
  online: t.Optional(
    t.Boolean({
      description:
        'Informs if this Agent was connected to the cloud at the time this request has been processed.',
    }),
  ),
  'used-cloud-protocol': t.Optional(
    t.UnionEnum(['Old', 'New'], {
      description: 'Informs which protocol is used to communicate with cloud',
      default: undefined,
    }),
  ),
})

export const WeightsResultLimitSchema = t.Object(
  {
    limit: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'requested cap after alias precedence',
    }),
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'eligible dimensions or complete groups before limiting',
    }),
    returned: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'retained dimensions or groups, excluding parent rows',
    }),
    unit: t.UnionEnum(['dimensions', 'groups'], { default: undefined }),
    truncated: t.Boolean({ description: 'true exactly when total is greater than returned' }),
    summary_scope: t.Literal('all', {
      description:
        'retained parent summaries cover all contributing metrics, including omitted children',
    }),
  },
  {
    description:
      'Present only for a positive weights result cap. Parent summaries and analyzed counts cover the complete query.',
  },
)

export const MetricCorrelationsSchema = t.Object({
  result_limit: t.Optional(WeightsResultLimitSchema),
  after: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'the start time of the highlighted window',
    }),
  ),
  before: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the end time of the highlighted window' }),
  ),
  duration: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the duration of the highlighted window' }),
  ),
  points: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the points of the highlighted window' }),
  ),
  baseline_after: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the start time of the baseline window' }),
  ),
  baseline_before: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the end time of the baseline window' }),
  ),
  baseline_duration: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the duration of the baseline window' }),
  ),
  baseline_points: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the points of the baseline window' }),
  ),
  group: t.Optional(t.String({ description: 'the grouping method across time' })),
  method: t.Optional(t.String({ description: 'the correlation method used' })),
  options: t.Optional(t.String({ description: 'a comma separated list of the query options set' })),
  correlated_dimensions: t.Optional(t.Unknown()),
  total_dimensions_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'the total number of dimensions evaluated',
    }),
  ),
  statistics: t.Optional(
    t.Object({
      query_time_ms: t.Optional(t.Number()),
      db_queries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      db_points_read: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      query_result_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      binary_searches: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  correlated_charts: t.Optional(
    t.Object(
      {
        'chart-id1': t.Optional(
          t.Object({
            context: t.Optional(t.String()),
            dimensions: t.Optional(
              t.Object({
                'dimension1-name': t.Optional(t.Number()),
                'dimension2-name': t.Optional(t.Number()),
              }),
            ),
          }),
        ),
        'chart-id2': t.Optional(
          t.Object({
            context: t.Optional(t.String()),
            dimensions: t.Optional(
              t.Object({
                'dimension1-name': t.Optional(t.Number()),
                'dimension2-name': t.Optional(t.Number()),
              }),
            ),
          }),
        ),
      },
      { description: 'An object containing chart objects with their metrics correlations.' },
    ),
  ),
})

export const Weights2Schema = t.Object({
  result_limit: t.Optional(WeightsResultLimitSchema),
  correlated_dimensions: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'the number of contributing physical dimensions before result limiting or grouping',
    }),
  ),
  total_dimensions_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'the total number of dimensions evaluated before result limiting',
    }),
  ),
})

export const WeightedDimensionSchema = t.Number()

export const WeightedChartSchema = t.Object({
  weight: t.Optional(t.Number({ description: 'The average weight of the context.' })),
  dimensions: t.Optional(
    t.Record(t.String(), WeightedDimensionSchema, {
      description: 'A dictionary of weighted dimensions.',
    }),
  ),
})

export const WeightedContextSchema = t.Object({
  weight: t.Optional(t.Number({ description: 'The average weight of the context.' })),
  charts: t.Optional(
    t.Record(t.String(), WeightedChartSchema, {
      description: 'A dictionary of weighted chart objects.',
    }),
  ),
})

export const WeightsSchema = t.Object({
  result_limit: t.Optional(WeightsResultLimitSchema),
  after: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'the start time of the highlighted window',
    }),
  ),
  before: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the end time of the highlighted window' }),
  ),
  duration: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the duration of the highlighted window' }),
  ),
  points: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the points of the highlighted window' }),
  ),
  baseline_after: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the start time of the baseline window' }),
  ),
  baseline_before: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the end time of the baseline window' }),
  ),
  baseline_duration: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the duration of the baseline window' }),
  ),
  baseline_points: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the points of the baseline window' }),
  ),
  group: t.Optional(t.String({ description: 'the grouping method across time' })),
  method: t.Optional(t.String({ description: 'the correlation method used' })),
  options: t.Optional(t.String({ description: 'a comma separated list of the query options set' })),
  correlated_dimensions: t.Optional(t.Unknown()),
  total_dimensions_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'the total number of dimensions evaluated',
    }),
  ),
  statistics: t.Optional(
    t.Object({
      query_time_ms: t.Optional(t.Number()),
      db_queries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      db_points_read: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      query_result_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      binary_searches: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  contexts: t.Optional(
    t.Record(t.String(), WeightedContextSchema, {
      description: 'A dictionary of weighted context objects.',
    }),
  ),
})

export const ConfigSchemaSchema = t.Object({
  jsonSchema: t.Optional(
    t.Object(
      {},
      {
        description:
          'Standard JSON Schema object describing the schema of each configurable entity.',
      },
    ),
  ),
  uiSchema: t.Optional(
    t.Object(
      {},
      {
        description:
          'Schema for react-json-schema-form to drive the UI. Provides additional UI-specific configuration.',
      },
    ),
  ),
})

export const ConfigEntitySchema = t.Object({
  type: t.Optional(
    t.String({
      description:
        "Can be 'single' for entities appearing once, 'template' for entities supporting multiple instances, or 'job' for jobs belonging to a template.",
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        "The current status of the entity. Values include 'accepted', 'running', 'failed', 'disabled', 'incomplete', or 'orphan'.",
    }),
  ),
  cmds: t.Optional(
    t.Array(t.String(), {
      description: 'An array of the possible actions supported by this entity.',
    }),
  ),
  source_type: t.Optional(
    t.String({
      description:
        "The source type of the configuration (e.g., 'internal', 'stock', 'user', 'discovered', 'dyncfg').",
    }),
  ),
  source: t.Optional(
    t.String({
      description:
        'Additional information about the source, formatted as comma-separated name-value pairs.',
    }),
  ),
  sync: t.Optional(
    t.Boolean({
      description: 'Indicates if this is an internal module (true) or an external plugin (false).',
    }),
  ),
  user_disabled: t.Optional(
    t.Boolean({ description: 'True if the entity is disabled by the user.' }),
  ),
  restart_required: t.Optional(
    t.Boolean({ description: 'True if the entity requires a restart after addition or update.' }),
  ),
  plugin_rejected: t.Optional(
    t.Boolean({
      description: 'True if a previously saved configuration failed to apply after a restart.',
    }),
  ),
  payload: t.Optional(
    t.Object(
      { available: t.Optional(t.Boolean()) },
      {
        description:
          "Object containing at least an 'available' boolean indicating if there's a saved configuration for this entity.",
      },
    ),
  ),
  saves: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of times this configuration has been saved to disk by the dynamic configuration manager.',
    }),
  ),
  created_ut: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The timestamp in microseconds when this dynamic configuration was first created.',
    }),
  ),
  modified_ut: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The timestamp in microseconds when this dynamic configuration was last modified.',
    }),
  ),
  template: t.Optional(
    t.String({
      description: "Shows the template the job belongs to, applicable when type is 'job'.",
    }),
  ),
})

export const ConfigAttentionSchema = t.Object({
  degraded: t.Optional(t.Boolean()),
  restart_required: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  plugin_rejected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status_failed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status_incomplete: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ConfigTreeSchema = t.Object({
  version: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The version of dynamic configuration supported by the Netdata Agent.',
    }),
  ),
  tree: t.Optional(
    t.Record(t.String(), t.Record(t.String(), ConfigEntitySchema), {
      description:
        'A map of configuration entity paths, each containing one or more configurable entities.',
    }),
  ),
  attention: t.Optional(ConfigAttentionSchema),
})

export const ConfigDefaultResponseSchema = t.Object({
  status: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The HTTP status code of the response.' }),
  ),
  message: t.Optional(
    t.String({ description: 'A descriptive message about the response or the action taken.' }),
  ),
  data: t.Optional(
    t.Object(
      {},
      {
        description:
          'The data payload of the response, contents vary depending on the specific request and action.',
      },
    ),
  ),
})

export const ClaimResponseSchema = t.Object({
  success: t.Optional(
    t.Boolean({
      description:
        'Present only for claim action responses (when key is provided).\ntrue = claiming succeeded, false = claiming failed.\nNot present in info responses (when requesting claim status without key).\n',
    }),
  ),
  message: t.Optional(
    t.String({
      description:
        'Result message. Present only for claim action responses.\n- Success: "ok"\n- Failure: Reason the claim failed (e.g., "Failed: token is expired, not found, or invalid", "Failed: Netdata Cloud is unavailable")\n- HTTP 400: "invalid key" or "invalid parameters"\n',
    }),
  ),
  cloud: t.Object(
    {
      id: t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Cloud connection ID counter.',
      }),
      status: t.UnionEnum(['available', 'offline', 'indirect', 'online', 'banned'], {
        description:
          'Current cloud connection status of the agent.\n- available: Not claimed yet, can be claimed\n- offline: Claimed but currently disconnected\n- indirect: Connected through parent agent\n- online: Claimed and connected (cannot re-claim)\n- banned: Banned from cloud (cannot claim)\n',
        default: undefined,
      }),
      since: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Unix timestamp of the latest cloud connection state change.',
      }),
      age: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Signed difference in seconds between response generation time and `since`; may be negative after a backward system-clock adjustment.',
      }),
      url: t.Union([
        t.String({
          description:
            'Netdata Cloud URL. Emitted for every status and may be null when the active ACLK URL is unavailable.\nFor banned status, the current runtime emits this member twice from two URL sources; OpenAPI represents it as one logical property.\n',
        }),
        t.Null(),
      ]),
      reason: t.String({
        description: 'Status explanation or connection error; an empty string when online.',
      }),
      claim_id: t.Optional(
        t.String({
          description:
            'Present for banned, offline, online, and indirect statuses.\nContains the canonical claim UUID when one is available; it can be empty when no claim ID is available.\n',
        }),
      ),
      next_check: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Unix timestamp of the next connection attempt; present only for offline status when scheduled in the future.',
        }),
      ),
      next_in: t.Optional(
        t.Integer({
          format: 'int64',
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Seconds until `next_check`; present only when `next_check` is present.',
        }),
      ),
    },
    { description: 'Current Netdata Cloud connection state.' },
  ),
  can_be_claimed: t.Optional(
    t.Boolean({
      description:
        'Whether the agent can currently be claimed. Present in info and error responses.\ntrue for available/offline/indirect states, false for online/banned.\n',
    }),
  ),
  key_filename: t.Optional(
    t.String({
      description:
        'Full path to the file containing the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\nNot present after a successful claim or if no verification key file has ever been published successfully.\nPlatform-specific path (Linux: /var/lib/netdata/..., Windows: C:\\...).\n',
    }),
  ),
  cmd: t.Optional(
    t.String({
      description:
        'OS-specific command to retrieve the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n- Linux: "sudo cat /var/lib/netdata/netdata_random_session_id"\n- Docker: "docker exec netdata cat /var/lib/netdata/netdata_random_session_id"\n- Windows: "more C:\\path\\to\\netdata_random_session_id"\n',
    }),
  ),
  help: t.Optional(
    t.String({
      description:
        'Human-readable instructions for obtaining the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n',
    }),
  ),
  agent: t.Object(
    {
      mg: t.Optional(t.String({ description: 'Machine GUID.' })),
      nd: t.Optional(
        t.Union([
          t.String({ description: 'Node ID (UUID); null until the node has one.' }),
          t.Null(),
        ]),
      ),
      nm: t.Optional(t.String({ description: 'Hostname.' })),
      now: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix timestamp the response was generated.',
        }),
      ),
    },
    { description: 'Identity of this agent. Present in every response.' },
  ),
})
