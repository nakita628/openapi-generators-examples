import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BearerProtectionValueSchema = type('string')
  .and(/^(?:[oO][nN]|[oO][fF][fF]|[tT][rR][uU][eE]|[fF][aA][lL][sS][eE]|[yY][eE][sS]|[nN][oO])?$/)
  .describe(
    '`on`, `true` or `yes` enable; `off`, `false` or `no` disable; matched case-insensitively. Empty means no change.',
  )

export type BearerProtectionValue = typeof BearerProtectionValueSchema.infer

export const InfoSchema = type({
  'version?': type('string').describe('netdata version of the server.'),
  'uid?': type('string').describe('netdata unique id of the server.'),
  'mirrored_hosts?': type('string[]').describe(
    'List of hosts mirrored of the server (include itself).',
  ),
  'mirrored_hosts_status?': type(
    type({
      'guid?': type('string.uuid').describe('Host unique GUID from `netdata.public.unique.id`.'),
      'reachable?': type('boolean').describe(
        'Current state of streaming. Always true for localhost/self.',
      ),
      'claim_id?': type('string.uuid | null').describe(
        'Cloud GUID/identifier in case the host is claimed. If child status unknown or unclaimed this field is set to `null`',
      ),
    }).describe('Host data'),
  )
    .array()
    .describe(
      'List of details of hosts mirrored to this served (including self). Indexes correspond to indexes in "mirrored_hosts".',
    ),
  'os_name?': type('string').describe('Operating System Name.'),
  'os_id?': type('string').describe('Operating System ID.'),
  'os_id_like?': type('string').describe('Known OS similar to this OS.'),
  'os_version?': type('string').describe('Operating System Version.'),
  'os_version_id?': type('string').describe('Operating System Version ID.'),
  'os_detection?': type('string').describe('OS parameters detection method.'),
  'kernel_name?': type('string').describe('Kernel Name.'),
  'kernel_version?': type('string').describe('Kernel Version.'),
  'is_k8s_node?': type('boolean').describe('Netdata is running on a K8s node.'),
  'architecture?': type('string').describe('Kernel architecture.'),
  'virtualization?': type('string').describe(
    'Virtualization Type. Linux/macOS values follow the systemd-detect-virt taxonomy (kvm, qemu, vmware, xen, microsoft, oracle, amazon, ...). Windows agents emit the same canonical values when the windows-api probe chain can identify the hypervisor (for example microsoft for Hyper-V guests including Microsoft Hv markers, vmware for VMware guests, oracle for VirtualBox, kvm/qemu for KVM/QEMU guests, none for bare metal) and emit unknown when Windows confirms virtualization but cannot safely name the platform.',
  ),
  'virt_detection?': type('string').describe(
    'Virtualization detection method. systemd-detect-virt on Linux, lscpu/dmidecode/sysctl fallbacks on Linux, windows-api on Windows.',
  ),
  'container?': type('string').describe(
    'Container technology. Linux values follow the systemd-detect-virt -c taxonomy (docker, lxc, systemd-nspawn, ...) plus heuristics (container, docker, jail); Windows agents emit container for Kubernetes pods or windows-container for Windows Server containers.',
  ),
  'container_detection?': type('string').describe(
    'Container technology detection method. Linux values include systemd-detect-virt, dockerenv, containerenv, kubernetes, process, /bin/running-in-container, sysctl; Windows values include kubernetes (env-var probe) and windows-api (WMI container marker).',
  ),
  'stream_compression?': type('boolean').describe('Stream transmission compression method.'),
  'labels?': type({ 'app?': type('string').describe('Host label.') }).describe(
    'List of host labels.',
  ),
  'collectors?': type(
    type({
      'plugin?': type('string').describe('Collector plugin.'),
      'module?': type('string').describe('Module of the collector plugin.'),
    }).describe('Array of collector plugins and modules.'),
  ).array(),
  'alarms?': type({
    'normal?': type('number.integer').describe('Number of alarms in normal state.'),
    'warning?': type('number.integer').describe('Number of alarms in warning state.'),
    'critical?': type('number.integer').describe('Number of alarms in critical state.'),
  }).describe('Number of alarms in the server.'),
})

export type Info = typeof InfoSchema.infer

