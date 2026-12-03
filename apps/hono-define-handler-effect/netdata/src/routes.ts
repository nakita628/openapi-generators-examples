import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BearerProtectionValueSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:[oO][nN]|[oO][fF][fF]|[tT][rR][uU][eE]|[fF][aA][lL][sS][eE]|[yY][eE][sS]|[nN][oO])?$/,
  ),
).annotate({
  description:
    '`on`, `true` or `yes` enable; `off`, `false` or `no` disable; matched case-insensitively. Empty means no change.',
})

export type BearerProtectionValue = Schema.Schema.Type<typeof BearerProtectionValueSchema>

export const InfoSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'netdata version of the server.',
      jsonSchemaExamples: ['1.11.1_rolling'],
    }),
  ),
  uid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'netdata unique id of the server.',
      jsonSchemaExamples: ['24e9fe3c-f2ac-11e8-bafc-0242ac110002'],
    }),
  ),
  mirrored_hosts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of hosts mirrored of the server (include itself).',
      jsonSchemaExamples: [['host1.example.com', 'host2.example.com']],
    }),
  ),
  mirrored_hosts_status: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        guid: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Host unique GUID from `netdata.public.unique.id`.',
            jsonSchemaExamples: ['245e4bff-3b34-47c1-a6e5-5c535a9abfb2'],
          }),
        ),
        reachable: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Current state of streaming. Always true for localhost/self.',
          }),
        ),
        claim_id: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description:
              'Cloud GUID/identifier in case the host is claimed. If child status unknown or unclaimed this field is set to `null`',
            jsonSchemaExamples: ['c3b2a66a-3052-498c-ac52-7fe9e8cccb0c'],
          }),
        ),
      }).annotate({ description: 'Host data' }),
    ).annotate({
      description:
        'List of details of hosts mirrored to this served (including self). Indexes correspond to indexes in "mirrored_hosts".',
    }),
  ),
  os_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Operating System Name.',
      jsonSchemaExamples: ['Manjaro Linux'],
    }),
  ),
  os_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Operating System ID.',
      jsonSchemaExamples: ['manjaro'],
    }),
  ),
  os_id_like: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Known OS similar to this OS.',
      jsonSchemaExamples: ['arch'],
    }),
  ),
  os_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Operating System Version.',
      jsonSchemaExamples: ['18.0.4'],
    }),
  ),
  os_version_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Operating System Version ID.',
      jsonSchemaExamples: ['unknown'],
    }),
  ),
  os_detection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'OS parameters detection method.',
      jsonSchemaExamples: ['Mixed'],
    }),
  ),
  kernel_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Kernel Name.', jsonSchemaExamples: ['Linux'] }),
  ),
  kernel_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Kernel Version.',
      jsonSchemaExamples: ['4.19.32-1-MANJARO'],
    }),
  ),
  is_k8s_node: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Netdata is running on a K8s node.',
      jsonSchemaExamples: [false],
    }),
  ),
  architecture: Schema.optionalKey(
    Schema.String.annotate({ description: 'Kernel architecture.', jsonSchemaExamples: ['x86_64'] }),
  ),
  virtualization: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Virtualization Type. Linux/macOS values follow the systemd-detect-virt taxonomy (kvm, qemu, vmware, xen, microsoft, oracle, amazon, ...). Windows agents emit the same canonical values when the windows-api probe chain can identify the hypervisor (for example microsoft for Hyper-V guests including Microsoft Hv markers, vmware for VMware guests, oracle for VirtualBox, kvm/qemu for KVM/QEMU guests, none for bare metal) and emit unknown when Windows confirms virtualization but cannot safely name the platform.',
      jsonSchemaExamples: ['kvm'],
    }),
  ),
  virt_detection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Virtualization detection method. systemd-detect-virt on Linux, lscpu/dmidecode/sysctl fallbacks on Linux, windows-api on Windows.',
      jsonSchemaExamples: ['systemd-detect-virt'],
    }),
  ),
  container: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Container technology. Linux values follow the systemd-detect-virt -c taxonomy (docker, lxc, systemd-nspawn, ...) plus heuristics (container, docker, jail); Windows agents emit container for Kubernetes pods or windows-container for Windows Server containers.',
      jsonSchemaExamples: ['docker'],
    }),
  ),
  container_detection: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Container technology detection method. Linux values include systemd-detect-virt, dockerenv, containerenv, kubernetes, process, /bin/running-in-container, sysctl; Windows values include kubernetes (env-var probe) and windows-api (WMI container marker).',
      jsonSchemaExamples: ['dockerenv'],
    }),
  ),
  stream_compression: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Stream transmission compression method.',
      jsonSchemaExamples: [true],
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Struct({
      app: Schema.optionalKey(
        Schema.String.annotate({ description: 'Host label.', jsonSchemaExamples: ['netdata'] }),
      ),
    }).annotate({ description: 'List of host labels.' }),
  ),
  collectors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        plugin: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Collector plugin.',
            jsonSchemaExamples: ['python.d.plugin'],
          }),
        ),
        module: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Module of the collector plugin.',
            jsonSchemaExamples: ['dockerd'],
          }),
        ),
      }).annotate({ description: 'Array of collector plugins and modules.' }),
    ),
  ),
  alarms: Schema.optionalKey(
    Schema.Struct({
      normal: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of alarms in normal state.',
        }),
      ),
      warning: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of alarms in warning state.',
        }),
      ),
      critical: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of alarms in critical state.',
        }),
      ),
    }).annotate({ description: 'Number of alarms in the server.' }),
  ),
})

export type Info = Schema.Schema.Type<typeof InfoSchema>

export const ChartVariablesSchema = Schema.Struct({
  varname1: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
  varname2: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ),
})

export type ChartVariables = Schema.Schema.Type<typeof ChartVariablesSchema>

export const ChartSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The unique id of the chart.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the chart.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the chart. Types are not handled by netdata. You can use this field for anything you like.',
    }),
  ),
  family: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The family of the chart. Families are not handled by netdata. You can use this field for anything you like.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the chart.' })),
  priority: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The relative priority of the chart. Netdata does not care about priorities. This is just an indication of importance for the chart viewers to sort charts of higher priority (lower number) closer to the top. Priority sorting should only be used among charts of the same type or family.',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when the chart is enabled. Disabled charts do not currently collect values, but they may have historical values available.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unit of measurement for the values of all dimensions of the chart.',
    }),
  ),
  data_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The absolute path to get data values for this chart. You are expected to use this path as the base when constructing the URL to fetch data values for this chart.',
    }),
  ),
  chart_type: Schema.optionalKey(
    Schema.Literals(['line', 'area', 'stacked']).annotate({ description: 'The chart type.' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The duration, in seconds, of the round robin database maintained by netdata.',
    }),
  ),
  first_entry: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The UNIX timestamp of the first entry (the oldest) in the round robin database.',
    }),
  ),
  last_entry: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The UNIX timestamp of the latest entry in the round robin database.',
    }),
  ),
  update_every: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the dimension' }),
        ),
      }),
    ).annotate({
      description:
        'An object containing all the chart dimensions available for the chart. This is used as an indexed array. For each pair in the dictionary: the key is the id of the dimension and the value is a dictionary containing the name."\n',
    }),
  ),
  chart_variables: Schema.optionalKey(Schema.Record(Schema.String, ChartVariablesSchema)),
  green: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Chart health green threshold.' }),
  ),
  red: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'Chart health red threshold.' }),
  ),
})

export type Chart = Schema.Schema.Type<typeof ChartSchema>

export const ChartSummarySchema = Schema.Struct({
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hostname of the netdata server.' }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({ description: 'netdata version of the server.' }),
  ),
  release_channel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The release channel of the build on the server.',
      jsonSchemaExamples: ['nightly'],
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The current timezone on the server.' }),
  ),
  os: Schema.optionalKey(
    Schema.Literals(['macos', 'linux', 'freebsd']).annotate({
      description: 'The netdata server host operating system.',
    }),
  ),
  history: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The duration, in seconds, of the round robin database maintained by netdata.',
    }),
  ),
  memory_mode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the database memory mode on the server.' }),
  ),
  update_every: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The default update frequency of the netdata server. All charts have an update frequency equal or bigger than this.',
    }),
  ),
  charts: Schema.optionalKey(
    Schema.Record(Schema.String, ChartSchema).annotate({
      description:
        'An object containing all the chart objects available at the netdata server. This is used as an indexed array. The key of each chart object is the id of the chart.',
    }),
  ),
  charts_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of charts.' }),
  ),
  dimensions_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The total number of dimensions.' }),
  ),
  alarms_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of alarms.' }),
  ),
  rrd_memory_bytes: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The size of the round robin database in bytes.' }),
  ),
})

export type ChartSummary = Schema.Schema.Type<typeof ChartSummarySchema>

export const ContextSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The version of this context. The number are not sequential, but bigger numbers depict a newer object.',
    }),
  ),
  hub_version: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of this context, as known by hub.' }),
  ),
  family: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The family of the context. When multiple charts of a context have different families, the netdata server replaces the different parts with [x], so that the context can have only one family.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the context. When multiple charts of a context have different titles, the netdata server replaces the different parts with [x], so that the context can have only one title.',
    }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The relative priority of the context. When multiple contexts have different priorities, the minimum among them is selected as the priority of the context.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unit of measurement for the values of all dimensions of the context. If multiple charts of context have different units, the latest collected is selected.',
    }),
  ),
  chart_type: Schema.optionalKey(
    Schema.Literals(['line', 'area', 'stacked']).annotate({ description: 'The chart type.' }),
  ),
  first_time_t: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The UNIX timestamp of the first entry (the oldest) in the database.',
    }),
  ),
  last_time_t: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The UNIX timestamp of the latest entry in the database.',
    }),
  ),
  charts: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'An object containing all the charts available for the chart. This is used as an indexed array. For each pair in the dictionary, the key is the id of the chart and the value provides all details about the chart.',
    }),
  ),
})

export type Context = Schema.Schema.Type<typeof ContextSchema>

export const ContextSummarySchema = Schema.Struct({
  hostname: Schema.optionalKey(
    Schema.String.annotate({ description: 'The hostname of the netdata server.' }),
  ),
  machine_guid: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique installation id of this netdata server.' }),
  ),
  node_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique node id of this netdata server at the hub.',
      jsonSchemaExamples: ['nightly'],
    }),
  ),
  claim_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique handshake id of this netdata server and the hub.',
    }),
  ),
  host_labels: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The host labels associated with this netdata server.',
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(Schema.String, ContextSchema).annotate({
      description:
        'An object containing all the context objects available at the netdata server. This is used as an indexed array. The key of each context object is the id of the context.',
    }),
  ),
})

export type ContextSummary = Schema.Schema.Type<typeof ContextSummarySchema>

export const AlarmVariablesSchema = Schema.Struct({
  chart: Schema.optionalKey(Schema.String.annotate({ description: 'The unique id of the chart.' })),
  chart_name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the chart.' })),
  cnart_context: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The context of the chart. It is shared across multiple monitored software or hardware instances and used in alarm templates.',
    }),
  ),
  family: Schema.optionalKey(Schema.String.annotate({ description: 'The family of the chart.' })),
  host: Schema.optionalKey(
    Schema.String.annotate({ description: 'The host containing the chart.' }),
  ),
  chart_variables: Schema.optionalKey(Schema.Record(Schema.String, ChartVariablesSchema)),
  family_variables: Schema.optionalKey(
    Schema.Struct({
      varname1: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
      varname2: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    }),
  ),
  host_variables: Schema.optionalKey(
    Schema.Struct({
      varname1: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
      varname2: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
      ),
    }),
  ),
})

export type AlarmVariables = Schema.Schema.Type<typeof AlarmVariablesSchema>

export const ApiSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'The version of the API used.',
})

export type Api = Schema.Schema.Type<typeof ApiSchema>

