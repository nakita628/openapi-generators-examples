import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BearerProtectionValueSchema = z
  .string()
  .regex(/^(?:[oO][nN]|[oO][fF][fF]|[tT][rR][uU][eE]|[fF][aA][lL][sS][eE]|[yY][eE][sS]|[nN][oO])?$/)
  .meta({
    description:
      '`on`, `true` or `yes` enable; `off`, `false` or `no` disable; matched case-insensitively. Empty means no change.',
  })

export type BearerProtectionValue = z.infer<typeof BearerProtectionValueSchema>

export const InfoSchema = z.object({
  version: z
    .string()
    .meta({ description: 'netdata version of the server.', examples: ['1.11.1_rolling'] })
    .exactOptional(),
  uid: z
    .string()
    .meta({
      description: 'netdata unique id of the server.',
      examples: ['24e9fe3c-f2ac-11e8-bafc-0242ac110002'],
    })
    .exactOptional(),
  mirrored_hosts: z
    .array(z.string())
    .meta({
      description: 'List of hosts mirrored of the server (include itself).',
      examples: [['host1.example.com', 'host2.example.com']],
    })
    .exactOptional(),
  mirrored_hosts_status: z
    .array(
      z
        .object({
          guid: z
            .uuid()
            .meta({
              description: 'Host unique GUID from `netdata.public.unique.id`.',
              examples: ['245e4bff-3b34-47c1-a6e5-5c535a9abfb2'],
            })
            .exactOptional(),
          reachable: z
            .boolean()
            .meta({ description: 'Current state of streaming. Always true for localhost/self.' })
            .exactOptional(),
          claim_id: z
            .uuid()
            .nullable()
            .meta({
              description:
                'Cloud GUID/identifier in case the host is claimed. If child status unknown or unclaimed this field is set to `null`',
              examples: ['c3b2a66a-3052-498c-ac52-7fe9e8cccb0c'],
            })
            .exactOptional(),
        })
        .meta({ description: 'Host data' }),
    )
    .meta({
      description:
        'List of details of hosts mirrored to this served (including self). Indexes correspond to indexes in "mirrored_hosts".',
    })
    .exactOptional(),
  os_name: z
    .string()
    .meta({ description: 'Operating System Name.', examples: ['Manjaro Linux'] })
    .exactOptional(),
  os_id: z
    .string()
    .meta({ description: 'Operating System ID.', examples: ['manjaro'] })
    .exactOptional(),
  os_id_like: z
    .string()
    .meta({ description: 'Known OS similar to this OS.', examples: ['arch'] })
    .exactOptional(),
  os_version: z
    .string()
    .meta({ description: 'Operating System Version.', examples: ['18.0.4'] })
    .exactOptional(),
  os_version_id: z
    .string()
    .meta({ description: 'Operating System Version ID.', examples: ['unknown'] })
    .exactOptional(),
  os_detection: z
    .string()
    .meta({ description: 'OS parameters detection method.', examples: ['Mixed'] })
    .exactOptional(),
  kernel_name: z
    .string()
    .meta({ description: 'Kernel Name.', examples: ['Linux'] })
    .exactOptional(),
  kernel_version: z
    .string()
    .meta({ description: 'Kernel Version.', examples: ['4.19.32-1-MANJARO'] })
    .exactOptional(),
  is_k8s_node: z
    .boolean()
    .meta({ description: 'Netdata is running on a K8s node.', examples: [false] })
    .exactOptional(),
  architecture: z
    .string()
    .meta({ description: 'Kernel architecture.', examples: ['x86_64'] })
    .exactOptional(),
  virtualization: z
    .string()
    .meta({
      description:
        'Virtualization Type. Linux/macOS values follow the systemd-detect-virt taxonomy (kvm, qemu, vmware, xen, microsoft, oracle, amazon, ...). Windows agents emit the same canonical values when the windows-api probe chain can identify the hypervisor (for example microsoft for Hyper-V guests including Microsoft Hv markers, vmware for VMware guests, oracle for VirtualBox, kvm/qemu for KVM/QEMU guests, none for bare metal) and emit unknown when Windows confirms virtualization but cannot safely name the platform.',
      examples: ['kvm'],
    })
    .exactOptional(),
  virt_detection: z
    .string()
    .meta({
      description:
        'Virtualization detection method. systemd-detect-virt on Linux, lscpu/dmidecode/sysctl fallbacks on Linux, windows-api on Windows.',
      examples: ['systemd-detect-virt'],
    })
    .exactOptional(),
  container: z
    .string()
    .meta({
      description:
        'Container technology. Linux values follow the systemd-detect-virt -c taxonomy (docker, lxc, systemd-nspawn, ...) plus heuristics (container, docker, jail); Windows agents emit container for Kubernetes pods or windows-container for Windows Server containers.',
      examples: ['docker'],
    })
    .exactOptional(),
  container_detection: z
    .string()
    .meta({
      description:
        'Container technology detection method. Linux values include systemd-detect-virt, dockerenv, containerenv, kubernetes, process, /bin/running-in-container, sysctl; Windows values include kubernetes (env-var probe) and windows-api (WMI container marker).',
      examples: ['dockerenv'],
    })
    .exactOptional(),
  stream_compression: z
    .boolean()
    .meta({ description: 'Stream transmission compression method.', examples: [true] })
    .exactOptional(),
  labels: z
    .object({
      app: z
        .string()
        .meta({ description: 'Host label.', examples: ['netdata'] })
        .exactOptional(),
    })
    .meta({ description: 'List of host labels.' })
    .exactOptional(),
  collectors: z
    .array(
      z
        .object({
          plugin: z
            .string()
            .meta({ description: 'Collector plugin.', examples: ['python.d.plugin'] })
            .exactOptional(),
          module: z
            .string()
            .meta({ description: 'Module of the collector plugin.', examples: ['dockerd'] })
            .exactOptional(),
        })
        .meta({ description: 'Array of collector plugins and modules.' }),
    )
    .exactOptional(),
  alarms: z
    .object({
      normal: z.int().meta({ description: 'Number of alarms in normal state.' }).exactOptional(),
      warning: z.int().meta({ description: 'Number of alarms in warning state.' }).exactOptional(),
      critical: z
        .int()
        .meta({ description: 'Number of alarms in critical state.' })
        .exactOptional(),
    })
    .meta({ description: 'Number of alarms in the server.' })
    .exactOptional(),
})

export type Info = z.infer<typeof InfoSchema>

export const ChartVariablesSchema = z.object({
  varname1: z.float32().exactOptional(),
  varname2: z.float32().exactOptional(),
})

export type ChartVariables = z.infer<typeof ChartVariablesSchema>

export const ChartSchema = z.object({
  id: z.string().meta({ description: 'The unique id of the chart.' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the chart.' }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of the chart. Types are not handled by netdata. You can use this field for anything you like.',
    })
    .exactOptional(),
  family: z
    .string()
    .meta({
      description:
        'The family of the chart. Families are not handled by netdata. You can use this field for anything you like.',
    })
    .exactOptional(),
  title: z.string().meta({ description: 'The title of the chart.' }).exactOptional(),
  priority: z
    .number()
    .meta({
      description:
        'The relative priority of the chart. Netdata does not care about priorities. This is just an indication of importance for the chart viewers to sort charts of higher priority (lower number) closer to the top. Priority sorting should only be used among charts of the same type or family.',
    })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'True when the chart is enabled. Disabled charts do not currently collect values, but they may have historical values available.',
    })
    .exactOptional(),
  units: z
    .string()
    .meta({ description: 'The unit of measurement for the values of all dimensions of the chart.' })
    .exactOptional(),
  data_url: z
    .string()
    .meta({
      description:
        'The absolute path to get data values for this chart. You are expected to use this path as the base when constructing the URL to fetch data values for this chart.',
    })
    .exactOptional(),
  chart_type: z
    .enum(['line', 'area', 'stacked'])
    .meta({ description: 'The chart type.' })
    .exactOptional(),
  duration: z
    .number()
    .meta({
      description: 'The duration, in seconds, of the round robin database maintained by netdata.',
    })
    .exactOptional(),
  first_entry: z
    .number()
    .meta({
      description:
        'The UNIX timestamp of the first entry (the oldest) in the round robin database.',
    })
    .exactOptional(),
  last_entry: z
    .number()
    .meta({ description: 'The UNIX timestamp of the latest entry in the round robin database.' })
    .exactOptional(),
  update_every: z
    .number()
    .meta({
      description:
        'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database.',
    })
    .exactOptional(),
  dimensions: z
    .record(
      z.string(),
      z.object({
        name: z.string().meta({ description: 'The name of the dimension' }).exactOptional(),
      }),
    )
    .meta({
      description:
        'An object containing all the chart dimensions available for the chart. This is used as an indexed array. For each pair in the dictionary: the key is the id of the dimension and the value is a dictionary containing the name."\n',
    })
    .exactOptional(),
  chart_variables: z.record(z.string(), ChartVariablesSchema).exactOptional(),
  green: z
    .number()
    .nullable()
    .meta({ description: 'Chart health green threshold.' })
    .exactOptional(),
  red: z.number().nullable().meta({ description: 'Chart health red threshold.' }).exactOptional(),
})

export type Chart = z.infer<typeof ChartSchema>

export const ChartSummarySchema = z.object({
  hostname: z.string().meta({ description: 'The hostname of the netdata server.' }).exactOptional(),
  version: z.string().meta({ description: 'netdata version of the server.' }).exactOptional(),
  release_channel: z
    .string()
    .meta({ description: 'The release channel of the build on the server.', examples: ['nightly'] })
    .exactOptional(),
  timezone: z.string().meta({ description: 'The current timezone on the server.' }).exactOptional(),
  os: z
    .enum(['macos', 'linux', 'freebsd'])
    .meta({ description: 'The netdata server host operating system.' })
    .exactOptional(),
  history: z
    .number()
    .meta({
      description: 'The duration, in seconds, of the round robin database maintained by netdata.',
    })
    .exactOptional(),
  memory_mode: z
    .string()
    .meta({ description: 'The name of the database memory mode on the server.' })
    .exactOptional(),
  update_every: z
    .number()
    .meta({
      description:
        'The default update frequency of the netdata server. All charts have an update frequency equal or bigger than this.',
    })
    .exactOptional(),
  charts: z
    .record(z.string(), ChartSchema)
    .meta({
      description:
        'An object containing all the chart objects available at the netdata server. This is used as an indexed array. The key of each chart object is the id of the chart.',
    })
    .exactOptional(),
  charts_count: z.number().meta({ description: 'The number of charts.' }).exactOptional(),
  dimensions_count: z
    .number()
    .meta({ description: 'The total number of dimensions.' })
    .exactOptional(),
  alarms_count: z.number().meta({ description: 'The number of alarms.' }).exactOptional(),
  rrd_memory_bytes: z
    .number()
    .meta({ description: 'The size of the round robin database in bytes.' })
    .exactOptional(),
})

export type ChartSummary = z.infer<typeof ChartSummarySchema>

export const ContextSchema = z.object({
  version: z
    .string()
    .meta({
      description:
        'The version of this context. The number are not sequential, but bigger numbers depict a newer object.',
    })
    .exactOptional(),
  hub_version: z
    .string()
    .meta({ description: 'The version of this context, as known by hub.' })
    .exactOptional(),
  family: z
    .string()
    .meta({
      description:
        'The family of the context. When multiple charts of a context have different families, the netdata server replaces the different parts with [x], so that the context can have only one family.',
    })
    .exactOptional(),
  title: z
    .string()
    .meta({
      description:
        'The title of the context. When multiple charts of a context have different titles, the netdata server replaces the different parts with [x], so that the context can have only one title.',
    })
    .exactOptional(),
  priority: z
    .number()
    .meta({
      description:
        'The relative priority of the context. When multiple contexts have different priorities, the minimum among them is selected as the priority of the context.',
    })
    .exactOptional(),
  units: z
    .string()
    .meta({
      description:
        'The unit of measurement for the values of all dimensions of the context. If multiple charts of context have different units, the latest collected is selected.',
    })
    .exactOptional(),
  chart_type: z
    .enum(['line', 'area', 'stacked'])
    .meta({ description: 'The chart type.' })
    .exactOptional(),
  first_time_t: z
    .number()
    .meta({ description: 'The UNIX timestamp of the first entry (the oldest) in the database.' })
    .exactOptional(),
  last_time_t: z
    .number()
    .meta({ description: 'The UNIX timestamp of the latest entry in the database.' })
    .exactOptional(),
  charts: z
    .object({})
    .meta({
      description:
        'An object containing all the charts available for the chart. This is used as an indexed array. For each pair in the dictionary, the key is the id of the chart and the value provides all details about the chart.',
    })
    .exactOptional(),
})