export const ChartVariablesSchema = type({
  'varname1?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'varname2?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type ChartVariables = typeof ChartVariablesSchema.infer

export const ChartSchema = type({
  'id?': type('string').describe('The unique id of the chart.'),
  'name?': type('string').describe('The name of the chart.'),
  'type?': type('string').describe(
    'The type of the chart. Types are not handled by netdata. You can use this field for anything you like.',
  ),
  'family?': type('string').describe(
    'The family of the chart. Families are not handled by netdata. You can use this field for anything you like.',
  ),
  'title?': type('string').describe('The title of the chart.'),
  'priority?': type('number').describe(
    'The relative priority of the chart. Netdata does not care about priorities. This is just an indication of importance for the chart viewers to sort charts of higher priority (lower number) closer to the top. Priority sorting should only be used among charts of the same type or family.',
  ),
  'enabled?': type('boolean').describe(
    'True when the chart is enabled. Disabled charts do not currently collect values, but they may have historical values available.',
  ),
  'units?': type('string').describe(
    'The unit of measurement for the values of all dimensions of the chart.',
  ),
  'data_url?': type('string').describe(
    'The absolute path to get data values for this chart. You are expected to use this path as the base when constructing the URL to fetch data values for this chart.',
  ),
  'chart_type?': type("'line' | 'area' | 'stacked'").describe('The chart type.'),
  'duration?': type('number').describe(
    'The duration, in seconds, of the round robin database maintained by netdata.',
  ),
  'first_entry?': type('number').describe(
    'The UNIX timestamp of the first entry (the oldest) in the round robin database.',
  ),
  'last_entry?': type('number').describe(
    'The UNIX timestamp of the latest entry in the round robin database.',
  ),
  'update_every?': type('number').describe(
    'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database.',
  ),
  'dimensions?': type({
    '[string]': type({ 'name?': type('string').describe('The name of the dimension') }),
  }).describe(
    'An object containing all the chart dimensions available for the chart. This is used as an indexed array. For each pair in the dictionary: the key is the id of the dimension and the value is a dictionary containing the name."\n',
  ),
  'chart_variables?': type({ '[string]': ChartVariablesSchema }),
  'green?': type('number | null').describe('Chart health green threshold.'),
  'red?': type('number | null').describe('Chart health red threshold.'),
})

export type Chart = typeof ChartSchema.infer

export const ChartSummarySchema = type({
  'hostname?': type('string').describe('The hostname of the netdata server.'),
  'version?': type('string').describe('netdata version of the server.'),
  'release_channel?': type('string').describe('The release channel of the build on the server.'),
  'timezone?': type('string').describe('The current timezone on the server.'),
  'os?': type("'macos' | 'linux' | 'freebsd'").describe(
    'The netdata server host operating system.',
  ),
  'history?': type('number').describe(
    'The duration, in seconds, of the round robin database maintained by netdata.',
  ),
  'memory_mode?': type('string').describe('The name of the database memory mode on the server.'),
  'update_every?': type('number').describe(
    'The default update frequency of the netdata server. All charts have an update frequency equal or bigger than this.',
  ),
  'charts?': type({ '[string]': ChartSchema }).describe(
    'An object containing all the chart objects available at the netdata server. This is used as an indexed array. The key of each chart object is the id of the chart.',
  ),
  'charts_count?': type('number').describe('The number of charts.'),
  'dimensions_count?': type('number').describe('The total number of dimensions.'),
  'alarms_count?': type('number').describe('The number of alarms.'),
  'rrd_memory_bytes?': type('number').describe('The size of the round robin database in bytes.'),
})

export type ChartSummary = typeof ChartSummarySchema.infer

export const ContextSchema = type({
  'version?': type('string').describe(
    'The version of this context. The number are not sequential, but bigger numbers depict a newer object.',
  ),
  'hub_version?': type('string').describe('The version of this context, as known by hub.'),
  'family?': type('string').describe(
    'The family of the context. When multiple charts of a context have different families, the netdata server replaces the different parts with [x], so that the context can have only one family.',
  ),
  'title?': type('string').describe(
    'The title of the context. When multiple charts of a context have different titles, the netdata server replaces the different parts with [x], so that the context can have only one title.',
  ),
  'priority?': type('number').describe(
    'The relative priority of the context. When multiple contexts have different priorities, the minimum among them is selected as the priority of the context.',
  ),
  'units?': type('string').describe(
    'The unit of measurement for the values of all dimensions of the context. If multiple charts of context have different units, the latest collected is selected.',
  ),
  'chart_type?': type("'line' | 'area' | 'stacked'").describe('The chart type.'),
  'first_time_t?': type('number').describe(
    'The UNIX timestamp of the first entry (the oldest) in the database.',
  ),
  'last_time_t?': type('number').describe(
    'The UNIX timestamp of the latest entry in the database.',
  ),
  'charts?': type({}).describe(
    'An object containing all the charts available for the chart. This is used as an indexed array. For each pair in the dictionary, the key is the id of the chart and the value provides all details about the chart.',
  ),
})

export type Context = typeof ContextSchema.infer

export const ContextSummarySchema = type({
  'hostname?': type('string').describe('The hostname of the netdata server.'),
  'machine_guid?': type('string').describe('The unique installation id of this netdata server.'),
  'node_id?': type('string').describe('The unique node id of this netdata server at the hub.'),
  'claim_id?': type('string').describe(
    'The unique handshake id of this netdata server and the hub.',
  ),
  'host_labels?': type({}).describe('The host labels associated with this netdata server.'),
  'context?': type({ '[string]': ContextSchema }).describe(
    'An object containing all the context objects available at the netdata server. This is used as an indexed array. The key of each context object is the id of the context.',
  ),
})

export type ContextSummary = typeof ContextSummarySchema.infer

export const AlarmVariablesSchema = type({
  'chart?': type('string').describe('The unique id of the chart.'),
  'chart_name?': type('string').describe('The name of the chart.'),
  'cnart_context?': type('string').describe(
    'The context of the chart. It is shared across multiple monitored software or hardware instances and used in alarm templates.',
  ),
  'family?': type('string').describe('The family of the chart.'),
  'host?': type('string').describe('The host containing the chart.'),
  'chart_variables?': type({ '[string]': ChartVariablesSchema }),
  'family_variables?': type({
    'varname1?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'varname2?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }),
  'host_variables?': type({
    'varname1?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    'varname2?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  }),
})

export type AlarmVariables = typeof AlarmVariablesSchema.infer

export const ApiSchema = type('number.integer').describe('The version of the API used.')

export type Api = typeof ApiSchema.infer

export const AgentsSchema = type(
  type({
    'mg?': type('string.uuid').describe('The Agent machine GUID.'),
    'nd?': type('string.uuid').describe('The Agent cloud node ID.'),
    'nm?': type('string').describe('The Agent hostname.'),
    'ai?': type('number.integer').describe('The Agent index ID for this Agent, in this response.'),
    'now?': type('number.integer').describe('The current unix epoch timestamp of this Agent.'),
  }),
)
  .array()
  .describe('An array of Agent definitions consulted to compose this response.\n')

export type Agents = typeof AgentsSchema.infer

export const VersionsSchema = type({
  'nodes_hard_hash?': type('number.integer').describe(
    'An auto-increment value that reflects the number of changes to the number of nodes maintained by the server. Everytime a node is added or removed, this number gets incremented.\n',
  ),
  'contexts_hard_hash?': type('number.integer').describe(
    'An auto-increment value that reflects the number of changes to the number of contexts maintained by the server. Everytime a context is added or removed, this number gets incremented.\n',
  ),
  'contexts_soft_hash?': type('number.integer').describe(
    'An auto-increment value that reflects the number of changes to the queue that sends contexts updates to Netdata Cloud. Everytime the contents of a context are updated, this number gets incremented.\n',
  ),
  'alerts_hard_hash?': type('number.integer').describe(
    'An auto-increment value that reflects the number of changes to the number of alerts. Everytime an alert is added or removed, this number gets incremented.\n',
  ),
  'alerts_soft_hash?': type('number.integer').describe(
    'An auto-increment value that reflects the number of alerts transitions. Everytime an alert transitions to a new state, this number gets incremented.\n',
  ),
}).describe(
  'Hashes that allow the caller to detect important database changes of Netdata Agents.\n',
)

export type Versions = typeof VersionsSchema.infer

export const NodeBasicSchema = type({
  'mg?': type('string.uuid').describe(
    'The machine guid of the node. May not be available if the request is served by the Netdata Cloud.',
  ),
  'nd?': type('string.uuid').describe(
    'The node id of the node. May not be available if the node is not registered to Netdata Cloud.',
  ),
  'nm?': type('string').describe('The name (hostname) of the node.'),
  ni: type('number.integer').describe(
    'The node index id, a number that uniquely identifies this node for this query.',
  ),
  st: type({
    'ai?': type('number.integer').describe(
      'The Agent index id that has been contacted for this node.',
    ),
    'code?': type('number.integer').describe(
      'The HTTP response code of the response for this node. When working directly with an Agent, this is always 200. If the `code` is missing, it should be assumed to be 200.',
    ),
    'msg?': type('string').describe(
      'A human readable description of the error, if any. If `msg` is missing, or is the empty string `""` or is `null`, there is no description associated with the current status.',
    ),
    'ms?': type('number').describe(
      'The time in milliseconds this node took to respond, or if the local Agent responded for this node, the time it needed to execute the query. If `ms` is missing, the time that was required to query this node is unknown.',
    ),
  }).describe('Status information about the communication with this node.'),
}).describe('Basic information about a node.')

export type NodeBasic = typeof NodeBasicSchema.infer

export const Jsonwrap2ItemsCountSchema = type({
  'sl?': type('number.integer').describe(
    'The number of items `selected` to query. If absent it is zero.',
  ),
  'ex?': type('number.integer').describe(
    'The number of items `excluded` from querying. If absent it is zero.',
  ),
  'qr?': type('number.integer').describe(
    'The number of items (out of `selected`) the query successfully `queried`.  If absent it is zero.',
  ),
  'fl?': type('number.integer').describe(
    'The number of items (from `selected`) that `failed` to be queried.  If absent it is zero.',
  ),
}).describe(
  'Depending on the placement of this object, `items` may be `nodes`, `contexts`, `instances`, `dimensions`, `label keys`, `label key-value pairs`. Furthermore, if the whole object is missing it should be assumed that all its members are zero.\n',
)

export type Jsonwrap2ItemsCount = typeof Jsonwrap2ItemsCountSchema.infer

export const Jsonwrap2AlertsCountSchema = type({
  'nm?': type('string').describe(
    'The name of the alert. Can be absent when the counters refer to more than one alert instances.',
  ),
  'cl?': type('number.integer').describe('The number of CLEAR alerts. If absent, it is zero.'),
  'wr?': type('number.integer').describe('The number of WARNING alerts. If absent, it is zero.'),
  'cr?': type('number.integer').describe('The number of CRITICAL alerts. If absent, it is zero.'),
  'ot?': type('number.integer').describe(
    'The number of alerts that are not CLEAR, WARNING, CRITICAL (so, they are "other").  If absent, it is zero.\n',
  ),
}).describe(
  'Counters about alert statuses. If this object is missing, it is assumed that all its members are zero.\n',
)

export type Jsonwrap2AlertsCount = typeof Jsonwrap2AlertsCountSchema.infer

export const Jsonwrap2StsSchema = type({
  'min?': type('number').describe('The minimum value of all metrics aggregated'),
  'max?': type('number').describe('The maximum value of all metrics aggregated'),
  'avg?': type('number').describe('The average value of all metrics aggregated'),
  'arp?': type('number').describe('The average anomaly rate of all metrics aggregated'),
  'con?': type('number').describe('The contribution percentage of all the metrics aggregated'),
}).describe('Statistical values\n')

export type Jsonwrap2Sts = typeof Jsonwrap2StsSchema.infer

export const Jsonwrap2StsRawSchema = type({
  'min?': type('number').describe('The minimum value of all metrics aggregated'),
  'max?': type('number').describe('The maximum value of all metrics aggregated'),
  'sum?': type('number').describe('The sum value of all metrics aggregated'),
  'ars?': type('number').describe('The sum anomaly rate of all metrics aggregated'),
  'vol?': type('number').describe('The volume of all the metrics aggregated'),
  'cnt?': type('number.integer').describe('The count of all metrics aggregated'),
}).describe('Statistical values when `raw` option is given.\n')

export type Jsonwrap2StsRaw = typeof Jsonwrap2StsRawSchema.infer

export const NodeWithDataStatisticsSchema = type(NodeBasicSchema).and(
  type({
    'is?': Jsonwrap2ItemsCountSchema,
    'ds?': Jsonwrap2ItemsCountSchema,
    'al?': Jsonwrap2AlertsCountSchema,
    'sts?': type(Jsonwrap2StsSchema).or(Jsonwrap2StsRawSchema),
  }).describe(
    '`is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
  ),
)

export type NodeWithDataStatistics = typeof NodeWithDataStatisticsSchema.infer

export const DataJson2Schema = type({
  'labels?': type('string[]').describe(
    'The IDs of the dimensions returned. The first is always `time`.\n',
  ),
  'point?': type({
    'value?': type('number.integer').describe('The index of the value in each point.\n'),
    'arp?': type('number.integer').describe('The index of the anomaly rate in each point.\n'),
    'pa?': type('number.integer').describe(
      'The index of the point annotations in each point.\nThis is a bitmap. `EMPTY = 1`, `RESET = 2`, `PARTIAL = 4`.\n`EMPTY` means the point has no value.\n`RESET` means that at least one metric aggregated experienced an overflow (a counter that wrapped).\n`PARTIAL` means that this point should have more metrics aggregated into it, but not all metrics had data.\n',
    ),
    'count?': type('number.integer').describe(
      'The number of metrics aggregated into this point.\nThis exists only when the option `raw` is given to the query and the final aggregation point is NOT `percentage`.\n',
    ),
    'hidden?': type('unknown').describe(
      'The sum of the non-selected dimensions aggregated for this group item point.\nThis exists only when the option `raw` is given to the query and the final aggregation method is `percentage`.\n',
    ),
  }).describe('The format of each point returned.\n'),
  'data?': type('number.integer | number[]').array(),
})

export type DataJson2 = typeof DataJson2Schema.infer

export const DataJsonSchema = type({
  'labels?': type('string[]').describe('The dimensions retrieved from the chart.'),
  'data?': type('number[]').describe(
    'The data requested, one element per sample with each element containing the values of the dimensions described in the labels value.\n',
  ),
}).describe('Data response in `json` format.')

export type DataJson = typeof DataJsonSchema.infer

export const DataDatatableSchema = type({
  'cols?': type(
    type({
      id: type('unknown').describe('Always empty - for future use.'),
      label: type('unknown').describe('The dimension returned from the chart.'),
      pattern: type('unknown').describe('Always empty - for future use.'),
      type: type('unknown').describe('The type of data in the column / chart-dimension.'),
      'p?': type('unknown').describe('Contains any annotations for the column.'),
    }),
  ).array(),
  'rows?': type(
    type({
      'c?': type(
        type({
          'v?': type('unknown').describe(
            'Each value in the row is represented by an object named `c` with five v fields: data, null, null, 0, the value. This format is fixed by the Google Charts API."\n',
          ),
        }),
      ).array(),
    }),
  ).array(),
}).describe('Data response in datatable / datasource formats (suitable for Google Charts).\n')

export type DataDatatable = typeof DataDatatableSchema.infer

export const DataCsvjsonarraySchema = type('unknown[][]').describe(
  'The first inner array contains strings showing the labels of each column, each subsequent array contains the values for each point in time.\n',
)

export type DataCsvjsonarray = typeof DataCsvjsonarraySchema.infer

export const DataArraySchema = type('number[]').describe('Data response in `array` format.')

export type DataArray = typeof DataArraySchema.infer

export const DataTxtSchema = type('string').describe(
  'Data response in `csv`, `tsv`, `tsv-excel`, `ssv`, `ssv-comma`, `markdown`, `html` formats.\n',
)

export type DataTxt = typeof DataTxtSchema.infer

export const DataJsonFormats1Schema = type(
  type(type(type(DataJsonSchema).or(DataDatatableSchema)).or(DataCsvjsonarraySchema)).or(
    DataArraySchema,
  ),
)
  .or(DataTxtSchema)
  .describe(
    'Depending on the `format` given to a data query, any of the following may be returned.\n',
  )

export type DataJsonFormats1 = typeof DataJsonFormats1Schema.infer

export const DataJsonFormats2Schema = type(DataJson2Schema)
  .or(DataJsonFormats1Schema)
  .describe(
    'Depending on the `format` given to a data query, any of the following may be returned.\n',
  )

export type DataJsonFormats2 = typeof DataJsonFormats2Schema.infer

export const Jsonwrap2Schema = type({
  'api?': ApiSchema,
  'agents?': AgentsSchema,
  'versions?': VersionsSchema,
  'summary?': type({
    'nodes?': type(NodeWithDataStatisticsSchema).array(),
    'contexts?': type(
      type({
        'id?': type('string').describe('the context id.'),
        'is?': Jsonwrap2ItemsCountSchema,
        'ds?': Jsonwrap2ItemsCountSchema,
        'al?': Jsonwrap2AlertsCountSchema,
        'sts?': type(Jsonwrap2StsSchema).or(Jsonwrap2StsRawSchema),
      }).describe(
        'An object describing a unique context. `is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
      ),
    ).array(),
    'instances?': type(
      type({
        'id?': type('string').describe('the id of the instance.'),
        'nm?': type('string').describe(
          'the name of the instance (may be absent when it is the same with the id)',
        ),
        'ni?': type('unknown').describe(
          'the node index id this instance belongs to. The UI uses this to compone the fully qualified name of the instance, using the node hostname to present it to users and its machine guid to add it to filters.',
        ),
        'ds?': Jsonwrap2ItemsCountSchema,
        'al?': Jsonwrap2AlertsCountSchema,
        'sts?': type(Jsonwrap2StsSchema).or(Jsonwrap2StsRawSchema),
      }).describe(
        'An object describing an instance. `ds` stands for dimensions, `al` for alerts, `sts` for statistics.\n',
      ),
    ).array(),
    'dimensions?': type(
      type({
        'id?': type('string').describe('the id of the dimension.'),
        'nm?': type('string').describe(
          'the name of the dimension (may be absent when it is the same with the id)',
        ),
        'ds?': Jsonwrap2ItemsCountSchema,
        'sts?': type(Jsonwrap2StsSchema).or(Jsonwrap2StsRawSchema),
      }).describe(
        'An object describing a unique dimension. `ds` stands for `dimensions`, `sts` for statistics.\n',
      ),
    ).array(),
    'labels?': type(
      type({
        'id?': type('string').describe('the key of the label.'),
        'ds?': Jsonwrap2ItemsCountSchema,
        'sts?': type(Jsonwrap2StsSchema).or(Jsonwrap2StsRawSchema),
        'vl?': type(
          type({
            'id?': type('string').describe('The value string'),
            'ds?': Jsonwrap2ItemsCountSchema,
            'sts?': type(Jsonwrap2StsSchema).or(Jsonwrap2StsRawSchema),
          }),
        )
          .array()
          .describe('An array of values for this key.\n'),
      }).describe(
        'An object describing a label key. `ds` stands for `dimensions`, `sts` for statistics.\n',
      ),
    ).array(),
    'alerts?': type(Jsonwrap2AlertsCountSchema)
      .array()
      .describe(
        'An array of all the unique alerts running, grouped by alert name (`nm` is available here)\n',
      ),
  }).describe(
    'Summarized information about nodes, contexts, instances, labels, alerts, and dimensions. The items returned are determined by the scope of the query only, however the statistical data in them are influenced by the filters of the query. Using this information the dashboard allows users to slice and dice the data by filtering and grouping.\n',
  ),
  'totals?': type({
    'nodes?': Jsonwrap2ItemsCountSchema,
    'contexts?': Jsonwrap2ItemsCountSchema,
    'instances?': Jsonwrap2ItemsCountSchema,
    'dimensions?': Jsonwrap2ItemsCountSchema,
    'label_keys?': Jsonwrap2ItemsCountSchema,
    'label_key_values?': Jsonwrap2ItemsCountSchema,
  }),
  'functions?': 'string[]',
  'db?': type({
    'tiers?': type('number.integer').describe('The number of tiers this server is using.\n'),
    'update_every?': type('number.integer').describe(
      'The minimum update every, in seconds, for all tiers and all metrics aggregated into this query.\n',
    ),
    'first_entry?': type('number.integer').describe(
      'The minimum unix epoch timestamp of the retention across all tiers for all metrics aggregated into this query.\n',
    ),
    'last_entry?': type('number.integer').describe(
      'The maximum unix epoch timestamp of the retention across all tier for all metrics aggregated into this query.\n',
    ),
    'per_tier?': type(
      type({
        'tier?': type('number.integer').describe('The tier number of this tier, starting at 0.\n'),
        'queries?': type('number.integer').describe(
          'The number of queries executed on this tier. Usually one query per metric is made, but the query may cross multiple tier, in which case more than one query per metric is made.\n',
        ),
        'points?': type('number.integer').describe('The number of points read from this tier.\n'),
        'update_every?': type('number.integer').describe(
          'The minimum resolution of all metrics queried on this tier.\n',
        ),
        'first_entry?': type('number.integer').describe(
          "The minimum unix epoch timestamp available across all metrics that used this tier. This reflects the oldest timestamp of the tier's retention.\n",
        ),
        'last_entry?': type('unknown').describe(
          "The maximum unix epoch timestamp available across all metrics that used this tier. This reflects the newest timestamp of the tier's retention.\n",
        ),
      }),
    )
      .array()
      .describe(
        'An array with information for each of the tiers available, related to this query.\n',
      ),
    'units?': type('string | string[]').describe('The units of the database data\n'),
    'dimensions?': type({
      'ids?': type('string[]').describe(
        'An array with the dimension ids that uniquely identify the dimensions for this query. It is the same with `view.dimensions.ids`.\n',
      ),
      'units?': type('string[]').describe(
        'An array with the units each dimension has in the database (independent of group-by aggregation that may override the units).\n',
      ),
      'sts?': type(Jsonwrap2StsSchema)
        .or(Jsonwrap2StsRawSchema)
        .describe('Statistics about the data collection points used for each dimension.\n'),
    }),
  }),
  'view?': type({
    'title?': type('string').describe('The title the chart should have.\n'),
    'format?': type('string').describe(
      'The format the `result` top level member has. Available on when `debug` flag is set.\n',
    ),
    'options?': type('string[]').describe(
      'An array presenting all the options given to the query. Available on when `debug` flag is set.\n',
    ),
    'time_group?': type('string').describe(
      'The same as the parameter `time_group`. Available on when `debug` flag is set.\n',
    ),
    'after?': type('number.integer').describe(
      'The oldest unix epoch timestamp of the data returned in the `result`.\n',
    ),
    'before?': type('number.integer').describe(
      'The newest unix epoch timestamp of the data returned in the `result`.\n',
    ),
    'cardinality?': type({
      folded: type('number.integer').describe(
        'The number of dimensions folded into the `remaining` aggregate.',
      ),
      cut: type('number').describe(
        'The largest folded absolute sum contribution - the ranking cut.',
      ),
    }).describe(
      "Present only when the query's `cardinality_limit` (or `limit`) folded dimensions into the `remaining` aggregate.\nAggregators merging limited responses from many agents use `cut` to prove whether their merged top-N is exact: a dimension this agent did not return contributes at most `cut`, so when the N-th ranked merged candidate exceeds the sum of all agents' cuts, no hidden dimension can outrank it.\n",
    ),
    'partial_data_trimming?': type({
      'max_update_every?': type('number.integer').describe(
        'The live-tail trimming budget in seconds, computed as two times the maximum `update_every` for all metrics aggregated into the query.\nTrimming is by default enabled at `view.before - max_update_every`, but only when `view.before >= now - max_update_every`.\n',
      ),
      'expected_after?': type('number.integer').describe(
        'The timestamp at which trimming can be enabled.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
      ),
      'trimmed_after?': type('number.integer').describe(
        'The timestamp at which trimming has been applied.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
      ),
    }).describe(
      'Information related to trimming of the last few points of the `result`, that was required to remove (increasing) partial data.\nFinal trimming is disabled when the `raw` option is given to the query, but this metadata is still available for raw responses.\nThis object is available when the `debug` or `raw` flag is set.\n',
    ),
    'points?': type('number.integer').describe(
      'The number of points in `result`. Available only when `raw` is given.\n',
    ),
    'units?': type('string | string[]').describe('The units of the query.\n'),
    'chart_type?': type("'line' | 'area' | 'stacked'").describe(
      'The default chart type of the query.\n',
    ),
    'dimensions?': type({
      'grouped_by?': type(
        "'selected' | 'dimension' | 'instance' | 'node' | 'context' | 'units' | 'label:key1' | 'label:key2' | 'label:keyN'",
      )
        .array()
        .describe('An array with the order of the groupings performed.\n'),
      'ids?': type('string[]').describe(
        'An array with the dimension ids that uniquely identify the dimensions for this query.\n',
      ),
      'names?': type('string[]').describe(
        'An array with the dimension names to be presented to users. Names may be overlapping, but IDs are not.\n',
      ),
      'priorities?': type('number.integer[]').describe(
        'An array with the relative priorities of the dimensions.\nNumbers may not be sequential or unique. The application is expected to order by this and then by name.\n',
      ),
      'aggregated?': type('number.integer[]').describe(
        'An array with the number of source metrics aggregated into each dimension.\n',
      ),
      'units?': type('string[]').describe('An array with the units each dimension has.\n'),
      'sts?': type(Jsonwrap2StsSchema)
        .or(Jsonwrap2StsRawSchema)
        .describe('Statistics about the view points for each dimension.\n'),
      'labels?': type({
        'label_key1?': type(
          type('string[]').describe(
            'An array having one entry for each of the values this label key has for the given dimension.\n',
          ),
        )
          .array()
          .describe('An array having one entry for each of the dimensions of the query.\n'),
      }).describe(
        'The labels associated with each dimension in the query.\nThis object is only available when the `group-by-labels` option is given to the query.\n',
      ),
    }).describe('Detailed information about the chart dimensions included in the `result`.\n'),
    'min?': type('number').describe('The minimum value of all points included in the `result`.\n'),
    'max?': type('number').describe('The maximum value of all points included in the `result`.\n'),
  }),
  'result?': DataJsonFormats2Schema,
  'timings?': type({}),
}).describe('Data response with `format=json2`\n')

export type Jsonwrap2 = typeof Jsonwrap2Schema.infer

export const NodeFullSchema = type(NodeBasicSchema).and(
  type({
    'version?': type('string').describe('The version of the Netdata Agent the node runs.'),
    'hops?': type('number.integer').describe(
      'How many hops away from the origin node, the queried one is. 0 means the Agent itself is the origin node.',
    ),
    'state?': type("'reachable' | 'stale' | 'offline'").describe(
      'The current state of the node on this Agent.',
    ),
  }),
)

export type NodeFull = typeof NodeFullSchema.infer

export const Context2BasicSchema = type({
  'family?': 'string',
  'priority?': 'number.integer',
  'first_entry?': 'number.integer',
  'last_entry?': 'number.integer',
  'live?': 'boolean',
})

export type Context2Basic = typeof Context2BasicSchema.infer

export const Contexts2Schema = type({
  'api?': ApiSchema,
  'agents?': AgentsSchema,
  'versions?': VersionsSchema,
  'contexts?': type({ '[string]': Context2BasicSchema }),
}).describe(
  '`/api/v2/contexts` and `/api/v2/q` response about multi-node contexts hosted by a Netdata Agent.\n',
)

export type Contexts2 = typeof Contexts2Schema.infer

export const Jsonwrap1Schema = type({
  'api?': type('number').describe('The API version this conforms to.'),
  'id?': type('string').describe('The unique id of the chart.'),
  'name?': type('string').describe('The name of the chart.'),
  'update_every?': type('number').describe(
    'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database (independently of the current view).',
  ),
  'view_update_every?': type('number').describe(
    'The current view appropriate update frequency of this chart, in seconds. There is no point to request chart refreshes, using the same settings, more frequently than this.',
  ),
  'first_entry?': type('number').describe(
    'The UNIX timestamp of the first entry (the oldest) in the round robin database (independently of the current view).',
  ),
  'last_entry?': type('number').describe(
    'The UNIX timestamp of the latest entry in the round robin database (independently of the current view).',
  ),
  'after?': type('number').describe(
    'The UNIX timestamp of the first entry (the oldest) returned in this response.',
  ),
  'before?': type('number').describe(
    'The UNIX timestamp of the latest entry returned in this response.',
  ),
  'min?': type('number').describe(
    'The minimum value returned in the current view. This can be used to size the y-series of the chart.',
  ),
  'max?': type('number').describe(
    'The maximum value returned in the current view. This can be used to size the y-series of the chart.',
  ),
  'dimension_names?': type('string[]').describe(
    'The dimension names of the chart as returned in the current view.',
  ),
  'dimension_ids?': type('string[]').describe(
    'The dimension IDs of the chart as returned in the current view.',
  ),
  'latest_values?': type('string[]').describe(
    'The latest values collected for the chart (independently of the current view).',
  ),
  'view_latest_values?': type('string[]').describe(
    'The latest values returned with this response.',
  ),
  'dimensions?': type('number').describe('The number of dimensions returned.'),
  'points?': type('number').describe('The number of rows / points returned.'),
  'format?': type('string').describe('The format of the result returned.'),
  'chart_variables?': type({ '[string]': ChartVariablesSchema }),
  'result?': DataJsonFormats1Schema,
}).describe(
  'Response will contain the appropriate subtype, e.g. data_json depending on the requested format.',
)

export type Jsonwrap1 = typeof Jsonwrap1Schema.infer

export const AlarmsSchema = type({
  'hostname?': 'string',
  'latest_alarm_log_unique_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': 'boolean',
  'now?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'alarms?': type({
    'chart-name.alarm-name?': type({
      'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'name?': type('string').describe('Full alarm name.'),
      'chart?': 'string',
      'family?': 'string',
      'active?': type('boolean').describe(
        'Will be false only if the alarm is disabled in the configuration.',
      ),
      'disabled?': type('boolean').describe(
        'Whether the health check for this alarm has been disabled via a health command API DISABLE command.',
      ),
      'silenced?': type('boolean').describe(
        'Whether notifications for this alarm have been silenced via a health command API SILENCE command.',
      ),
      'exec?': 'string',
      'recipient?': 'string',
      'source?': 'string',
      'units?': 'string',
      'info?': 'string',
      'status?': 'string',
      'last_status_change?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'last_updated?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'next_update?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'update_every?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'delay_up_duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'delay_down_duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'delay_max_duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'delay_multiplier?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'delay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'delay_up_to_timestamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'value_string?': 'string',
      'no_clear_notification?': 'boolean',
      'lookup_dimensions?': 'string',
      'db_after?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'db_before?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'lookup_method?': 'string',
      'lookup_after?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'lookup_before?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'lookup_options?': 'string',
      'calc?': 'string',
      'calc_parsed?': 'string',
      'warn?': 'string',
      'warn_parsed?': 'string',
      'crit?': 'string',
      'crit_parsed?': 'string',
      'warn_repeat_every?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'crit_repeat_every?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'green?': 'string',
      'red?': 'string',
      'value?': 'number',
    }),
  }),
})