export const AgentsSchema = Schema.Array(
  Schema.Struct({
    mg: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'The Agent machine GUID.' }),
    ),
    nd: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({ description: 'The Agent cloud node ID.' }),
    ),
    nm: Schema.optionalKey(Schema.String.annotate({ description: 'The Agent hostname.' })),
    ai: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Agent index ID for this Agent, in this response.',
      }),
    ),
    now: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The current unix epoch timestamp of this Agent.',
      }),
    ),
  }),
).annotate({ description: 'An array of Agent definitions consulted to compose this response.\n' })

export type Agents = Schema.Schema.Type<typeof AgentsSchema>

export const VersionsSchema = Schema.Struct({
  nodes_hard_hash: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An auto-increment value that reflects the number of changes to the number of nodes maintained by the server. Everytime a node is added or removed, this number gets incremented.\n',
    }),
  ),
  contexts_hard_hash: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An auto-increment value that reflects the number of changes to the number of contexts maintained by the server. Everytime a context is added or removed, this number gets incremented.\n',
    }),
  ),
  contexts_soft_hash: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An auto-increment value that reflects the number of changes to the queue that sends contexts updates to Netdata Cloud. Everytime the contents of a context are updated, this number gets incremented.\n',
    }),
  ),
  alerts_hard_hash: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An auto-increment value that reflects the number of changes to the number of alerts. Everytime an alert is added or removed, this number gets incremented.\n',
    }),
  ),
  alerts_soft_hash: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An auto-increment value that reflects the number of alerts transitions. Everytime an alert transitions to a new state, this number gets incremented.\n',
    }),
  ),
}).annotate({
  description:
    'Hashes that allow the caller to detect important database changes of Netdata Agents.\n',
})

export type Versions = Schema.Schema.Type<typeof VersionsSchema>

export const NodeBasicSchema = Schema.Struct({
  mg: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The machine guid of the node. May not be available if the request is served by the Netdata Cloud.',
    }),
  ),
  nd: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The node id of the node. May not be available if the node is not registered to Netdata Cloud.',
    }),
  ),
  nm: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name (hostname) of the node.' }),
  ),
  ni: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The node index id, a number that uniquely identifies this node for this query.',
  }),
  st: Schema.Struct({
    ai: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'The Agent index id that has been contacted for this node.',
      }),
    ),
    code: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The HTTP response code of the response for this node. When working directly with an Agent, this is always 200. If the `code` is missing, it should be assumed to be 200.',
      }),
    ),
    msg: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A human readable description of the error, if any. If `msg` is missing, or is the empty string `""` or is `null`, there is no description associated with the current status.',
      }),
    ),
    ms: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The time in milliseconds this node took to respond, or if the local Agent responded for this node, the time it needed to execute the query. If `ms` is missing, the time that was required to query this node is unknown.',
      }),
    ),
  }).annotate({ description: 'Status information about the communication with this node.' }),
}).annotate({ description: 'Basic information about a node.' })

export type NodeBasic = Schema.Schema.Type<typeof NodeBasicSchema>

export const Jsonwrap2ItemsCountSchema = Schema.Struct({
  sl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of items `selected` to query. If absent it is zero.',
    }),
  ),
  ex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of items `excluded` from querying. If absent it is zero.',
    }),
  ),
  qr: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of items (out of `selected`) the query successfully `queried`.  If absent it is zero.',
    }),
  ),
  fl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of items (from `selected`) that `failed` to be queried.  If absent it is zero.',
    }),
  ),
}).annotate({
  description:
    'Depending on the placement of this object, `items` may be `nodes`, `contexts`, `instances`, `dimensions`, `label keys`, `label key-value pairs`. Furthermore, if the whole object is missing it should be assumed that all its members are zero.\n',
})

export type Jsonwrap2ItemsCount = Schema.Schema.Type<typeof Jsonwrap2ItemsCountSchema>

export const Jsonwrap2AlertsCountSchema = Schema.Struct({
  nm: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the alert. Can be absent when the counters refer to more than one alert instances.',
    }),
  ),
  cl: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of CLEAR alerts. If absent, it is zero.',
    }),
  ),
  wr: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of WARNING alerts. If absent, it is zero.',
    }),
  ),
  cr: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of CRITICAL alerts. If absent, it is zero.',
    }),
  ),
  ot: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of alerts that are not CLEAR, WARNING, CRITICAL (so, they are "other").  If absent, it is zero.\n',
    }),
  ),
}).annotate({
  description:
    'Counters about alert statuses. If this object is missing, it is assumed that all its members are zero.\n',
})

export type Jsonwrap2AlertsCount = Schema.Schema.Type<typeof Jsonwrap2AlertsCountSchema>

export const Jsonwrap2StsSchema = Schema.Struct({
  min: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The minimum value of all metrics aggregated' }),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The maximum value of all metrics aggregated' }),
  ),
  avg: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The average value of all metrics aggregated' }),
  ),
  arp: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The average anomaly rate of all metrics aggregated' }),
  ),
  con: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The contribution percentage of all the metrics aggregated',
    }),
  ),
}).annotate({ description: 'Statistical values\n' })

export type Jsonwrap2Sts = Schema.Schema.Type<typeof Jsonwrap2StsSchema>

export const Jsonwrap2StsRawSchema = Schema.Struct({
  min: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The minimum value of all metrics aggregated' }),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The maximum value of all metrics aggregated' }),
  ),
  sum: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The sum value of all metrics aggregated' }),
  ),
  ars: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The sum anomaly rate of all metrics aggregated' }),
  ),
  vol: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The volume of all the metrics aggregated' }),
  ),
  cnt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The count of all metrics aggregated',
    }),
  ),
}).annotate({ description: 'Statistical values when `raw` option is given.\n' })

export type Jsonwrap2StsRaw = Schema.Schema.Type<typeof Jsonwrap2StsRawSchema>

export const NodeWithDataStatisticsSchema = (() => {
  const M0 = NodeBasicSchema
  const M1 = Schema.Struct({
    is: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
    ds: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
    al: Schema.optionalKey(Jsonwrap2AlertsCountSchema),
    sts: Schema.optionalKey(Schema.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
  }).annotate({
    description:
      '`is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NodeWithDataStatistics = Schema.Schema.Type<typeof NodeWithDataStatisticsSchema>

export const DataJson2Schema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of the dimensions returned. The first is always `time`.\n',
    }),
  ),
  point: Schema.optionalKey(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The index of the value in each point.\n',
        }),
      ),
      arp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The index of the anomaly rate in each point.\n',
        }),
      ),
      pa: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The index of the point annotations in each point.\nThis is a bitmap. `EMPTY = 1`, `RESET = 2`, `PARTIAL = 4`.\n`EMPTY` means the point has no value.\n`RESET` means that at least one metric aggregated experienced an overflow (a counter that wrapped).\n`PARTIAL` means that this point should have more metrics aggregated into it, but not all metrics had data.\n',
        }),
      ),
      count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The number of metrics aggregated into this point.\nThis exists only when the option `raw` is given to the query and the final aggregation point is NOT `percentage`.\n',
        }),
      ),
      hidden: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            'The sum of the non-selected dimensions aggregated for this group item point.\nThis exists only when the option `raw` is given to the query and the final aggregation method is `percentage`.\n',
        }),
      ),
    }).annotate({ description: 'The format of each point returned.\n' }),
  ),
  data: Schema.optionalKey(
    Schema.Array(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Array(Schema.Number)])),
  ),
})

export type DataJson2 = Schema.Schema.Type<typeof DataJson2Schema>

export const DataJsonSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The dimensions retrieved from the chart.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'The data requested, one element per sample with each element containing the values of the dimensions described in the labels value.\n',
    }),
  ),
}).annotate({ description: 'Data response in `json` format.' })

export type DataJson = Schema.Schema.Type<typeof DataJsonSchema>