export type Context = z.infer<typeof ContextSchema>

export const ContextSummarySchema = z.object({
  hostname: z.string().meta({ description: 'The hostname of the netdata server.' }).exactOptional(),
  machine_guid: z
    .string()
    .meta({ description: 'The unique installation id of this netdata server.' })
    .exactOptional(),
  node_id: z
    .string()
    .meta({
      description: 'The unique node id of this netdata server at the hub.',
      examples: ['nightly'],
    })
    .exactOptional(),
  claim_id: z
    .string()
    .meta({ description: 'The unique handshake id of this netdata server and the hub.' })
    .exactOptional(),
  host_labels: z
    .object({})
    .meta({ description: 'The host labels associated with this netdata server.' })
    .exactOptional(),
  context: z
    .record(z.string(), ContextSchema)
    .meta({
      description:
        'An object containing all the context objects available at the netdata server. This is used as an indexed array. The key of each context object is the id of the context.',
    })
    .exactOptional(),
})

export type ContextSummary = z.infer<typeof ContextSummarySchema>

export const AlarmVariablesSchema = z.object({
  chart: z.string().meta({ description: 'The unique id of the chart.' }).exactOptional(),
  chart_name: z.string().meta({ description: 'The name of the chart.' }).exactOptional(),
  cnart_context: z
    .string()
    .meta({
      description:
        'The context of the chart. It is shared across multiple monitored software or hardware instances and used in alarm templates.',
    })
    .exactOptional(),
  family: z.string().meta({ description: 'The family of the chart.' }).exactOptional(),
  host: z.string().meta({ description: 'The host containing the chart.' }).exactOptional(),
  chart_variables: z.record(z.string(), ChartVariablesSchema).exactOptional(),
  family_variables: z
    .object({ varname1: z.float32().exactOptional(), varname2: z.float32().exactOptional() })
    .exactOptional(),
  host_variables: z
    .object({ varname1: z.float32().exactOptional(), varname2: z.float32().exactOptional() })
    .exactOptional(),
})

export type AlarmVariables = z.infer<typeof AlarmVariablesSchema>

export const ApiSchema = z.int().meta({ description: 'The version of the API used.' })

export type Api = z.infer<typeof ApiSchema>