export type Alarms = typeof AlarmsSchema.infer

export const AlarmLogEntrySchema = type({
  'hostname?': 'string',
  'unique_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'alarm_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'alarm_event_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string',
  'chart?': 'string',
  'family?': 'string',
  'processed?': 'boolean',
  'updated?': 'boolean',
  'exec_run?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'exec_failed?': 'boolean',
  'exec?': 'string',
  'recipient?': 'string',
  'exec_code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string',
  'units?': 'string',
  'when?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'non_clear_duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'status?': 'string',
  'old_status?': 'string',
  'delay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'delay_up_to_timestamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'updated_by_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'updates_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value_string?': 'string',
  'old_value_string?': 'string',
  'silenced?': 'string',
  'info?': 'string',
  'value?': 'number | null',
  'old_value?': 'number | null',
})

export type AlarmLogEntry = typeof AlarmLogEntrySchema.infer

export const AlarmsValuesSchema = type({
  'hostname?': 'string',
  'alarms?': type({
    '[string]': type({
      'id?': 'number.integer',
      'value?': 'number.integer',
      'last_updated?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      'status?':
        "'REMOVED' | 'UNDEFINED' | 'UNINITIALIZED' | 'CLEAR' | 'RAISED' | 'WARNING' | 'CRITICAL' | 'UNKNOWN'",
    }),
  }).describe('HashMap with keys being alarm names'),
})