export const DataDatatableSchema = Schema.Struct({
  cols: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.Unknown.annotate({ description: 'Always empty - for future use.' }),
        label: Schema.Unknown.annotate({ description: 'The dimension returned from the chart.' }),
        pattern: Schema.Unknown.annotate({ description: 'Always empty - for future use.' }),
        type: Schema.Unknown.annotate({
          description: 'The type of data in the column / chart-dimension.',
        }),
        p: Schema.optionalKey(
          Schema.Unknown.annotate({ description: 'Contains any annotations for the column.' }),
        ),
      }),
    ),
  ),
  rows: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        c: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              v: Schema.optionalKey(
                Schema.Unknown.annotate({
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
}).annotate({
  description: 'Data response in datatable / datasource formats (suitable for Google Charts).\n',
})

export type DataDatatable = Schema.Schema.Type<typeof DataDatatableSchema>

export const DataCsvjsonarraySchema = Schema.Array(Schema.Array(Schema.Unknown)).annotate({
  description:
    'The first inner array contains strings showing the labels of each column, each subsequent array contains the values for each point in time.\n',
})

export type DataCsvjsonarray = Schema.Schema.Type<typeof DataCsvjsonarraySchema>

export const DataArraySchema = Schema.Array(Schema.Number).annotate({
  description: 'Data response in `array` format.',
})

export type DataArray = Schema.Schema.Type<typeof DataArraySchema>

export const DataTxtSchema = Schema.String.annotate({
  description:
    'Data response in `csv`, `tsv`, `tsv-excel`, `ssv`, `ssv-comma`, `markdown`, `html` formats.\n',
})

export type DataTxt = Schema.Schema.Type<typeof DataTxtSchema>

export const DataJsonFormats1Schema = Schema.Union([
  DataJsonSchema,
  DataDatatableSchema,
  DataCsvjsonarraySchema,
  DataArraySchema,
  DataTxtSchema,
]).annotate({
  description:
    'Depending on the `format` given to a data query, any of the following may be returned.\n',
})

export type DataJsonFormats1 = Schema.Schema.Type<typeof DataJsonFormats1Schema>

export const DataJsonFormats2Schema = Schema.Union([
  DataJson2Schema,
  DataJsonFormats1Schema,
]).annotate({
  description:
    'Depending on the `format` given to a data query, any of the following may be returned.\n',
})

export type DataJsonFormats2 = Schema.Schema.Type<typeof DataJsonFormats2Schema>

export const Jsonwrap2Schema = Schema.Struct({
  api: Schema.optionalKey(ApiSchema),
  agents: Schema.optionalKey(AgentsSchema),
  versions: Schema.optionalKey(VersionsSchema),
  summary: Schema.optionalKey(
    Schema.Struct({
      nodes: Schema.optionalKey(Schema.Array(NodeWithDataStatisticsSchema)),
      contexts: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'the context id.' })),
            is: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
            ds: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
            al: Schema.optionalKey(Jsonwrap2AlertsCountSchema),
            sts: Schema.optionalKey(Schema.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
          }).annotate({
            description:
              'An object describing a unique context. `is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
          }),
        ),
      ),
      instances: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'the id of the instance.' }),
            ),
            nm: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'the name of the instance (may be absent when it is the same with the id)',
              }),
            ),
            ni: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'the node index id this instance belongs to. The UI uses this to compone the fully qualified name of the instance, using the node hostname to present it to users and its machine guid to add it to filters.',
              }),
            ),
            ds: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
            al: Schema.optionalKey(Jsonwrap2AlertsCountSchema),
            sts: Schema.optionalKey(Schema.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
          }).annotate({
            description:
              'An object describing an instance. `ds` stands for dimensions, `al` for alerts, `sts` for statistics.\n',
          }),
        ),
      ),
      dimensions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'the id of the dimension.' }),
            ),
            nm: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'the name of the dimension (may be absent when it is the same with the id)',
              }),
            ),
            ds: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
            sts: Schema.optionalKey(Schema.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
          }).annotate({
            description:
              'An object describing a unique dimension. `ds` stands for `dimensions`, `sts` for statistics.\n',
          }),
        ),
      ),
      labels: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'the key of the label.' }),
            ),
            ds: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
            sts: Schema.optionalKey(Schema.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])),
            vl: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The value string' }),
                  ),
                  ds: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
                  sts: Schema.optionalKey(
                    Schema.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]),
                  ),
                }),
              ).annotate({ description: 'An array of values for this key.\n' }),
            ),
          }).annotate({
            description:
              'An object describing a label key. `ds` stands for `dimensions`, `sts` for statistics.\n',
          }),
        ),
      ),
      alerts: Schema.optionalKey(
        Schema.Array(Jsonwrap2AlertsCountSchema).annotate({
          description:
            'An array of all the unique alerts running, grouped by alert name (`nm` is available here)\n',
        }),
      ),
    }).annotate({
      description:
        'Summarized information about nodes, contexts, instances, labels, alerts, and dimensions. The items returned are determined by the scope of the query only, however the statistical data in them are influenced by the filters of the query. Using this information the dashboard allows users to slice and dice the data by filtering and grouping.\n',
    }),
  ),
  totals: Schema.optionalKey(
    Schema.Struct({
      nodes: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
      contexts: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
      instances: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
      dimensions: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
      label_keys: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
      label_key_values: Schema.optionalKey(Jsonwrap2ItemsCountSchema),
    }),
  ),
  functions: Schema.optionalKey(Schema.Array(Schema.String)),
  db: Schema.optionalKey(
    Schema.Struct({
      tiers: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of tiers this server is using.\n',
        }),
      ),
      update_every: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The minimum update every, in seconds, for all tiers and all metrics aggregated into this query.\n',
        }),
      ),
      first_entry: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The minimum unix epoch timestamp of the retention across all tiers for all metrics aggregated into this query.\n',
        }),
      ),
      last_entry: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The maximum unix epoch timestamp of the retention across all tier for all metrics aggregated into this query.\n',
        }),
      ),
      per_tier: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            tier: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The tier number of this tier, starting at 0.\n',
              }),
            ),
            queries: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The number of queries executed on this tier. Usually one query per metric is made, but the query may cross multiple tier, in which case more than one query per metric is made.\n',
              }),
            ),
            points: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of points read from this tier.\n',
              }),
            ),
            update_every: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The minimum resolution of all metrics queried on this tier.\n',
              }),
            ),
            first_entry: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "The minimum unix epoch timestamp available across all metrics that used this tier. This reflects the oldest timestamp of the tier's retention.\n",
              }),
            ),
            last_entry: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  "The maximum unix epoch timestamp available across all metrics that used this tier. This reflects the newest timestamp of the tier's retention.\n",
              }),
            ),
          }),
        ).annotate({
          description:
            'An array with information for each of the tiers available, related to this query.\n',
        }),
      ),
      units: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
          description: 'The units of the database data\n',
        }),
      ),
      dimensions: Schema.optionalKey(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array with the dimension ids that uniquely identify the dimensions for this query. It is the same with `view.dimensions.ids`.\n',
            }),
          ),
          units: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array with the units each dimension has in the database (independent of group-by aggregation that may override the units).\n',
            }),
          ),
          sts: Schema.optionalKey(
            Schema.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]).annotate({
              description: 'Statistics about the data collection points used for each dimension.\n',
            }),
          ),
        }),
      ),
    }),
  ),
  view: Schema.optionalKey(
    Schema.Struct({
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'The title the chart should have.\n' }),
      ),
      format: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The format the `result` top level member has. Available on when `debug` flag is set.\n',
        }),
      ),
      options: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'An array presenting all the options given to the query. Available on when `debug` flag is set.\n',
        }),
      ),
      time_group: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The same as the parameter `time_group`. Available on when `debug` flag is set.\n',
        }),
      ),
      after: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The oldest unix epoch timestamp of the data returned in the `result`.\n',
        }),
      ),
      before: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The newest unix epoch timestamp of the data returned in the `result`.\n',
        }),
      ),
      cardinality: Schema.optionalKey(
        Schema.Struct({
          folded: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of dimensions folded into the `remaining` aggregate.',
          }),
          cut: Schema.Number.annotate({
            description: 'The largest folded absolute sum contribution - the ranking cut.',
          }),
        }).annotate({
          description:
            "Present only when the query's `cardinality_limit` (or `limit`) folded dimensions into the `remaining` aggregate.\nAggregators merging limited responses from many agents use `cut` to prove whether their merged top-N is exact: a dimension this agent did not return contributes at most `cut`, so when the N-th ranked merged candidate exceeds the sum of all agents' cuts, no hidden dimension can outrank it.\n",
        }),
      ),
      partial_data_trimming: Schema.optionalKey(
        Schema.Struct({
          max_update_every: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The live-tail trimming budget in seconds, computed as two times the maximum `update_every` for all metrics aggregated into the query.\nTrimming is by default enabled at `view.before - max_update_every`, but only when `view.before >= now - max_update_every`.\n',
            }),
          ),
          expected_after: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The timestamp at which trimming can be enabled.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
            }),
          ),
          trimmed_after: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The timestamp at which trimming has been applied.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
            }),
          ),
        }).annotate({
          description:
            'Information related to trimming of the last few points of the `result`, that was required to remove (increasing) partial data.\nFinal trimming is disabled when the `raw` option is given to the query, but this metadata is still available for raw responses.\nThis object is available when the `debug` or `raw` flag is set.\n',
        }),
      ),
      points: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of points in `result`. Available only when `raw` is given.\n',
        }),
      ),
      units: Schema.optionalKey(
        Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
          description: 'The units of the query.\n',
        }),
      ),
      chart_type: Schema.optionalKey(
        Schema.Literals(['line', 'area', 'stacked']).annotate({
          description: 'The default chart type of the query.\n',
        }),
      ),
      dimensions: Schema.optionalKey(
        Schema.Struct({
          grouped_by: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'selected',
                'dimension',
                'instance',
                'node',
                'context',
                'units',
                'label:key1',
                'label:key2',
                'label:keyN',
              ]),
            ).annotate({ description: 'An array with the order of the groupings performed.\n' }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array with the dimension ids that uniquely identify the dimensions for this query.\n',
            }),
          ),
          names: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An array with the dimension names to be presented to users. Names may be overlapping, but IDs are not.\n',
            }),
          ),
          priorities: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'An array with the relative priorities of the dimensions.\nNumbers may not be sequential or unique. The application is expected to order by this and then by name.\n',
            }),
          ),
          aggregated: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'An array with the number of source metrics aggregated into each dimension.\n',
            }),
          ),
          units: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An array with the units each dimension has.\n',
            }),
          ),
          sts: Schema.optionalKey(
            Schema.Union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]).annotate({
              description: 'Statistics about the view points for each dimension.\n',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Struct({
              label_key1: Schema.optionalKey(
                Schema.Array(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'An array having one entry for each of the values this label key has for the given dimension.\n',
                  }),
                ).annotate({
                  description:
                    'An array having one entry for each of the dimensions of the query.\n',
                }),
              ),
            }).annotate({
              description:
                'The labels associated with each dimension in the query.\nThis object is only available when the `group-by-labels` option is given to the query.\n',
            }),
          ),
        }).annotate({
          description:
            'Detailed information about the chart dimensions included in the `result`.\n',
        }),
      ),
      min: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The minimum value of all points included in the `result`.\n',
        }),
      ),
      max: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The maximum value of all points included in the `result`.\n',
        }),
      ),
    }),
  ),
  result: Schema.optionalKey(DataJsonFormats2Schema),
  timings: Schema.optionalKey(Schema.Struct({})),
}).annotate({ description: 'Data response with `format=json2`\n' })

export type Jsonwrap2 = Schema.Schema.Type<typeof Jsonwrap2Schema>

export const NodeFullSchema = (() => {
  const M0 = NodeBasicSchema
  const M1 = Schema.Struct({
    version: Schema.optionalKey(
      Schema.String.annotate({ description: 'The version of the Netdata Agent the node runs.' }),
    ),
    hops: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'How many hops away from the origin node, the queried one is. 0 means the Agent itself is the origin node.',
      }),
    ),
    state: Schema.optionalKey(
      Schema.Literals(['reachable', 'stale', 'offline']).annotate({
        description: 'The current state of the node on this Agent.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type NodeFull = Schema.Schema.Type<typeof NodeFullSchema>

export const Context2BasicSchema = Schema.Struct({
  family: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  first_entry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_entry: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  live: Schema.optionalKey(Schema.Boolean),
})

export type Context2Basic = Schema.Schema.Type<typeof Context2BasicSchema>

export const Contexts2Schema = Schema.Struct({
  api: Schema.optionalKey(ApiSchema),
  agents: Schema.optionalKey(AgentsSchema),
  versions: Schema.optionalKey(VersionsSchema),
  contexts: Schema.optionalKey(Schema.Record(Schema.String, Context2BasicSchema)),
}).annotate({
  description:
    '`/api/v2/contexts` and `/api/v2/q` response about multi-node contexts hosted by a Netdata Agent.\n',
})

export type Contexts2 = Schema.Schema.Type<typeof Contexts2Schema>

export const Jsonwrap1Schema = Schema.Struct({
  api: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The API version this conforms to.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The unique id of the chart.' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the chart.' })),
  update_every: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database (independently of the current view).',
    }),
  ),
  view_update_every: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The current view appropriate update frequency of this chart, in seconds. There is no point to request chart refreshes, using the same settings, more frequently than this.',
    }),
  ),
  first_entry: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The UNIX timestamp of the first entry (the oldest) in the round robin database (independently of the current view).',
    }),
  ),
  last_entry: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The UNIX timestamp of the latest entry in the round robin database (independently of the current view).',
    }),
  ),
  after: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The UNIX timestamp of the first entry (the oldest) returned in this response.',
    }),
  ),
  before: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The UNIX timestamp of the latest entry returned in this response.',
    }),
  ),
  min: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum value returned in the current view. This can be used to size the y-series of the chart.',
    }),
  ),
  max: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The maximum value returned in the current view. This can be used to size the y-series of the chart.',
    }),
  ),
  dimension_names: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The dimension names of the chart as returned in the current view.',
    }),
  ),
  dimension_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The dimension IDs of the chart as returned in the current view.',
    }),
  ),
  latest_values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The latest values collected for the chart (independently of the current view).',
    }),
  ),
  view_latest_values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The latest values returned with this response.',
    }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of dimensions returned.' }),
  ),
  points: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of rows / points returned.' }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({ description: 'The format of the result returned.' }),
  ),
  chart_variables: Schema.optionalKey(Schema.Record(Schema.String, ChartVariablesSchema)),
  result: Schema.optionalKey(DataJsonFormats1Schema),
}).annotate({
  description:
    'Response will contain the appropriate subtype, e.g. data_json depending on the requested format.',
})

export type Jsonwrap1 = Schema.Schema.Type<typeof Jsonwrap1Schema>

export const AlarmsSchema = Schema.Struct({
  hostname: Schema.optionalKey(Schema.String),
  latest_alarm_log_unique_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  status: Schema.optionalKey(Schema.Boolean),
  now: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  alarms: Schema.optionalKey(
    Schema.Struct({
      'chart-name.alarm-name': Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Full alarm name.' })),
          chart: Schema.optionalKey(Schema.String),
          family: Schema.optionalKey(Schema.String),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Will be false only if the alarm is disabled in the configuration.',
            }),
          ),
          disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the health check for this alarm has been disabled via a health command API DISABLE command.',
            }),
          ),
          silenced: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether notifications for this alarm have been silenced via a health command API SILENCE command.',
            }),
          ),
          exec: Schema.optionalKey(Schema.String),
          recipient: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          units: Schema.optionalKey(Schema.String),
          info: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          last_status_change: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          last_updated: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          next_update: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          update_every: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          delay_up_duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          delay_down_duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          delay_max_duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          delay_multiplier: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          delay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          delay_up_to_timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          value_string: Schema.optionalKey(Schema.String),
          no_clear_notification: Schema.optionalKey(Schema.Boolean),
          lookup_dimensions: Schema.optionalKey(Schema.String),
          db_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          db_before: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          lookup_method: Schema.optionalKey(Schema.String),
          lookup_after: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          lookup_before: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          lookup_options: Schema.optionalKey(Schema.String),
          calc: Schema.optionalKey(Schema.String),
          calc_parsed: Schema.optionalKey(Schema.String),
          warn: Schema.optionalKey(Schema.String),
          warn_parsed: Schema.optionalKey(Schema.String),
          crit: Schema.optionalKey(Schema.String),
          crit_parsed: Schema.optionalKey(Schema.String),
          warn_repeat_every: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          crit_repeat_every: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          green: Schema.optionalKey(Schema.String),
          red: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.Number),
        }),
      ),
    }),
  ),
})