export const AgentsSchema = z
  .array(
    z.object({
      mg: z.uuid().meta({ description: 'The Agent machine GUID.' }).exactOptional(),
      nd: z.uuid().meta({ description: 'The Agent cloud node ID.' }).exactOptional(),
      nm: z.string().meta({ description: 'The Agent hostname.' }).exactOptional(),
      ai: z
        .int()
        .meta({ description: 'The Agent index ID for this Agent, in this response.' })
        .exactOptional(),
      now: z
        .int()
        .meta({ description: 'The current unix epoch timestamp of this Agent.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'An array of Agent definitions consulted to compose this response.\n' })

export type Agents = z.infer<typeof AgentsSchema>

export const VersionsSchema = z
  .object({
    nodes_hard_hash: z
      .int()
      .meta({
        description:
          'An auto-increment value that reflects the number of changes to the number of nodes maintained by the server. Everytime a node is added or removed, this number gets incremented.\n',
      })
      .exactOptional(),
    contexts_hard_hash: z
      .int()
      .meta({
        description:
          'An auto-increment value that reflects the number of changes to the number of contexts maintained by the server. Everytime a context is added or removed, this number gets incremented.\n',
      })
      .exactOptional(),
    contexts_soft_hash: z
      .int()
      .meta({
        description:
          'An auto-increment value that reflects the number of changes to the queue that sends contexts updates to Netdata Cloud. Everytime the contents of a context are updated, this number gets incremented.\n',
      })
      .exactOptional(),
    alerts_hard_hash: z
      .int()
      .meta({
        description:
          'An auto-increment value that reflects the number of changes to the number of alerts. Everytime an alert is added or removed, this number gets incremented.\n',
      })
      .exactOptional(),
    alerts_soft_hash: z
      .int()
      .meta({
        description:
          'An auto-increment value that reflects the number of alerts transitions. Everytime an alert transitions to a new state, this number gets incremented.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Hashes that allow the caller to detect important database changes of Netdata Agents.\n',
  })

export type Versions = z.infer<typeof VersionsSchema>

export const NodeBasicSchema = z
  .object({
    mg: z
      .uuid()
      .meta({
        description:
          'The machine guid of the node. May not be available if the request is served by the Netdata Cloud.',
      })
      .exactOptional(),
    nd: z
      .uuid()
      .meta({
        description:
          'The node id of the node. May not be available if the node is not registered to Netdata Cloud.',
      })
      .exactOptional(),
    nm: z.string().meta({ description: 'The name (hostname) of the node.' }).exactOptional(),
    ni: z
      .int()
      .meta({
        description:
          'The node index id, a number that uniquely identifies this node for this query.',
      }),
    st: z
      .object({
        ai: z
          .int()
          .meta({ description: 'The Agent index id that has been contacted for this node.' })
          .exactOptional(),
        code: z
          .int()
          .meta({
            description:
              'The HTTP response code of the response for this node. When working directly with an Agent, this is always 200. If the `code` is missing, it should be assumed to be 200.',
          })
          .exactOptional(),
        msg: z
          .string()
          .meta({
            description:
              'A human readable description of the error, if any. If `msg` is missing, or is the empty string `""` or is `null`, there is no description associated with the current status.',
          })
          .exactOptional(),
        ms: z
          .number()
          .meta({
            description:
              'The time in milliseconds this node took to respond, or if the local Agent responded for this node, the time it needed to execute the query. If `ms` is missing, the time that was required to query this node is unknown.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Status information about the communication with this node.' }),
  })
  .meta({ description: 'Basic information about a node.' })

export type NodeBasic = z.infer<typeof NodeBasicSchema>

export const Jsonwrap2ItemsCountSchema = z
  .object({
    sl: z
      .int()
      .meta({ description: 'The number of items `selected` to query. If absent it is zero.' })
      .exactOptional(),
    ex: z
      .int()
      .meta({ description: 'The number of items `excluded` from querying. If absent it is zero.' })
      .exactOptional(),
    qr: z
      .int()
      .meta({
        description:
          'The number of items (out of `selected`) the query successfully `queried`.  If absent it is zero.',
      })
      .exactOptional(),
    fl: z
      .int()
      .meta({
        description:
          'The number of items (from `selected`) that `failed` to be queried.  If absent it is zero.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Depending on the placement of this object, `items` may be `nodes`, `contexts`, `instances`, `dimensions`, `label keys`, `label key-value pairs`. Furthermore, if the whole object is missing it should be assumed that all its members are zero.\n',
  })

export type Jsonwrap2ItemsCount = z.infer<typeof Jsonwrap2ItemsCountSchema>

export const Jsonwrap2AlertsCountSchema = z
  .object({
    nm: z
      .string()
      .meta({
        description:
          'The name of the alert. Can be absent when the counters refer to more than one alert instances.',
      })
      .exactOptional(),
    cl: z
      .int()
      .meta({ description: 'The number of CLEAR alerts. If absent, it is zero.' })
      .exactOptional(),
    wr: z
      .int()
      .meta({ description: 'The number of WARNING alerts. If absent, it is zero.' })
      .exactOptional(),
    cr: z
      .int()
      .meta({ description: 'The number of CRITICAL alerts. If absent, it is zero.' })
      .exactOptional(),
    ot: z
      .int()
      .meta({
        description:
          'The number of alerts that are not CLEAR, WARNING, CRITICAL (so, they are "other").  If absent, it is zero.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Counters about alert statuses. If this object is missing, it is assumed that all its members are zero.\n',
  })

export type Jsonwrap2AlertsCount = z.infer<typeof Jsonwrap2AlertsCountSchema>

export const Jsonwrap2StsSchema = z
  .object({
    min: z
      .number()
      .meta({ description: 'The minimum value of all metrics aggregated' })
      .exactOptional(),
    max: z
      .number()
      .meta({ description: 'The maximum value of all metrics aggregated' })
      .exactOptional(),
    avg: z
      .number()
      .meta({ description: 'The average value of all metrics aggregated' })
      .exactOptional(),
    arp: z
      .number()
      .meta({ description: 'The average anomaly rate of all metrics aggregated' })
      .exactOptional(),
    con: z
      .number()
      .meta({ description: 'The contribution percentage of all the metrics aggregated' })
      .exactOptional(),
  })
  .meta({ description: 'Statistical values\n' })

export type Jsonwrap2Sts = z.infer<typeof Jsonwrap2StsSchema>

export const Jsonwrap2StsRawSchema = z
  .object({
    min: z
      .number()
      .meta({ description: 'The minimum value of all metrics aggregated' })
      .exactOptional(),
    max: z
      .number()
      .meta({ description: 'The maximum value of all metrics aggregated' })
      .exactOptional(),
    sum: z
      .number()
      .meta({ description: 'The sum value of all metrics aggregated' })
      .exactOptional(),
    ars: z
      .number()
      .meta({ description: 'The sum anomaly rate of all metrics aggregated' })
      .exactOptional(),
    vol: z
      .number()
      .meta({ description: 'The volume of all the metrics aggregated' })
      .exactOptional(),
    cnt: z.int().meta({ description: 'The count of all metrics aggregated' }).exactOptional(),
  })
  .meta({ description: 'Statistical values when `raw` option is given.\n' })

export type Jsonwrap2StsRaw = z.infer<typeof Jsonwrap2StsRawSchema>

export const NodeWithDataStatisticsSchema = z.intersection(
  NodeBasicSchema,
  z
    .object({
      is: Jsonwrap2ItemsCountSchema.exactOptional(),
      ds: Jsonwrap2ItemsCountSchema.exactOptional(),
      al: Jsonwrap2AlertsCountSchema.exactOptional(),
      sts: z.xor([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]).exactOptional(),
    })
    .meta({
      description:
        '`is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
    }),
)

export type NodeWithDataStatistics = z.infer<typeof NodeWithDataStatisticsSchema>

export const DataJson2Schema = z.object({
  labels: z
    .array(z.string())
    .meta({ description: 'The IDs of the dimensions returned. The first is always `time`.\n' })
    .exactOptional(),
  point: z
    .object({
      value: z
        .int()
        .meta({ description: 'The index of the value in each point.\n' })
        .exactOptional(),
      arp: z
        .int()
        .meta({ description: 'The index of the anomaly rate in each point.\n' })
        .exactOptional(),
      pa: z
        .int()
        .meta({
          description:
            'The index of the point annotations in each point.\nThis is a bitmap. `EMPTY = 1`, `RESET = 2`, `PARTIAL = 4`.\n`EMPTY` means the point has no value.\n`RESET` means that at least one metric aggregated experienced an overflow (a counter that wrapped).\n`PARTIAL` means that this point should have more metrics aggregated into it, but not all metrics had data.\n',
        })
        .exactOptional(),
      count: z
        .int()
        .meta({
          description:
            'The number of metrics aggregated into this point.\nThis exists only when the option `raw` is given to the query and the final aggregation point is NOT `percentage`.\n',
        })
        .exactOptional(),
      hidden: z
        .any()
        .meta({
          description:
            'The sum of the non-selected dimensions aggregated for this group item point.\nThis exists only when the option `raw` is given to the query and the final aggregation method is `percentage`.\n',
        })
        .exactOptional(),
    })
    .meta({ description: 'The format of each point returned.\n' })
    .exactOptional(),
  data: z.array(z.union([z.int(), z.array(z.number())])).exactOptional(),
})

export type DataJson2 = z.infer<typeof DataJson2Schema>

export const DataJsonSchema = z
  .object({
    labels: z
      .array(z.string())
      .meta({ description: 'The dimensions retrieved from the chart.' })
      .exactOptional(),
    data: z
      .array(z.number())
      .meta({
        description:
          'The data requested, one element per sample with each element containing the values of the dimensions described in the labels value.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'Data response in `json` format.' })

export type DataJson = z.infer<typeof DataJsonSchema>

export const DataDatatableSchema = z
  .object({
    cols: z
      .array(
        z.object({
          id: z.any().meta({ description: 'Always empty - for future use.' }),
          label: z.any().meta({ description: 'The dimension returned from the chart.' }),
          pattern: z.any().meta({ description: 'Always empty - for future use.' }),
          type: z.any().meta({ description: 'The type of data in the column / chart-dimension.' }),
          p: z
            .any()
            .meta({ description: 'Contains any annotations for the column.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    rows: z
      .array(
        z.object({
          c: z
            .array(
              z.object({
                v: z
                  .any()
                  .meta({
                    description:
                      'Each value in the row is represented by an object named `c` with five v fields: data, null, null, 0, the value. This format is fixed by the Google Charts API."\n',
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Data response in datatable / datasource formats (suitable for Google Charts).\n',
  })

export type DataDatatable = z.infer<typeof DataDatatableSchema>

export const DataCsvjsonarraySchema = z
  .array(z.array(z.any()))
  .meta({
    description:
      'The first inner array contains strings showing the labels of each column, each subsequent array contains the values for each point in time.\n',
  })

export type DataCsvjsonarray = z.infer<typeof DataCsvjsonarraySchema>

export const DataArraySchema = z
  .array(z.number())
  .meta({ description: 'Data response in `array` format.' })

export type DataArray = z.infer<typeof DataArraySchema>

export const DataTxtSchema = z
  .string()
  .meta({
    description:
      'Data response in `csv`, `tsv`, `tsv-excel`, `ssv`, `ssv-comma`, `markdown`, `html` formats.\n',
  })

export type DataTxt = z.infer<typeof DataTxtSchema>

export const DataJsonFormats1Schema = z
  .xor([
    DataJsonSchema,
    DataDatatableSchema,
    DataCsvjsonarraySchema,
    DataArraySchema,
    DataTxtSchema,
  ])
  .meta({
    description:
      'Depending on the `format` given to a data query, any of the following may be returned.\n',
  })

export type DataJsonFormats1 = z.infer<typeof DataJsonFormats1Schema>

export const DataJsonFormats2Schema = z
  .xor([DataJson2Schema, DataJsonFormats1Schema])
  .meta({
    description:
      'Depending on the `format` given to a data query, any of the following may be returned.\n',
  })

export type DataJsonFormats2 = z.infer<typeof DataJsonFormats2Schema>

export const Jsonwrap2Schema = z
  .object({
    api: ApiSchema.exactOptional(),
    agents: AgentsSchema.exactOptional(),
    versions: VersionsSchema.exactOptional(),
    summary: z
      .object({
        nodes: z.array(NodeWithDataStatisticsSchema).exactOptional(),
        contexts: z
          .array(
            z
              .object({
                id: z.string().meta({ description: 'the context id.' }).exactOptional(),
                is: Jsonwrap2ItemsCountSchema.exactOptional(),
                ds: Jsonwrap2ItemsCountSchema.exactOptional(),
                al: Jsonwrap2AlertsCountSchema.exactOptional(),
                sts: z.xor([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]).exactOptional(),
              })
              .meta({
                description:
                  'An object describing a unique context. `is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
              }),
          )
          .exactOptional(),
        instances: z
          .array(
            z
              .object({
                id: z.string().meta({ description: 'the id of the instance.' }).exactOptional(),
                nm: z
                  .string()
                  .meta({
                    description:
                      'the name of the instance (may be absent when it is the same with the id)',
                  })
                  .exactOptional(),
                ni: z
                  .any()
                  .meta({
                    description:
                      'the node index id this instance belongs to. The UI uses this to compone the fully qualified name of the instance, using the node hostname to present it to users and its machine guid to add it to filters.',
                  })
                  .exactOptional(),
                ds: Jsonwrap2ItemsCountSchema.exactOptional(),
                al: Jsonwrap2AlertsCountSchema.exactOptional(),
                sts: z.xor([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]).exactOptional(),
              })
              .meta({
                description:
                  'An object describing an instance. `ds` stands for dimensions, `al` for alerts, `sts` for statistics.\n',
              }),
          )
          .exactOptional(),
        dimensions: z
          .array(
            z
              .object({
                id: z.string().meta({ description: 'the id of the dimension.' }).exactOptional(),
                nm: z
                  .string()
                  .meta({
                    description:
                      'the name of the dimension (may be absent when it is the same with the id)',
                  })
                  .exactOptional(),
                ds: Jsonwrap2ItemsCountSchema.exactOptional(),
                sts: z.xor([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]).exactOptional(),
              })
              .meta({
                description:
                  'An object describing a unique dimension. `ds` stands for `dimensions`, `sts` for statistics.\n',
              }),
          )
          .exactOptional(),
        labels: z
          .array(
            z
              .object({
                id: z.string().meta({ description: 'the key of the label.' }).exactOptional(),
                ds: Jsonwrap2ItemsCountSchema.exactOptional(),
                sts: z.xor([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]).exactOptional(),
                vl: z
                  .array(
                    z.object({
                      id: z.string().meta({ description: 'The value string' }).exactOptional(),
                      ds: Jsonwrap2ItemsCountSchema.exactOptional(),
                      sts: z.xor([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]).exactOptional(),
                    }),
                  )
                  .meta({ description: 'An array of values for this key.\n' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'An object describing a label key. `ds` stands for `dimensions`, `sts` for statistics.\n',
              }),
          )
          .exactOptional(),
        alerts: z
          .array(Jsonwrap2AlertsCountSchema)
          .meta({
            description:
              'An array of all the unique alerts running, grouped by alert name (`nm` is available here)\n',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Summarized information about nodes, contexts, instances, labels, alerts, and dimensions. The items returned are determined by the scope of the query only, however the statistical data in them are influenced by the filters of the query. Using this information the dashboard allows users to slice and dice the data by filtering and grouping.\n',
      })
      .exactOptional(),
    totals: z
      .object({
        nodes: Jsonwrap2ItemsCountSchema.exactOptional(),
        contexts: Jsonwrap2ItemsCountSchema.exactOptional(),
        instances: Jsonwrap2ItemsCountSchema.exactOptional(),
        dimensions: Jsonwrap2ItemsCountSchema.exactOptional(),
        label_keys: Jsonwrap2ItemsCountSchema.exactOptional(),
        label_key_values: Jsonwrap2ItemsCountSchema.exactOptional(),
      })
      .exactOptional(),
    functions: z.array(z.string()).exactOptional(),
    db: z
      .object({
        tiers: z
          .int()
          .meta({ description: 'The number of tiers this server is using.\n' })
          .exactOptional(),
        update_every: z
          .int()
          .meta({
            description:
              'The minimum update every, in seconds, for all tiers and all metrics aggregated into this query.\n',
          })
          .exactOptional(),
        first_entry: z
          .int()
          .meta({
            description:
              'The minimum unix epoch timestamp of the retention across all tiers for all metrics aggregated into this query.\n',
          })
          .exactOptional(),
        last_entry: z
          .int()
          .meta({
            description:
              'The maximum unix epoch timestamp of the retention across all tier for all metrics aggregated into this query.\n',
          })
          .exactOptional(),
        per_tier: z
          .array(
            z.object({
              tier: z
                .int()
                .meta({ description: 'The tier number of this tier, starting at 0.\n' })
                .exactOptional(),
              queries: z
                .int()
                .meta({
                  description:
                    'The number of queries executed on this tier. Usually one query per metric is made, but the query may cross multiple tier, in which case more than one query per metric is made.\n',
                })
                .exactOptional(),
              points: z
                .int()
                .meta({ description: 'The number of points read from this tier.\n' })
                .exactOptional(),
              update_every: z
                .int()
                .meta({
                  description: 'The minimum resolution of all metrics queried on this tier.\n',
                })
                .exactOptional(),
              first_entry: z
                .int()
                .meta({
                  description:
                    "The minimum unix epoch timestamp available across all metrics that used this tier. This reflects the oldest timestamp of the tier's retention.\n",
                })
                .exactOptional(),
              last_entry: z
                .any()
                .meta({
                  description:
                    "The maximum unix epoch timestamp available across all metrics that used this tier. This reflects the newest timestamp of the tier's retention.\n",
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'An array with information for each of the tiers available, related to this query.\n',
          })
          .exactOptional(),
        units: z
          .xor([z.string(), z.array(z.string())])
          .meta({ description: 'The units of the database data\n' })
          .exactOptional(),
        dimensions: z
          .object({
            ids: z
              .array(z.string())
              .meta({
                description:
                  'An array with the dimension ids that uniquely identify the dimensions for this query. It is the same with `view.dimensions.ids`.\n',
              })
              .exactOptional(),
            units: z
              .array(z.string())
              .meta({
                description:
                  'An array with the units each dimension has in the database (independent of group-by aggregation that may override the units).\n',
              })
              .exactOptional(),
            sts: z
              .xor([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])
              .meta({
                description:
                  'Statistics about the data collection points used for each dimension.\n',
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    view: z
      .object({
        title: z
          .string()
          .meta({ description: 'The title the chart should have.\n' })
          .exactOptional(),
        format: z
          .string()
          .meta({
            description:
              'The format the `result` top level member has. Available on when `debug` flag is set.\n',
          })
          .exactOptional(),
        options: z
          .array(z.string())
          .meta({
            description:
              'An array presenting all the options given to the query. Available on when `debug` flag is set.\n',
          })
          .exactOptional(),
        time_group: z
          .string()
          .meta({
            description:
              'The same as the parameter `time_group`. Available on when `debug` flag is set.\n',
          })
          .exactOptional(),
        after: z
          .int()
          .meta({
            description: 'The oldest unix epoch timestamp of the data returned in the `result`.\n',
          })
          .exactOptional(),
        before: z
          .int()
          .meta({
            description: 'The newest unix epoch timestamp of the data returned in the `result`.\n',
          })
          .exactOptional(),
        cardinality: z
          .object({
            folded: z
              .int()
              .meta({
                description: 'The number of dimensions folded into the `remaining` aggregate.',
              }),
            cut: z
              .number()
              .meta({
                description: 'The largest folded absolute sum contribution - the ranking cut.',
              }),
          })
          .meta({
            description:
              "Present only when the query's `cardinality_limit` (or `limit`) folded dimensions into the `remaining` aggregate.\nAggregators merging limited responses from many agents use `cut` to prove whether their merged top-N is exact: a dimension this agent did not return contributes at most `cut`, so when the N-th ranked merged candidate exceeds the sum of all agents' cuts, no hidden dimension can outrank it.\n",
          })
          .exactOptional(),
        partial_data_trimming: z
          .object({
            max_update_every: z
              .int()
              .meta({
                description:
                  'The live-tail trimming budget in seconds, computed as two times the maximum `update_every` for all metrics aggregated into the query.\nTrimming is by default enabled at `view.before - max_update_every`, but only when `view.before >= now - max_update_every`.\n',
              })
              .exactOptional(),
            expected_after: z
              .int()
              .meta({
                description:
                  'The timestamp at which trimming can be enabled.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
              })
              .exactOptional(),
            trimmed_after: z
              .int()
              .meta({
                description:
                  'The timestamp at which trimming has been applied.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Information related to trimming of the last few points of the `result`, that was required to remove (increasing) partial data.\nFinal trimming is disabled when the `raw` option is given to the query, but this metadata is still available for raw responses.\nThis object is available when the `debug` or `raw` flag is set.\n',
          })
          .exactOptional(),
        points: z
          .int()
          .meta({
            description: 'The number of points in `result`. Available only when `raw` is given.\n',
          })
          .exactOptional(),
        units: z
          .xor([z.string(), z.array(z.string())])
          .meta({ description: 'The units of the query.\n' })
          .exactOptional(),
        chart_type: z
          .enum(['line', 'area', 'stacked'])
          .meta({ description: 'The default chart type of the query.\n' })
          .exactOptional(),
        dimensions: z
          .object({
            grouped_by: z
              .array(
                z.enum([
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
              )
              .meta({ description: 'An array with the order of the groupings performed.\n' })
              .exactOptional(),
            ids: z
              .array(z.string())
              .meta({
                description:
                  'An array with the dimension ids that uniquely identify the dimensions for this query.\n',
              })
              .exactOptional(),
            names: z
              .array(z.string())
              .meta({
                description:
                  'An array with the dimension names to be presented to users. Names may be overlapping, but IDs are not.\n',
              })
              .exactOptional(),
            priorities: z
              .array(z.int())
              .meta({
                description:
                  'An array with the relative priorities of the dimensions.\nNumbers may not be sequential or unique. The application is expected to order by this and then by name.\n',
              })
              .exactOptional(),
            aggregated: z
              .array(z.int())
              .meta({
                description:
                  'An array with the number of source metrics aggregated into each dimension.\n',
              })
              .exactOptional(),
            units: z
              .array(z.string())
              .meta({ description: 'An array with the units each dimension has.\n' })
              .exactOptional(),
            sts: z
              .xor([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema])
              .meta({ description: 'Statistics about the view points for each dimension.\n' })
              .exactOptional(),
            labels: z
              .object({
                label_key1: z
                  .array(
                    z
                      .array(z.string())
                      .meta({
                        description:
                          'An array having one entry for each of the values this label key has for the given dimension.\n',
                      }),
                  )
                  .meta({
                    description:
                      'An array having one entry for each of the dimensions of the query.\n',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'The labels associated with each dimension in the query.\nThis object is only available when the `group-by-labels` option is given to the query.\n',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Detailed information about the chart dimensions included in the `result`.\n',
          })
          .exactOptional(),
        min: z
          .number()
          .meta({ description: 'The minimum value of all points included in the `result`.\n' })
          .exactOptional(),
        max: z
          .number()
          .meta({ description: 'The maximum value of all points included in the `result`.\n' })
          .exactOptional(),
      })
      .exactOptional(),
    result: DataJsonFormats2Schema.exactOptional(),
    timings: z.object({}).exactOptional(),
  })
  .meta({ description: 'Data response with `format=json2`\n' })

export type Jsonwrap2 = z.infer<typeof Jsonwrap2Schema>

export const NodeFullSchema = z.intersection(
  NodeBasicSchema,
  z.object({
    version: z
      .string()
      .meta({ description: 'The version of the Netdata Agent the node runs.' })
      .exactOptional(),
    hops: z
      .int()
      .meta({
        description:
          'How many hops away from the origin node, the queried one is. 0 means the Agent itself is the origin node.',
      })
      .exactOptional(),
    state: z
      .enum(['reachable', 'stale', 'offline'])
      .meta({ description: 'The current state of the node on this Agent.' })
      .exactOptional(),
  }),
)

export type NodeFull = z.infer<typeof NodeFullSchema>

export const Context2BasicSchema = z.object({
  family: z.string().exactOptional(),
  priority: z.int().exactOptional(),
  first_entry: z.int().exactOptional(),
  last_entry: z.int().exactOptional(),
  live: z.boolean().exactOptional(),
})

export type Context2Basic = z.infer<typeof Context2BasicSchema>

export const Contexts2Schema = z
  .object({
    api: ApiSchema.exactOptional(),
    agents: AgentsSchema.exactOptional(),
    versions: VersionsSchema.exactOptional(),
    contexts: z.record(z.string(), Context2BasicSchema).exactOptional(),
  })
  .meta({
    description:
      '`/api/v2/contexts` and `/api/v2/q` response about multi-node contexts hosted by a Netdata Agent.\n',
  })

export type Contexts2 = z.infer<typeof Contexts2Schema>

export const Jsonwrap1Schema = z
  .object({
    api: z.number().meta({ description: 'The API version this conforms to.' }).exactOptional(),
    id: z.string().meta({ description: 'The unique id of the chart.' }).exactOptional(),
    name: z.string().meta({ description: 'The name of the chart.' }).exactOptional(),
    update_every: z
      .number()
      .meta({
        description:
          'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database (independently of the current view).',
      })
      .exactOptional(),
    view_update_every: z
      .number()
      .meta({
        description:
          'The current view appropriate update frequency of this chart, in seconds. There is no point to request chart refreshes, using the same settings, more frequently than this.',
      })
      .exactOptional(),
    first_entry: z
      .number()
      .meta({
        description:
          'The UNIX timestamp of the first entry (the oldest) in the round robin database (independently of the current view).',
      })
      .exactOptional(),
    last_entry: z
      .number()
      .meta({
        description:
          'The UNIX timestamp of the latest entry in the round robin database (independently of the current view).',
      })
      .exactOptional(),
    after: z
      .number()
      .meta({
        description:
          'The UNIX timestamp of the first entry (the oldest) returned in this response.',
      })
      .exactOptional(),
    before: z
      .number()
      .meta({ description: 'The UNIX timestamp of the latest entry returned in this response.' })
      .exactOptional(),
    min: z
      .number()
      .meta({
        description:
          'The minimum value returned in the current view. This can be used to size the y-series of the chart.',
      })
      .exactOptional(),
    max: z
      .number()
      .meta({
        description:
          'The maximum value returned in the current view. This can be used to size the y-series of the chart.',
      })
      .exactOptional(),
    dimension_names: z
      .array(z.string())
      .meta({ description: 'The dimension names of the chart as returned in the current view.' })
      .exactOptional(),
    dimension_ids: z
      .array(z.string())
      .meta({ description: 'The dimension IDs of the chart as returned in the current view.' })
      .exactOptional(),
    latest_values: z
      .array(z.string())
      .meta({
        description:
          'The latest values collected for the chart (independently of the current view).',
      })
      .exactOptional(),
    view_latest_values: z
      .array(z.string())
      .meta({ description: 'The latest values returned with this response.' })
      .exactOptional(),
    dimensions: z
      .number()
      .meta({ description: 'The number of dimensions returned.' })
      .exactOptional(),
    points: z
      .number()
      .meta({ description: 'The number of rows / points returned.' })
      .exactOptional(),
    format: z.string().meta({ description: 'The format of the result returned.' }).exactOptional(),
    chart_variables: z.record(z.string(), ChartVariablesSchema).exactOptional(),
    result: DataJsonFormats1Schema.exactOptional(),
  })
  .meta({
    description:
      'Response will contain the appropriate subtype, e.g. data_json depending on the requested format.',
  })

export type Jsonwrap1 = z.infer<typeof Jsonwrap1Schema>

export const AlarmsSchema = z.object({
  hostname: z.string().exactOptional(),
  latest_alarm_log_unique_id: z.int32().exactOptional(),
  status: z.boolean().exactOptional(),
  now: z.int32().exactOptional(),
  alarms: z
    .object({
      'chart-name.alarm-name': z
        .object({
          id: z.int32().exactOptional(),
          name: z.string().meta({ description: 'Full alarm name.' }).exactOptional(),
          chart: z.string().exactOptional(),
          family: z.string().exactOptional(),
          active: z
            .boolean()
            .meta({
              description: 'Will be false only if the alarm is disabled in the configuration.',
            })
            .exactOptional(),
          disabled: z
            .boolean()
            .meta({
              description:
                'Whether the health check for this alarm has been disabled via a health command API DISABLE command.',
            })
            .exactOptional(),
          silenced: z
            .boolean()
            .meta({
              description:
                'Whether notifications for this alarm have been silenced via a health command API SILENCE command.',
            })
            .exactOptional(),
          exec: z.string().exactOptional(),
          recipient: z.string().exactOptional(),
          source: z.string().exactOptional(),
          units: z.string().exactOptional(),
          info: z.string().exactOptional(),
          status: z.string().exactOptional(),
          last_status_change: z.int32().exactOptional(),
          last_updated: z.int32().exactOptional(),
          next_update: z.int32().exactOptional(),
          update_every: z.int32().exactOptional(),
          delay_up_duration: z.int32().exactOptional(),
          delay_down_duration: z.int32().exactOptional(),
          delay_max_duration: z.int32().exactOptional(),
          delay_multiplier: z.int32().exactOptional(),
          delay: z.int32().exactOptional(),
          delay_up_to_timestamp: z.int32().exactOptional(),
          value_string: z.string().exactOptional(),
          no_clear_notification: z.boolean().exactOptional(),
          lookup_dimensions: z.string().exactOptional(),
          db_after: z.int32().exactOptional(),
          db_before: z.int32().exactOptional(),
          lookup_method: z.string().exactOptional(),
          lookup_after: z.int32().exactOptional(),
          lookup_before: z.int32().exactOptional(),
          lookup_options: z.string().exactOptional(),
          calc: z.string().exactOptional(),
          calc_parsed: z.string().exactOptional(),
          warn: z.string().exactOptional(),
          warn_parsed: z.string().exactOptional(),
          crit: z.string().exactOptional(),
          crit_parsed: z.string().exactOptional(),
          warn_repeat_every: z.int32().exactOptional(),
          crit_repeat_every: z.int32().exactOptional(),
          green: z.string().exactOptional(),
          red: z.string().exactOptional(),
          value: z.number().exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Alarms = z.infer<typeof AlarmsSchema>

export const AlarmLogEntrySchema = z.object({
  hostname: z.string().exactOptional(),
  unique_id: z.int32().exactOptional(),
  alarm_id: z.int32().exactOptional(),
  alarm_event_id: z.int32().exactOptional(),
  name: z.string().exactOptional(),
  chart: z.string().exactOptional(),
  family: z.string().exactOptional(),
  processed: z.boolean().exactOptional(),
  updated: z.boolean().exactOptional(),
  exec_run: z.int32().exactOptional(),
  exec_failed: z.boolean().exactOptional(),
  exec: z.string().exactOptional(),
  recipient: z.string().exactOptional(),
  exec_code: z.int32().exactOptional(),
  source: z.string().exactOptional(),
  units: z.string().exactOptional(),
  when: z.int32().exactOptional(),
  duration: z.int32().exactOptional(),
  non_clear_duration: z.int32().exactOptional(),
  status: z.string().exactOptional(),
  old_status: z.string().exactOptional(),
  delay: z.int32().exactOptional(),
  delay_up_to_timestamp: z.int32().exactOptional(),
  updated_by_id: z.int32().exactOptional(),
  updates_id: z.int32().exactOptional(),
  value_string: z.string().exactOptional(),
  old_value_string: z.string().exactOptional(),
  silenced: z.string().exactOptional(),
  info: z.string().exactOptional(),
  value: z.number().nullable().exactOptional(),
  old_value: z.number().nullable().exactOptional(),
})

export type AlarmLogEntry = z.infer<typeof AlarmLogEntrySchema>

export const AlarmsValuesSchema = z.object({
  hostname: z.string().exactOptional(),
  alarms: z
    .record(
      z.string(),
      z.object({
        id: z.int().exactOptional(),
        value: z.int().exactOptional(),
        last_updated: z.int32().exactOptional(),
        status: z
          .enum([
            'REMOVED',
            'UNDEFINED',
            'UNINITIALIZED',
            'CLEAR',
            'RAISED',
            'WARNING',
            'CRITICAL',
            'UNKNOWN',
          ])
          .exactOptional(),
      }),
    )
    .meta({ description: 'HashMap with keys being alarm names' })
    .exactOptional(),
})

export type AlarmsValues = z.infer<typeof AlarmsValuesSchema>

export const AclkStateSchema = z.object({
  'aclk-available': z
    .string()
    .meta({
      description:
        'Describes whether this Agent is capable of connection to the Cloud. False means Agent has been built without ACLK component either on purpose (user choice) or due to missing dependency.\n',
    })
    .exactOptional(),
  'aclk-version': z
    .int()
    .meta({ description: 'Describes which ACLK version is currently used.' })
    .exactOptional(),
  'protocols-supported': z
    .array(z.string())
    .meta({ description: 'List of supported protocols for communication with Cloud.' })
    .exactOptional(),
  'Agent-claimed': z
    .boolean()
    .meta({
      description:
        "Informs whether this Agent has been added to a space in the cloud (User has to perform claiming). If false (user didn't perform claiming) Agent will never attempt any cloud connection.",
    })
    .exactOptional(),
  claimed_id: z
    .uuid()
    .meta({ description: 'Unique ID this Agent uses to identify when connecting to cloud' })
    .exactOptional(),
  online: z
    .boolean()
    .meta({
      description:
        'Informs if this Agent was connected to the cloud at the time this request has been processed.',
    })
    .exactOptional(),
  'used-cloud-protocol': z
    .enum(['Old', 'New'])
    .meta({ description: 'Informs which protocol is used to communicate with cloud' })
    .exactOptional(),
})

export type AclkState = z.infer<typeof AclkStateSchema>

export const WeightsResultLimitSchema = z
  .object({
    limit: z.int().min(1).meta({ description: 'requested cap after alias precedence' }),
    total: z
      .int()
      .min(0)
      .meta({ description: 'eligible dimensions or complete groups before limiting' }),
    returned: z
      .int()
      .min(0)
      .meta({ description: 'retained dimensions or groups, excluding parent rows' }),
    unit: z.enum(['dimensions', 'groups']),
    truncated: z
      .boolean()
      .meta({ description: 'true exactly when total is greater than returned' }),
    summary_scope: z
      .literal('all')
      .meta({
        description:
          'retained parent summaries cover all contributing metrics, including omitted children',
      }),
  })
  .meta({
    description:
      'Present only for a positive weights result cap. Parent summaries and analyzed counts cover the complete query.',
  })

export type WeightsResultLimit = z.infer<typeof WeightsResultLimitSchema>

export const MetricCorrelationsSchema = z.object({
  result_limit: WeightsResultLimitSchema.exactOptional(),
  after: z.int().meta({ description: 'the start time of the highlighted window' }).exactOptional(),
  before: z.int().meta({ description: 'the end time of the highlighted window' }).exactOptional(),
  duration: z.int().meta({ description: 'the duration of the highlighted window' }).exactOptional(),
  points: z.int().meta({ description: 'the points of the highlighted window' }).exactOptional(),
  baseline_after: z
    .int()
    .meta({ description: 'the start time of the baseline window' })
    .exactOptional(),
  baseline_before: z
    .int()
    .meta({ description: 'the end time of the baseline window' })
    .exactOptional(),
  baseline_duration: z
    .int()
    .meta({ description: 'the duration of the baseline window' })
    .exactOptional(),
  baseline_points: z
    .int()
    .meta({ description: 'the points of the baseline window' })
    .exactOptional(),
  group: z.string().meta({ description: 'the grouping method across time' }).exactOptional(),
  method: z.string().meta({ description: 'the correlation method used' }).exactOptional(),
  options: z
    .string()
    .meta({ description: 'a comma separated list of the query options set' })
    .exactOptional(),
  correlated_dimensions: z
    .any()
    .meta({ description: 'the number of contributing dimensions before result limiting' })
    .exactOptional(),
  total_dimensions_count: z
    .int()
    .meta({ description: 'the total number of dimensions evaluated' })
    .exactOptional(),
  statistics: z
    .object({
      query_time_ms: z.number().exactOptional(),
      db_queries: z.int().exactOptional(),
      db_points_read: z.int().exactOptional(),
      query_result_points: z.int().exactOptional(),
      binary_searches: z.int().exactOptional(),
    })
    .exactOptional(),
  correlated_charts: z
    .object({
      'chart-id1': z
        .object({
          context: z.string().exactOptional(),
          dimensions: z
            .object({
              'dimension1-name': z.number().exactOptional(),
              'dimension2-name': z.number().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      'chart-id2': z
        .object({
          context: z.string().exactOptional(),
          dimensions: z
            .object({
              'dimension1-name': z.number().exactOptional(),
              'dimension2-name': z.number().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .meta({ description: 'An object containing chart objects with their metrics correlations.' })
    .exactOptional(),
})

export type MetricCorrelations = z.infer<typeof MetricCorrelationsSchema>

export const Weights2Schema = z.object({
  result_limit: WeightsResultLimitSchema.exactOptional(),
  correlated_dimensions: z
    .int()
    .meta({
      description:
        'the number of contributing physical dimensions before result limiting or grouping',
    })
    .exactOptional(),
  total_dimensions_count: z
    .int()
    .meta({ description: 'the total number of dimensions evaluated before result limiting' })
    .exactOptional(),
})

export type Weights2 = z.infer<typeof Weights2Schema>

export const WeightedDimensionSchema = z.number()

export type WeightedDimension = z.infer<typeof WeightedDimensionSchema>

export const WeightedChartSchema = z.object({
  weight: z.number().meta({ description: 'The average weight of the context.' }).exactOptional(),
  dimensions: z
    .record(z.string(), WeightedDimensionSchema)
    .meta({ description: 'A dictionary of weighted dimensions.' })
    .exactOptional(),
})

export type WeightedChart = z.infer<typeof WeightedChartSchema>

export const WeightedContextSchema = z.object({
  weight: z.number().meta({ description: 'The average weight of the context.' }).exactOptional(),
  charts: z
    .record(z.string(), WeightedChartSchema)
    .meta({ description: 'A dictionary of weighted chart objects.' })
    .exactOptional(),
})

export type WeightedContext = z.infer<typeof WeightedContextSchema>

export const WeightsSchema = z.object({
  result_limit: WeightsResultLimitSchema.exactOptional(),
  after: z.int().meta({ description: 'the start time of the highlighted window' }).exactOptional(),
  before: z.int().meta({ description: 'the end time of the highlighted window' }).exactOptional(),
  duration: z.int().meta({ description: 'the duration of the highlighted window' }).exactOptional(),
  points: z.int().meta({ description: 'the points of the highlighted window' }).exactOptional(),
  baseline_after: z
    .int()
    .meta({ description: 'the start time of the baseline window' })
    .exactOptional(),
  baseline_before: z
    .int()
    .meta({ description: 'the end time of the baseline window' })
    .exactOptional(),
  baseline_duration: z
    .int()
    .meta({ description: 'the duration of the baseline window' })
    .exactOptional(),
  baseline_points: z
    .int()
    .meta({ description: 'the points of the baseline window' })
    .exactOptional(),
  group: z.string().meta({ description: 'the grouping method across time' }).exactOptional(),
  method: z.string().meta({ description: 'the correlation method used' }).exactOptional(),
  options: z
    .string()
    .meta({ description: 'a comma separated list of the query options set' })
    .exactOptional(),
  correlated_dimensions: z
    .any()
    .meta({ description: 'the number of contributing dimensions before result limiting' })
    .exactOptional(),
  total_dimensions_count: z
    .int()
    .meta({ description: 'the total number of dimensions evaluated' })
    .exactOptional(),
  statistics: z
    .object({
      query_time_ms: z.number().exactOptional(),
      db_queries: z.int().exactOptional(),
      db_points_read: z.int().exactOptional(),
      query_result_points: z.int().exactOptional(),
      binary_searches: z.int().exactOptional(),
    })
    .exactOptional(),
  contexts: z
    .record(z.string(), WeightedContextSchema)
    .meta({ description: 'A dictionary of weighted context objects.' })
    .exactOptional(),
})

export type Weights = z.infer<typeof WeightsSchema>

export const ConfigSchemaSchema = z.object({
  jsonSchema: z
    .object({})
    .meta({
      description: 'Standard JSON Schema object describing the schema of each configurable entity.',
    })
    .exactOptional(),
  uiSchema: z
    .object({})
    .meta({
      description:
        'Schema for react-json-schema-form to drive the UI. Provides additional UI-specific configuration.',
    })
    .exactOptional(),
})

export type ConfigSchema = z.infer<typeof ConfigSchemaSchema>

export const ConfigEntitySchema = z.object({
  type: z
    .string()
    .meta({
      description:
        "Can be 'single' for entities appearing once, 'template' for entities supporting multiple instances, or 'job' for jobs belonging to a template.",
    })
    .exactOptional(),
  status: z
    .string()
    .meta({
      description:
        "The current status of the entity. Values include 'accepted', 'running', 'failed', 'disabled', 'incomplete', or 'orphan'.",
    })
    .exactOptional(),
  cmds: z
    .array(z.string())
    .meta({ description: 'An array of the possible actions supported by this entity.' })
    .exactOptional(),
  source_type: z
    .string()
    .meta({
      description:
        "The source type of the configuration (e.g., 'internal', 'stock', 'user', 'discovered', 'dyncfg').",
    })
    .exactOptional(),
  source: z
    .string()
    .meta({
      description:
        'Additional information about the source, formatted as comma-separated name-value pairs.',
    })
    .exactOptional(),
  sync: z
    .boolean()
    .meta({
      description: 'Indicates if this is an internal module (true) or an external plugin (false).',
    })
    .exactOptional(),
  user_disabled: z
    .boolean()
    .meta({ description: 'True if the entity is disabled by the user.' })
    .exactOptional(),
  restart_required: z
    .boolean()
    .meta({ description: 'True if the entity requires a restart after addition or update.' })
    .exactOptional(),
  plugin_rejected: z
    .boolean()
    .meta({
      description: 'True if a previously saved configuration failed to apply after a restart.',
    })
    .exactOptional(),
  payload: z
    .object({ available: z.boolean().exactOptional() })
    .meta({
      description:
        "Object containing at least an 'available' boolean indicating if there's a saved configuration for this entity.",
    })
    .exactOptional(),
  saves: z
    .int()
    .meta({
      description:
        'The number of times this configuration has been saved to disk by the dynamic configuration manager.',
    })
    .exactOptional(),
  created_ut: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The timestamp in microseconds when this dynamic configuration was first created.',
    })
    .exactOptional(),
  modified_ut: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'The timestamp in microseconds when this dynamic configuration was last modified.',
    })
    .exactOptional(),
  template: z
    .string()
    .meta({ description: "Shows the template the job belongs to, applicable when type is 'job'." })
    .exactOptional(),
})

export type ConfigEntity = z.infer<typeof ConfigEntitySchema>

export const ConfigAttentionSchema = z.object({
  degraded: z.boolean().exactOptional(),
  restart_required: z.int().exactOptional(),
  plugin_rejected: z.int().exactOptional(),
  status_failed: z.int().exactOptional(),
  status_incomplete: z.int().exactOptional(),
})

export type ConfigAttention = z.infer<typeof ConfigAttentionSchema>

export const ConfigTreeSchema = z.object({
  version: z
    .int()
    .meta({ description: 'The version of dynamic configuration supported by the Netdata Agent.' })
    .exactOptional(),
  tree: z
    .record(z.string(), z.record(z.string(), ConfigEntitySchema))
    .meta({
      description:
        'A map of configuration entity paths, each containing one or more configurable entities.',
    })
    .exactOptional(),
  attention: ConfigAttentionSchema.exactOptional(),
})

export type ConfigTree = z.infer<typeof ConfigTreeSchema>

export const ConfigDefaultResponseSchema = z.object({
  status: z.int().meta({ description: 'The HTTP status code of the response.' }).exactOptional(),
  message: z
    .string()
    .meta({ description: 'A descriptive message about the response or the action taken.' })
    .exactOptional(),
  data: z
    .any()
    .meta({
      description:
        'The data payload of the response, contents vary depending on the specific request and action.',
    })
    .exactOptional(),
})

export type ConfigDefaultResponse = z.infer<typeof ConfigDefaultResponseSchema>

export const ClaimResponseSchema = z.object({
  success: z
    .boolean()
    .meta({
      description:
        'Present only for claim action responses (when key is provided).\ntrue = claiming succeeded, false = claiming failed.\nNot present in info responses (when requesting claim status without key).\n',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description:
        'Result message. Present only for claim action responses.\n- Success: "ok"\n- Failure: Reason the claim failed (e.g., "Failed: token is expired, not found, or invalid", "Failed: Netdata Cloud is unavailable")\n- HTTP 400: "invalid key" or "invalid parameters"\n',
    })
    .exactOptional(),
  cloud: z
    .object({
      id: z.int().min(0).meta({ description: 'Cloud connection ID counter.' }),
      status: z
        .enum(['available', 'offline', 'indirect', 'online', 'banned'])
        .meta({
          description:
            'Current cloud connection status of the agent.\n- available: Not claimed yet, can be claimed\n- offline: Claimed but currently disconnected\n- indirect: Connected through parent agent\n- online: Claimed and connected (cannot re-claim)\n- banned: Banned from cloud (cannot claim)\n',
        }),
      since: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix timestamp of the latest cloud connection state change.' }),
      age: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Signed difference in seconds between response generation time and `since`; may be negative after a backward system-clock adjustment.',
        }),
      url: z
        .string()
        .nullable()
        .meta({
          description:
            'Netdata Cloud URL. Emitted for every status and may be null when the active ACLK URL is unavailable.\nFor banned status, the current runtime emits this member twice from two URL sources; OpenAPI represents it as one logical property.\n',
        }),
      reason: z
        .string()
        .meta({
          description: 'Status explanation or connection error; an empty string when online.',
        }),
      claim_id: z
        .string()
        .meta({
          description:
            'Present for banned, offline, online, and indirect statuses.\nContains the canonical claim UUID when one is available; it can be empty when no claim ID is available.\n',
        })
        .exactOptional(),
      next_check: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Unix timestamp of the next connection attempt; present only for offline status when scheduled in the future.',
        })
        .exactOptional(),
      next_in: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(1n))
        .meta({
          description: 'Seconds until `next_check`; present only when `next_check` is present.',
        })
        .exactOptional(),
    })
    .meta({ description: 'Current Netdata Cloud connection state.' }),
  can_be_claimed: z
    .boolean()
    .meta({
      description:
        'Whether the agent can currently be claimed. Present in info and error responses.\ntrue for available/offline/indirect states, false for online/banned.\n',
    })
    .exactOptional(),
  key_filename: z
    .string()
    .meta({
      description:
        'Full path to the file containing the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\nNot present after a successful claim or if no verification key file has ever been published successfully.\nPlatform-specific path (Linux: /var/lib/netdata/..., Windows: C:\\...).\n',
    })
    .exactOptional(),
  cmd: z
    .string()
    .meta({
      description:
        'OS-specific command to retrieve the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n- Linux: "sudo cat /var/lib/netdata/netdata_random_session_id"\n- Docker: "docker exec netdata cat /var/lib/netdata/netdata_random_session_id"\n- Windows: "more C:\\path\\to\\netdata_random_session_id"\n',
    })
    .exactOptional(),
  help: z
    .string()
    .meta({
      description:
        'Human-readable instructions for obtaining the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n',
    })
    .exactOptional(),
  agent: z
    .object({
      mg: z.string().meta({ description: 'Machine GUID.' }).exactOptional(),
      nd: z
        .string()
        .nullable()
        .meta({ description: 'Node ID (UUID); null until the node has one.' })
        .exactOptional(),
      nm: z.string().meta({ description: 'Hostname.' }).exactOptional(),
      now: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix timestamp the response was generated.' })
        .exactOptional(),
    })
    .meta({ description: 'Identity of this agent. Present in every response.' }),
})

export type ClaimResponse = z.infer<typeof ClaimResponseSchema>

export const ScopeNodesParamsSchema = z.string().default('*')
export const ScopeContextsParamsSchema = z.string().default('*')
export const ScopeInstancesParamsSchema = z.string().default('*')
export const ScopeLabelsParamsSchema = z.string().default('*')
export const ScopeDimensionsParamsSchema = z.string().default('*')
export const FilterNodesParamsSchema = z.string().default('*')
export const FilterContextsParamsSchema = z.string().default('*')
export const FilterInstancesParamsSchema = z.string().default('*')
export const FilterLabelsParamsSchema = z.string().default('*')
export const FilterAlertsParamsSchema = z.string().default('*')
export const FilterDimensionsParamsSchema = z.string().default('*')
export const DataFormat1ParamsSchema = z
  .enum([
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
  ])
  .default('json')
export const DataFormat2ParamsSchema = z
  .enum([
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
  ])
  .default('json2')
export const DataQueryOptionsParamsSchema = z
  .preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z.enum([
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
  )
  .default(['seconds', 'jsonwrap'])
export const DataTimeGroup1ParamsSchema = z
  .enum([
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
  ])
  .default('average')
export const DataTimeGroup2ParamsSchema = z
  .enum([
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
  ])
  .default('average')
export const DataTimeGroupOptions1ParamsSchema = z.preprocess(
  (val) => (val === '' ? undefined : val),
  z.string(),
)
export const DataTimeGroupOptions2ParamsSchema = z.preprocess(
  (val) => (val === '' ? undefined : val),
  z.string(),
)
export const DataLimitParamsSchema = z.coerce.bigint().pipe(z.int64().min(1n))
export const CardinalityLimitParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64().min(1n))
  .default(10000n)
export const WeightsLimitParamsSchema = z.preprocess(
  (val) => (val === '' ? undefined : val),
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  ),
)
export const WeightsCardinalityLimitParamsSchema = z.preprocess(
  (val) => (val === '' ? undefined : val),
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  ),
)
export const ContextsQueryOptionsParamsSchema = z
  .preprocess(
    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
    z.array(
      z.enum([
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
  )
  .default([])
export const DataTimeResampling1ParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .default(0)
export const DataTimeResampling2ParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .default(0)
export const TimeoutMSParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .default(0)
export const TimeoutSecsParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .default(0)
export const BeforeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const AfterParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(-600)
export const BaselineBeforeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(0)
export const BaselineAfterParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(-600)
export const PointsParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .default(0)
export const TierParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const CallbackParamsSchema = z.string()
export const FilenameParamsSchema = z.string()
export const TqxParamsSchema = z.string()
export const ContextOptions1ParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.enum([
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
)
export const ChartParamsSchema = z.string()
export const ContextParamsSchema = z.string()
export const DimensionParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const DimensionsParamsSchema = z.preprocess(
  (val) => (val === '' ? undefined : val),
  z.string(),
)
export const ChartLabelKeyParamsSchema = z.string()
export const ChartLabelsFilterParamsSchema = z.string()
export const WeightMethodsParamsSchema = z.enum(['ks2', 'volume', 'anomaly-rate', 'value'])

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
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default([])
      .exactOptional(),
  }),
  response: z
    .object({
      api: ApiSchema.exactOptional(),
      agents: AgentsSchema.exactOptional(),
      versions: VersionsSchema.exactOptional(),
      nodes: z.array(NodeFullSchema).exactOptional(),
    })
    .meta({ description: '`/api/v2/nodes` response for all nodes hosted by a Netdata Agent.\n' }),
})

export const getApiV3NodesHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default([])
      .exactOptional(),
  }),
  response: z
    .object({
      api: ApiSchema.exactOptional(),
      agents: AgentsSchema.exactOptional(),
      versions: VersionsSchema.exactOptional(),
      nodes: z.array(NodeFullSchema).exactOptional(),
    })
    .meta({ description: '`/api/v3/nodes` response for all nodes hosted by a Netdata Agent.\n' }),
})

export const getApiV2ContextsHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default([])
      .exactOptional(),
  }),
  response: Contexts2Schema,
})

export const getApiV3ContextsHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default([])
      .exactOptional(),
  }),
  response: Contexts2Schema,
})

export const getApiV2QHandler = defineHandler({
  query: z.object({
    q: z.string(),
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default([])
      .exactOptional(),
  }),
  response: Contexts2Schema,
})

export const getApiV3QHandler = defineHandler({
  query: z.object({
    q: z.string(),
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default([])
      .exactOptional(),
  }),
  response: Contexts2Schema,
})

export const getApiV1InfoHandler = defineHandler({ response: InfoSchema })

export const getApiV1ChartsHandler = defineHandler({ response: ChartSummarySchema })

export const getApiV1ChartHandler = defineHandler({
  query: z.object({ chart: z.string().exactOptional() }),
  response: ChartSchema,
})

export const getApiV1ContextsHandler = defineHandler({
  query: z.object({
    dimensions: z.string().exactOptional(),
    chart_label_key: z.string().exactOptional(),
    chart_labels_filter: z.string().exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: ContextSummarySchema,
})

export const getApiV1ContextHandler = defineHandler({
  query: z.object({
    context: z.string().exactOptional(),
    dimensions: z.string().exactOptional(),
    chart_label_key: z.string().exactOptional(),
    chart_labels_filter: z.string().exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: ContextSchema,
})

export const getApiV3ContextHandler = defineHandler({
  query: z.object({
    context: z.string(),
    dimensions: z.string().exactOptional(),
    chart_label_key: z.string().exactOptional(),
    chart_labels_filter: z.string().exactOptional(),
    options: z.string().exactOptional(),
    after: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    before: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: ContextSchema,
})

export const getApiV1ConfigHandler = defineHandler({
  query: z.object({
    action: z
      .enum(['tree', 'schema', 'get', 'enable', 'disable', 'restart'])
      .default('tree')
      .exactOptional(),
    id: z.string().exactOptional(),
    path: z.string().default('/').exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(120)
      .exactOptional(),
  }),
  response: z.xor([ConfigDefaultResponseSchema, ConfigTreeSchema, ConfigSchemaSchema]),
})

export const postApiV1ConfigHandler = defineHandler({
  query: z.object({
    action: z.enum(['add', 'test', 'update']).exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(120)
      .exactOptional(),
  }),
  response: ConfigDefaultResponseSchema,
})

export const getApiV2DataHandler = defineHandler({
  query: z.object({
    group_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['dimension'])
      .exactOptional(),
    group_by_label: z.string().default('').exactOptional(),
    aggregation: z
      .enum(['min', 'max', 'avg', 'average', 'sum', 'percentage', 'extremes'])
      .default('average')
      .exactOptional(),
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    scope_instances: z.string().default('*').exactOptional(),
    scope_labels: z.string().default('*').exactOptional(),
    scope_dimensions: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    instances: z.string().default('*').exactOptional(),
    labels: z.string().default('*').exactOptional(),
    alerts: z.string().default('*').exactOptional(),
    dimensions: z.string().default('*').exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    points: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    tier: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    time_group: z
      .enum([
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
      ])
      .default('average')
      .exactOptional(),
    time_group_options: z.string().exactOptional(),
    time_resampling: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    format: z
      .enum([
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
      ])
      .default('json2')
      .exactOptional(),
    cardinality_limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10000n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    callback: z.string().exactOptional(),
    filename: z.string().exactOptional(),
    tqx: z.string().exactOptional(),
  }),
  response: z.xor([Jsonwrap2Schema, DataJsonFormats2Schema]),
})

export const getApiV3DataHandler = defineHandler({
  query: z.object({
    group_by: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['dimension'])
      .exactOptional(),
    group_by_label: z.string().default('').exactOptional(),
    aggregation: z
      .enum(['min', 'max', 'avg', 'average', 'sum', 'percentage', 'extremes'])
      .default('average')
      .exactOptional(),
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    scope_instances: z.string().default('*').exactOptional(),
    scope_labels: z.string().default('*').exactOptional(),
    scope_dimensions: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    instances: z.string().default('*').exactOptional(),
    labels: z.string().default('*').exactOptional(),
    alerts: z.string().default('*').exactOptional(),
    dimensions: z.string().default('*').exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    points: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    tier: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    time_group: z
      .enum([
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
      ])
      .default('average')
      .exactOptional(),
    time_group_options: z.string().exactOptional(),
    time_resampling: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    format: z
      .enum([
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
      ])
      .default('json2')
      .exactOptional(),
    cardinality_limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10000n).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64().min(1n)).exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    callback: z.string().exactOptional(),
    filename: z.string().exactOptional(),
    tqx: z.string().exactOptional(),
  }),
  response: z.xor([Jsonwrap2Schema, DataJsonFormats2Schema]),
})

export const getApiV1DataHandler = defineHandler({
  query: z.object({
    chart: z.string().exactOptional(),
    context: z.string().exactOptional(),
    dimension: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    chart_label_key: z.string().exactOptional(),
    chart_labels_filter: z.string().exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    points: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    tier: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    format: z
      .enum([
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
      ])
      .default('json')
      .exactOptional(),
    group: z
      .enum([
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
      ])
      .default('average')
      .exactOptional(),
    group_options: z.string().exactOptional(),
    gtime: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    callback: z.string().exactOptional(),
    filename: z.string().exactOptional(),
    tqx: z.string().exactOptional(),
  }),
  response: z.xor([Jsonwrap1Schema, DataJsonFormats1Schema]),
})

export const getApiV1AllmetricsHandler = defineHandler({
  query: z.object({
    format: z.enum(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).default('shell'),
    filter: z.string().exactOptional(),
    variables: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
    timestamps: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
    names: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
    oldunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
    hideunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
    server: z.string().exactOptional(),
    prefix: z.string().exactOptional(),
    data: z.enum(['as-collected', 'average', 'sum']).default('average').exactOptional(),
  }),
})

export const getApiV1BadgeSvgHandler = defineHandler({
  query: z.object({
    chart: z.string().exactOptional(),
    dimension: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    group: z
      .enum([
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
      ])
      .default('average')
      .exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    alarm: z.string().exactOptional(),
    label: z.string().exactOptional(),
    units: z.string().exactOptional(),
    label_color: z
      .union([
        z.enum([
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
        z.string(),
      ])
      .exactOptional(),
    value_color: z.string().exactOptional(),
    text_color_lbl: z
      .union([
        z.enum([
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
        z.string(),
      ])
      .exactOptional(),
    text_color_val: z
      .union([
        z.enum([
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
        z.string(),
      ])
      .exactOptional(),
    multiply: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    divide: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    scale: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    fixed_width_lbl: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    fixed_width_val: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    points: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    group_options: z.string().exactOptional(),
    precision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-1)
      .exactOptional(),
    refresh: z
      .union([
        z.literal('auto'),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      ])
      .exactOptional(),
  }),
})

export const getApiV3BadgeSvgHandler = defineHandler({
  query: z.object({
    chart: z.string().exactOptional(),
    dimension: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    group: z
      .enum([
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
      ])
      .default('average')
      .exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    alarm: z.string().exactOptional(),
    label: z.string().exactOptional(),
    units: z.string().exactOptional(),
    label_color: z
      .union([
        z.enum([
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
        z.string(),
      ])
      .exactOptional(),
    value_color: z.string().exactOptional(),
    text_color_lbl: z
      .union([
        z.enum([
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
        z.string(),
      ])
      .exactOptional(),
    text_color_val: z
      .union([
        z.enum([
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
        z.string(),
      ])
      .exactOptional(),
    multiply: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    divide: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    scale: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(100),
      )
      .default(100)
      .exactOptional(),
    fixed_width_lbl: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    fixed_width_val: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    points: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    group_options: z.string().exactOptional(),
    precision: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-1)
      .exactOptional(),
    refresh: z
      .union([
        z.literal('auto'),
        z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        ),
      ])
      .exactOptional(),
  }),
})

export const getApiV3AllmetricsHandler = defineHandler({
  query: z.object({
    format: z.enum(['shell', 'prometheus', 'prometheus_all_hosts', 'json']).default('shell'),
    filter: z.string().exactOptional(),
    variables: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
    timestamps: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('yes').exactOptional(),
    names: z.enum(['yes', 'no', '1', '0', 'true', 'false']).exactOptional(),
    oldunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
    hideunits: z.enum(['yes', 'no', '1', '0', 'true', 'false']).default('no').exactOptional(),
    server: z.string().exactOptional(),
    prefix: z.string().exactOptional(),
    data: z.enum(['as-collected', 'average', 'sum']).default('average').exactOptional(),
  }),
  response: z.object({}).meta({ description: 'JSON format output (when format=json)' }),
})

export const getApiV3AlertsHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    alert: z.string().exactOptional(),
    status: z.string().exactOptional(),
    options: z.string().exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    timeout: z.coerce.bigint().pipe(z.int64().min(1000n)).exactOptional(),
    cardinality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.object({}).meta({ description: 'Multi-node alert status information' }),
})

export const getApiV3AlertTransitionsHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().exactOptional(),
    nodes: z.string().exactOptional(),
    scope_contexts: z.string().exactOptional(),
    contexts: z.string().exactOptional(),
    alert: z.string().exactOptional(),
    transition: z.string().exactOptional(),
    last: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1),
    anchor_gi: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
    f_status: z.string().exactOptional(),
    f_type: z.string().exactOptional(),
    f_role: z.string().exactOptional(),
    f_class: z.string().exactOptional(),
    f_component: z.string().exactOptional(),
    f_node: z.string().exactOptional(),
    f_alert: z.string().exactOptional(),
    f_instance: z.string().exactOptional(),
    f_context: z.string().exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    timeout: z.coerce.bigint().pipe(z.int64().min(1000n)).exactOptional(),
    cardinality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.object({}).meta({ description: 'Alert transition history with pagination support' }),
})

export const getApiV3AlertConfigHandler = defineHandler({
  query: z.object({ config: z.uuid() }),
  response: z.object({}).meta({ description: 'Alert configuration details' }),
})

export const getApiV3VariableHandler = defineHandler({
  query: z.object({ chart: z.string(), variable: z.string() }),
  response: z.object({}).meta({ description: 'Variable value and calculation trace' }),
})

export const getApiV3InfoHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().exactOptional(),
    nodes: z.string().exactOptional(),
    options: z.string().exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    timeout: z.coerce.bigint().pipe(z.int64().min(1000n)).exactOptional(),
    cardinality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.object({}).meta({ description: 'Comprehensive Netdata agent information' }),
})

export const getApiV3NodeInstancesHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().exactOptional(),
    nodes: z.string().exactOptional(),
    options: z.string().exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    timeout: z.coerce.bigint().pipe(z.int64().min(1000n)).exactOptional(),
    cardinality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .exactOptional(),
  }),
  response: z.object({}).meta({ description: 'Chart instances organized by node' }),
})

export const getApiV3StreamPathHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    options: z.string().exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(60)
      .exactOptional(),
    cardinality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
  }),
  response: z.object({
    nodes: z
      .array(
        z.object({
          hostname: z.string().meta({ description: 'Node hostname' }).exactOptional(),
          machine_guid: z.string().meta({ description: 'Unique node identifier' }).exactOptional(),
          parent: z
            .string()
            .meta({ description: 'Hostname of parent node (if any)' })
            .exactOptional(),
          parent_guid: z
            .string()
            .meta({ description: 'Machine GUID of parent node' })
            .exactOptional(),
          streaming_status: z
            .enum(['live', 'stale', 'offline'])
            .meta({ description: 'Current streaming connection status' })
            .exactOptional(),
          path: z
            .array(z.string())
            .meta({ description: 'Complete path from this node to root parent' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of nodes with streaming path information' })
      .exactOptional(),
    omitted: z
      .int()
      .meta({ description: 'Number of nodes omitted due to cardinality limit' })
      .exactOptional(),
  }),
})

export const getApiV3VersionsHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    options: z.string().exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(60)
      .exactOptional(),
    cardinality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
  }),
  response: z.object({
    versions: z
      .array(
        z.object({
          hostname: z.string().meta({ description: 'Node hostname' }).exactOptional(),
          machine_guid: z.string().meta({ description: 'Unique node identifier' }).exactOptional(),
          version: z
            .string()
            .meta({ description: 'Netdata agent version string', examples: ['v1.40.0'] })
            .exactOptional(),
          build_info: z
            .string()
            .meta({ description: 'Build information and timestamp' })
            .exactOptional(),
          commit_hash: z
            .string()
            .meta({ description: 'Git commit hash of the build' })
            .exactOptional(),
          protocol_version: z
            .int()
            .meta({ description: 'Streaming protocol version supported' })
            .exactOptional(),
          features: z
            .array(z.string())
            .meta({ description: 'Feature flags and capabilities' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of version information per node' })
      .exactOptional(),
    omitted: z
      .int()
      .meta({ description: 'Number of nodes omitted due to cardinality limit' })
      .exactOptional(),
  }),
})

export const getApiV3ProgressHandler = defineHandler({
  query: z.object({ transaction: z.uuid() }),
  response: z.object({
    transaction: z.uuid().meta({ description: 'The transaction ID being tracked' }).exactOptional(),
    status: z
      .enum(['running', 'completed', 'failed', 'cancelled'])
      .meta({ description: 'Current status of the function execution' })
      .exactOptional(),
    percentage: z
      .int()
      .min(0)
      .max(100)
      .meta({ description: 'Completion percentage (0-100)' })
      .exactOptional(),
    message: z
      .string()
      .meta({ description: 'Human-readable status message or error description' })
      .exactOptional(),
    done: z
      .int()
      .meta({ description: 'Number of items processed (if applicable)' })
      .exactOptional(),
    all: z
      .int()
      .meta({ description: 'Total number of items to process (if applicable)' })
      .exactOptional(),
    eta_seconds: z
      .int()
      .meta({ description: 'Estimated time remaining in seconds (if available)' })
      .exactOptional(),
  }),
})

export const getApiV3FunctionHandler = defineHandler({
  query: z.object({
    function: z.string(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(3600),
      )
      .default(60)
      .exactOptional(),
  }),
  response: z.union([
    z.object({}).meta({ description: 'Function-specific response data' }),
    z.object({
      transaction: z
        .uuid()
        .meta({ description: 'Transaction ID for progress tracking' })
        .exactOptional(),
      message: z.string().meta({ description: 'Status message' }).exactOptional(),
    }),
  ]),
})

export const postApiV3FunctionHandler = defineHandler({
  query: z.object({
    function: z.string(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(3600),
      )
      .default(60)
      .exactOptional(),
  }),
  json: z.object({}).meta({ description: 'Function-specific parameters (varies by function)' }),
  response: z.object({}),
})

export const getApiV3FunctionsHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    options: z.string().exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(60)
      .exactOptional(),
    cardinality: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      )
      .default(1000)
      .exactOptional(),
  }),
  response: z.object({
    nodes: z
      .array(
        z.object({
          hostname: z.string().meta({ description: 'Node hostname' }).exactOptional(),
          machine_guid: z.string().meta({ description: 'Unique node identifier' }).exactOptional(),
          functions: z
            .array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'Function name', examples: ['processes'] })
                  .exactOptional(),
                plugin: z
                  .string()
                  .meta({
                    description: 'Plugin providing this function',
                    examples: ['apps.plugin'],
                  })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: 'Human-readable function description' })
                  .exactOptional(),
                parameters: z
                  .array(
                    z.object({
                      name: z.string().exactOptional(),
                      required: z.boolean().exactOptional(),
                      description: z.string().exactOptional(),
                    }),
                  )
                  .meta({ description: 'Required or optional parameters' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Functions available on this node' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Array of nodes with their available functions' })
      .exactOptional(),
    omitted: z
      .int()
      .meta({ description: 'Number of nodes omitted due to cardinality limit' })
      .exactOptional(),
  }),
})

export const getApiV3ConfigHandler = defineHandler({
  query: z.object({
    action: z
      .enum([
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
      ])
      .default('tree')
      .exactOptional(),
    path: z.string().default('/').exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(10).max(3600),
      )
      .default(120)
      .exactOptional(),
  }),
  response: z.object({}).meta({ description: 'Action-specific response data' }),
})

export const postApiV3ConfigHandler = defineHandler({
  query: z.object({
    action: z
      .enum([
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
      ])
      .default('tree')
      .exactOptional(),
    path: z.string().default('/').exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(10).max(3600),
      )
      .default(120)
      .exactOptional(),
  }),
  json: z.object({}).meta({ description: 'Configuration-specific data structure' }),
  response: z.object({}),
})

export const getApiV3SettingsHandler = defineHandler({
  query: z.object({ file: z.enum(['default', '']).default('default').exactOptional() }),
  response: z.looseObject({
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ description: 'Current version number (auto-incremented on updates)' }),
  }),
})

export const putApiV3SettingsHandler = defineHandler({
  query: z.object({ file: z.enum(['default', '']).default('default').exactOptional() }),
  json: z.looseObject({
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64().min(1n).max(9223372036854775808n))
      .meta({ description: 'Current version from GET request' }),
  }),
  response: z.object({
    status: z
      .int()
      .meta({ examples: [200] })
      .exactOptional(),
    errorMessage: z
      .string()
      .meta({ examples: ['OK'] })
      .exactOptional(),
  }),
})

export const getApiV3StreamInfoHandler = defineHandler({
  query: z.object({ machine_guid: z.uuid().exactOptional() }),
  response: z.object({
    machine_guid: z.uuid().meta({ description: 'Node machine GUID' }).exactOptional(),
    hostname: z.string().meta({ description: 'Node hostname' }).exactOptional(),
    streaming_mode: z
      .enum(['sender', 'receiver', 'both', 'none'])
      .meta({ description: 'Streaming mode of this node' })
      .exactOptional(),
    sender: z
      .object({
        connected: z
          .boolean()
          .meta({ description: 'Whether sender is currently connected to parent' })
          .exactOptional(),
        parent_hostname: z
          .string()
          .meta({ description: 'Hostname of parent node' })
          .exactOptional(),
        uptime_seconds: z
          .int()
          .meta({ description: 'Connection uptime in seconds' })
          .exactOptional(),
        reconnects: z
          .int()
          .meta({ description: 'Number of reconnection attempts' })
          .exactOptional(),
        bytes_sent: z.int().meta({ description: 'Total bytes sent' }).exactOptional(),
        bytes_compressed: z.int().meta({ description: 'Bytes after compression' }).exactOptional(),
        compression_ratio: z
          .number()
          .meta({ description: 'Compression ratio (original/compressed)' })
          .exactOptional(),
        buffer_used_bytes: z
          .int()
          .meta({ description: 'Current send buffer usage' })
          .exactOptional(),
        buffer_max_bytes: z.int().meta({ description: 'Maximum send buffer size' }).exactOptional(),
        buffer_used_percentage: z
          .number()
          .meta({ description: 'Buffer fill percentage' })
          .exactOptional(),
        drops: z
          .int()
          .meta({ description: 'Number of dropped metrics due to buffer overflow' })
          .exactOptional(),
      })
      .meta({ description: 'Sender (child→parent) streaming information' })
      .exactOptional(),
    receiver: z
      .object({
        children: z
          .array(
            z.object({
              machine_guid: z.uuid().exactOptional(),
              hostname: z.string().exactOptional(),
              connected: z.boolean().exactOptional(),
              uptime_seconds: z.int().exactOptional(),
              bytes_received: z.int().exactOptional(),
              replication_lag_seconds: z.int().exactOptional(),
            }),
          )
          .meta({ description: 'Connected child nodes' })
          .exactOptional(),
      })
      .meta({ description: 'Receiver (parent←children) streaming information' })
      .exactOptional(),
    protocol_version: z.int().meta({ description: 'Streaming protocol version' }).exactOptional(),
  }),
})

export const postApiV3RtcOfferHandler = defineHandler({
  response: z
    .object({
      sdp: z
        .string()
        .meta({
          description:
            'SDP answer from the server containing session information, media descriptions,\nICE credentials, DTLS fingerprint, and all gathered ICE candidates.\n',
        })
        .exactOptional(),
      type: z
        .literal('answer')
        .meta({ description: 'SDP message type (always "answer" for responses)' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          sdp: 'v=0\no=- 987654321 2 IN IP4 192.168.1.100\ns=-\nt=0 0\na=group:BUNDLE 0\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\nc=IN IP4 192.168.1.100\na=candidate:1 1 udp 2130706431 192.168.1.100 54321 typ host\na=candidate:2 1 udp 1694498815 203.0.113.1 54321 typ srflx raddr 192.168.1.100 rport 54321\na=ice-ufrag:wxyz9876\na=ice-pwd:stuv5432wxyz1098abcd7654\na=fingerprint:sha-256 12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12\na=setup:active\na=mid:0\na=sctp-port:5000\na=max-message-size:5242880\n',
          type: 'answer',
        },
      ],
    }),
})

export const getApiV3ClaimHandler = defineHandler({
  query: z.object({
    key: z.uuid().exactOptional(),
    token: z.string().exactOptional(),
    url: z.url().exactOptional(),
    rooms: z.string().exactOptional(),
  }),
  response: ClaimResponseSchema,
})

export const getApiV3BearerProtectionHandler = defineHandler({
  query: z.object({
    bearer_protection: BearerProtectionValueSchema.exactOptional(),
    claim_id: z.string(),
    machine_guid: z.string(),
    node_id: z.uuid(),
  }),
  response: z.object({
    bearer_protection: z
      .boolean()
      .meta({
        description:
          'Current bearer protection state after the operation (true = enabled, false = disabled)',
      })
      .exactOptional(),
  }),
})

export const getApiV3BearerGetTokenHandler = defineHandler({
  query: z.object({ claim_id: z.string(), machine_guid: z.string(), node_id: z.uuid() }),
  response: z.object({
    status: z
      .int()
      .meta({ description: 'HTTP status code (always 200 for success)', examples: [200] })
      .exactOptional(),
    mg: z
      .string()
      .meta({ description: 'Machine GUID of the agent that generated the token' })
      .exactOptional(),
    bearer_protection: z
      .boolean()
      .meta({ description: 'Current bearer protection state (true = enabled, false = disabled)' })
      .exactOptional(),
    token: z
      .uuid()
      .meta({
        description:
          'Bearer token UUID to use in Authorization header.\nFormat: `Authorization: Bearer <token>`\n',
      })
      .exactOptional(),
    expiration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp (seconds since epoch) when the token expires' })
      .exactOptional(),
  }),
})

export const getApiV3MeHandler = defineHandler({
  response: z.object({
    auth: z
      .enum(['cloud', 'bearer', 'god', 'none'])
      .meta({
        description:
          'Authentication method used for the current session.\n- cloud: Authenticated via Netdata Cloud\n- bearer: Authenticated using bearer token\n- god: God mode (debug builds only)\n- none: No authentication\n',
      })
      .exactOptional(),
    cloud_account_id: z
      .uuid()
      .meta({
        description:
          'Cloud account UUID associated with this session.\nZero UUID (00000000-0000-0000-0000-000000000000) when not cloud-authenticated.\n',
      })
      .exactOptional(),
    client_name: z
      .string()
      .meta({
        description:
          'Human-readable name of the client application.\nMay be empty for anonymous/local access.\nExamples: "Netdata Cloud", "API Script", "Custom Dashboard"\n',
      })
      .exactOptional(),
    access: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'Array of access permissions granted to this session.\nPermissions are cumulative (multiple can be granted).\n',
      })
      .exactOptional(),
    user_role: z
      .enum(['admin', 'manager', 'troubleshooter', 'observer', 'member', 'billing', 'none'])
      .meta({
        description:
          'User role determining what operations are allowed.\n- admin: Full administrative access\n- manager: Management access with some restrictions\n- troubleshooter: Diagnostic and troubleshooting access\n- observer: Read-only access to metrics\n- member: Basic member access\n- billing: Billing-related access\n- none: No specific role\n',
      })
      .exactOptional(),
  }),
})

export const getApiV2WeightsHandler = defineHandler({
  query: z.object({
    method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    scope_instances: z.string().default('*').exactOptional(),
    scope_labels: z.string().default('*').exactOptional(),
    scope_dimensions: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    instances: z.string().default('*').exactOptional(),
    labels: z.string().default('*').exactOptional(),
    alerts: z.string().default('*').exactOptional(),
    dimensions: z.string().default('*').exactOptional(),
    baseline_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    baseline_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    tier: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    points: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    time_group: z
      .enum([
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
      ])
      .default('average')
      .exactOptional(),
    time_group_options: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    cardinality_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: Weights2Schema,
})

export const getApiV2AlertsHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    status: z.string().exactOptional(),
    alert: z.string().exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    cardinality_limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10000n).exactOptional(),
  }),
})

export const getApiV2AlertTransitionsHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    alert: z.string().exactOptional(),
    transition: z.string().exactOptional(),
    last: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    anchor_gi: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    f_status: z.string().exactOptional(),
    f_type: z.string().exactOptional(),
    f_role: z.string().exactOptional(),
    f_class: z.string().exactOptional(),
    f_component: z.string().exactOptional(),
    f_node: z.string().exactOptional(),
    f_alert: z.string().exactOptional(),
    f_instance: z.string().exactOptional(),
    f_context: z.string().exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    cardinality_limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10000n).exactOptional(),
  }),
})

export const getApiV2AlertConfigHandler = defineHandler({ query: z.object({ config: z.uuid() }) })

export const getApiV2InfoHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    cardinality_limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10000n).exactOptional(),
  }),
})

export const getApiV2NodeInstancesHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    cardinality_limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10000n).exactOptional(),
  }),
})

export const getApiV2VersionsHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    cardinality_limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10000n).exactOptional(),
  }),
})

export const getApiV2ProgressHandler = defineHandler({ query: z.object({ transaction: z.uuid() }) })

export const getApiV2FunctionsHandler = defineHandler({
  query: z.object({
    scope_nodes: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    cardinality_limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10000n).exactOptional(),
  }),
})

export const postApiV2RtcOfferHandler = defineHandler({})

export const getApiV2ClaimHandler = defineHandler({
  query: z.object({
    key: z.uuid().exactOptional(),
    token: z.string().exactOptional(),
    url: z.url().exactOptional(),
    rooms: z.string().exactOptional(),
  }),
})

export const getApiV2BearerProtectionHandler = defineHandler({
  query: z.object({
    bearer_protection: BearerProtectionValueSchema.exactOptional(),
    claim_id: z.string(),
    machine_guid: z.string(),
    node_id: z.uuid(),
  }),
  response: z.object({
    bearer_protection: z
      .boolean()
      .meta({
        description:
          'Current bearer protection state after the operation (true = enabled, false = disabled)',
      })
      .exactOptional(),
  }),
})

export const getApiV2BearerGetTokenHandler = defineHandler({
  query: z.object({ claim_id: z.string(), machine_guid: z.string(), node_id: z.uuid() }),
})

export const getApiV3WeightsHandler = defineHandler({
  query: z.object({
    method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
    scope_nodes: z.string().default('*').exactOptional(),
    scope_contexts: z.string().default('*').exactOptional(),
    scope_instances: z.string().default('*').exactOptional(),
    scope_labels: z.string().default('*').exactOptional(),
    scope_dimensions: z.string().default('*').exactOptional(),
    nodes: z.string().default('*').exactOptional(),
    contexts: z.string().default('*').exactOptional(),
    instances: z.string().default('*').exactOptional(),
    labels: z.string().default('*').exactOptional(),
    alerts: z.string().default('*').exactOptional(),
    dimensions: z.string().default('*').exactOptional(),
    baseline_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    baseline_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    tier: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    points: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    time_group: z
      .enum([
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
      ])
      .default('average')
      .exactOptional(),
    time_group_options: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    cardinality_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: Weights2Schema,
})

export const getApiV1WeightsHandler = defineHandler({
  query: z.object({
    method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
    context: z.string().exactOptional(),
    baseline_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    baseline_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    tier: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    points: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    group: z
      .enum([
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
      ])
      .default('average')
      .exactOptional(),
    group_options: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    cardinality_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: WeightsSchema,
})

export const getApiV1MetricCorrelationsHandler = defineHandler({
  query: z.object({
    method: z.enum(['ks2', 'volume', 'anomaly-rate', 'value']).exactOptional(),
    baseline_after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    baseline_before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(-600)
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    points: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    tier: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .default(['seconds', 'jsonwrap'])
      .exactOptional(),
    group: z
      .enum([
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
      ])
      .default('average')
      .exactOptional(),
    group_options: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    cardinality_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: MetricCorrelationsSchema,
})

export const getApiV1FunctionHandler = defineHandler({
  query: z.object({
    function: z.string(),
    timeout: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getApiV1FunctionsHandler = defineHandler({})

export const getApiV1AlarmsHandler = defineHandler({
  query: z.object({ all: z.stringbool().exactOptional(), active: z.stringbool().exactOptional() }),
  response: AlarmsSchema,
})

export const getApiV1AlarmsValuesHandler = defineHandler({
  query: z.object({ all: z.stringbool().exactOptional(), active: z.stringbool().exactOptional() }),
  response: AlarmsValuesSchema,
})

export const getApiV1AlarmLogHandler = defineHandler({
  query: z.object({
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.array(AlarmLogEntrySchema),
})

export const getApiV1AlarmCountHandler = defineHandler({
  query: z.object({
    context: z.string().exactOptional(),
    status: z
      .enum(['REMOVED', 'UNDEFINED', 'UNINITIALIZED', 'CLEAR', 'RAISED', 'WARNING', 'CRITICAL'])
      .default('RAISED')
      .exactOptional(),
  }),
  response: z.array(z.number()),
})

export const getApiV1AlarmVariablesHandler = defineHandler({
  query: z.object({ chart: z.string().default('system.cpu') }),
  response: AlarmVariablesSchema,
})

export const getApiV1ManageHealthHandler = defineHandler({
  query: z.object({
    cmd: z
      .enum(['DISABLE ALL', 'SILENCE ALL', 'DISABLE', 'SILENCE', 'RESET', 'LIST'])
      .exactOptional(),
    alarm: z.string().exactOptional(),
    chart: z.string().exactOptional(),
    context: z.string().exactOptional(),
    hosts: z.string().exactOptional(),
  }),
})

export const getApiV1AclkHandler = defineHandler({ response: AclkStateSchema })

export const getApiV1VariableHandler = defineHandler({
  query: z.object({ chart: z.string(), variable: z.string() }),
})

export const getApiV1RegistryHandler = defineHandler({
  query: z.object({
    action: z.enum(['hello', 'access', 'delete', 'search', 'switch']),
    machine: z.uuid().exactOptional(),
    name: z.string().exactOptional(),
    url: z.url().exactOptional(),
    delete_url: z.url().exactOptional(),
    for: z.uuid().exactOptional(),
    to: z.uuid().exactOptional(),
  }),
  response: z.object({}).meta({ description: 'Response varies by action type' }),
})

export const getApiV1DbengineStatsHandler = defineHandler({
  response: z
    .record(z.string(), z.object({}).meta({ description: 'Statistics for this specific tier' }))
    .meta({
      description:
        'Object with one property per tier (tier0, tier1, tier2, etc.) containing detailed statistics',
    }),
})

export const getApiV1MlInfoHandler = defineHandler({
  response: z
    .object({})
    .meta({ description: 'Machine learning detection configuration and status' }),
})