export type AlarmsValues = typeof AlarmsValuesSchema.infer

export const AclkStateSchema = type({
  'aclk-available?': type('string').describe(
    'Describes whether this Agent is capable of connection to the Cloud. False means Agent has been built without ACLK component either on purpose (user choice) or due to missing dependency.\n',
  ),
  'aclk-version?': type('number.integer').describe(
    'Describes which ACLK version is currently used.',
  ),
  'protocols-supported?': type('string[]').describe(
    'List of supported protocols for communication with Cloud.',
  ),
  'Agent-claimed?': type('boolean').describe(
    "Informs whether this Agent has been added to a space in the cloud (User has to perform claiming). If false (user didn't perform claiming) Agent will never attempt any cloud connection.",
  ),
  'claimed_id?': type('string.uuid').describe(
    'Unique ID this Agent uses to identify when connecting to cloud',
  ),
  'online?': type('boolean').describe(
    'Informs if this Agent was connected to the cloud at the time this request has been processed.',
  ),
  'used-cloud-protocol?': type("'Old' | 'New'").describe(
    'Informs which protocol is used to communicate with cloud',
  ),
})

export type AclkState = typeof AclkStateSchema.infer

export const WeightsResultLimitSchema = type({
  limit: type('number.integer >= 1').describe('requested cap after alias precedence'),
  total: type('number.integer >= 0').describe(
    'eligible dimensions or complete groups before limiting',
  ),
  returned: type('number.integer >= 0').describe(
    'retained dimensions or groups, excluding parent rows',
  ),
  unit: "'dimensions' | 'groups'",
  truncated: type('boolean').describe('true exactly when total is greater than returned'),
  summary_scope: type("'all'").describe(
    'retained parent summaries cover all contributing metrics, including omitted children',
  ),
}).describe(
  'Present only for a positive weights result cap. Parent summaries and analyzed counts cover the complete query.',
)

export type WeightsResultLimit = typeof WeightsResultLimitSchema.infer

export const MetricCorrelationsSchema = type({
  'result_limit?': WeightsResultLimitSchema,
  'after?': type('number.integer').describe('the start time of the highlighted window'),
  'before?': type('number.integer').describe('the end time of the highlighted window'),
  'duration?': type('number.integer').describe('the duration of the highlighted window'),
  'points?': type('number.integer').describe('the points of the highlighted window'),
  'baseline_after?': type('number.integer').describe('the start time of the baseline window'),
  'baseline_before?': type('number.integer').describe('the end time of the baseline window'),
  'baseline_duration?': type('number.integer').describe('the duration of the baseline window'),
  'baseline_points?': type('number.integer').describe('the points of the baseline window'),
  'group?': type('string').describe('the grouping method across time'),
  'method?': type('string').describe('the correlation method used'),
  'options?': type('string').describe('a comma separated list of the query options set'),
  'correlated_dimensions?': type('unknown').describe(
    'the number of contributing dimensions before result limiting',
  ),
  'total_dimensions_count?': type('number.integer').describe(
    'the total number of dimensions evaluated',
  ),
  'statistics?': type({
    'query_time_ms?': 'number',
    'db_queries?': 'number.integer',
    'db_points_read?': 'number.integer',
    'query_result_points?': 'number.integer',
    'binary_searches?': 'number.integer',
  }),
  'correlated_charts?': type({
    'chart-id1?': type({
      'context?': 'string',
      'dimensions?': type({ 'dimension1-name?': 'number', 'dimension2-name?': 'number' }),
    }),
    'chart-id2?': type({
      'context?': 'string',
      'dimensions?': type({ 'dimension1-name?': 'number', 'dimension2-name?': 'number' }),
    }),
  }).describe('An object containing chart objects with their metrics correlations.'),
})