export type Alarms = Schema.Schema.Type<typeof AlarmsSchema>

export const AlarmLogEntrySchema = Schema.Struct({
  hostname: Schema.optionalKey(Schema.String),
  unique_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  alarm_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  alarm_event_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  name: Schema.optionalKey(Schema.String),
  chart: Schema.optionalKey(Schema.String),
  family: Schema.optionalKey(Schema.String),
  processed: Schema.optionalKey(Schema.Boolean),
  updated: Schema.optionalKey(Schema.Boolean),
  exec_run: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  exec_failed: Schema.optionalKey(Schema.Boolean),
  exec: Schema.optionalKey(Schema.String),
  recipient: Schema.optionalKey(Schema.String),
  exec_code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  source: Schema.optionalKey(Schema.String),
  units: Schema.optionalKey(Schema.String),
  when: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  non_clear_duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  status: Schema.optionalKey(Schema.String),
  old_status: Schema.optionalKey(Schema.String),
  delay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  delay_up_to_timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  updated_by_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  updates_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  value_string: Schema.optionalKey(Schema.String),
  old_value_string: Schema.optionalKey(Schema.String),
  silenced: Schema.optionalKey(Schema.String),
  info: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  old_value: Schema.optionalKey(Schema.NullOr(Schema.Number)),
})

export type AlarmLogEntry = Schema.Schema.Type<typeof AlarmLogEntrySchema>

export const AlarmsValuesSchema = Schema.Struct({
  hostname: Schema.optionalKey(Schema.String),
  alarms: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        last_updated: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        status: Schema.optionalKey(
          Schema.Literals([
            'REMOVED',
            'UNDEFINED',
            'UNINITIALIZED',
            'CLEAR',
            'RAISED',
            'WARNING',
            'CRITICAL',
            'UNKNOWN',
          ]),
        ),
      }),
    ).annotate({ description: 'HashMap with keys being alarm names' }),
  ),
})

export type AlarmsValues = Schema.Schema.Type<typeof AlarmsValuesSchema>

export const AclkStateSchema = Schema.Struct({
  'aclk-available': Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes whether this Agent is capable of connection to the Cloud. False means Agent has been built without ACLK component either on purpose (user choice) or due to missing dependency.\n',
    }),
  ),
  'aclk-version': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Describes which ACLK version is currently used.',
    }),
  ),
  'protocols-supported': Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of supported protocols for communication with Cloud.',
    }),
  ),
  'Agent-claimed': Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Informs whether this Agent has been added to a space in the cloud (User has to perform claiming). If false (user didn't perform claiming) Agent will never attempt any cloud connection.",
    }),
  ),
  claimed_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID this Agent uses to identify when connecting to cloud',
    }),
  ),
  online: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Informs if this Agent was connected to the cloud at the time this request has been processed.',
    }),
  ),
  'used-cloud-protocol': Schema.optionalKey(
    Schema.Literals(['Old', 'New']).annotate({
      description: 'Informs which protocol is used to communicate with cloud',
    }),
  ),
})

export type AclkState = Schema.Schema.Type<typeof AclkStateSchema>

export const WeightsResultLimitSchema = Schema.Struct({
  limit: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'requested cap after alias precedence',
  }),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'eligible dimensions or complete groups before limiting',
  }),
  returned: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'retained dimensions or groups, excluding parent rows',
  }),
  unit: Schema.Literals(['dimensions', 'groups']),
  truncated: Schema.Boolean.annotate({
    description: 'true exactly when total is greater than returned',
  }),
  summary_scope: Schema.Literal('all').annotate({
    description:
      'retained parent summaries cover all contributing metrics, including omitted children',
  }),
}).annotate({
  description:
    'Present only for a positive weights result cap. Parent summaries and analyzed counts cover the complete query.',
})

export type WeightsResultLimit = Schema.Schema.Type<typeof WeightsResultLimitSchema>

export const MetricCorrelationsSchema = Schema.Struct({
  result_limit: Schema.optionalKey(WeightsResultLimitSchema),
  after: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the start time of the highlighted window',
    }),
  ),
  before: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the end time of the highlighted window',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the duration of the highlighted window',
    }),
  ),
  points: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the points of the highlighted window',
    }),
  ),
  baseline_after: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the start time of the baseline window',
    }),
  ),
  baseline_before: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the end time of the baseline window',
    }),
  ),
  baseline_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the duration of the baseline window',
    }),
  ),
  baseline_points: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the points of the baseline window',
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({ description: 'the grouping method across time' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({ description: 'the correlation method used' }),
  ),
  options: Schema.optionalKey(
    Schema.String.annotate({ description: 'a comma separated list of the query options set' }),
  ),
  correlated_dimensions: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'the number of contributing dimensions before result limiting',
    }),
  ),
  total_dimensions_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the total number of dimensions evaluated',
    }),
  ),
  statistics: Schema.optionalKey(
    Schema.Struct({
      query_time_ms: Schema.optionalKey(Schema.Number),
      db_queries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      db_points_read: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      query_result_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      binary_searches: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  correlated_charts: Schema.optionalKey(
    Schema.Struct({
      'chart-id1': Schema.optionalKey(
        Schema.Struct({
          context: Schema.optionalKey(Schema.String),
          dimensions: Schema.optionalKey(
            Schema.Struct({
              'dimension1-name': Schema.optionalKey(Schema.Number),
              'dimension2-name': Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
      'chart-id2': Schema.optionalKey(
        Schema.Struct({
          context: Schema.optionalKey(Schema.String),
          dimensions: Schema.optionalKey(
            Schema.Struct({
              'dimension1-name': Schema.optionalKey(Schema.Number),
              'dimension2-name': Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    }).annotate({
      description: 'An object containing chart objects with their metrics correlations.',
    }),
  ),
})

export type MetricCorrelations = Schema.Schema.Type<typeof MetricCorrelationsSchema>

export const Weights2Schema = Schema.Struct({
  result_limit: Schema.optionalKey(WeightsResultLimitSchema),
  correlated_dimensions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the number of contributing physical dimensions before result limiting or grouping',
    }),
  ),
  total_dimensions_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the total number of dimensions evaluated before result limiting',
    }),
  ),
})

export type Weights2 = Schema.Schema.Type<typeof Weights2Schema>

export const WeightedDimensionSchema = Schema.Number

export type WeightedDimension = Schema.Schema.Type<typeof WeightedDimensionSchema>

export const WeightedChartSchema = Schema.Struct({
  weight: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The average weight of the context.' }),
  ),
  dimensions: Schema.optionalKey(
    Schema.Record(Schema.String, WeightedDimensionSchema).annotate({
      description: 'A dictionary of weighted dimensions.',
    }),
  ),
})

export type WeightedChart = Schema.Schema.Type<typeof WeightedChartSchema>

export const WeightedContextSchema = Schema.Struct({
  weight: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The average weight of the context.' }),
  ),
  charts: Schema.optionalKey(
    Schema.Record(Schema.String, WeightedChartSchema).annotate({
      description: 'A dictionary of weighted chart objects.',
    }),
  ),
})

export type WeightedContext = Schema.Schema.Type<typeof WeightedContextSchema>

export const WeightsSchema = Schema.Struct({
  result_limit: Schema.optionalKey(WeightsResultLimitSchema),
  after: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the start time of the highlighted window',
    }),
  ),
  before: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the end time of the highlighted window',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the duration of the highlighted window',
    }),
  ),
  points: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the points of the highlighted window',
    }),
  ),
  baseline_after: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the start time of the baseline window',
    }),
  ),
  baseline_before: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the end time of the baseline window',
    }),
  ),
  baseline_duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the duration of the baseline window',
    }),
  ),
  baseline_points: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the points of the baseline window',
    }),
  ),
  group: Schema.optionalKey(
    Schema.String.annotate({ description: 'the grouping method across time' }),
  ),
  method: Schema.optionalKey(
    Schema.String.annotate({ description: 'the correlation method used' }),
  ),
  options: Schema.optionalKey(
    Schema.String.annotate({ description: 'a comma separated list of the query options set' }),
  ),
  correlated_dimensions: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'the number of contributing dimensions before result limiting',
    }),
  ),
  total_dimensions_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the total number of dimensions evaluated',
    }),
  ),
  statistics: Schema.optionalKey(
    Schema.Struct({
      query_time_ms: Schema.optionalKey(Schema.Number),
      db_queries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      db_points_read: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      query_result_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      binary_searches: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  contexts: Schema.optionalKey(
    Schema.Record(Schema.String, WeightedContextSchema).annotate({
      description: 'A dictionary of weighted context objects.',
    }),
  ),
})

export type Weights = Schema.Schema.Type<typeof WeightsSchema>

export const ConfigSchemaSchema = Schema.Struct({
  jsonSchema: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Standard JSON Schema object describing the schema of each configurable entity.',
    }),
  ),
  uiSchema: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Schema for react-json-schema-form to drive the UI. Provides additional UI-specific configuration.',
    }),
  ),
})

export type ConfigSchema = Schema.Schema.Type<typeof ConfigSchemaSchema>

export const ConfigEntitySchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Can be 'single' for entities appearing once, 'template' for entities supporting multiple instances, or 'job' for jobs belonging to a template.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The current status of the entity. Values include 'accepted', 'running', 'failed', 'disabled', 'incomplete', or 'orphan'.",
    }),
  ),
  cmds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of the possible actions supported by this entity.',
    }),
  ),
  source_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The source type of the configuration (e.g., 'internal', 'stock', 'user', 'discovered', 'dyncfg').",
    }),
  ),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Additional information about the source, formatted as comma-separated name-value pairs.',
    }),
  ),
  sync: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if this is an internal module (true) or an external plugin (false).',
    }),
  ),
  user_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the entity is disabled by the user.' }),
  ),
  restart_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if the entity requires a restart after addition or update.',
    }),
  ),
  plugin_rejected: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if a previously saved configuration failed to apply after a restart.',
    }),
  ),
  payload: Schema.optionalKey(
    Schema.Struct({ available: Schema.optionalKey(Schema.Boolean) }).annotate({
      description:
        "Object containing at least an 'available' boolean indicating if there's a saved configuration for this entity.",
    }),
  ),
  saves: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of times this configuration has been saved to disk by the dynamic configuration manager.',
    }),
  ),
  created_ut: Schema.optionalKey(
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
          'The timestamp in microseconds when this dynamic configuration was first created.',
      }),
  ),
  modified_ut: Schema.optionalKey(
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
          'The timestamp in microseconds when this dynamic configuration was last modified.',
      }),
  ),
  template: Schema.optionalKey(
    Schema.String.annotate({
      description: "Shows the template the job belongs to, applicable when type is 'job'.",
    }),
  ),
})

export type ConfigEntity = Schema.Schema.Type<typeof ConfigEntitySchema>

export const ConfigAttentionSchema = Schema.Struct({
  degraded: Schema.optionalKey(Schema.Boolean),
  restart_required: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  plugin_rejected: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status_failed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status_incomplete: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ConfigAttention = Schema.Schema.Type<typeof ConfigAttentionSchema>

export const ConfigTreeSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The version of dynamic configuration supported by the Netdata Agent.',
    }),
  ),
  tree: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, ConfigEntitySchema)).annotate({
      description:
        'A map of configuration entity paths, each containing one or more configurable entities.',
    }),
  ),
  attention: Schema.optionalKey(ConfigAttentionSchema),
})

export type ConfigTree = Schema.Schema.Type<typeof ConfigTreeSchema>

export const ConfigDefaultResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code of the response.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A descriptive message about the response or the action taken.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The data payload of the response, contents vary depending on the specific request and action.',
    }),
  ),
})

export type ConfigDefaultResponse = Schema.Schema.Type<typeof ConfigDefaultResponseSchema>

export const ClaimResponseSchema = Schema.Struct({
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Present only for claim action responses (when key is provided).\ntrue = claiming succeeded, false = claiming failed.\nNot present in info responses (when requesting claim status without key).\n',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Result message. Present only for claim action responses.\n- Success: "ok"\n- Failure: Reason the claim failed (e.g., "Failed: token is expired, not found, or invalid", "Failed: Netdata Cloud is unavailable")\n- HTTP 400: "invalid key" or "invalid parameters"\n',
    }),
  ),
  cloud: Schema.Struct({
    id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Cloud connection ID counter.',
    }),
    status: Schema.Literals(['available', 'offline', 'indirect', 'online', 'banned']).annotate({
      description:
        'Current cloud connection status of the agent.\n- available: Not claimed yet, can be claimed\n- offline: Claimed but currently disconnected\n- indirect: Connected through parent agent\n- online: Claimed and connected (cannot re-claim)\n- banned: Banned from cloud (cannot claim)\n',
    }),
    since: Schema.Union([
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
      .annotate({ description: 'Unix timestamp of the latest cloud connection state change.' }),
    age: Schema.Union([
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
          'Signed difference in seconds between response generation time and `since`; may be negative after a backward system-clock adjustment.',
      }),
    url: Schema.NullOr(Schema.String).annotate({
      description:
        'Netdata Cloud URL. Emitted for every status and may be null when the active ACLK URL is unavailable.\nFor banned status, the current runtime emits this member twice from two URL sources; OpenAPI represents it as one logical property.\n',
    }),
    reason: Schema.String.annotate({
      description: 'Status explanation or connection error; an empty string when online.',
    }),
    claim_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Present for banned, offline, online, and indirect statuses.\nContains the canonical claim UUID when one is available; it can be empty when no claim ID is available.\n',
      }),
    ),
    next_check: Schema.optionalKey(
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
            'Unix timestamp of the next connection attempt; present only for offline status when scheduled in the future.',
        }),
    ),
    next_in: Schema.optionalKey(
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
          Schema.isGreaterThanOrEqualToBigInt(1n),
        )
        .annotate({
          description: 'Seconds until `next_check`; present only when `next_check` is present.',
        }),
    ),
  }).annotate({ description: 'Current Netdata Cloud connection state.' }),
  can_be_claimed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the agent can currently be claimed. Present in info and error responses.\ntrue for available/offline/indirect states, false for online/banned.\n',
    }),
  ),
  key_filename: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full path to the file containing the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\nNot present after a successful claim or if no verification key file has ever been published successfully.\nPlatform-specific path (Linux: /var/lib/netdata/..., Windows: C:\\...).\n',
    }),
  ),
  cmd: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OS-specific command to retrieve the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n- Linux: "sudo cat /var/lib/netdata/netdata_random_session_id"\n- Docker: "docker exec netdata cat /var/lib/netdata/netdata_random_session_id"\n- Windows: "more C:\\path\\to\\netdata_random_session_id"\n',
    }),
  ),
  help: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable instructions for obtaining the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n',
    }),
  ),
  agent: Schema.Struct({
    mg: Schema.optionalKey(Schema.String.annotate({ description: 'Machine GUID.' })),
    nd: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Node ID (UUID); null until the node has one.',
      }),
    ),
    nm: Schema.optionalKey(Schema.String.annotate({ description: 'Hostname.' })),
    now: Schema.optionalKey(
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
        .annotate({ description: 'Unix timestamp the response was generated.' }),
    ),
  }).annotate({ description: 'Identity of this agent. Present in every response.' }),
})

export type ClaimResponse = Schema.Schema.Type<typeof ClaimResponseSchema>

export const ScopeNodesParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const ScopeContextsParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const ScopeInstancesParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const ScopeLabelsParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const ScopeDimensionsParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const FilterNodesParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const FilterContextsParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const FilterInstancesParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const FilterLabelsParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const FilterAlertsParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const FilterDimensionsParamsSchema = Schema.String.pipe(
  Schema.withDecodingDefaultType(Effect.succeed('*')),
)
export const DataFormat1ParamsSchema = Schema.Literals([
  'json',
  'jsonp',
  'csv',
  'tsv',
  'tsv-excel',
  'ssv',
  'ssvcomma',
  'datatable',
  'datasource',
  'html',
  'markdown',
  'array',
  'csvjsonarray',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json')))
export const DataFormat2ParamsSchema = Schema.Literals([
  'json',
  'json2',
  'jsonp',
  'csv',
  'tsv',
  'tsv-excel',
  'ssv',
  'ssvcomma',
  'datatable',
  'datasource',
  'html',
  'markdown',
  'array',
  'csvjsonarray',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json2')))
export const DataQueryOptionsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.Literals([
        'jsonwrap',
        'raw',
        'minify',
        'debug',
        'nonzero',
        'null2zero',
        'abs',
        'absolute',
        'display-absolute',
        'flip',
        'reversed',
        'min2max',
        'percentage',
        'seconds',
        'ms',
        'milliseconds',
        'unaligned',
        'match-ids',
        'match-names',
        'anomaly-bit',
        'jw-anomaly-rates',
        'details',
        'group-by-labels',
        'natural-points',
        'virtual-points',
        'selected-tier',
        'all-dimensions',
        'label-quotes',
        'objectrows',
        'google_json',
        'minimal-stats',
        'minimal',
        'long-json-keys',
        'long-keys',
        'mcp-info',
        'rfc3339',
        'cardinality-limit-all',
      ]),
    ),
  ),
).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap'])))
export const DataTimeGroup1ParamsSchema = Schema.Literals([
  'min',
  'max',
  'avg',
  'average',
  'median',
  'stddev',
  'sum',
  'incremental-sum',
  'ses',
  'des',
  'cv',
  'percentage-of-samples',
  'countif',
  'percentage-of-time',
  'number-of-flaps',
  'number-of-times',
  'percentile',
  'percentile25',
  'percentile50',
  'percentile75',
  'percentile80',
  'percentile90',
  'percentile95',
  'percentile97',
  'percentile98',
  'percentile99',
  'trimmed-mean',
  'trimmed-mean1',
  'trimmed-mean2',
  'trimmed-mean3',
  'trimmed-mean5',
  'trimmed-mean10',
  'trimmed-mean15',
  'trimmed-mean20',
  'trimmed-mean25',
  'trimmed-median',
  'trimmed-median1',
  'trimmed-median2',
  'trimmed-median3',
  'trimmed-median5',
  'trimmed-median10',
  'trimmed-median15',
  'trimmed-median20',
  'trimmed-median25',
  'ema',
  'extremes',
  'latest',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average')))
export const DataTimeGroup2ParamsSchema = Schema.Literals([
  'min',
  'max',
  'avg',
  'average',
  'median',
  'stddev',
  'sum',
  'incremental-sum',
  'ses',
  'des',
  'cv',
  'percentage-of-samples',
  'countif',
  'percentage-of-time',
  'number-of-flaps',
  'number-of-times',
  'percentile',
  'percentile25',
  'percentile50',
  'percentile75',
  'percentile80',
  'percentile90',
  'percentile95',
  'percentile97',
  'percentile98',
  'percentile99',
  'trimmed-mean',
  'trimmed-mean1',
  'trimmed-mean2',
  'trimmed-mean3',
  'trimmed-mean5',
  'trimmed-mean10',
  'trimmed-mean15',
  'trimmed-mean20',
  'trimmed-mean25',
  'trimmed-median',
  'trimmed-median1',
  'trimmed-median2',
  'trimmed-median3',
  'trimmed-median5',
  'trimmed-median10',
  'trimmed-median15',
  'trimmed-median20',
  'trimmed-median25',
  'ema',
  'extremes',
  'latest',
]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average')))
export const DataTimeGroupOptions1ParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.String),
)
export const DataTimeGroupOptions2ParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.String),
)
export const DataLimitParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(1n),
)
export const CardinalityLimitParamsSchema = Schema.BigIntFromString.check(
  Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
  Schema.isGreaterThanOrEqualToBigInt(1n),
).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n)))
export const WeightsLimitParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
)
export const WeightsCardinalityLimitParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
)
export const ContextsQueryOptionsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.Literals([
        'minify',
        'debug',
        'config',
        'instances',
        'values',
        'summary',
        'mcp',
        'dimensions',
        'labels',
        'priorities',
        'titles',
        'rfc3339',
      ]),
    ),
  ),
).pipe(Schema.withDecodingDefaultType(Effect.succeed([])))
export const DataTimeResampling1ParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const DataTimeResampling2ParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const TimeoutMSParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const TimeoutSecsParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const BeforeParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const AfterParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600)))
export const BaselineBeforeParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const BaselineAfterParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600)))
export const PointsParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
export const TierParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
).pipe(
  Schema.decodeTo(
    Schema.Finite,
    SchemaTransformation.transform({
      decode: (input) => Number(input),
      encode: (output) => String(output),
    }),
  ),
)
export const CallbackParamsSchema = Schema.String
export const FilenameParamsSchema = Schema.String
export const TqxParamsSchema = Schema.String
export const ContextOptions1ParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.Literals([
        'full',
        'all',
        'charts',
        'dimensions',
        'labels',
        'uuids',
        'queue',
        'flags',
        'deleted',
        'deepscan',
        'rfc3339',
      ]),
    ),
  ),
)
export const ChartParamsSchema = Schema.String
export const ContextParamsSchema = Schema.String
export const DimensionParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const DimensionsParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === '' ? undefined : input),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.String),
)
export const ChartLabelKeyParamsSchema = Schema.String
export const ChartLabelsFilterParamsSchema = Schema.String
export const WeightMethodsParamsSchema = Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])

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

export const getApiV2NodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      api: Schema.optionalKey(ApiSchema),
      agents: Schema.optionalKey(AgentsSchema),
      versions: Schema.optionalKey(VersionsSchema),
      nodes: Schema.optionalKey(Schema.Array(NodeFullSchema)),
    }).annotate({
      description: '`/api/v2/nodes` response for all nodes hosted by a Netdata Agent.\n',
    }),
  ),
})

export const getApiV3NodesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      api: Schema.optionalKey(ApiSchema),
      agents: Schema.optionalKey(AgentsSchema),
      versions: Schema.optionalKey(VersionsSchema),
      nodes: Schema.optionalKey(Schema.Array(NodeFullSchema)),
    }).annotate({
      description: '`/api/v3/nodes` response for all nodes hosted by a Netdata Agent.\n',
    }),
  ),
})

export const getApiV2ContextsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Contexts2Schema),
})

export const getApiV3ContextsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Contexts2Schema),
})

export const getApiV2QHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Contexts2Schema),
})

export const getApiV3QHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.String,
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'minify',
              'debug',
              'config',
              'instances',
              'values',
              'summary',
              'mcp',
              'dimensions',
              'labels',
              'priorities',
              'titles',
              'rfc3339',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Contexts2Schema),
})

export const getApiV1InfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InfoSchema),
})

export const getApiV1ChartsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ChartSummarySchema),
})

export const getApiV1ChartHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ chart: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ChartSchema),
})