export type MetricCorrelations = typeof MetricCorrelationsSchema.infer

export const Weights2Schema = type({
  'result_limit?': WeightsResultLimitSchema,
  'correlated_dimensions?': type('number.integer').describe(
    'the number of contributing physical dimensions before result limiting or grouping',
  ),
  'total_dimensions_count?': type('number.integer').describe(
    'the total number of dimensions evaluated before result limiting',
  ),
})

export type Weights2 = typeof Weights2Schema.infer

export const WeightedDimensionSchema = type('number')

export type WeightedDimension = typeof WeightedDimensionSchema.infer

export const WeightedChartSchema = type({
  'weight?': type('number').describe('The average weight of the context.'),
  'dimensions?': type({ '[string]': WeightedDimensionSchema }).describe(
    'A dictionary of weighted dimensions.',
  ),
})

export type WeightedChart = typeof WeightedChartSchema.infer

export const WeightedContextSchema = type({
  'weight?': type('number').describe('The average weight of the context.'),
  'charts?': type({ '[string]': WeightedChartSchema }).describe(
    'A dictionary of weighted chart objects.',
  ),
})

export type WeightedContext = typeof WeightedContextSchema.infer

export const WeightsSchema = type({
  'result_limit?': WeightsResultLimitSchema,
  'after?': type('number.integer').describe('the start time of the highlighted window'),
  'before?': type('number.integer').describe('the end time of the highlighted window'),
  'duration?': type('number.integer').describe('the duration of the highlighted window'),
  'points?': type('number.integer').describe('the points of the highlighted window'),
  'baseline_after?': type('number.integer').describe('the start time of the baseline window'),
  'baseline_before?': type('number.integer').describe('the end time of the baseline window'),
  'baseline_duration?': type('number.integer').describe('the duration of the baseline window'),
  'baseline_points?': type('number.integer').describe('the points of the baseline window'),
  'group?': type('string').describe('the grouping method across time'),
  'method?': type('string').describe('the correlation method used'),
  'options?': type('string').describe('a comma separated list of the query options set'),
  'correlated_dimensions?': type('unknown').describe(
    'the number of contributing dimensions before result limiting',
  ),
  'total_dimensions_count?': type('number.integer').describe(
    'the total number of dimensions evaluated',
  ),
  'statistics?': type({
    'query_time_ms?': 'number',
    'db_queries?': 'number.integer',
    'db_points_read?': 'number.integer',
    'query_result_points?': 'number.integer',
    'binary_searches?': 'number.integer',
  }),
  'contexts?': type({ '[string]': WeightedContextSchema }).describe(
    'A dictionary of weighted context objects.',
  ),
})

export type Weights = typeof WeightsSchema.infer

export const ConfigSchemaSchema = type({
  'jsonSchema?': type({}).describe(
    'Standard JSON Schema object describing the schema of each configurable entity.',
  ),
  'uiSchema?': type({}).describe(
    'Schema for react-json-schema-form to drive the UI. Provides additional UI-specific configuration.',
  ),
})

export type ConfigSchema = typeof ConfigSchemaSchema.infer

export const ConfigEntitySchema = type({
  'type?': type('string').describe(
    "Can be 'single' for entities appearing once, 'template' for entities supporting multiple instances, or 'job' for jobs belonging to a template.",
  ),
  'status?': type('string').describe(
    "The current status of the entity. Values include 'accepted', 'running', 'failed', 'disabled', 'incomplete', or 'orphan'.",
  ),
  'cmds?': type('string[]').describe('An array of the possible actions supported by this entity.'),
  'source_type?': type('string').describe(
    "The source type of the configuration (e.g., 'internal', 'stock', 'user', 'discovered', 'dyncfg').",
  ),
  'source?': type('string').describe(
    'Additional information about the source, formatted as comma-separated name-value pairs.',
  ),
  'sync?': type('boolean').describe(
    'Indicates if this is an internal module (true) or an external plugin (false).',
  ),
  'user_disabled?': type('boolean').describe('True if the entity is disabled by the user.'),
  'restart_required?': type('boolean').describe(
    'True if the entity requires a restart after addition or update.',
  ),
  'plugin_rejected?': type('boolean').describe(
    'True if a previously saved configuration failed to apply after a restart.',
  ),
  'payload?': type({ 'available?': 'boolean' }).describe(
    "Object containing at least an 'available' boolean indicating if there's a saved configuration for this entity.",
  ),
  'saves?': type('number.integer').describe(
    'The number of times this configuration has been saved to disk by the dynamic configuration manager.',
  ),
  'created_ut?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp in microseconds when this dynamic configuration was first created.'),
  'modified_ut?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp in microseconds when this dynamic configuration was last modified.'),
  'template?': type('string').describe(
    "Shows the template the job belongs to, applicable when type is 'job'.",
  ),
})

export type ConfigEntity = typeof ConfigEntitySchema.infer

export const ConfigAttentionSchema = type({
  'degraded?': 'boolean',
  'restart_required?': 'number.integer',
  'plugin_rejected?': 'number.integer',
  'status_failed?': 'number.integer',
  'status_incomplete?': 'number.integer',
})

export type ConfigAttention = typeof ConfigAttentionSchema.infer

export const ConfigTreeSchema = type({
  'version?': type('number.integer').describe(
    'The version of dynamic configuration supported by the Netdata Agent.',
  ),
  'tree?': type({ '[string]': type({ '[string]': ConfigEntitySchema }) }).describe(
    'A map of configuration entity paths, each containing one or more configurable entities.',
  ),
  'attention?': ConfigAttentionSchema,
})

export type ConfigTree = typeof ConfigTreeSchema.infer

export const ConfigDefaultResponseSchema = type({
  'status?': type('number.integer').describe('The HTTP status code of the response.'),
  'message?': type('string').describe(
    'A descriptive message about the response or the action taken.',
  ),
  'data?': type('unknown').describe(
    'The data payload of the response, contents vary depending on the specific request and action.',
  ),
})

export type ConfigDefaultResponse = typeof ConfigDefaultResponseSchema.infer

export const ClaimResponseSchema = type({
  'success?': type('boolean').describe(
    'Present only for claim action responses (when key is provided).\ntrue = claiming succeeded, false = claiming failed.\nNot present in info responses (when requesting claim status without key).\n',
  ),
  'message?': type('string').describe(
    'Result message. Present only for claim action responses.\n- Success: "ok"\n- Failure: Reason the claim failed (e.g., "Failed: token is expired, not found, or invalid", "Failed: Netdata Cloud is unavailable")\n- HTTP 400: "invalid key" or "invalid parameters"\n',
  ),
  cloud: type({
    id: type('number.integer >= 0').describe('Cloud connection ID counter.'),
    status: type("'available' | 'offline' | 'indirect' | 'online' | 'banned'").describe(
      'Current cloud connection status of the agent.\n- available: Not claimed yet, can be claimed\n- offline: Claimed but currently disconnected\n- indirect: Connected through parent agent\n- online: Claimed and connected (cannot re-claim)\n- banned: Banned from cloud (cannot claim)\n',
    ),
    since: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix timestamp of the latest cloud connection state change.'),
    age: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Signed difference in seconds between response generation time and `since`; may be negative after a backward system-clock adjustment.',
      ),
    url: type('string | null').describe(
      'Netdata Cloud URL. Emitted for every status and may be null when the active ACLK URL is unavailable.\nFor banned status, the current runtime emits this member twice from two URL sources; OpenAPI represents it as one logical property.\n',
    ),
    reason: type('string').describe(
      'Status explanation or connection error; an empty string when online.',
    ),
    'claim_id?': type('string').describe(
      'Present for banned, offline, online, and indirect statuses.\nContains the canonical claim UUID when one is available; it can be empty when no claim ID is available.\n',
    ),
    'next_check?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Unix timestamp of the next connection attempt; present only for offline status when scheduled in the future.',
      ),
    'next_in?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
      .describe('Seconds until `next_check`; present only when `next_check` is present.'),
  }).describe('Current Netdata Cloud connection state.'),
  'can_be_claimed?': type('boolean').describe(
    'Whether the agent can currently be claimed. Present in info and error responses.\ntrue for available/offline/indirect states, false for online/banned.\n',
  ),
  'key_filename?': type('string').describe(
    'Full path to the file containing the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\nNot present after a successful claim or if no verification key file has ever been published successfully.\nPlatform-specific path (Linux: /var/lib/netdata/..., Windows: C:\\...).\n',
  ),
  'cmd?': type('string').describe(
    'OS-specific command to retrieve the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n- Linux: "sudo cat /var/lib/netdata/netdata_random_session_id"\n- Docker: "docker exec netdata cat /var/lib/netdata/netdata_random_session_id"\n- Windows: "more C:\\path\\to\\netdata_random_session_id"\n',
  ),
  'help?': type('string').describe(
    'Human-readable instructions for obtaining the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n',
  ),
  agent: type({
    'mg?': type('string').describe('Machine GUID.'),
    'nd?': type('string | null').describe('Node ID (UUID); null until the node has one.'),
    'nm?': type('string').describe('Hostname.'),
    'now?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix timestamp the response was generated.'),
  }).describe('Identity of this agent. Present in every response.'),
})

export type ClaimResponse = typeof ClaimResponseSchema.infer

export const ScopeNodesParamsSchema = type('string')
export const ScopeContextsParamsSchema = type('string')
export const ScopeInstancesParamsSchema = type('string')
export const ScopeLabelsParamsSchema = type('string')
export const ScopeDimensionsParamsSchema = type('string')
export const FilterNodesParamsSchema = type('string')
export const FilterContextsParamsSchema = type('string')
export const FilterInstancesParamsSchema = type('string')
export const FilterLabelsParamsSchema = type('string')
export const FilterAlertsParamsSchema = type('string')
export const FilterDimensionsParamsSchema = type('string')
export const DataFormat1ParamsSchema = type(
  "'json' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
)
export const DataFormat2ParamsSchema = type(
  "'json' | 'json2' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
)
export const DataQueryOptionsParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(
    type.enumerated(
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
    ),
  ).array(),
)
export const DataTimeGroup1ParamsSchema = type.enumerated(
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
)
export const DataTimeGroup2ParamsSchema = type.enumerated(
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
)
export const DataTimeGroupOptions1ParamsSchema = type('unknown')
  .pipe((data) => (data === '' ? undefined : data))
  .to('string')
export const DataTimeGroupOptions2ParamsSchema = type('unknown')
  .pipe((data) => (data === '' ? undefined : data))
  .to('string')
export const DataLimitParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
export const CardinalityLimitParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
export const WeightsLimitParamsSchema = type('unknown').pipe(
  (data) => (data === '' ? undefined : data),
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const WeightsCardinalityLimitParamsSchema = type('unknown').pipe(
  (data) => (data === '' ? undefined : data),
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)
export const ContextsQueryOptionsParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(
    "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
  ).array(),
)
export const DataTimeResampling1ParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const DataTimeResampling2ParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const TimeoutMSParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const TimeoutSecsParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const BeforeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const AfterParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const BaselineBeforeParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const BaselineAfterParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PointsParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const TierParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const CallbackParamsSchema = type('string')
export const FilenameParamsSchema = type('string')
export const TqxParamsSchema = type('string')
export const ContextOptions1ParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(
    "'full' | 'all' | 'charts' | 'dimensions' | 'labels' | 'uuids' | 'queue' | 'flags' | 'deleted' | 'deepscan' | 'rfc3339'",
  ).array(),
)
export const ChartParamsSchema = type('string')
export const ContextParamsSchema = type('string')
export const DimensionParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const DimensionsParamsSchema = type('unknown')
  .pipe((data) => (data === '' ? undefined : data))
  .to('string')
export const ChartLabelKeyParamsSchema = type('string')
export const ChartLabelsFilterParamsSchema = type('string')
export const WeightMethodsParamsSchema = type("'ks2' | 'volume' | 'anomaly-rate' | 'value'")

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
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'api?': ApiSchema,
      'agents?': AgentsSchema,
      'versions?': VersionsSchema,
      'nodes?': type(NodeFullSchema).array(),
    }).describe('`/api/v2/nodes` response for all nodes hosted by a Netdata Agent.\n')['~standard'],
  },
})

export const getApiV3NodesHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'api?': ApiSchema,
      'agents?': AgentsSchema,
      'versions?': VersionsSchema,
      'nodes?': type(NodeFullSchema).array(),
    }).describe('`/api/v3/nodes` response for all nodes hosted by a Netdata Agent.\n')['~standard'],
  },
})

export const getApiV2ContextsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': Contexts2Schema['~standard'] },
})

export const getApiV3ContextsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': Contexts2Schema['~standard'] },
})

export const getApiV2QHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': Contexts2Schema['~standard'] },
})

export const getApiV3QHandler = defineHandler({
  query: {
    '~standard': type({
      q: 'string',
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'minify' | 'debug' | 'config' | 'instances' | 'values' | 'summary' | 'mcp' | 'dimensions' | 'labels' | 'priorities' | 'titles' | 'rfc3339'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': Contexts2Schema['~standard'] },
})

export const getApiV1InfoHandler = defineHandler({
  response: { '~standard': InfoSchema['~standard'] },
})

export const getApiV1ChartsHandler = defineHandler({
  response: { '~standard': ChartSummarySchema['~standard'] },
})

export const getApiV1ChartHandler = defineHandler({
  query: { '~standard': type({ 'chart?': 'string' })['~standard'] },
  response: { '~standard': ChartSchema['~standard'] },
})

export const getApiV1ContextsHandler = defineHandler({
  query: {
    '~standard': type({
      'dimensions?': 'string',
      'chart_label_key?': 'string',
      'chart_labels_filter?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'full' | 'all' | 'charts' | 'dimensions' | 'labels' | 'uuids' | 'queue' | 'flags' | 'deleted' | 'deepscan' | 'rfc3339'",
        ).array(),
      ),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContextSummarySchema['~standard'] },
})

export const getApiV1ContextHandler = defineHandler({
  query: {
    '~standard': type({
      'context?': 'string',
      'dimensions?': 'string',
      'chart_label_key?': 'string',
      'chart_labels_filter?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'full' | 'all' | 'charts' | 'dimensions' | 'labels' | 'uuids' | 'queue' | 'flags' | 'deleted' | 'deepscan' | 'rfc3339'",
        ).array(),
      ),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContextSchema['~standard'] },
})

export const getApiV3ContextHandler = defineHandler({
  query: {
    '~standard': type({
      context: 'string',
      'dimensions?': 'string',
      'chart_label_key?': 'string',
      'chart_labels_filter?': 'string',
      'options?': 'string',
      'after?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'before?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ContextSchema['~standard'] },
})

export const getApiV1ConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'action?': "'tree' | 'schema' | 'get' | 'enable' | 'disable' | 'restart'",
      'id?': 'string',
      'path?': 'string',
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(type(ConfigDefaultResponseSchema).or(ConfigTreeSchema)).or(
      ConfigSchemaSchema,
    )['~standard'],
  },
})

export const postApiV1ConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'action?': "'add' | 'test' | 'update'",
      'id?': 'string',
      'name?': 'string',
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ConfigDefaultResponseSchema['~standard'] },
})

export const getApiV2DataHandler = defineHandler({
  query: {
    '~standard': type({
      'group_by?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'dimension' | 'instance' | 'percentage-of-instance' | 'label' | 'node' | 'context' | 'units' | 'selected'",
        ).array(),
      ),
      'group_by_label?': 'string',
      'aggregation?': "'min' | 'max' | 'avg' | 'average' | 'sum' | 'percentage' | 'extremes'",
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'scope_instances?': 'string',
      'scope_labels?': 'string',
      'scope_dimensions?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'instances?': 'string',
      'labels?': 'string',
      'alerts?': 'string',
      'dimensions?': 'string',
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'points?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'time_group?': type.enumerated(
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
      ),
      'time_group_options?': 'string',
      'time_resampling?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'format?':
        "'json' | 'json2' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'callback?': 'string',
      'filename?': 'string',
      'tqx?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(Jsonwrap2Schema).or(DataJsonFormats2Schema)['~standard'] },
})

export const getApiV3DataHandler = defineHandler({
  query: {
    '~standard': type({
      'group_by?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'dimension' | 'instance' | 'percentage-of-instance' | 'label' | 'node' | 'context' | 'units' | 'selected'",
        ).array(),
      ),
      'group_by_label?': 'string',
      'aggregation?': "'min' | 'max' | 'avg' | 'average' | 'sum' | 'percentage' | 'extremes'",
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'scope_instances?': 'string',
      'scope_labels?': 'string',
      'scope_dimensions?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'instances?': 'string',
      'labels?': 'string',
      'alerts?': 'string',
      'dimensions?': 'string',
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'points?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'time_group?': type.enumerated(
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
      ),
      'time_group_options?': 'string',
      'time_resampling?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'format?':
        "'json' | 'json2' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'callback?': 'string',
      'filename?': 'string',
      'tqx?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(Jsonwrap2Schema).or(DataJsonFormats2Schema)['~standard'] },
})

export const getApiV1DataHandler = defineHandler({
  query: {
    '~standard': type({
      'chart?': 'string',
      'context?': 'string',
      'dimension?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'chart_label_key?': 'string',
      'chart_labels_filter?': 'string',
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'points?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'format?':
        "'json' | 'jsonp' | 'csv' | 'tsv' | 'tsv-excel' | 'ssv' | 'ssvcomma' | 'datatable' | 'datasource' | 'html' | 'markdown' | 'array' | 'csvjsonarray'",
      'group?': type.enumerated(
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
      ),
      'group_options?': 'string',
      'gtime?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'callback?': 'string',
      'filename?': 'string',
      'tqx?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(Jsonwrap1Schema).or(DataJsonFormats1Schema)['~standard'] },
})

export const getApiV1AllmetricsHandler = defineHandler({
  query: {
    '~standard': type({
      format: "'shell' | 'prometheus' | 'prometheus_all_hosts' | 'json'",
      'filter?': 'string',
      'variables?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
      'timestamps?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
      'names?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
      'oldunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
      'hideunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
      'server?': 'string',
      'prefix?': 'string',
      'data?': "'as-collected' | 'average' | 'sum'",
    })['~standard'],
  },
})

export const getApiV1BadgeSvgHandler = defineHandler({
  query: {
    '~standard': type({
      'chart?': 'string',
      'dimension?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'group?': type.enumerated(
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
      ),
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'alarm?': 'string',
      'label?': 'string',
      'units?': 'string',
      'label_color?':
        "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
      'value_color?': 'string',
      'text_color_lbl?':
        "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
      'text_color_val?':
        "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
      'multiply?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'divide?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'scale?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'fixed_width_lbl?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'fixed_width_val?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'points?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'group_options?': 'string',
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'refresh?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'auto'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
})

export const getApiV3BadgeSvgHandler = defineHandler({
  query: {
    '~standard': type({
      'chart?': 'string',
      'dimension?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'group?': type.enumerated(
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
      ),
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'alarm?': 'string',
      'label?': 'string',
      'units?': 'string',
      'label_color?':
        "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
      'value_color?': 'string',
      'text_color_lbl?':
        "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
      'text_color_val?':
        "'green' | 'brightgreen' | 'yellow' | 'yellowgreen' | 'orange' | 'red' | 'blue' | 'grey' | 'gray' | 'lightgrey' | 'lightgray' | string",
      'multiply?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'divide?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'scale?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 100'),
      'fixed_width_lbl?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fixed_width_val?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'points?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'group_options?': 'string',
      'precision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'refresh?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'auto'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
})

export const getApiV3AllmetricsHandler = defineHandler({
  query: {
    '~standard': type({
      format: "'shell' | 'prometheus' | 'prometheus_all_hosts' | 'json'",
      'filter?': 'string',
      'variables?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
      'timestamps?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
      'names?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
      'oldunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
      'hideunits?': "'yes' | 'no' | '1' | '0' | 'true' | 'false'",
      'server?': 'string',
      'prefix?': 'string',
      'data?': "'as-collected' | 'average' | 'sum'",
    })['~standard'],
  },
  response: {
    '~standard': type({}).describe('JSON format output (when format=json)')['~standard'],
  },
})

export const getApiV3AlertsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'alert?': 'string',
      'status?': 'string',
      'options?': 'string',
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
      'cardinality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': type({}).describe('Multi-node alert status information')['~standard'] },
})

export const getApiV3AlertTransitionsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'scope_contexts?': 'string',
      'contexts?': 'string',
      'alert?': 'string',
      'transition?': 'string',
      last: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'anchor_gi?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'f_status?': 'string',
      'f_type?': 'string',
      'f_role?': 'string',
      'f_class?': 'string',
      'f_component?': 'string',
      'f_node?': 'string',
      'f_alert?': 'string',
      'f_instance?': 'string',
      'f_context?': 'string',
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
      'cardinality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({}).describe('Alert transition history with pagination support')['~standard'],
  },
})