export const getApiV1ContextsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      dimensions: Schema.optionalKey(Schema.String),
      chart_label_key: Schema.optionalKey(Schema.String),
      chart_labels_filter: Schema.optionalKey(Schema.String),
      options: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'full',
                'all',
                'charts',
                'dimensions',
                'labels',
                'uuids',
                'queue',
                'flags',
                'deleted',
                'deepscan',
                'rfc3339',
              ]),
            ),
          ),
        ),
      ),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContextSummarySchema),
})

export const getApiV1ContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      context: Schema.optionalKey(Schema.String),
      dimensions: Schema.optionalKey(Schema.String),
      chart_label_key: Schema.optionalKey(Schema.String),
      chart_labels_filter: Schema.optionalKey(Schema.String),
      options: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'full',
                'all',
                'charts',
                'dimensions',
                'labels',
                'uuids',
                'queue',
                'flags',
                'deleted',
                'deepscan',
                'rfc3339',
              ]),
            ),
          ),
        ),
      ),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContextSchema),
})

export const getApiV3ContextHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      context: Schema.String,
      dimensions: Schema.optionalKey(Schema.String),
      chart_label_key: Schema.optionalKey(Schema.String),
      chart_labels_filter: Schema.optionalKey(Schema.String),
      options: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      before: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ContextSchema),
})

export const getApiV1ConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals(['tree', 'schema', 'get', 'enable', 'disable', 'restart']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('tree')),
      ),
      id: Schema.optionalKey(Schema.String),
      path: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('/'))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(120))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ConfigDefaultResponseSchema, ConfigTreeSchema, ConfigSchemaSchema]),
  ),
})

export const postApiV1ConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.optionalKey(Schema.Literals(['add', 'test', 'update'])),
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(120))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConfigDefaultResponseSchema),
})

export const getApiV2DataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'dimension',
              'instance',
              'percentage-of-instance',
              'label',
              'node',
              'context',
              'units',
              'selected',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['dimension']))),
      group_by_label: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      aggregation: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'sum',
        'percentage',
        'extremes',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      alerts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tier: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      time_group: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'median',
        'stddev',
        'sum',
        'incremental-sum',
        'ses',
        'des',
        'cv',
        'percentage-of-samples',
        'countif',
        'percentage-of-time',
        'number-of-flaps',
        'number-of-times',
        'percentile',
        'percentile25',
        'percentile50',
        'percentile75',
        'percentile80',
        'percentile90',
        'percentile95',
        'percentile97',
        'percentile98',
        'percentile99',
        'trimmed-mean',
        'trimmed-mean1',
        'trimmed-mean2',
        'trimmed-mean3',
        'trimmed-mean5',
        'trimmed-mean10',
        'trimmed-mean15',
        'trimmed-mean20',
        'trimmed-mean25',
        'trimmed-median',
        'trimmed-median1',
        'trimmed-median2',
        'trimmed-median3',
        'trimmed-median5',
        'trimmed-median10',
        'trimmed-median15',
        'trimmed-median20',
        'trimmed-median25',
        'ema',
        'extremes',
        'latest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      time_group_options: Schema.optionalKey(Schema.String),
      time_resampling: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      format: Schema.Literals([
        'json',
        'json2',
        'jsonp',
        'csv',
        'tsv',
        'tsv-excel',
        'ssv',
        'ssvcomma',
        'datatable',
        'datasource',
        'html',
        'markdown',
        'array',
        'csvjsonarray',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json2'))),
      cardinality_limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        ),
      ),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      callback: Schema.optionalKey(Schema.String),
      filename: Schema.optionalKey(Schema.String),
      tqx: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([Jsonwrap2Schema, DataJsonFormats2Schema])),
})

export const getApiV3DataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_by: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'dimension',
              'instance',
              'percentage-of-instance',
              'label',
              'node',
              'context',
              'units',
              'selected',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['dimension']))),
      group_by_label: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      aggregation: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'sum',
        'percentage',
        'extremes',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      alerts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tier: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      time_group: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'median',
        'stddev',
        'sum',
        'incremental-sum',
        'ses',
        'des',
        'cv',
        'percentage-of-samples',
        'countif',
        'percentage-of-time',
        'number-of-flaps',
        'number-of-times',
        'percentile',
        'percentile25',
        'percentile50',
        'percentile75',
        'percentile80',
        'percentile90',
        'percentile95',
        'percentile97',
        'percentile98',
        'percentile99',
        'trimmed-mean',
        'trimmed-mean1',
        'trimmed-mean2',
        'trimmed-mean3',
        'trimmed-mean5',
        'trimmed-mean10',
        'trimmed-mean15',
        'trimmed-mean20',
        'trimmed-mean25',
        'trimmed-median',
        'trimmed-median1',
        'trimmed-median2',
        'trimmed-median3',
        'trimmed-median5',
        'trimmed-median10',
        'trimmed-median15',
        'trimmed-median20',
        'trimmed-median25',
        'ema',
        'extremes',
        'latest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      time_group_options: Schema.optionalKey(Schema.String),
      time_resampling: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      format: Schema.Literals([
        'json',
        'json2',
        'jsonp',
        'csv',
        'tsv',
        'tsv-excel',
        'ssv',
        'ssvcomma',
        'datatable',
        'datasource',
        'html',
        'markdown',
        'array',
        'csvjsonarray',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json2'))),
      cardinality_limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1n),
        ),
      ),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      callback: Schema.optionalKey(Schema.String),
      filename: Schema.optionalKey(Schema.String),
      tqx: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([Jsonwrap2Schema, DataJsonFormats2Schema])),
})

export const getApiV1DataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chart: Schema.optionalKey(Schema.String),
      context: Schema.optionalKey(Schema.String),
      dimension: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      chart_label_key: Schema.optionalKey(Schema.String),
      chart_labels_filter: Schema.optionalKey(Schema.String),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tier: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      format: Schema.Literals([
        'json',
        'jsonp',
        'csv',
        'tsv',
        'tsv-excel',
        'ssv',
        'ssvcomma',
        'datatable',
        'datasource',
        'html',
        'markdown',
        'array',
        'csvjsonarray',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
      group: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'median',
        'stddev',
        'sum',
        'incremental-sum',
        'ses',
        'des',
        'cv',
        'percentage-of-samples',
        'countif',
        'percentage-of-time',
        'number-of-flaps',
        'number-of-times',
        'percentile',
        'percentile25',
        'percentile50',
        'percentile75',
        'percentile80',
        'percentile90',
        'percentile95',
        'percentile97',
        'percentile98',
        'percentile99',
        'trimmed-mean',
        'trimmed-mean1',
        'trimmed-mean2',
        'trimmed-mean3',
        'trimmed-mean5',
        'trimmed-mean10',
        'trimmed-mean15',
        'trimmed-mean20',
        'trimmed-mean25',
        'trimmed-median',
        'trimmed-median1',
        'trimmed-median2',
        'trimmed-median3',
        'trimmed-median5',
        'trimmed-median10',
        'trimmed-median15',
        'trimmed-median20',
        'trimmed-median25',
        'ema',
        'extremes',
        'latest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      group_options: Schema.optionalKey(Schema.String),
      gtime: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      callback: Schema.optionalKey(Schema.String),
      filename: Schema.optionalKey(Schema.String),
      tqx: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([Jsonwrap1Schema, DataJsonFormats1Schema])),
})

export const getApiV1AllmetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('shell')),
      ),
      filter: Schema.optionalKey(Schema.String),
      variables: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('no')),
      ),
      timestamps: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('yes')),
      ),
      names: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('yes')),
      ),
      oldunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('yes')),
      ),
      hideunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('yes')),
      ),
      server: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      data: Schema.Literals(['as-collected', 'average', 'sum']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('average')),
      ),
    }),
  ),
})

export const getApiV1BadgeSvgHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chart: Schema.optionalKey(Schema.String),
      dimension: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      group: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'median',
        'stddev',
        'sum',
        'incremental-sum',
        'ses',
        'des',
        'cv',
        'percentage-of-samples',
        'countif',
        'percentage-of-time',
        'number-of-flaps',
        'number-of-times',
        'percentile',
        'percentile25',
        'percentile50',
        'percentile75',
        'percentile80',
        'percentile90',
        'percentile95',
        'percentile97',
        'percentile98',
        'percentile99',
        'trimmed-mean',
        'trimmed-mean1',
        'trimmed-mean2',
        'trimmed-mean3',
        'trimmed-mean5',
        'trimmed-mean10',
        'trimmed-mean15',
        'trimmed-mean20',
        'trimmed-mean25',
        'trimmed-median',
        'trimmed-median1',
        'trimmed-median2',
        'trimmed-median3',
        'trimmed-median5',
        'trimmed-median10',
        'trimmed-median15',
        'trimmed-median20',
        'trimmed-median25',
        'ema',
        'extremes',
        'latest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      alarm: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      units: Schema.optionalKey(Schema.String),
      label_color: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'green',
            'brightgreen',
            'yellow',
            'yellowgreen',
            'orange',
            'red',
            'blue',
            'grey',
            'gray',
            'lightgrey',
            'lightgray',
          ]),
          Schema.String,
        ]),
      ),
      value_color: Schema.optionalKey(Schema.String),
      text_color_lbl: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'green',
            'brightgreen',
            'yellow',
            'yellowgreen',
            'orange',
            'red',
            'blue',
            'grey',
            'gray',
            'lightgrey',
            'lightgray',
          ]),
          Schema.String,
        ]),
      ),
      text_color_val: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'green',
            'brightgreen',
            'yellow',
            'yellowgreen',
            'orange',
            'red',
            'blue',
            'grey',
            'gray',
            'lightgrey',
            'lightgray',
          ]),
          Schema.String,
        ]),
      ),
      multiply: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      divide: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      scale: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      fixed_width_lbl: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      fixed_width_val: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      group_options: Schema.optionalKey(Schema.String),
      precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      refresh: Schema.optionalKey(
        Schema.Union([
          Schema.Literal('auto'),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ]),
      ),
    }),
  ),
})

export const getApiV3BadgeSvgHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chart: Schema.optionalKey(Schema.String),
      dimension: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      group: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'median',
        'stddev',
        'sum',
        'incremental-sum',
        'ses',
        'des',
        'cv',
        'percentage-of-samples',
        'countif',
        'percentage-of-time',
        'number-of-flaps',
        'number-of-times',
        'percentile',
        'percentile25',
        'percentile50',
        'percentile75',
        'percentile80',
        'percentile90',
        'percentile95',
        'percentile97',
        'percentile98',
        'percentile99',
        'trimmed-mean',
        'trimmed-mean1',
        'trimmed-mean2',
        'trimmed-mean3',
        'trimmed-mean5',
        'trimmed-mean10',
        'trimmed-mean15',
        'trimmed-mean20',
        'trimmed-mean25',
        'trimmed-median',
        'trimmed-median1',
        'trimmed-median2',
        'trimmed-median3',
        'trimmed-median5',
        'trimmed-median10',
        'trimmed-median15',
        'trimmed-median20',
        'trimmed-median25',
        'ema',
        'extremes',
        'latest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      alarm: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      units: Schema.optionalKey(Schema.String),
      label_color: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'green',
            'brightgreen',
            'yellow',
            'yellowgreen',
            'orange',
            'red',
            'blue',
            'grey',
            'gray',
            'lightgrey',
            'lightgray',
          ]),
          Schema.String,
        ]),
      ),
      value_color: Schema.optionalKey(Schema.String),
      text_color_lbl: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'green',
            'brightgreen',
            'yellow',
            'yellowgreen',
            'orange',
            'red',
            'blue',
            'grey',
            'gray',
            'lightgrey',
            'lightgray',
          ]),
          Schema.String,
        ]),
      ),
      text_color_val: Schema.optionalKey(
        Schema.Union([
          Schema.Literals([
            'green',
            'brightgreen',
            'yellow',
            'yellowgreen',
            'orange',
            'red',
            'blue',
            'grey',
            'gray',
            'lightgrey',
            'lightgray',
          ]),
          Schema.String,
        ]),
      ),
      multiply: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      divide: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      scale: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      fixed_width_lbl: Schema.optionalKey(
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
      fixed_width_val: Schema.optionalKey(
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
      points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      group_options: Schema.optionalKey(Schema.String),
      precision: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
      refresh: Schema.optionalKey(
        Schema.Union([
          Schema.Literal('auto'),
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
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        ]),
      ),
    }),
  ),
})