export const getApiV3AlertConfigHandler = defineHandler({
  query: { '~standard': type({ config: 'string.uuid' })['~standard'] },
  response: { '~standard': type({}).describe('Alert configuration details')['~standard'] },
})

export const getApiV3VariableHandler = defineHandler({
  query: { '~standard': type({ chart: 'string', variable: 'string' })['~standard'] },
  response: { '~standard': type({}).describe('Variable value and calculation trace')['~standard'] },
})

export const getApiV3InfoHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'options?': 'string',
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
      'cardinality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({}).describe('Comprehensive Netdata agent information')['~standard'],
  },
})

export const getApiV3NodeInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'options?': 'string',
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1000n || ctx.mustBe('at least 1000')),
      'cardinality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': type({}).describe('Chart instances organized by node')['~standard'] },
})

export const getApiV3StreamPathHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'options?': 'string',
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'cardinality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'nodes?': type(
        type({
          'hostname?': type('string').describe('Node hostname'),
          'machine_guid?': type('string').describe('Unique node identifier'),
          'parent?': type('string').describe('Hostname of parent node (if any)'),
          'parent_guid?': type('string').describe('Machine GUID of parent node'),
          'streaming_status?': type("'live' | 'stale' | 'offline'").describe(
            'Current streaming connection status',
          ),
          'path?': type('string[]').describe('Complete path from this node to root parent'),
        }),
      )
        .array()
        .describe('Array of nodes with streaming path information'),
      'omitted?': type('number.integer').describe(
        'Number of nodes omitted due to cardinality limit',
      ),
    })['~standard'],
  },
})

export const getApiV3VersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'options?': 'string',
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'cardinality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'versions?': type(
        type({
          'hostname?': type('string').describe('Node hostname'),
          'machine_guid?': type('string').describe('Unique node identifier'),
          'version?': type('string').describe('Netdata agent version string'),
          'build_info?': type('string').describe('Build information and timestamp'),
          'commit_hash?': type('string').describe('Git commit hash of the build'),
          'protocol_version?': type('number.integer').describe(
            'Streaming protocol version supported',
          ),
          'features?': type('string[]').describe('Feature flags and capabilities'),
        }),
      )
        .array()
        .describe('Array of version information per node'),
      'omitted?': type('number.integer').describe(
        'Number of nodes omitted due to cardinality limit',
      ),
    })['~standard'],
  },
})

export const getApiV3ProgressHandler = defineHandler({
  query: { '~standard': type({ transaction: 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'transaction?': type('string.uuid').describe('The transaction ID being tracked'),
      'status?': type("'running' | 'completed' | 'failed' | 'cancelled'").describe(
        'Current status of the function execution',
      ),
      'percentage?': type('number.integer >= 0 & number.integer <= 100').describe(
        'Completion percentage (0-100)',
      ),
      'message?': type('string').describe('Human-readable status message or error description'),
      'done?': type('number.integer').describe('Number of items processed (if applicable)'),
      'all?': type('number.integer').describe('Total number of items to process (if applicable)'),
      'eta_seconds?': type('number.integer').describe(
        'Estimated time remaining in seconds (if available)',
      ),
    })['~standard'],
  },
})

export const getApiV3FunctionHandler = defineHandler({
  query: {
    '~standard': type({
      function: 'string',
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 3600'),
    })['~standard'],
  },
  response: {
    '~standard': type(type({}).describe('Function-specific response data')).or(
      type({
        'transaction?': type('string.uuid').describe('Transaction ID for progress tracking'),
        'message?': type('string').describe('Status message'),
      }),
    )['~standard'],
  },
})

export const postApiV3FunctionHandler = defineHandler({
  query: {
    '~standard': type({
      function: 'string',
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 3600'),
    })['~standard'],
  },
  json: {
    '~standard': type({}).describe('Function-specific parameters (varies by function)')[
      '~standard'
    ],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV3FunctionsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'options?': 'string',
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'cardinality?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10000'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'nodes?': type(
        type({
          'hostname?': type('string').describe('Node hostname'),
          'machine_guid?': type('string').describe('Unique node identifier'),
          'functions?': type(
            type({
              'name?': type('string').describe('Function name'),
              'plugin?': type('string').describe('Plugin providing this function'),
              'description?': type('string').describe('Human-readable function description'),
              'parameters?': type(
                type({ 'name?': 'string', 'required?': 'boolean', 'description?': 'string' }),
              )
                .array()
                .describe('Required or optional parameters'),
            }),
          )
            .array()
            .describe('Functions available on this node'),
        }),
      )
        .array()
        .describe('Array of nodes with their available functions'),
      'omitted?': type('number.integer').describe(
        'Number of nodes omitted due to cardinality limit',
      ),
    })['~standard'],
  },
})

export const getApiV3ConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'action?':
        "'tree' | 'get' | 'schema' | 'update' | 'add' | 'remove' | 'enable' | 'disable' | 'test' | 'restart' | 'userconfig'",
      'path?': 'string',
      'id?': 'string',
      'name?': 'string',
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 10 & number.integer <= 3600'),
    })['~standard'],
  },
  response: { '~standard': type({}).describe('Action-specific response data')['~standard'] },
})

export const postApiV3ConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'action?':
        "'tree' | 'get' | 'schema' | 'update' | 'add' | 'remove' | 'enable' | 'disable' | 'test' | 'restart' | 'userconfig'",
      'path?': 'string',
      'id?': 'string',
      'name?': 'string',
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 10 & number.integer <= 3600'),
    })['~standard'],
  },
  json: { '~standard': type({}).describe('Configuration-specific data structure')['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV3SettingsHandler = defineHandler({
  query: { '~standard': type({ 'file?': "'default' | ''" })['~standard'] },
  response: {
    '~standard': type({
      version: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        )
        .describe('Current version number (auto-incremented on updates)'),
      '+': 'delete',
    })['~standard'],
  },
})

export const putApiV3SettingsHandler = defineHandler({
  query: { '~standard': type({ 'file?': "'default' | ''" })['~standard'] },
  json: {
    '~standard': type({
      version: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow(
          (data, ctx) => data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
        )
        .describe('Current version from GET request'),
      '+': 'delete',
    })['~standard'],
  },
  response: {
    '~standard': type({ 'status?': 'number.integer', 'errorMessage?': 'string' })['~standard'],
  },
})

export const getApiV3StreamInfoHandler = defineHandler({
  query: { '~standard': type({ 'machine_guid?': 'string.uuid' })['~standard'] },
  response: {
    '~standard': type({
      'machine_guid?': type('string.uuid').describe('Node machine GUID'),
      'hostname?': type('string').describe('Node hostname'),
      'streaming_mode?': type("'sender' | 'receiver' | 'both' | 'none'").describe(
        'Streaming mode of this node',
      ),
      'sender?': type({
        'connected?': type('boolean').describe('Whether sender is currently connected to parent'),
        'parent_hostname?': type('string').describe('Hostname of parent node'),
        'uptime_seconds?': type('number.integer').describe('Connection uptime in seconds'),
        'reconnects?': type('number.integer').describe('Number of reconnection attempts'),
        'bytes_sent?': type('number.integer').describe('Total bytes sent'),
        'bytes_compressed?': type('number.integer').describe('Bytes after compression'),
        'compression_ratio?': type('number').describe('Compression ratio (original/compressed)'),
        'buffer_used_bytes?': type('number.integer').describe('Current send buffer usage'),
        'buffer_max_bytes?': type('number.integer').describe('Maximum send buffer size'),
        'buffer_used_percentage?': type('number').describe('Buffer fill percentage'),
        'drops?': type('number.integer').describe(
          'Number of dropped metrics due to buffer overflow',
        ),
      }).describe('Sender (child→parent) streaming information'),
      'receiver?': type({
        'children?': type(
          type({
            'machine_guid?': 'string.uuid',
            'hostname?': 'string',
            'connected?': 'boolean',
            'uptime_seconds?': 'number.integer',
            'bytes_received?': 'number.integer',
            'replication_lag_seconds?': 'number.integer',
          }),
        )
          .array()
          .describe('Connected child nodes'),
      }).describe('Receiver (parent←children) streaming information'),
      'protocol_version?': type('number.integer').describe('Streaming protocol version'),
    })['~standard'],
  },
})