export const getApiV3AllmetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.Literals(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('shell')),
      ),
      filter: Schema.optionalKey(Schema.String),
      variables: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('no')),
      ),
      timestamps: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('yes')),
      ),
      names: Schema.optionalKey(Schema.Literals(['yes', 'no', '1', '0', 'true', 'false'])),
      oldunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('no')),
      ),
      hideunits: Schema.Literals(['yes', 'no', '1', '0', 'true', 'false']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('no')),
      ),
      server: Schema.optionalKey(Schema.String),
      prefix: Schema.optionalKey(Schema.String),
      data: Schema.Literals(['as-collected', 'average', 'sum']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('average')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'JSON format output (when format=json)' }),
  ),
})

export const getApiV3AlertsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      alert: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      options: Schema.optionalKey(Schema.String),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1000n),
        ),
      ),
      cardinality: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Multi-node alert status information' }),
  ),
})

export const getApiV3AlertTransitionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.optionalKey(Schema.String),
      nodes: Schema.optionalKey(Schema.String),
      scope_contexts: Schema.optionalKey(Schema.String),
      contexts: Schema.optionalKey(Schema.String),
      alert: Schema.optionalKey(Schema.String),
      transition: Schema.optionalKey(Schema.String),
      last: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      anchor_gi: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        ),
      ),
      f_status: Schema.optionalKey(Schema.String),
      f_type: Schema.optionalKey(Schema.String),
      f_role: Schema.optionalKey(Schema.String),
      f_class: Schema.optionalKey(Schema.String),
      f_component: Schema.optionalKey(Schema.String),
      f_node: Schema.optionalKey(Schema.String),
      f_alert: Schema.optionalKey(Schema.String),
      f_instance: Schema.optionalKey(Schema.String),
      f_context: Schema.optionalKey(Schema.String),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1000n),
        ),
      ),
      cardinality: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Alert transition history with pagination support' }),
  ),
})

export const getApiV3AlertConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Alert configuration details' }),
  ),
})

export const getApiV3VariableHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ chart: Schema.String, variable: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Variable value and calculation trace' }),
  ),
})

export const getApiV3InfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.optionalKey(Schema.String),
      nodes: Schema.optionalKey(Schema.String),
      options: Schema.optionalKey(Schema.String),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1000n),
        ),
      ),
      cardinality: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Comprehensive Netdata agent information' }),
  ),
})

export const getApiV3NodeInstancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.optionalKey(Schema.String),
      nodes: Schema.optionalKey(Schema.String),
      options: Schema.optionalKey(Schema.String),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(1000n),
        ),
      ),
      cardinality: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Chart instances organized by node' }),
  ),
})

export const getApiV3StreamPathHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.optionalKey(Schema.String),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
      cardinality: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            hostname: Schema.optionalKey(Schema.String.annotate({ description: 'Node hostname' })),
            machine_guid: Schema.optionalKey(
              Schema.String.annotate({ description: 'Unique node identifier' }),
            ),
            parent: Schema.optionalKey(
              Schema.String.annotate({ description: 'Hostname of parent node (if any)' }),
            ),
            parent_guid: Schema.optionalKey(
              Schema.String.annotate({ description: 'Machine GUID of parent node' }),
            ),
            streaming_status: Schema.optionalKey(
              Schema.Literals(['live', 'stale', 'offline']).annotate({
                description: 'Current streaming connection status',
              }),
            ),
            path: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Complete path from this node to root parent',
              }),
            ),
          }),
        ).annotate({ description: 'Array of nodes with streaming path information' }),
      ),
      omitted: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of nodes omitted due to cardinality limit',
        }),
      ),
    }),
  ),
})

export const getApiV3VersionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.optionalKey(Schema.String),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
      cardinality: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      versions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            hostname: Schema.optionalKey(Schema.String.annotate({ description: 'Node hostname' })),
            machine_guid: Schema.optionalKey(
              Schema.String.annotate({ description: 'Unique node identifier' }),
            ),
            version: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Netdata agent version string',
                jsonSchemaExamples: ['v1.40.0'],
              }),
            ),
            build_info: Schema.optionalKey(
              Schema.String.annotate({ description: 'Build information and timestamp' }),
            ),
            commit_hash: Schema.optionalKey(
              Schema.String.annotate({ description: 'Git commit hash of the build' }),
            ),
            protocol_version: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Streaming protocol version supported',
              }),
            ),
            features: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Feature flags and capabilities',
              }),
            ),
          }),
        ).annotate({ description: 'Array of version information per node' }),
      ),
      omitted: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of nodes omitted due to cardinality limit',
        }),
      ),
    }),
  ),
})

export const getApiV3ProgressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ transaction: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      transaction: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'The transaction ID being tracked',
        }),
      ),
      status: Schema.optionalKey(
        Schema.Literals(['running', 'completed', 'failed', 'cancelled']).annotate({
          description: 'Current status of the function execution',
        }),
      ),
      percentage: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(100),
        ).annotate({ description: 'Completion percentage (0-100)' }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Human-readable status message or error description',
        }),
      ),
      done: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of items processed (if applicable)',
        }),
      ),
      all: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total number of items to process (if applicable)',
        }),
      ),
      eta_seconds: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Estimated time remaining in seconds (if available)',
        }),
      ),
    }),
  ),
})

export const getApiV3FunctionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      function: Schema.String,
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(3600))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({}).annotate({ description: 'Function-specific response data' }),
      Schema.Struct({
        transaction: Schema.optionalKey(
          Schema.String.check(Schema.isUUID()).annotate({
            description: 'Transaction ID for progress tracking',
          }),
        ),
        message: Schema.optionalKey(Schema.String.annotate({ description: 'Status message' })),
      }),
    ]),
  ),
})

export const postApiV3FunctionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      function: Schema.String,
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(3600))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({
      description: 'Function-specific parameters (varies by function)',
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV3FunctionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.optionalKey(Schema.String),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(60))),
      cardinality: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(10000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      nodes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            hostname: Schema.optionalKey(Schema.String.annotate({ description: 'Node hostname' })),
            machine_guid: Schema.optionalKey(
              Schema.String.annotate({ description: 'Unique node identifier' }),
            ),
            functions: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Function name',
                      jsonSchemaExamples: ['processes'],
                    }),
                  ),
                  plugin: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Plugin providing this function',
                      jsonSchemaExamples: ['apps.plugin'],
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Human-readable function description' }),
                  ),
                  parameters: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        name: Schema.optionalKey(Schema.String),
                        required: Schema.optionalKey(Schema.Boolean),
                        description: Schema.optionalKey(Schema.String),
                      }),
                    ).annotate({ description: 'Required or optional parameters' }),
                  ),
                }),
              ).annotate({ description: 'Functions available on this node' }),
            ),
          }),
        ).annotate({ description: 'Array of nodes with their available functions' }),
      ),
      omitted: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of nodes omitted due to cardinality limit',
        }),
      ),
    }),
  ),
})

export const getApiV3ConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals([
        'tree',
        'get',
        'schema',
        'update',
        'add',
        'remove',
        'enable',
        'disable',
        'test',
        'restart',
        'userconfig',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('tree'))),
      path: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('/'))),
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(10), Schema.isLessThanOrEqualTo(3600))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(120))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Action-specific response data' }),
  ),
})

export const postApiV3ConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals([
        'tree',
        'get',
        'schema',
        'update',
        'add',
        'remove',
        'enable',
        'disable',
        'test',
        'restart',
        'userconfig',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('tree'))),
      path: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('/'))),
      id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(10), Schema.isLessThanOrEqualTo(3600))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(120))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Configuration-specific data structure' }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getApiV3SettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.Literals(['default', '']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('default')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: 'Current version number (auto-incremented on updates)' }),
    }),
  ),
})

export const putApiV3SettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.Literals(['default', '']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('default')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.Union([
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
          Schema.isGreaterThanOrEqualToBigInt(1n),
          Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
        )
        .annotate({ description: 'Current version from GET request' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
      ),
      errorMessage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['OK'] })),
    }),
  ),
})

export const getApiV3StreamInfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ machine_guid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      machine_guid: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({ description: 'Node machine GUID' }),
      ),
      hostname: Schema.optionalKey(Schema.String.annotate({ description: 'Node hostname' })),
      streaming_mode: Schema.optionalKey(
        Schema.Literals(['sender', 'receiver', 'both', 'none']).annotate({
          description: 'Streaming mode of this node',
        }),
      ),
      sender: Schema.optionalKey(
        Schema.Struct({
          connected: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether sender is currently connected to parent',
            }),
          ),
          parent_hostname: Schema.optionalKey(
            Schema.String.annotate({ description: 'Hostname of parent node' }),
          ),
          uptime_seconds: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Connection uptime in seconds',
            }),
          ),
          reconnects: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of reconnection attempts',
            }),
          ),
          bytes_sent: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Total bytes sent' }),
          ),
          bytes_compressed: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Bytes after compression',
            }),
          ),
          compression_ratio: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Compression ratio (original/compressed)' }),
          ),
          buffer_used_bytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Current send buffer usage',
            }),
          ),
          buffer_max_bytes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum send buffer size',
            }),
          ),
          buffer_used_percentage: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Buffer fill percentage' }),
          ),
          drops: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of dropped metrics due to buffer overflow',
            }),
          ),
        }).annotate({ description: 'Sender (child→parent) streaming information' }),
      ),
      receiver: Schema.optionalKey(
        Schema.Struct({
          children: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                machine_guid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
                hostname: Schema.optionalKey(Schema.String),
                connected: Schema.optionalKey(Schema.Boolean),
                uptime_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                bytes_received: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                replication_lag_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ).annotate({ description: 'Connected child nodes' }),
          ),
        }).annotate({ description: 'Receiver (parent←children) streaming information' }),
      ),
      protocol_version: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Streaming protocol version' }),
      ),
    }),
  ),
})

export const postApiV3RtcOfferHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      sdp: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'SDP answer from the server containing session information, media descriptions,\nICE credentials, DTLS fingerprint, and all gathered ICE candidates.\n',
        }),
      ),
      type: Schema.optionalKey(
        Schema.Literal('answer').annotate({
          description: 'SDP message type (always "answer" for responses)',
        }),
      ),
    }).annotate({
      jsonSchemaExamples: [
        {
          sdp: 'v=0\no=- 987654321 2 IN IP4 192.168.1.100\ns=-\nt=0 0\na=group:BUNDLE 0\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\nc=IN IP4 192.168.1.100\na=candidate:1 1 udp 2130706431 192.168.1.100 54321 typ host\na=candidate:2 1 udp 1694498815 203.0.113.1 54321 typ srflx raddr 192.168.1.100 rport 54321\na=ice-ufrag:wxyz9876\na=ice-pwd:stuv5432wxyz1098abcd7654\na=fingerprint:sha-256 12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12\na=setup:active\na=mid:0\na=sctp-port:5000\na=max-message-size:5242880\n',
          type: 'answer',
        },
      ],
    }),
  ),
})

export const getApiV3ClaimHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      token: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      rooms: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClaimResponseSchema),
})

export const getApiV3BearerProtectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bearer_protection: Schema.optionalKey(BearerProtectionValueSchema),
      claim_id: Schema.String,
      machine_guid: Schema.String,
      node_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      bearer_protection: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Current bearer protection state after the operation (true = enabled, false = disabled)',
        }),
      ),
    }),
  ),
})