export const postApiV3RtcOfferHandler = defineHandler({
  response: {
    '~standard': type({
      'sdp?': type('string').describe(
        'SDP answer from the server containing session information, media descriptions,\nICE credentials, DTLS fingerprint, and all gathered ICE candidates.\n',
      ),
      'type?': type("'answer'").describe('SDP message type (always "answer" for responses)'),
    })['~standard'],
  },
})

export const getApiV3ClaimHandler = defineHandler({
  query: {
    '~standard': type({
      'key?': 'string.uuid',
      'token?': 'string',
      'url?': 'string.url',
      'rooms?': 'string',
    })['~standard'],
  },
  response: { '~standard': ClaimResponseSchema['~standard'] },
})

export const getApiV3BearerProtectionHandler = defineHandler({
  query: {
    '~standard': type({
      'bearer_protection?': BearerProtectionValueSchema,
      claim_id: 'string',
      machine_guid: 'string',
      node_id: 'string.uuid',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'bearer_protection?': type('boolean').describe(
        'Current bearer protection state after the operation (true = enabled, false = disabled)',
      ),
    })['~standard'],
  },
})

export const getApiV3BearerGetTokenHandler = defineHandler({
  query: {
    '~standard': type({ claim_id: 'string', machine_guid: 'string', node_id: 'string.uuid' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'status?': type('number.integer').describe('HTTP status code (always 200 for success)'),
      'mg?': type('string').describe('Machine GUID of the agent that generated the token'),
      'bearer_protection?': type('boolean').describe(
        'Current bearer protection state (true = enabled, false = disabled)',
      ),
      'token?': type('string.uuid').describe(
        'Bearer token UUID to use in Authorization header.\nFormat: `Authorization: Bearer <token>`\n',
      ),
      'expiration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp (seconds since epoch) when the token expires'),
    })['~standard'],
  },
})

export const getApiV3MeHandler = defineHandler({
  response: {
    '~standard': type({
      'auth?': type("'cloud' | 'bearer' | 'god' | 'none'").describe(
        'Authentication method used for the current session.\n- cloud: Authenticated via Netdata Cloud\n- bearer: Authenticated using bearer token\n- god: God mode (debug builds only)\n- none: No authentication\n',
      ),
      'cloud_account_id?': type('string.uuid').describe(
        'Cloud account UUID associated with this session.\nZero UUID (00000000-0000-0000-0000-000000000000) when not cloud-authenticated.\n',
      ),
      'client_name?': type('string').describe(
        'Human-readable name of the client application.\nMay be empty for anonymous/local access.\nExamples: "Netdata Cloud", "API Script", "Custom Dashboard"\n',
      ),
      'access?': type(
        "'registry' | 'dashboard' | 'data' | 'functions' | 'badges' | 'mgmt' | 'stream' | 'SSL_FORCE' | 'signed_id' | 'sensitive_data'",
      )
        .array()
        .describe(
          'Array of access permissions granted to this session.\nPermissions are cumulative (multiple can be granted).\n',
        ),
      'user_role?': type(
        "'admin' | 'manager' | 'troubleshooter' | 'observer' | 'member' | 'billing' | 'none'",
      ).describe(
        'User role determining what operations are allowed.\n- admin: Full administrative access\n- manager: Management access with some restrictions\n- troubleshooter: Diagnostic and troubleshooting access\n- observer: Read-only access to metrics\n- member: Basic member access\n- billing: Billing-related access\n- none: No specific role\n',
      ),
    })['~standard'],
  },
})

export const getApiV2WeightsHandler = defineHandler({
  query: {
    '~standard': type({
      'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'scope_instances?': 'string',
      'scope_labels?': 'string',
      'scope_dimensions?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'instances?': 'string',
      'labels?': 'string',
      'alerts?': 'string',
      'dimensions?': 'string',
      'baseline_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'baseline_before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'points?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'time_group?': type.enumerated(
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
      ),
      'time_group_options?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': Weights2Schema['~standard'] },
})

export const getApiV2AlertsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'scope_contexts?': 'string',
      'contexts?': 'string',
      'status?': 'string',
      'alert?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getApiV2AlertTransitionsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'scope_contexts?': 'string',
      'contexts?': 'string',
      'alert?': 'string',
      'transition?': 'string',
      'last?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'anchor_gi?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'f_status?': 'string',
      'f_type?': 'string',
      'f_role?': 'string',
      'f_class?': 'string',
      'f_component?': 'string',
      'f_node?': 'string',
      'f_alert?': 'string',
      'f_instance?': 'string',
      'f_context?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getApiV2AlertConfigHandler = defineHandler({
  query: { '~standard': type({ config: 'string.uuid' })['~standard'] },
})

export const getApiV2InfoHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getApiV2NodeInstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getApiV2VersionsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const getApiV2ProgressHandler = defineHandler({
  query: { '~standard': type({ transaction: 'string.uuid' })['~standard'] },
})

export const getApiV2FunctionsHandler = defineHandler({
  query: {
    '~standard': type({
      'scope_nodes?': 'string',
      'nodes?': 'string',
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
    })['~standard'],
  },
})

export const postApiV2RtcOfferHandler = defineHandler({})

export const getApiV2ClaimHandler = defineHandler({
  query: {
    '~standard': type({
      'key?': 'string.uuid',
      'token?': 'string',
      'url?': 'string.url',
      'rooms?': 'string',
    })['~standard'],
  },
})

export const getApiV2BearerProtectionHandler = defineHandler({
  query: {
    '~standard': type({
      'bearer_protection?': BearerProtectionValueSchema,
      claim_id: 'string',
      machine_guid: 'string',
      node_id: 'string.uuid',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'bearer_protection?': type('boolean').describe(
        'Current bearer protection state after the operation (true = enabled, false = disabled)',
      ),
    })['~standard'],
  },
})

export const getApiV2BearerGetTokenHandler = defineHandler({
  query: {
    '~standard': type({ claim_id: 'string', machine_guid: 'string', node_id: 'string.uuid' })[
      '~standard'
    ],
  },
})

export const getApiV3WeightsHandler = defineHandler({
  query: {
    '~standard': type({
      'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
      'scope_nodes?': 'string',
      'scope_contexts?': 'string',
      'scope_instances?': 'string',
      'scope_labels?': 'string',
      'scope_dimensions?': 'string',
      'nodes?': 'string',
      'contexts?': 'string',
      'instances?': 'string',
      'labels?': 'string',
      'alerts?': 'string',
      'dimensions?': 'string',
      'baseline_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'baseline_before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'points?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'time_group?': type.enumerated(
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
      ),
      'time_group_options?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': Weights2Schema['~standard'] },
})

export const getApiV1WeightsHandler = defineHandler({
  query: {
    '~standard': type({
      'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
      'context?': 'string',
      'baseline_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'baseline_before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'points?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'group?': type.enumerated(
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
      ),
      'group_options?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': WeightsSchema['~standard'] },
})

export const getApiV1MetricCorrelationsHandler = defineHandler({
  query: {
    '~standard': type({
      'method?': "'ks2' | 'volume' | 'anomaly-rate' | 'value'",
      'baseline_after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'baseline_before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'points?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'tier?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'options?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type.enumerated(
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
          ),
        ).array(),
      ),
      'group?': type.enumerated(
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
      ),
      'group_options?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'cardinality_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    })['~standard'],
  },
  response: { '~standard': MetricCorrelationsSchema['~standard'] },
})

export const getApiV1FunctionHandler = defineHandler({
  query: {
    '~standard': type({
      function: 'string',
      'timeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getApiV1FunctionsHandler = defineHandler({})

export const getApiV1AlarmsHandler = defineHandler({
  query: {
    '~standard': type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AlarmsSchema['~standard'] },
})

export const getApiV1AlarmsValuesHandler = defineHandler({
  query: {
    '~standard': type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AlarmsValuesSchema['~standard'] },
})

export const getApiV1AlarmLogHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(AlarmLogEntrySchema).array()['~standard'] },
})

export const getApiV1AlarmCountHandler = defineHandler({
  query: {
    '~standard': type({
      'context?': 'string',
      'status?':
        "'REMOVED' | 'UNDEFINED' | 'UNINITIALIZED' | 'CLEAR' | 'RAISED' | 'WARNING' | 'CRITICAL'",
    })['~standard'],
  },
  response: { '~standard': type('number[]')['~standard'] },
})

export const getApiV1AlarmVariablesHandler = defineHandler({
  query: { '~standard': type({ chart: 'string' })['~standard'] },
  response: { '~standard': AlarmVariablesSchema['~standard'] },
})

export const getApiV1ManageHealthHandler = defineHandler({
  query: {
    '~standard': type({
      'cmd?': "'DISABLE ALL' | 'SILENCE ALL' | 'DISABLE' | 'SILENCE' | 'RESET' | 'LIST'",
      'alarm?': 'string',
      'chart?': 'string',
      'context?': 'string',
      'hosts?': 'string',
    })['~standard'],
  },
})

export const getApiV1AclkHandler = defineHandler({
  response: { '~standard': AclkStateSchema['~standard'] },
})

export const getApiV1VariableHandler = defineHandler({
  query: { '~standard': type({ chart: 'string', variable: 'string' })['~standard'] },
})

export const getApiV1RegistryHandler = defineHandler({
  query: {
    '~standard': type({
      action: "'hello' | 'access' | 'delete' | 'search' | 'switch'",
      'machine?': 'string.uuid',
      'name?': 'string',
      'url?': 'string.url',
      'delete_url?': 'string.url',
      'for?': 'string.uuid',
      'to?': 'string.uuid',
    })['~standard'],
  },
  response: { '~standard': type({}).describe('Response varies by action type')['~standard'] },
})

export const getApiV1DbengineStatsHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': type({}).describe('Statistics for this specific tier'),
    }).describe(
      'Object with one property per tier (tier0, tier1, tier2, etc.) containing detailed statistics',
    )['~standard'],
  },
})

export const getApiV1MlInfoHandler = defineHandler({
  response: {
    '~standard': type({}).describe('Machine learning detection configuration and status')[
      '~standard'
    ],
  },
})