export const getApiV3BearerGetTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      claim_id: Schema.String,
      machine_guid: Schema.String,
      node_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code (always 200 for success)',
          jsonSchemaExamples: [200],
        }),
      ),
      mg: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Machine GUID of the agent that generated the token',
        }),
      ),
      bearer_protection: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Current bearer protection state (true = enabled, false = disabled)',
        }),
      ),
      token: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Bearer token UUID to use in Authorization header.\nFormat: `Authorization: Bearer <token>`\n',
        }),
      ),
      expiration: Schema.optionalKey(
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
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Unix timestamp (seconds since epoch) when the token expires' }),
      ),
    }),
  ),
})

export const getApiV3MeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      auth: Schema.optionalKey(
        Schema.Literals(['cloud', 'bearer', 'god', 'none']).annotate({
          description:
            'Authentication method used for the current session.\n- cloud: Authenticated via Netdata Cloud\n- bearer: Authenticated using bearer token\n- god: God mode (debug builds only)\n- none: No authentication\n',
        }),
      ),
      cloud_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'Cloud account UUID associated with this session.\nZero UUID (00000000-0000-0000-0000-000000000000) when not cloud-authenticated.\n',
        }),
      ),
      client_name: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Human-readable name of the client application.\nMay be empty for anonymous/local access.\nExamples: "Netdata Cloud", "API Script", "Custom Dashboard"\n',
        }),
      ),
      access: Schema.optionalKey(
        Schema.Array(
          Schema.Literals([
            'registry',
            'dashboard',
            'data',
            'functions',
            'badges',
            'mgmt',
            'stream',
            'SSL_FORCE',
            'signed_id',
            'sensitive_data',
          ]),
        ).annotate({
          description:
            'Array of access permissions granted to this session.\nPermissions are cumulative (multiple can be granted).\n',
        }),
      ),
      user_role: Schema.optionalKey(
        Schema.Literals([
          'admin',
          'manager',
          'troubleshooter',
          'observer',
          'member',
          'billing',
          'none',
        ]).annotate({
          description:
            'User role determining what operations are allowed.\n- admin: Full administrative access\n- manager: Management access with some restrictions\n- troubleshooter: Diagnostic and troubleshooting access\n- observer: Read-only access to metrics\n- member: Basic member access\n- billing: Billing-related access\n- none: No specific role\n',
        }),
      ),
    }),
  ),
})

export const getApiV2WeightsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      alerts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      baseline_after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      baseline_before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tier: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      time_group: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'median',
        'stddev',
        'sum',
        'incremental-sum',
        'ses',
        'des',
        'cv',
        'percentage-of-samples',
        'countif',
        'percentage-of-time',
        'number-of-flaps',
        'number-of-times',
        'percentile',
        'percentile25',
        'percentile50',
        'percentile75',
        'percentile80',
        'percentile90',
        'percentile95',
        'percentile97',
        'percentile98',
        'percentile99',
        'trimmed-mean',
        'trimmed-mean1',
        'trimmed-mean2',
        'trimmed-mean3',
        'trimmed-mean5',
        'trimmed-mean10',
        'trimmed-mean15',
        'trimmed-mean20',
        'trimmed-mean25',
        'trimmed-median',
        'trimmed-median1',
        'trimmed-median2',
        'trimmed-median3',
        'trimmed-median5',
        'trimmed-median10',
        'trimmed-median15',
        'trimmed-median20',
        'trimmed-median25',
        'ema',
        'extremes',
        'latest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      time_group_options: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      cardinality_limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Weights2Schema),
})

export const getApiV2AlertsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      status: Schema.optionalKey(Schema.String),
      alert: Schema.optionalKey(Schema.String),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      cardinality_limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
    }),
  ),
})

export const getApiV2AlertTransitionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      alert: Schema.optionalKey(Schema.String),
      transition: Schema.optionalKey(Schema.String),
      last: Schema.optionalKey(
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
      anchor_gi: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      f_status: Schema.optionalKey(Schema.String),
      f_type: Schema.optionalKey(Schema.String),
      f_role: Schema.optionalKey(Schema.String),
      f_class: Schema.optionalKey(Schema.String),
      f_component: Schema.optionalKey(Schema.String),
      f_node: Schema.optionalKey(Schema.String),
      f_alert: Schema.optionalKey(Schema.String),
      f_instance: Schema.optionalKey(Schema.String),
      f_context: Schema.optionalKey(Schema.String),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      cardinality_limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
    }),
  ),
})

export const getApiV2AlertConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ config: Schema.String.check(Schema.isUUID()) })),
})

export const getApiV2InfoHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      cardinality_limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
    }),
  ),
})

export const getApiV2NodeInstancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      cardinality_limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
    }),
  ),
})

export const getApiV2VersionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      cardinality_limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
    }),
  ),
})

export const getApiV2ProgressHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ transaction: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const getApiV2FunctionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      cardinality_limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(10000n))),
    }),
  ),
})

export const postApiV2RtcOfferHandler = defineHandler({})

export const getApiV2ClaimHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      token: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      rooms: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV2BearerProtectionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bearer_protection: Schema.optionalKey(BearerProtectionValueSchema),
      claim_id: Schema.String,
      machine_guid: Schema.String,
      node_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      bearer_protection: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Current bearer protection state after the operation (true = enabled, false = disabled)',
        }),
      ),
    }),
  ),
})

export const getApiV2BearerGetTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      claim_id: Schema.String,
      machine_guid: Schema.String,
      node_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const getApiV3WeightsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
      scope_nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      scope_dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      nodes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      contexts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      instances: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      labels: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      alerts: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      dimensions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('*'))),
      baseline_after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      baseline_before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tier: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      time_group: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'median',
        'stddev',
        'sum',
        'incremental-sum',
        'ses',
        'des',
        'cv',
        'percentage-of-samples',
        'countif',
        'percentage-of-time',
        'number-of-flaps',
        'number-of-times',
        'percentile',
        'percentile25',
        'percentile50',
        'percentile75',
        'percentile80',
        'percentile90',
        'percentile95',
        'percentile97',
        'percentile98',
        'percentile99',
        'trimmed-mean',
        'trimmed-mean1',
        'trimmed-mean2',
        'trimmed-mean3',
        'trimmed-mean5',
        'trimmed-mean10',
        'trimmed-mean15',
        'trimmed-mean20',
        'trimmed-mean25',
        'trimmed-median',
        'trimmed-median1',
        'trimmed-median2',
        'trimmed-median3',
        'trimmed-median5',
        'trimmed-median10',
        'trimmed-median15',
        'trimmed-median20',
        'trimmed-median25',
        'ema',
        'extremes',
        'latest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      time_group_options: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      cardinality_limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Weights2Schema),
})

export const getApiV1WeightsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
      context: Schema.optionalKey(Schema.String),
      baseline_after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      baseline_before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tier: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      group: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'median',
        'stddev',
        'sum',
        'incremental-sum',
        'ses',
        'des',
        'cv',
        'percentage-of-samples',
        'countif',
        'percentage-of-time',
        'number-of-flaps',
        'number-of-times',
        'percentile',
        'percentile25',
        'percentile50',
        'percentile75',
        'percentile80',
        'percentile90',
        'percentile95',
        'percentile97',
        'percentile98',
        'percentile99',
        'trimmed-mean',
        'trimmed-mean1',
        'trimmed-mean2',
        'trimmed-mean3',
        'trimmed-mean5',
        'trimmed-mean10',
        'trimmed-mean15',
        'trimmed-mean20',
        'trimmed-mean25',
        'trimmed-median',
        'trimmed-median1',
        'trimmed-median2',
        'trimmed-median3',
        'trimmed-median5',
        'trimmed-median10',
        'trimmed-median15',
        'trimmed-median20',
        'trimmed-median25',
        'ema',
        'extremes',
        'latest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      group_options: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      cardinality_limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WeightsSchema),
})

export const getApiV1MetricCorrelationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      method: Schema.optionalKey(Schema.Literals(['ks2', 'volume', 'anomaly-rate', 'value'])),
      baseline_after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      baseline_before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      after: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(-600))),
      before: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      points: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      tier: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      options: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'jsonwrap',
              'raw',
              'minify',
              'debug',
              'nonzero',
              'null2zero',
              'abs',
              'absolute',
              'display-absolute',
              'flip',
              'reversed',
              'min2max',
              'percentage',
              'seconds',
              'ms',
              'milliseconds',
              'unaligned',
              'match-ids',
              'match-names',
              'anomaly-bit',
              'jw-anomaly-rates',
              'details',
              'group-by-labels',
              'natural-points',
              'virtual-points',
              'selected-tier',
              'all-dimensions',
              'label-quotes',
              'objectrows',
              'google_json',
              'minimal-stats',
              'minimal',
              'long-json-keys',
              'long-keys',
              'mcp-info',
              'rfc3339',
              'cardinality-limit-all',
            ]),
          ),
        ),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['seconds', 'jsonwrap']))),
      group: Schema.Literals([
        'min',
        'max',
        'avg',
        'average',
        'median',
        'stddev',
        'sum',
        'incremental-sum',
        'ses',
        'des',
        'cv',
        'percentage-of-samples',
        'countif',
        'percentage-of-time',
        'number-of-flaps',
        'number-of-times',
        'percentile',
        'percentile25',
        'percentile50',
        'percentile75',
        'percentile80',
        'percentile90',
        'percentile95',
        'percentile97',
        'percentile98',
        'percentile99',
        'trimmed-mean',
        'trimmed-mean1',
        'trimmed-mean2',
        'trimmed-mean3',
        'trimmed-mean5',
        'trimmed-mean10',
        'trimmed-mean15',
        'trimmed-mean20',
        'trimmed-mean25',
        'trimmed-median',
        'trimmed-median1',
        'trimmed-median2',
        'trimmed-median3',
        'trimmed-median5',
        'trimmed-median10',
        'trimmed-median15',
        'trimmed-median20',
        'trimmed-median25',
        'ema',
        'extremes',
        'latest',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('average'))),
      group_options: Schema.optionalKey(Schema.String),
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      cardinality_limit: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MetricCorrelationsSchema),
})

export const getApiV1FunctionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      function: Schema.String,
      timeout: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getApiV1FunctionsHandler = defineHandler({})

export const getApiV1AlarmsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.optionalKey(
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
      active: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(AlarmsSchema),
})

export const getApiV1AlarmsValuesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.optionalKey(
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
      active: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(AlarmsValuesSchema),
})

export const getApiV1AlarmLogHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(AlarmLogEntrySchema)),
})

export const getApiV1AlarmCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      context: Schema.optionalKey(Schema.String),
      status: Schema.Literals([
        'REMOVED',
        'UNDEFINED',
        'UNINITIALIZED',
        'CLEAR',
        'RAISED',
        'WARNING',
        'CRITICAL',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('RAISED'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number)),
})

export const getApiV1AlarmVariablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      chart: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('system.cpu'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlarmVariablesSchema),
})

export const getApiV1ManageHealthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cmd: Schema.optionalKey(
        Schema.Literals(['DISABLE ALL', 'SILENCE ALL', 'DISABLE', 'SILENCE', 'RESET', 'LIST']),
      ),
      alarm: Schema.optionalKey(Schema.String),
      chart: Schema.optionalKey(Schema.String),
      context: Schema.optionalKey(Schema.String),
      hosts: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1AclkHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AclkStateSchema),
})

export const getApiV1VariableHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ chart: Schema.String, variable: Schema.String }),
  ),
})

export const getApiV1RegistryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals(['hello', 'access', 'delete', 'search', 'switch']),
      machine: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      name: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      delete_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      for: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      to: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({ description: 'Response varies by action type' }),
  ),
})

export const getApiV1DbengineStatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Record(
      Schema.String,
      Schema.Struct({}).annotate({ description: 'Statistics for this specific tier' }),
    ).annotate({
      description:
        'Object with one property per tier (tier0, tier1, tier2, etc.) containing detailed statistics',
    }),
  ),
})

export const getApiV1MlInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({
      description: 'Machine learning detection configuration and status',
    }),
  ),
})
