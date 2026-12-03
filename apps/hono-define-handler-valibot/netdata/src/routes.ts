import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BearerProtectionValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:[oO][nN]|[oO][fF][fF]|[tT][rR][uU][eE]|[fF][aA][lL][sS][eE]|[yY][eE][sS]|[nN][oO])?$/,
    ),
  ),
  v.description(
    '`on`, `true` or `yes` enable; `off`, `false` or `no` disable; matched case-insensitively. Empty means no change.',
  ),
)

export type BearerProtectionValue = v.InferOutput<typeof BearerProtectionValueSchema>

export const InfoSchema = v.partial(
  v.object({
    version: v.pipe(
      v.string(),
      v.description('netdata version of the server.'),
      v.metadata({ examples: ['1.11.1_rolling'] }),
    ),
    uid: v.pipe(
      v.string(),
      v.description('netdata unique id of the server.'),
      v.metadata({ examples: ['24e9fe3c-f2ac-11e8-bafc-0242ac110002'] }),
    ),
    mirrored_hosts: v.pipe(
      v.array(v.string()),
      v.description('List of hosts mirrored of the server (include itself).'),
      v.metadata({ examples: [['host1.example.com', 'host2.example.com']] }),
    ),
    mirrored_hosts_status: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              guid: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Host unique GUID from `netdata.public.unique.id`.'),
                v.metadata({ examples: ['245e4bff-3b34-47c1-a6e5-5c535a9abfb2'] }),
              ),
              reachable: v.pipe(
                v.boolean(),
                v.description('Current state of streaming. Always true for localhost/self.'),
              ),
              claim_id: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                ),
                v.description(
                  'Cloud GUID/identifier in case the host is claimed. If child status unknown or unclaimed this field is set to `null`',
                ),
                v.metadata({ examples: ['c3b2a66a-3052-498c-ac52-7fe9e8cccb0c'] }),
              ),
            }),
          ),
          v.description('Host data'),
        ),
      ),
      v.description(
        'List of details of hosts mirrored to this served (including self). Indexes correspond to indexes in "mirrored_hosts".',
      ),
    ),
    os_name: v.pipe(
      v.string(),
      v.description('Operating System Name.'),
      v.metadata({ examples: ['Manjaro Linux'] }),
    ),
    os_id: v.pipe(
      v.string(),
      v.description('Operating System ID.'),
      v.metadata({ examples: ['manjaro'] }),
    ),
    os_id_like: v.pipe(
      v.string(),
      v.description('Known OS similar to this OS.'),
      v.metadata({ examples: ['arch'] }),
    ),
    os_version: v.pipe(
      v.string(),
      v.description('Operating System Version.'),
      v.metadata({ examples: ['18.0.4'] }),
    ),
    os_version_id: v.pipe(
      v.string(),
      v.description('Operating System Version ID.'),
      v.metadata({ examples: ['unknown'] }),
    ),
    os_detection: v.pipe(
      v.string(),
      v.description('OS parameters detection method.'),
      v.metadata({ examples: ['Mixed'] }),
    ),
    kernel_name: v.pipe(
      v.string(),
      v.description('Kernel Name.'),
      v.metadata({ examples: ['Linux'] }),
    ),
    kernel_version: v.pipe(
      v.string(),
      v.description('Kernel Version.'),
      v.metadata({ examples: ['4.19.32-1-MANJARO'] }),
    ),
    is_k8s_node: v.pipe(
      v.boolean(),
      v.description('Netdata is running on a K8s node.'),
      v.metadata({ examples: [false] }),
    ),
    architecture: v.pipe(
      v.string(),
      v.description('Kernel architecture.'),
      v.metadata({ examples: ['x86_64'] }),
    ),
    virtualization: v.pipe(
      v.string(),
      v.description(
        'Virtualization Type. Linux/macOS values follow the systemd-detect-virt taxonomy (kvm, qemu, vmware, xen, microsoft, oracle, amazon, ...). Windows agents emit the same canonical values when the windows-api probe chain can identify the hypervisor (for example microsoft for Hyper-V guests including Microsoft Hv markers, vmware for VMware guests, oracle for VirtualBox, kvm/qemu for KVM/QEMU guests, none for bare metal) and emit unknown when Windows confirms virtualization but cannot safely name the platform.',
      ),
      v.metadata({ examples: ['kvm'] }),
    ),
    virt_detection: v.pipe(
      v.string(),
      v.description(
        'Virtualization detection method. systemd-detect-virt on Linux, lscpu/dmidecode/sysctl fallbacks on Linux, windows-api on Windows.',
      ),
      v.metadata({ examples: ['systemd-detect-virt'] }),
    ),
    container: v.pipe(
      v.string(),
      v.description(
        'Container technology. Linux values follow the systemd-detect-virt -c taxonomy (docker, lxc, systemd-nspawn, ...) plus heuristics (container, docker, jail); Windows agents emit container for Kubernetes pods or windows-container for Windows Server containers.',
      ),
      v.metadata({ examples: ['docker'] }),
    ),
    container_detection: v.pipe(
      v.string(),
      v.description(
        'Container technology detection method. Linux values include systemd-detect-virt, dockerenv, containerenv, kubernetes, process, /bin/running-in-container, sysctl; Windows values include kubernetes (env-var probe) and windows-api (WMI container marker).',
      ),
      v.metadata({ examples: ['dockerenv'] }),
    ),
    stream_compression: v.pipe(
      v.boolean(),
      v.description('Stream transmission compression method.'),
      v.metadata({ examples: [true] }),
    ),
    labels: v.pipe(
      v.partial(
        v.object({
          app: v.pipe(
            v.string(),
            v.description('Host label.'),
            v.metadata({ examples: ['netdata'] }),
          ),
        }),
      ),
      v.description('List of host labels.'),
    ),
    collectors: v.array(
      v.pipe(
        v.partial(
          v.object({
            plugin: v.pipe(
              v.string(),
              v.description('Collector plugin.'),
              v.metadata({ examples: ['python.d.plugin'] }),
            ),
            module: v.pipe(
              v.string(),
              v.description('Module of the collector plugin.'),
              v.metadata({ examples: ['dockerd'] }),
            ),
          }),
        ),
        v.description('Array of collector plugins and modules.'),
      ),
    ),
    alarms: v.pipe(
      v.partial(
        v.object({
          normal: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of alarms in normal state.'),
          ),
          warning: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of alarms in warning state.'),
          ),
          critical: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of alarms in critical state.'),
          ),
        }),
      ),
      v.description('Number of alarms in the server.'),
    ),
  }),
)

export type Info = v.InferOutput<typeof InfoSchema>

export const ChartVariablesSchema = v.partial(
  v.object({
    varname1: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    varname2: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
  }),
)

export type ChartVariables = v.InferOutput<typeof ChartVariablesSchema>

export const ChartSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('The unique id of the chart.')),
    name: v.pipe(v.string(), v.description('The name of the chart.')),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of the chart. Types are not handled by netdata. You can use this field for anything you like.',
      ),
    ),
    family: v.pipe(
      v.string(),
      v.description(
        'The family of the chart. Families are not handled by netdata. You can use this field for anything you like.',
      ),
    ),
    title: v.pipe(v.string(), v.description('The title of the chart.')),
    priority: v.pipe(
      v.number(),
      v.description(
        'The relative priority of the chart. Netdata does not care about priorities. This is just an indication of importance for the chart viewers to sort charts of higher priority (lower number) closer to the top. Priority sorting should only be used among charts of the same type or family.',
      ),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'True when the chart is enabled. Disabled charts do not currently collect values, but they may have historical values available.',
      ),
    ),
    units: v.pipe(
      v.string(),
      v.description('The unit of measurement for the values of all dimensions of the chart.'),
    ),
    data_url: v.pipe(
      v.string(),
      v.description(
        'The absolute path to get data values for this chart. You are expected to use this path as the base when constructing the URL to fetch data values for this chart.',
      ),
    ),
    chart_type: v.pipe(v.picklist(['line', 'area', 'stacked']), v.description('The chart type.')),
    duration: v.pipe(
      v.number(),
      v.description('The duration, in seconds, of the round robin database maintained by netdata.'),
    ),
    first_entry: v.pipe(
      v.number(),
      v.description(
        'The UNIX timestamp of the first entry (the oldest) in the round robin database.',
      ),
    ),
    last_entry: v.pipe(
      v.number(),
      v.description('The UNIX timestamp of the latest entry in the round robin database.'),
    ),
    update_every: v.pipe(
      v.number(),
      v.description(
        'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database.',
      ),
    ),
    dimensions: v.pipe(
      v.record(
        v.string(),
        v.partial(
          v.object({ name: v.pipe(v.string(), v.description('The name of the dimension')) }),
        ),
      ),
      v.description(
        'An object containing all the chart dimensions available for the chart. This is used as an indexed array. For each pair in the dictionary: the key is the id of the dimension and the value is a dictionary containing the name."\n',
      ),
    ),
    chart_variables: v.record(v.string(), ChartVariablesSchema),
    green: v.pipe(v.nullable(v.number()), v.description('Chart health green threshold.')),
    red: v.pipe(v.nullable(v.number()), v.description('Chart health red threshold.')),
  }),
)

export type Chart = v.InferOutput<typeof ChartSchema>

export const ChartSummarySchema = v.partial(
  v.object({
    hostname: v.pipe(v.string(), v.description('The hostname of the netdata server.')),
    version: v.pipe(v.string(), v.description('netdata version of the server.')),
    release_channel: v.pipe(
      v.string(),
      v.description('The release channel of the build on the server.'),
      v.metadata({ examples: ['nightly'] }),
    ),
    timezone: v.pipe(v.string(), v.description('The current timezone on the server.')),
    os: v.pipe(
      v.picklist(['macos', 'linux', 'freebsd']),
      v.description('The netdata server host operating system.'),
    ),
    history: v.pipe(
      v.number(),
      v.description('The duration, in seconds, of the round robin database maintained by netdata.'),
    ),
    memory_mode: v.pipe(
      v.string(),
      v.description('The name of the database memory mode on the server.'),
    ),
    update_every: v.pipe(
      v.number(),
      v.description(
        'The default update frequency of the netdata server. All charts have an update frequency equal or bigger than this.',
      ),
    ),
    charts: v.pipe(
      v.record(v.string(), ChartSchema),
      v.description(
        'An object containing all the chart objects available at the netdata server. This is used as an indexed array. The key of each chart object is the id of the chart.',
      ),
    ),
    charts_count: v.pipe(v.number(), v.description('The number of charts.')),
    dimensions_count: v.pipe(v.number(), v.description('The total number of dimensions.')),
    alarms_count: v.pipe(v.number(), v.description('The number of alarms.')),
    rrd_memory_bytes: v.pipe(
      v.number(),
      v.description('The size of the round robin database in bytes.'),
    ),
  }),
)

export type ChartSummary = v.InferOutput<typeof ChartSummarySchema>

export const ContextSchema = v.partial(
  v.object({
    version: v.pipe(
      v.string(),
      v.description(
        'The version of this context. The number are not sequential, but bigger numbers depict a newer object.',
      ),
    ),
    hub_version: v.pipe(v.string(), v.description('The version of this context, as known by hub.')),
    family: v.pipe(
      v.string(),
      v.description(
        'The family of the context. When multiple charts of a context have different families, the netdata server replaces the different parts with [x], so that the context can have only one family.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'The title of the context. When multiple charts of a context have different titles, the netdata server replaces the different parts with [x], so that the context can have only one title.',
      ),
    ),
    priority: v.pipe(
      v.number(),
      v.description(
        'The relative priority of the context. When multiple contexts have different priorities, the minimum among them is selected as the priority of the context.',
      ),
    ),
    units: v.pipe(
      v.string(),
      v.description(
        'The unit of measurement for the values of all dimensions of the context. If multiple charts of context have different units, the latest collected is selected.',
      ),
    ),
    chart_type: v.pipe(v.picklist(['line', 'area', 'stacked']), v.description('The chart type.')),
    first_time_t: v.pipe(
      v.number(),
      v.description('The UNIX timestamp of the first entry (the oldest) in the database.'),
    ),
    last_time_t: v.pipe(
      v.number(),
      v.description('The UNIX timestamp of the latest entry in the database.'),
    ),
    charts: v.pipe(
      v.object({}),
      v.description(
        'An object containing all the charts available for the chart. This is used as an indexed array. For each pair in the dictionary, the key is the id of the chart and the value provides all details about the chart.',
      ),
    ),
  }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const ContextSummarySchema = v.partial(
  v.object({
    hostname: v.pipe(v.string(), v.description('The hostname of the netdata server.')),
    machine_guid: v.pipe(
      v.string(),
      v.description('The unique installation id of this netdata server.'),
    ),
    node_id: v.pipe(
      v.string(),
      v.description('The unique node id of this netdata server at the hub.'),
      v.metadata({ examples: ['nightly'] }),
    ),
    claim_id: v.pipe(
      v.string(),
      v.description('The unique handshake id of this netdata server and the hub.'),
    ),
    host_labels: v.pipe(
      v.object({}),
      v.description('The host labels associated with this netdata server.'),
    ),
    context: v.pipe(
      v.record(v.string(), ContextSchema),
      v.description(
        'An object containing all the context objects available at the netdata server. This is used as an indexed array. The key of each context object is the id of the context.',
      ),
    ),
  }),
)

export type ContextSummary = v.InferOutput<typeof ContextSummarySchema>

export const AlarmVariablesSchema = v.partial(
  v.object({
    chart: v.pipe(v.string(), v.description('The unique id of the chart.')),
    chart_name: v.pipe(v.string(), v.description('The name of the chart.')),
    cnart_context: v.pipe(
      v.string(),
      v.description(
        'The context of the chart. It is shared across multiple monitored software or hardware instances and used in alarm templates.',
      ),
    ),
    family: v.pipe(v.string(), v.description('The family of the chart.')),
    host: v.pipe(v.string(), v.description('The host containing the chart.')),
    chart_variables: v.record(v.string(), ChartVariablesSchema),
    family_variables: v.partial(
      v.object({
        varname1: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        varname2: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      }),
    ),
    host_variables: v.partial(
      v.object({
        varname1: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        varname2: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      }),
    ),
  }),
)

export type AlarmVariables = v.InferOutput<typeof AlarmVariablesSchema>

export const ApiSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The version of the API used.'),
)

export type Api = v.InferOutput<typeof ApiSchema>

export const AgentsSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        mg: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Agent machine GUID.'),
        ),
        nd: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The Agent cloud node ID.'),
        ),
        nm: v.pipe(v.string(), v.description('The Agent hostname.')),
        ai: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The Agent index ID for this Agent, in this response.'),
        ),
        now: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The current unix epoch timestamp of this Agent.'),
        ),
      }),
    ),
  ),
  v.description('An array of Agent definitions consulted to compose this response.\n'),
)

export type Agents = v.InferOutput<typeof AgentsSchema>

export const VersionsSchema = v.pipe(
  v.partial(
    v.object({
      nodes_hard_hash: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'An auto-increment value that reflects the number of changes to the number of nodes maintained by the server. Everytime a node is added or removed, this number gets incremented.\n',
        ),
      ),
      contexts_hard_hash: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'An auto-increment value that reflects the number of changes to the number of contexts maintained by the server. Everytime a context is added or removed, this number gets incremented.\n',
        ),
      ),
      contexts_soft_hash: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'An auto-increment value that reflects the number of changes to the queue that sends contexts updates to Netdata Cloud. Everytime the contents of a context are updated, this number gets incremented.\n',
        ),
      ),
      alerts_hard_hash: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'An auto-increment value that reflects the number of changes to the number of alerts. Everytime an alert is added or removed, this number gets incremented.\n',
        ),
      ),
      alerts_soft_hash: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'An auto-increment value that reflects the number of alerts transitions. Everytime an alert transitions to a new state, this number gets incremented.\n',
        ),
      ),
    }),
  ),
  v.description(
    'Hashes that allow the caller to detect important database changes of Netdata Agents.\n',
  ),
)

export type Versions = v.InferOutput<typeof VersionsSchema>

export const NodeBasicSchema = v.pipe(
  v.object({
    mg: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The machine guid of the node. May not be available if the request is served by the Netdata Cloud.',
        ),
      ),
    ),
    nd: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The node id of the node. May not be available if the node is not registered to Netdata Cloud.',
        ),
      ),
    ),
    nm: v.optional(v.pipe(v.string(), v.description('The name (hostname) of the node.'))),
    ni: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The node index id, a number that uniquely identifies this node for this query.',
      ),
    ),
    st: v.pipe(
      v.partial(
        v.object({
          ai: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The Agent index id that has been contacted for this node.'),
          ),
          code: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The HTTP response code of the response for this node. When working directly with an Agent, this is always 200. If the `code` is missing, it should be assumed to be 200.',
            ),
          ),
          msg: v.pipe(
            v.string(),
            v.description(
              'A human readable description of the error, if any. If `msg` is missing, or is the empty string `""` or is `null`, there is no description associated with the current status.',
            ),
          ),
          ms: v.pipe(
            v.number(),
            v.description(
              'The time in milliseconds this node took to respond, or if the local Agent responded for this node, the time it needed to execute the query. If `ms` is missing, the time that was required to query this node is unknown.',
            ),
          ),
        }),
      ),
      v.description('Status information about the communication with this node.'),
    ),
  }),
  v.description('Basic information about a node.'),
)

export type NodeBasic = v.InferOutput<typeof NodeBasicSchema>

export const Jsonwrap2ItemsCountSchema = v.pipe(
  v.partial(
    v.object({
      sl: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of items `selected` to query. If absent it is zero.'),
      ),
      ex: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of items `excluded` from querying. If absent it is zero.'),
      ),
      qr: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of items (out of `selected`) the query successfully `queried`.  If absent it is zero.',
        ),
      ),
      fl: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of items (from `selected`) that `failed` to be queried.  If absent it is zero.',
        ),
      ),
    }),
  ),
  v.description(
    'Depending on the placement of this object, `items` may be `nodes`, `contexts`, `instances`, `dimensions`, `label keys`, `label key-value pairs`. Furthermore, if the whole object is missing it should be assumed that all its members are zero.\n',
  ),
)

export type Jsonwrap2ItemsCount = v.InferOutput<typeof Jsonwrap2ItemsCountSchema>

export const Jsonwrap2AlertsCountSchema = v.pipe(
  v.partial(
    v.object({
      nm: v.pipe(
        v.string(),
        v.description(
          'The name of the alert. Can be absent when the counters refer to more than one alert instances.',
        ),
      ),
      cl: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of CLEAR alerts. If absent, it is zero.'),
      ),
      wr: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of WARNING alerts. If absent, it is zero.'),
      ),
      cr: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of CRITICAL alerts. If absent, it is zero.'),
      ),
      ot: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The number of alerts that are not CLEAR, WARNING, CRITICAL (so, they are "other").  If absent, it is zero.\n',
        ),
      ),
    }),
  ),
  v.description(
    'Counters about alert statuses. If this object is missing, it is assumed that all its members are zero.\n',
  ),
)

export type Jsonwrap2AlertsCount = v.InferOutput<typeof Jsonwrap2AlertsCountSchema>

export const Jsonwrap2StsSchema = v.pipe(
  v.partial(
    v.object({
      min: v.pipe(v.number(), v.description('The minimum value of all metrics aggregated')),
      max: v.pipe(v.number(), v.description('The maximum value of all metrics aggregated')),
      avg: v.pipe(v.number(), v.description('The average value of all metrics aggregated')),
      arp: v.pipe(v.number(), v.description('The average anomaly rate of all metrics aggregated')),
      con: v.pipe(
        v.number(),
        v.description('The contribution percentage of all the metrics aggregated'),
      ),
    }),
  ),
  v.description('Statistical values\n'),
)

export type Jsonwrap2Sts = v.InferOutput<typeof Jsonwrap2StsSchema>

export const Jsonwrap2StsRawSchema = v.pipe(
  v.partial(
    v.object({
      min: v.pipe(v.number(), v.description('The minimum value of all metrics aggregated')),
      max: v.pipe(v.number(), v.description('The maximum value of all metrics aggregated')),
      sum: v.pipe(v.number(), v.description('The sum value of all metrics aggregated')),
      ars: v.pipe(v.number(), v.description('The sum anomaly rate of all metrics aggregated')),
      vol: v.pipe(v.number(), v.description('The volume of all the metrics aggregated')),
      cnt: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The count of all metrics aggregated'),
      ),
    }),
  ),
  v.description('Statistical values when `raw` option is given.\n'),
)

export type Jsonwrap2StsRaw = v.InferOutput<typeof Jsonwrap2StsRawSchema>

export const NodeWithDataStatisticsSchema = v.intersect([
  NodeBasicSchema,
  v.pipe(
    v.partial(
      v.object({
        is: Jsonwrap2ItemsCountSchema,
        ds: Jsonwrap2ItemsCountSchema,
        al: Jsonwrap2AlertsCountSchema,
        sts: v.union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]),
      }),
    ),
    v.description(
      '`is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
    ),
  ),
])

export type NodeWithDataStatistics = v.InferOutput<typeof NodeWithDataStatisticsSchema>

export const DataJson2Schema = v.partial(
  v.object({
    labels: v.pipe(
      v.array(v.string()),
      v.description('The IDs of the dimensions returned. The first is always `time`.\n'),
    ),
    point: v.pipe(
      v.partial(
        v.object({
          value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The index of the value in each point.\n'),
          ),
          arp: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The index of the anomaly rate in each point.\n'),
          ),
          pa: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The index of the point annotations in each point.\nThis is a bitmap. `EMPTY = 1`, `RESET = 2`, `PARTIAL = 4`.\n`EMPTY` means the point has no value.\n`RESET` means that at least one metric aggregated experienced an overflow (a counter that wrapped).\n`PARTIAL` means that this point should have more metrics aggregated into it, but not all metrics had data.\n',
            ),
          ),
          count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of metrics aggregated into this point.\nThis exists only when the option `raw` is given to the query and the final aggregation point is NOT `percentage`.\n',
            ),
          ),
          hidden: v.pipe(
            v.any(),
            v.description(
              'The sum of the non-selected dimensions aggregated for this group item point.\nThis exists only when the option `raw` is given to the query and the final aggregation method is `percentage`.\n',
            ),
          ),
        }),
      ),
      v.description('The format of each point returned.\n'),
    ),
    data: v.array(v.union([v.pipe(v.number(), v.integer()), v.array(v.number())])),
  }),
)

export type DataJson2 = v.InferOutput<typeof DataJson2Schema>

export const DataJsonSchema = v.pipe(
  v.partial(
    v.object({
      labels: v.pipe(
        v.array(v.string()),
        v.description('The dimensions retrieved from the chart.'),
      ),
      data: v.pipe(
        v.array(v.number()),
        v.description(
          'The data requested, one element per sample with each element containing the values of the dimensions described in the labels value.\n',
        ),
      ),
    }),
  ),
  v.description('Data response in `json` format.'),
)

export type DataJson = v.InferOutput<typeof DataJsonSchema>

export const DataDatatableSchema = v.pipe(
  v.partial(
    v.object({
      cols: v.array(
        v.object({
          id: v.pipe(v.any(), v.description('Always empty - for future use.')),
          label: v.pipe(v.any(), v.description('The dimension returned from the chart.')),
          pattern: v.pipe(v.any(), v.description('Always empty - for future use.')),
          type: v.pipe(v.any(), v.description('The type of data in the column / chart-dimension.')),
          p: v.optional(v.pipe(v.any(), v.description('Contains any annotations for the column.'))),
        }),
      ),
      rows: v.array(
        v.partial(
          v.object({
            c: v.array(
              v.partial(
                v.object({
                  v: v.pipe(
                    v.any(),
                    v.description(
                      'Each value in the row is represented by an object named `c` with five v fields: data, null, null, 0, the value. This format is fixed by the Google Charts API."\n',
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
      ),
    }),
  ),
  v.description('Data response in datatable / datasource formats (suitable for Google Charts).\n'),
)

export type DataDatatable = v.InferOutput<typeof DataDatatableSchema>

export const DataCsvjsonarraySchema = v.pipe(
  v.array(v.array(v.any())),
  v.description(
    'The first inner array contains strings showing the labels of each column, each subsequent array contains the values for each point in time.\n',
  ),
)

export type DataCsvjsonarray = v.InferOutput<typeof DataCsvjsonarraySchema>

export const DataArraySchema = v.pipe(
  v.array(v.number()),
  v.description('Data response in `array` format.'),
)

export type DataArray = v.InferOutput<typeof DataArraySchema>

export const DataTxtSchema = v.pipe(
  v.string(),
  v.description(
    'Data response in `csv`, `tsv`, `tsv-excel`, `ssv`, `ssv-comma`, `markdown`, `html` formats.\n',
  ),
)

export type DataTxt = v.InferOutput<typeof DataTxtSchema>

export const DataJsonFormats1Schema = v.pipe(
  v.union([
    DataJsonSchema,
    DataDatatableSchema,
    DataCsvjsonarraySchema,
    DataArraySchema,
    DataTxtSchema,
  ]),
  v.description(
    'Depending on the `format` given to a data query, any of the following may be returned.\n',
  ),
)

export type DataJsonFormats1 = v.InferOutput<typeof DataJsonFormats1Schema>

export const DataJsonFormats2Schema = v.pipe(
  v.union([DataJson2Schema, DataJsonFormats1Schema]),
  v.description(
    'Depending on the `format` given to a data query, any of the following may be returned.\n',
  ),
)

export type DataJsonFormats2 = v.InferOutput<typeof DataJsonFormats2Schema>

export const Jsonwrap2Schema = v.pipe(
  v.partial(
    v.object({
      api: ApiSchema,
      agents: AgentsSchema,
      versions: VersionsSchema,
      summary: v.pipe(
        v.partial(
          v.object({
            nodes: v.array(NodeWithDataStatisticsSchema),
            contexts: v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('the context id.')),
                    is: Jsonwrap2ItemsCountSchema,
                    ds: Jsonwrap2ItemsCountSchema,
                    al: Jsonwrap2AlertsCountSchema,
                    sts: v.union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]),
                  }),
                ),
                v.description(
                  'An object describing a unique context. `is` stands for instances, `ds` for dimensions, `al` for alerts, `sts` for statistics.\n',
                ),
              ),
            ),
            instances: v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('the id of the instance.')),
                    nm: v.pipe(
                      v.string(),
                      v.description(
                        'the name of the instance (may be absent when it is the same with the id)',
                      ),
                    ),
                    ni: v.pipe(
                      v.any(),
                      v.description(
                        'the node index id this instance belongs to. The UI uses this to compone the fully qualified name of the instance, using the node hostname to present it to users and its machine guid to add it to filters.',
                      ),
                    ),
                    ds: Jsonwrap2ItemsCountSchema,
                    al: Jsonwrap2AlertsCountSchema,
                    sts: v.union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]),
                  }),
                ),
                v.description(
                  'An object describing an instance. `ds` stands for dimensions, `al` for alerts, `sts` for statistics.\n',
                ),
              ),
            ),
            dimensions: v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('the id of the dimension.')),
                    nm: v.pipe(
                      v.string(),
                      v.description(
                        'the name of the dimension (may be absent when it is the same with the id)',
                      ),
                    ),
                    ds: Jsonwrap2ItemsCountSchema,
                    sts: v.union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]),
                  }),
                ),
                v.description(
                  'An object describing a unique dimension. `ds` stands for `dimensions`, `sts` for statistics.\n',
                ),
              ),
            ),
            labels: v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('the key of the label.')),
                    ds: Jsonwrap2ItemsCountSchema,
                    sts: v.union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]),
                    vl: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description('The value string')),
                            ds: Jsonwrap2ItemsCountSchema,
                            sts: v.union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]),
                          }),
                        ),
                      ),
                      v.description('An array of values for this key.\n'),
                    ),
                  }),
                ),
                v.description(
                  'An object describing a label key. `ds` stands for `dimensions`, `sts` for statistics.\n',
                ),
              ),
            ),
            alerts: v.pipe(
              v.array(Jsonwrap2AlertsCountSchema),
              v.description(
                'An array of all the unique alerts running, grouped by alert name (`nm` is available here)\n',
              ),
            ),
          }),
        ),
        v.description(
          'Summarized information about nodes, contexts, instances, labels, alerts, and dimensions. The items returned are determined by the scope of the query only, however the statistical data in them are influenced by the filters of the query. Using this information the dashboard allows users to slice and dice the data by filtering and grouping.\n',
        ),
      ),
      totals: v.partial(
        v.object({
          nodes: Jsonwrap2ItemsCountSchema,
          contexts: Jsonwrap2ItemsCountSchema,
          instances: Jsonwrap2ItemsCountSchema,
          dimensions: Jsonwrap2ItemsCountSchema,
          label_keys: Jsonwrap2ItemsCountSchema,
          label_key_values: Jsonwrap2ItemsCountSchema,
        }),
      ),
      functions: v.array(v.string()),
      db: v.partial(
        v.object({
          tiers: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of tiers this server is using.\n'),
          ),
          update_every: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The minimum update every, in seconds, for all tiers and all metrics aggregated into this query.\n',
            ),
          ),
          first_entry: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The minimum unix epoch timestamp of the retention across all tiers for all metrics aggregated into this query.\n',
            ),
          ),
          last_entry: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum unix epoch timestamp of the retention across all tier for all metrics aggregated into this query.\n',
            ),
          ),
          per_tier: v.pipe(
            v.array(
              v.partial(
                v.object({
                  tier: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The tier number of this tier, starting at 0.\n'),
                  ),
                  queries: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The number of queries executed on this tier. Usually one query per metric is made, but the query may cross multiple tier, in which case more than one query per metric is made.\n',
                    ),
                  ),
                  points: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The number of points read from this tier.\n'),
                  ),
                  update_every: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The minimum resolution of all metrics queried on this tier.\n'),
                  ),
                  first_entry: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      "The minimum unix epoch timestamp available across all metrics that used this tier. This reflects the oldest timestamp of the tier's retention.\n",
                    ),
                  ),
                  last_entry: v.pipe(
                    v.any(),
                    v.description(
                      "The maximum unix epoch timestamp available across all metrics that used this tier. This reflects the newest timestamp of the tier's retention.\n",
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'An array with information for each of the tiers available, related to this query.\n',
            ),
          ),
          units: v.pipe(
            v.union([v.string(), v.array(v.string())]),
            v.description('The units of the database data\n'),
          ),
          dimensions: v.partial(
            v.object({
              ids: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array with the dimension ids that uniquely identify the dimensions for this query. It is the same with `view.dimensions.ids`.\n',
                ),
              ),
              units: v.pipe(
                v.array(v.string()),
                v.description(
                  'An array with the units each dimension has in the database (independent of group-by aggregation that may override the units).\n',
                ),
              ),
              sts: v.pipe(
                v.union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]),
                v.description(
                  'Statistics about the data collection points used for each dimension.\n',
                ),
              ),
            }),
          ),
        }),
      ),
      view: v.partial(
        v.object({
          title: v.pipe(v.string(), v.description('The title the chart should have.\n')),
          format: v.pipe(
            v.string(),
            v.description(
              'The format the `result` top level member has. Available on when `debug` flag is set.\n',
            ),
          ),
          options: v.pipe(
            v.array(v.string()),
            v.description(
              'An array presenting all the options given to the query. Available on when `debug` flag is set.\n',
            ),
          ),
          time_group: v.pipe(
            v.string(),
            v.description(
              'The same as the parameter `time_group`. Available on when `debug` flag is set.\n',
            ),
          ),
          after: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The oldest unix epoch timestamp of the data returned in the `result`.\n',
            ),
          ),
          before: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The newest unix epoch timestamp of the data returned in the `result`.\n',
            ),
          ),
          cardinality: v.pipe(
            v.object({
              folded: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The number of dimensions folded into the `remaining` aggregate.'),
              ),
              cut: v.pipe(
                v.number(),
                v.description('The largest folded absolute sum contribution - the ranking cut.'),
              ),
            }),
            v.description(
              "Present only when the query's `cardinality_limit` (or `limit`) folded dimensions into the `remaining` aggregate.\nAggregators merging limited responses from many agents use `cut` to prove whether their merged top-N is exact: a dimension this agent did not return contributes at most `cut`, so when the N-th ranked merged candidate exceeds the sum of all agents' cuts, no hidden dimension can outrank it.\n",
            ),
          ),
          partial_data_trimming: v.pipe(
            v.partial(
              v.object({
                max_update_every: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The live-tail trimming budget in seconds, computed as two times the maximum `update_every` for all metrics aggregated into the query.\nTrimming is by default enabled at `view.before - max_update_every`, but only when `view.before >= now - max_update_every`.\n',
                  ),
                ),
                expected_after: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The timestamp at which trimming can be enabled.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
                  ),
                ),
                trimmed_after: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The timestamp at which trimming has been applied.\nIf this timestamp is greater or equal to `view.before`, there is no trimming.\n',
                  ),
                ),
              }),
            ),
            v.description(
              'Information related to trimming of the last few points of the `result`, that was required to remove (increasing) partial data.\nFinal trimming is disabled when the `raw` option is given to the query, but this metadata is still available for raw responses.\nThis object is available when the `debug` or `raw` flag is set.\n',
            ),
          ),
          points: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of points in `result`. Available only when `raw` is given.\n',
            ),
          ),
          units: v.pipe(
            v.union([v.string(), v.array(v.string())]),
            v.description('The units of the query.\n'),
          ),
          chart_type: v.pipe(
            v.picklist(['line', 'area', 'stacked']),
            v.description('The default chart type of the query.\n'),
          ),
          dimensions: v.pipe(
            v.partial(
              v.object({
                grouped_by: v.pipe(
                  v.array(
                    v.picklist([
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
                  ),
                  v.description('An array with the order of the groupings performed.\n'),
                ),
                ids: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array with the dimension ids that uniquely identify the dimensions for this query.\n',
                  ),
                ),
                names: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'An array with the dimension names to be presented to users. Names may be overlapping, but IDs are not.\n',
                  ),
                ),
                priorities: v.pipe(
                  v.array(v.pipe(v.number(), v.integer())),
                  v.description(
                    'An array with the relative priorities of the dimensions.\nNumbers may not be sequential or unique. The application is expected to order by this and then by name.\n',
                  ),
                ),
                aggregated: v.pipe(
                  v.array(v.pipe(v.number(), v.integer())),
                  v.description(
                    'An array with the number of source metrics aggregated into each dimension.\n',
                  ),
                ),
                units: v.pipe(
                  v.array(v.string()),
                  v.description('An array with the units each dimension has.\n'),
                ),
                sts: v.pipe(
                  v.union([Jsonwrap2StsSchema, Jsonwrap2StsRawSchema]),
                  v.description('Statistics about the view points for each dimension.\n'),
                ),
                labels: v.pipe(
                  v.partial(
                    v.object({
                      label_key1: v.pipe(
                        v.array(
                          v.pipe(
                            v.array(v.string()),
                            v.description(
                              'An array having one entry for each of the values this label key has for the given dimension.\n',
                            ),
                          ),
                        ),
                        v.description(
                          'An array having one entry for each of the dimensions of the query.\n',
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'The labels associated with each dimension in the query.\nThis object is only available when the `group-by-labels` option is given to the query.\n',
                  ),
                ),
              }),
            ),
            v.description(
              'Detailed information about the chart dimensions included in the `result`.\n',
            ),
          ),
          min: v.pipe(
            v.number(),
            v.description('The minimum value of all points included in the `result`.\n'),
          ),
          max: v.pipe(
            v.number(),
            v.description('The maximum value of all points included in the `result`.\n'),
          ),
        }),
      ),
      result: DataJsonFormats2Schema,
      timings: v.object({}),
    }),
  ),
  v.description('Data response with `format=json2`\n'),
)

export type Jsonwrap2 = v.InferOutput<typeof Jsonwrap2Schema>

export const NodeFullSchema = v.intersect([
  NodeBasicSchema,
  v.partial(
    v.object({
      version: v.pipe(v.string(), v.description('The version of the Netdata Agent the node runs.')),
      hops: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'How many hops away from the origin node, the queried one is. 0 means the Agent itself is the origin node.',
        ),
      ),
      state: v.pipe(
        v.picklist(['reachable', 'stale', 'offline']),
        v.description('The current state of the node on this Agent.'),
      ),
    }),
  ),
])

export type NodeFull = v.InferOutput<typeof NodeFullSchema>

export const Context2BasicSchema = v.partial(
  v.object({
    family: v.string(),
    priority: v.pipe(v.number(), v.integer()),
    first_entry: v.pipe(v.number(), v.integer()),
    last_entry: v.pipe(v.number(), v.integer()),
    live: v.boolean(),
  }),
)

export type Context2Basic = v.InferOutput<typeof Context2BasicSchema>

export const Contexts2Schema = v.pipe(
  v.partial(
    v.object({
      api: ApiSchema,
      agents: AgentsSchema,
      versions: VersionsSchema,
      contexts: v.record(v.string(), Context2BasicSchema),
    }),
  ),
  v.description(
    '`/api/v2/contexts` and `/api/v2/q` response about multi-node contexts hosted by a Netdata Agent.\n',
  ),
)

export type Contexts2 = v.InferOutput<typeof Contexts2Schema>

export const Jsonwrap1Schema = v.pipe(
  v.partial(
    v.object({
      api: v.pipe(v.number(), v.description('The API version this conforms to.')),
      id: v.pipe(v.string(), v.description('The unique id of the chart.')),
      name: v.pipe(v.string(), v.description('The name of the chart.')),
      update_every: v.pipe(
        v.number(),
        v.description(
          'The update frequency of this chart, in seconds. One value every this amount of time is kept in the round robin database (independently of the current view).',
        ),
      ),
      view_update_every: v.pipe(
        v.number(),
        v.description(
          'The current view appropriate update frequency of this chart, in seconds. There is no point to request chart refreshes, using the same settings, more frequently than this.',
        ),
      ),
      first_entry: v.pipe(
        v.number(),
        v.description(
          'The UNIX timestamp of the first entry (the oldest) in the round robin database (independently of the current view).',
        ),
      ),
      last_entry: v.pipe(
        v.number(),
        v.description(
          'The UNIX timestamp of the latest entry in the round robin database (independently of the current view).',
        ),
      ),
      after: v.pipe(
        v.number(),
        v.description(
          'The UNIX timestamp of the first entry (the oldest) returned in this response.',
        ),
      ),
      before: v.pipe(
        v.number(),
        v.description('The UNIX timestamp of the latest entry returned in this response.'),
      ),
      min: v.pipe(
        v.number(),
        v.description(
          'The minimum value returned in the current view. This can be used to size the y-series of the chart.',
        ),
      ),
      max: v.pipe(
        v.number(),
        v.description(
          'The maximum value returned in the current view. This can be used to size the y-series of the chart.',
        ),
      ),
      dimension_names: v.pipe(
        v.array(v.string()),
        v.description('The dimension names of the chart as returned in the current view.'),
      ),
      dimension_ids: v.pipe(
        v.array(v.string()),
        v.description('The dimension IDs of the chart as returned in the current view.'),
      ),
      latest_values: v.pipe(
        v.array(v.string()),
        v.description(
          'The latest values collected for the chart (independently of the current view).',
        ),
      ),
      view_latest_values: v.pipe(
        v.array(v.string()),
        v.description('The latest values returned with this response.'),
      ),
      dimensions: v.pipe(v.number(), v.description('The number of dimensions returned.')),
      points: v.pipe(v.number(), v.description('The number of rows / points returned.')),
      format: v.pipe(v.string(), v.description('The format of the result returned.')),
      chart_variables: v.record(v.string(), ChartVariablesSchema),
      result: DataJsonFormats1Schema,
    }),
  ),
  v.description(
    'Response will contain the appropriate subtype, e.g. data_json depending on the requested format.',
  ),
)

export type Jsonwrap1 = v.InferOutput<typeof Jsonwrap1Schema>

export const AlarmsSchema = v.partial(
  v.object({
    hostname: v.string(),
    latest_alarm_log_unique_id: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    status: v.boolean(),
    now: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    alarms: v.partial(
      v.object({
        'chart-name.alarm-name': v.partial(
          v.object({
            id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            name: v.pipe(v.string(), v.description('Full alarm name.')),
            chart: v.string(),
            family: v.string(),
            active: v.pipe(
              v.boolean(),
              v.description('Will be false only if the alarm is disabled in the configuration.'),
            ),
            disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the health check for this alarm has been disabled via a health command API DISABLE command.',
              ),
            ),
            silenced: v.pipe(
              v.boolean(),
              v.description(
                'Whether notifications for this alarm have been silenced via a health command API SILENCE command.',
              ),
            ),
            exec: v.string(),
            recipient: v.string(),
            source: v.string(),
            units: v.string(),
            info: v.string(),
            status: v.string(),
            last_status_change: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            last_updated: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            next_update: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            update_every: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            delay_up_duration: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            delay_down_duration: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            delay_max_duration: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            delay_multiplier: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            delay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            delay_up_to_timestamp: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            value_string: v.string(),
            no_clear_notification: v.boolean(),
            lookup_dimensions: v.string(),
            db_after: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            db_before: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            lookup_method: v.string(),
            lookup_after: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            lookup_before: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            lookup_options: v.string(),
            calc: v.string(),
            calc_parsed: v.string(),
            warn: v.string(),
            warn_parsed: v.string(),
            crit: v.string(),
            crit_parsed: v.string(),
            warn_repeat_every: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            crit_repeat_every: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            green: v.string(),
            red: v.string(),
            value: v.number(),
          }),
        ),
      }),
    ),
  }),
)

export type Alarms = v.InferOutput<typeof AlarmsSchema>

export const AlarmLogEntrySchema = v.partial(
  v.object({
    hostname: v.string(),
    unique_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    alarm_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    alarm_event_id: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    name: v.string(),
    chart: v.string(),
    family: v.string(),
    processed: v.boolean(),
    updated: v.boolean(),
    exec_run: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    exec_failed: v.boolean(),
    exec: v.string(),
    recipient: v.string(),
    exec_code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    source: v.string(),
    units: v.string(),
    when: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    non_clear_duration: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    status: v.string(),
    old_status: v.string(),
    delay: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    delay_up_to_timestamp: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    updated_by_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    updates_id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    value_string: v.string(),
    old_value_string: v.string(),
    silenced: v.string(),
    info: v.string(),
    value: v.nullable(v.number()),
    old_value: v.nullable(v.number()),
  }),
)

export type AlarmLogEntry = v.InferOutput<typeof AlarmLogEntrySchema>

export const AlarmsValuesSchema = v.partial(
  v.object({
    hostname: v.string(),
    alarms: v.pipe(
      v.record(
        v.string(),
        v.partial(
          v.object({
            id: v.pipe(v.number(), v.integer()),
            value: v.pipe(v.number(), v.integer()),
            last_updated: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            status: v.picklist([
              'REMOVED',
              'UNDEFINED',
              'UNINITIALIZED',
              'CLEAR',
              'RAISED',
              'WARNING',
              'CRITICAL',
              'UNKNOWN',
            ]),
          }),
        ),
      ),
      v.description('HashMap with keys being alarm names'),
    ),
  }),
)

export type AlarmsValues = v.InferOutput<typeof AlarmsValuesSchema>

export const AclkStateSchema = v.partial(
  v.object({
    'aclk-available': v.pipe(
      v.string(),
      v.description(
        'Describes whether this Agent is capable of connection to the Cloud. False means Agent has been built without ACLK component either on purpose (user choice) or due to missing dependency.\n',
      ),
    ),
    'aclk-version': v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Describes which ACLK version is currently used.'),
    ),
    'protocols-supported': v.pipe(
      v.array(v.string()),
      v.description('List of supported protocols for communication with Cloud.'),
    ),
    'Agent-claimed': v.pipe(
      v.boolean(),
      v.description(
        "Informs whether this Agent has been added to a space in the cloud (User has to perform claiming). If false (user didn't perform claiming) Agent will never attempt any cloud connection.",
      ),
    ),
    claimed_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique ID this Agent uses to identify when connecting to cloud'),
    ),
    online: v.pipe(
      v.boolean(),
      v.description(
        'Informs if this Agent was connected to the cloud at the time this request has been processed.',
      ),
    ),
    'used-cloud-protocol': v.pipe(
      v.picklist(['Old', 'New']),
      v.description('Informs which protocol is used to communicate with cloud'),
    ),
  }),
)

export type AclkState = v.InferOutput<typeof AclkStateSchema>

export const WeightsResultLimitSchema = v.pipe(
  v.object({
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1)),
      v.description('requested cap after alias precedence'),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('eligible dimensions or complete groups before limiting'),
    ),
    returned: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('retained dimensions or groups, excluding parent rows'),
    ),
    unit: v.picklist(['dimensions', 'groups']),
    truncated: v.pipe(
      v.boolean(),
      v.description('true exactly when total is greater than returned'),
    ),
    summary_scope: v.pipe(
      v.literal('all'),
      v.description(
        'retained parent summaries cover all contributing metrics, including omitted children',
      ),
    ),
  }),
  v.description(
    'Present only for a positive weights result cap. Parent summaries and analyzed counts cover the complete query.',
  ),
)

export type WeightsResultLimit = v.InferOutput<typeof WeightsResultLimitSchema>

export const MetricCorrelationsSchema = v.partial(
  v.object({
    result_limit: WeightsResultLimitSchema,
    after: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the start time of the highlighted window'),
    ),
    before: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the end time of the highlighted window'),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the duration of the highlighted window'),
    ),
    points: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the points of the highlighted window'),
    ),
    baseline_after: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the start time of the baseline window'),
    ),
    baseline_before: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the end time of the baseline window'),
    ),
    baseline_duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the duration of the baseline window'),
    ),
    baseline_points: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the points of the baseline window'),
    ),
    group: v.pipe(v.string(), v.description('the grouping method across time')),
    method: v.pipe(v.string(), v.description('the correlation method used')),
    options: v.pipe(v.string(), v.description('a comma separated list of the query options set')),
    correlated_dimensions: v.pipe(
      v.any(),
      v.description('the number of contributing dimensions before result limiting'),
    ),
    total_dimensions_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the total number of dimensions evaluated'),
    ),
    statistics: v.partial(
      v.object({
        query_time_ms: v.number(),
        db_queries: v.pipe(v.number(), v.integer()),
        db_points_read: v.pipe(v.number(), v.integer()),
        query_result_points: v.pipe(v.number(), v.integer()),
        binary_searches: v.pipe(v.number(), v.integer()),
      }),
    ),
    correlated_charts: v.pipe(
      v.partial(
        v.object({
          'chart-id1': v.partial(
            v.object({
              context: v.string(),
              dimensions: v.partial(
                v.object({ 'dimension1-name': v.number(), 'dimension2-name': v.number() }),
              ),
            }),
          ),
          'chart-id2': v.partial(
            v.object({
              context: v.string(),
              dimensions: v.partial(
                v.object({ 'dimension1-name': v.number(), 'dimension2-name': v.number() }),
              ),
            }),
          ),
        }),
      ),
      v.description('An object containing chart objects with their metrics correlations.'),
    ),
  }),
)

export type MetricCorrelations = v.InferOutput<typeof MetricCorrelationsSchema>

export const Weights2Schema = v.partial(
  v.object({
    result_limit: WeightsResultLimitSchema,
    correlated_dimensions: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'the number of contributing physical dimensions before result limiting or grouping',
      ),
    ),
    total_dimensions_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the total number of dimensions evaluated before result limiting'),
    ),
  }),
)

export type Weights2 = v.InferOutput<typeof Weights2Schema>

export const WeightedDimensionSchema = v.number()

export type WeightedDimension = v.InferOutput<typeof WeightedDimensionSchema>

export const WeightedChartSchema = v.partial(
  v.object({
    weight: v.pipe(v.number(), v.description('The average weight of the context.')),
    dimensions: v.pipe(
      v.record(v.string(), WeightedDimensionSchema),
      v.description('A dictionary of weighted dimensions.'),
    ),
  }),
)

export type WeightedChart = v.InferOutput<typeof WeightedChartSchema>

export const WeightedContextSchema = v.partial(
  v.object({
    weight: v.pipe(v.number(), v.description('The average weight of the context.')),
    charts: v.pipe(
      v.record(v.string(), WeightedChartSchema),
      v.description('A dictionary of weighted chart objects.'),
    ),
  }),
)

export type WeightedContext = v.InferOutput<typeof WeightedContextSchema>

export const WeightsSchema = v.partial(
  v.object({
    result_limit: WeightsResultLimitSchema,
    after: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the start time of the highlighted window'),
    ),
    before: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the end time of the highlighted window'),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the duration of the highlighted window'),
    ),
    points: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the points of the highlighted window'),
    ),
    baseline_after: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the start time of the baseline window'),
    ),
    baseline_before: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the end time of the baseline window'),
    ),
    baseline_duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the duration of the baseline window'),
    ),
    baseline_points: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the points of the baseline window'),
    ),
    group: v.pipe(v.string(), v.description('the grouping method across time')),
    method: v.pipe(v.string(), v.description('the correlation method used')),
    options: v.pipe(v.string(), v.description('a comma separated list of the query options set')),
    correlated_dimensions: v.pipe(
      v.any(),
      v.description('the number of contributing dimensions before result limiting'),
    ),
    total_dimensions_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the total number of dimensions evaluated'),
    ),
    statistics: v.partial(
      v.object({
        query_time_ms: v.number(),
        db_queries: v.pipe(v.number(), v.integer()),
        db_points_read: v.pipe(v.number(), v.integer()),
        query_result_points: v.pipe(v.number(), v.integer()),
        binary_searches: v.pipe(v.number(), v.integer()),
      }),
    ),
    contexts: v.pipe(
      v.record(v.string(), WeightedContextSchema),
      v.description('A dictionary of weighted context objects.'),
    ),
  }),
)

export type Weights = v.InferOutput<typeof WeightsSchema>

export const ConfigSchemaSchema = v.partial(
  v.object({
    jsonSchema: v.pipe(
      v.object({}),
      v.description(
        'Standard JSON Schema object describing the schema of each configurable entity.',
      ),
    ),
    uiSchema: v.pipe(
      v.object({}),
      v.description(
        'Schema for react-json-schema-form to drive the UI. Provides additional UI-specific configuration.',
      ),
    ),
  }),
)

export type ConfigSchema = v.InferOutput<typeof ConfigSchemaSchema>

export const ConfigEntitySchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description(
        "Can be 'single' for entities appearing once, 'template' for entities supporting multiple instances, or 'job' for jobs belonging to a template.",
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        "The current status of the entity. Values include 'accepted', 'running', 'failed', 'disabled', 'incomplete', or 'orphan'.",
      ),
    ),
    cmds: v.pipe(
      v.array(v.string()),
      v.description('An array of the possible actions supported by this entity.'),
    ),
    source_type: v.pipe(
      v.string(),
      v.description(
        "The source type of the configuration (e.g., 'internal', 'stock', 'user', 'discovered', 'dyncfg').",
      ),
    ),
    source: v.pipe(
      v.string(),
      v.description(
        'Additional information about the source, formatted as comma-separated name-value pairs.',
      ),
    ),
    sync: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if this is an internal module (true) or an external plugin (false).',
      ),
    ),
    user_disabled: v.pipe(
      v.boolean(),
      v.description('True if the entity is disabled by the user.'),
    ),
    restart_required: v.pipe(
      v.boolean(),
      v.description('True if the entity requires a restart after addition or update.'),
    ),
    plugin_rejected: v.pipe(
      v.boolean(),
      v.description('True if a previously saved configuration failed to apply after a restart.'),
    ),
    payload: v.pipe(
      v.partial(v.object({ available: v.boolean() })),
      v.description(
        "Object containing at least an 'available' boolean indicating if there's a saved configuration for this entity.",
      ),
    ),
    saves: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of times this configuration has been saved to disk by the dynamic configuration manager.',
      ),
    ),
    created_ut: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The timestamp in microseconds when this dynamic configuration was first created.',
      ),
    ),
    modified_ut: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The timestamp in microseconds when this dynamic configuration was last modified.',
      ),
    ),
    template: v.pipe(
      v.string(),
      v.description("Shows the template the job belongs to, applicable when type is 'job'."),
    ),
  }),
)

export type ConfigEntity = v.InferOutput<typeof ConfigEntitySchema>

export const ConfigAttentionSchema = v.partial(
  v.object({
    degraded: v.boolean(),
    restart_required: v.pipe(v.number(), v.integer()),
    plugin_rejected: v.pipe(v.number(), v.integer()),
    status_failed: v.pipe(v.number(), v.integer()),
    status_incomplete: v.pipe(v.number(), v.integer()),
  }),
)

export type ConfigAttention = v.InferOutput<typeof ConfigAttentionSchema>

export const ConfigTreeSchema = v.partial(
  v.object({
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The version of dynamic configuration supported by the Netdata Agent.'),
    ),
    tree: v.pipe(
      v.record(v.string(), v.record(v.string(), ConfigEntitySchema)),
      v.description(
        'A map of configuration entity paths, each containing one or more configurable entities.',
      ),
    ),
    attention: ConfigAttentionSchema,
  }),
)

export type ConfigTree = v.InferOutput<typeof ConfigTreeSchema>

export const ConfigDefaultResponseSchema = v.partial(
  v.object({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The HTTP status code of the response.'),
    ),
    message: v.pipe(
      v.string(),
      v.description('A descriptive message about the response or the action taken.'),
    ),
    data: v.pipe(
      v.any(),
      v.description(
        'The data payload of the response, contents vary depending on the specific request and action.',
      ),
    ),
  }),
)

export type ConfigDefaultResponse = v.InferOutput<typeof ConfigDefaultResponseSchema>

export const ClaimResponseSchema = v.object({
  success: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Present only for claim action responses (when key is provided).\ntrue = claiming succeeded, false = claiming failed.\nNot present in info responses (when requesting claim status without key).\n',
      ),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Result message. Present only for claim action responses.\n- Success: "ok"\n- Failure: Reason the claim failed (e.g., "Failed: token is expired, not found, or invalid", "Failed: Netdata Cloud is unavailable")\n- HTTP 400: "invalid key" or "invalid parameters"\n',
      ),
    ),
  ),
  cloud: v.pipe(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Cloud connection ID counter.'),
      ),
      status: v.pipe(
        v.picklist(['available', 'offline', 'indirect', 'online', 'banned']),
        v.description(
          'Current cloud connection status of the agent.\n- available: Not claimed yet, can be claimed\n- offline: Claimed but currently disconnected\n- indirect: Connected through parent agent\n- online: Claimed and connected (cannot re-claim)\n- banned: Banned from cloud (cannot claim)\n',
        ),
      ),
      since: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp of the latest cloud connection state change.'),
      ),
      age: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Signed difference in seconds between response generation time and `since`; may be negative after a backward system-clock adjustment.',
        ),
      ),
      url: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Netdata Cloud URL. Emitted for every status and may be null when the active ACLK URL is unavailable.\nFor banned status, the current runtime emits this member twice from two URL sources; OpenAPI represents it as one logical property.\n',
        ),
      ),
      reason: v.pipe(
        v.string(),
        v.description('Status explanation or connection error; an empty string when online.'),
      ),
      claim_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Present for banned, offline, online, and indirect statuses.\nContains the canonical claim UUID when one is available; it can be empty when no claim ID is available.\n',
          ),
        ),
      ),
      next_check: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Unix timestamp of the next connection attempt; present only for offline status when scheduled in the future.',
          ),
        ),
      ),
      next_in: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
          v.description('Seconds until `next_check`; present only when `next_check` is present.'),
        ),
      ),
    }),
    v.description('Current Netdata Cloud connection state.'),
  ),
  can_be_claimed: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether the agent can currently be claimed. Present in info and error responses.\ntrue for available/offline/indirect states, false for online/banned.\n',
      ),
    ),
  ),
  key_filename: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Full path to the file containing the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\nNot present after a successful claim or if no verification key file has ever been published successfully.\nPlatform-specific path (Linux: /var/lib/netdata/..., Windows: C:\\...).\n',
      ),
    ),
  ),
  cmd: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'OS-specific command to retrieve the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n- Linux: "sudo cat /var/lib/netdata/netdata_random_session_id"\n- Docker: "docker exec netdata cat /var/lib/netdata/netdata_random_session_id"\n- Windows: "more C:\\path\\to\\netdata_random_session_id"\n',
      ),
    ),
  ),
  help: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Human-readable instructions for obtaining the verification key.\nPresent in info and error responses after the verification key file has been published successfully at least once.\n',
      ),
    ),
  ),
  agent: v.pipe(
    v.partial(
      v.object({
        mg: v.pipe(v.string(), v.description('Machine GUID.')),
        nd: v.pipe(
          v.nullable(v.string()),
          v.description('Node ID (UUID); null until the node has one.'),
        ),
        nm: v.pipe(v.string(), v.description('Hostname.')),
        now: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix timestamp the response was generated.'),
        ),
      }),
    ),
    v.description('Identity of this agent. Present in every response.'),
  ),
})

export type ClaimResponse = v.InferOutput<typeof ClaimResponseSchema>

export const ScopeNodesParamsSchema = v.optional(v.string(), '*')
export const ScopeContextsParamsSchema = v.optional(v.string(), '*')
export const ScopeInstancesParamsSchema = v.optional(v.string(), '*')
export const ScopeLabelsParamsSchema = v.optional(v.string(), '*')
export const ScopeDimensionsParamsSchema = v.optional(v.string(), '*')
export const FilterNodesParamsSchema = v.optional(v.string(), '*')
export const FilterContextsParamsSchema = v.optional(v.string(), '*')
export const FilterInstancesParamsSchema = v.optional(v.string(), '*')
export const FilterLabelsParamsSchema = v.optional(v.string(), '*')
export const FilterAlertsParamsSchema = v.optional(v.string(), '*')
export const FilterDimensionsParamsSchema = v.optional(v.string(), '*')
export const DataFormat1ParamsSchema = v.optional(
  v.picklist([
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
  ]),
  'json',
)
export const DataFormat2ParamsSchema = v.optional(
  v.picklist([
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
  ]),
  'json2',
)
export const DataQueryOptionsParamsSchema = v.optional(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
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
  ['seconds', 'jsonwrap'],
)
export const DataTimeGroup1ParamsSchema = v.optional(
  v.picklist([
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
  ]),
  'average',
)
export const DataTimeGroup2ParamsSchema = v.optional(
  v.picklist([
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
  ]),
  'average',
)
export const DataTimeGroupOptions1ParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.string(),
)
export const DataTimeGroupOptions2ParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.string(),
)
export const DataLimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
  v.minValue(1n),
)
export const CardinalityLimitParamsSchema = v.optional(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
    v.minValue(1n),
  ),
  '10000',
)
export const WeightsLimitParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const WeightsCardinalityLimitParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 0 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(0),
)
export const ContextsQueryOptionsParamsSchema = v.optional(
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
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
  [],
)
export const DataTimeResampling1ParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const DataTimeResampling2ParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const TimeoutMSParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const TimeoutSecsParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const BeforeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const AfterParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '-600',
  ),
  v.metadata({ default: -600 }),
)
export const BaselineBeforeParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const BaselineAfterParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '-600',
  ),
  v.metadata({ default: -600 }),
)
export const PointsParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const TierParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const CallbackParamsSchema = v.string()
export const FilenameParamsSchema = v.string()
export const TqxParamsSchema = v.string()
export const ContextOptions1ParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.picklist([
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
export const ChartParamsSchema = v.string()
export const ContextParamsSchema = v.string()
export const DimensionParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const DimensionsParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === '' ? undefined : input)),
  v.string(),
)
export const ChartLabelKeyParamsSchema = v.string()
export const ChartLabelsFilterParamsSchema = v.string()
export const WeightMethodsParamsSchema = v.picklist(['ks2', 'volume', 'anomaly-rate', 'value'])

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
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      [],
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        api: ApiSchema,
        agents: AgentsSchema,
        versions: VersionsSchema,
        nodes: v.array(NodeFullSchema),
      }),
    ),
    v.description('`/api/v2/nodes` response for all nodes hosted by a Netdata Agent.\n'),
  ),
})

export const getApiV3NodesHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      [],
    ),
  }),
  response: v.pipe(
    v.partial(
      v.object({
        api: ApiSchema,
        agents: AgentsSchema,
        versions: VersionsSchema,
        nodes: v.array(NodeFullSchema),
      }),
    ),
    v.description('`/api/v3/nodes` response for all nodes hosted by a Netdata Agent.\n'),
  ),
})

export const getApiV2ContextsHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      [],
    ),
  }),
  response: Contexts2Schema,
})

export const getApiV3ContextsHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      [],
    ),
  }),
  response: Contexts2Schema,
})

export const getApiV2QHandler = defineHandler({
  query: v.object({
    q: v.string(),
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      [],
    ),
  }),
  response: Contexts2Schema,
})

export const getApiV3QHandler = defineHandler({
  query: v.object({
    q: v.string(),
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      [],
    ),
  }),
  response: Contexts2Schema,
})

export const getApiV1InfoHandler = defineHandler({ response: InfoSchema })

export const getApiV1ChartsHandler = defineHandler({ response: ChartSummarySchema })

export const getApiV1ChartHandler = defineHandler({
  query: v.partial(v.object({ chart: v.string() })),
  response: ChartSchema,
})

export const getApiV1ContextsHandler = defineHandler({
  query: v.object({
    dimensions: v.optional(v.string()),
    chart_label_key: v.optional(v.string()),
    chart_labels_filter: v.optional(v.string()),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: ContextSummarySchema,
})

export const getApiV1ContextHandler = defineHandler({
  query: v.object({
    context: v.optional(v.string()),
    dimensions: v.optional(v.string()),
    chart_label_key: v.optional(v.string()),
    chart_labels_filter: v.optional(v.string()),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: ContextSchema,
})

export const getApiV3ContextHandler = defineHandler({
  query: v.object({
    context: v.string(),
    dimensions: v.optional(v.string()),
    chart_label_key: v.optional(v.string()),
    chart_labels_filter: v.optional(v.string()),
    options: v.optional(v.string()),
    after: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    before: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  response: ContextSchema,
})

export const getApiV1ConfigHandler = defineHandler({
  query: v.object({
    action: v.optional(
      v.picklist(['tree', 'schema', 'get', 'enable', 'disable', 'restart']),
      'tree',
    ),
    id: v.optional(v.string()),
    path: v.optional(v.string(), '/'),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '120',
      ),
      v.metadata({ default: 120 }),
    ),
  }),
  response: v.union([ConfigDefaultResponseSchema, ConfigTreeSchema, ConfigSchemaSchema]),
})

export const postApiV1ConfigHandler = defineHandler({
  query: v.object({
    action: v.optional(v.picklist(['add', 'test', 'update'])),
    id: v.optional(v.string()),
    name: v.optional(v.string()),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '120',
      ),
      v.metadata({ default: 120 }),
    ),
  }),
  response: ConfigDefaultResponseSchema,
})

export const getApiV2DataHandler = defineHandler({
  query: v.object({
    group_by: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['dimension'],
    ),
    group_by_label: v.optional(v.string(), ''),
    aggregation: v.optional(
      v.picklist(['min', 'max', 'avg', 'average', 'sum', 'percentage', 'extremes']),
      'average',
    ),
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    scope_instances: v.optional(v.string(), '*'),
    scope_labels: v.optional(v.string(), '*'),
    scope_dimensions: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    instances: v.optional(v.string(), '*'),
    labels: v.optional(v.string(), '*'),
    alerts: v.optional(v.string(), '*'),
    dimensions: v.optional(v.string(), '*'),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    points: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    time_group: v.optional(
      v.picklist([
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
      ]),
      'average',
    ),
    time_group_options: v.optional(v.string()),
    time_resampling: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    format: v.optional(
      v.picklist([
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
      ]),
      'json2',
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      '10000',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    callback: v.optional(v.string()),
    filename: v.optional(v.string()),
    tqx: v.optional(v.string()),
  }),
  response: v.union([Jsonwrap2Schema, DataJsonFormats2Schema]),
})

export const getApiV3DataHandler = defineHandler({
  query: v.object({
    group_by: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['dimension'],
    ),
    group_by_label: v.optional(v.string(), ''),
    aggregation: v.optional(
      v.picklist(['min', 'max', 'avg', 'average', 'sum', 'percentage', 'extremes']),
      'average',
    ),
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    scope_instances: v.optional(v.string(), '*'),
    scope_labels: v.optional(v.string(), '*'),
    scope_dimensions: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    instances: v.optional(v.string(), '*'),
    labels: v.optional(v.string(), '*'),
    alerts: v.optional(v.string(), '*'),
    dimensions: v.optional(v.string(), '*'),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    points: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    time_group: v.optional(
      v.picklist([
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
      ]),
      'average',
    ),
    time_group_options: v.optional(v.string()),
    time_resampling: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    format: v.optional(
      v.picklist([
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
      ]),
      'json2',
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      '10000',
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    callback: v.optional(v.string()),
    filename: v.optional(v.string()),
    tqx: v.optional(v.string()),
  }),
  response: v.union([Jsonwrap2Schema, DataJsonFormats2Schema]),
})

export const getApiV1DataHandler = defineHandler({
  query: v.object({
    chart: v.optional(v.string()),
    context: v.optional(v.string()),
    dimension: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    chart_label_key: v.optional(v.string()),
    chart_labels_filter: v.optional(v.string()),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    points: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    format: v.optional(
      v.picklist([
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
      ]),
      'json',
    ),
    group: v.optional(
      v.picklist([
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
      ]),
      'average',
    ),
    group_options: v.optional(v.string()),
    gtime: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    callback: v.optional(v.string()),
    filename: v.optional(v.string()),
    tqx: v.optional(v.string()),
  }),
  response: v.union([Jsonwrap1Schema, DataJsonFormats1Schema]),
})

export const getApiV1AllmetricsHandler = defineHandler({
  query: v.object({
    format: v.optional(
      v.picklist(['shell', 'prometheus', 'prometheus_all_hosts', 'json']),
      'shell',
    ),
    filter: v.optional(v.string()),
    variables: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'no'),
    timestamps: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'yes'),
    names: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'yes'),
    oldunits: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'yes'),
    hideunits: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'yes'),
    server: v.optional(v.string()),
    prefix: v.optional(v.string()),
    data: v.optional(v.picklist(['as-collected', 'average', 'sum']), 'average'),
  }),
})

export const getApiV1BadgeSvgHandler = defineHandler({
  query: v.object({
    chart: v.optional(v.string()),
    dimension: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    group: v.optional(
      v.picklist([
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
      ]),
      'average',
    ),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    alarm: v.optional(v.string()),
    label: v.optional(v.string()),
    units: v.optional(v.string()),
    label_color: v.optional(
      v.union([
        v.picklist([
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
        v.string(),
      ]),
    ),
    value_color: v.optional(v.string()),
    text_color_lbl: v.optional(
      v.union([
        v.picklist([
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
        v.string(),
      ]),
    ),
    text_color_val: v.optional(
      v.union([
        v.picklist([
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
        v.string(),
      ]),
    ),
    multiply: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    divide: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    scale: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    fixed_width_lbl: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    fixed_width_val: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    points: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    group_options: v.optional(v.string()),
    precision: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    refresh: v.optional(
      v.union([
        v.literal('auto'),
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ]),
    ),
  }),
})

export const getApiV3BadgeSvgHandler = defineHandler({
  query: v.object({
    chart: v.optional(v.string()),
    dimension: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    group: v.optional(
      v.picklist([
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
      ]),
      'average',
    ),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    alarm: v.optional(v.string()),
    label: v.optional(v.string()),
    units: v.optional(v.string()),
    label_color: v.optional(
      v.union([
        v.picklist([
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
        v.string(),
      ]),
    ),
    value_color: v.optional(v.string()),
    text_color_lbl: v.optional(
      v.union([
        v.picklist([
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
        v.string(),
      ]),
    ),
    text_color_val: v.optional(
      v.union([
        v.picklist([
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
        v.string(),
      ]),
    ),
    multiply: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    divide: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    scale: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    fixed_width_lbl: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    fixed_width_val: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    points: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    group_options: v.optional(v.string()),
    precision: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-1',
      ),
      v.metadata({ default: -1 }),
    ),
    refresh: v.optional(
      v.union([
        v.literal('auto'),
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ]),
    ),
  }),
})

export const getApiV3AllmetricsHandler = defineHandler({
  query: v.object({
    format: v.optional(
      v.picklist(['shell', 'prometheus', 'prometheus_all_hosts', 'json']),
      'shell',
    ),
    filter: v.optional(v.string()),
    variables: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'no'),
    timestamps: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'yes'),
    names: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false'])),
    oldunits: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'no'),
    hideunits: v.optional(v.picklist(['yes', 'no', '1', '0', 'true', 'false']), 'no'),
    server: v.optional(v.string()),
    prefix: v.optional(v.string()),
    data: v.optional(v.picklist(['as-collected', 'average', 'sum']), 'average'),
  }),
  response: v.pipe(v.object({}), v.description('JSON format output (when format=json)')),
})

export const getApiV3AlertsHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    alert: v.optional(v.string()),
    status: v.optional(v.string()),
    options: v.optional(v.string()),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1000n),
      ),
    ),
    cardinality: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
  }),
  response: v.pipe(v.object({}), v.description('Multi-node alert status information')),
})

export const getApiV3AlertTransitionsHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string()),
    nodes: v.optional(v.string()),
    scope_contexts: v.optional(v.string()),
    contexts: v.optional(v.string()),
    alert: v.optional(v.string()),
    transition: v.optional(v.string()),
    last: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    anchor_gi: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
    ),
    f_status: v.optional(v.string()),
    f_type: v.optional(v.string()),
    f_role: v.optional(v.string()),
    f_class: v.optional(v.string()),
    f_component: v.optional(v.string()),
    f_node: v.optional(v.string()),
    f_alert: v.optional(v.string()),
    f_instance: v.optional(v.string()),
    f_context: v.optional(v.string()),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1000n),
      ),
    ),
    cardinality: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
  }),
  response: v.pipe(v.object({}), v.description('Alert transition history with pagination support')),
})

export const getApiV3AlertConfigHandler = defineHandler({
  query: v.object({
    config: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.pipe(v.object({}), v.description('Alert configuration details')),
})

export const getApiV3VariableHandler = defineHandler({
  query: v.object({ chart: v.string(), variable: v.string() }),
  response: v.pipe(v.object({}), v.description('Variable value and calculation trace')),
})

export const getApiV3InfoHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string()),
    nodes: v.optional(v.string()),
    options: v.optional(v.string()),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1000n),
      ),
    ),
    cardinality: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
  }),
  response: v.pipe(v.object({}), v.description('Comprehensive Netdata agent information')),
})

export const getApiV3NodeInstancesHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string()),
    nodes: v.optional(v.string()),
    options: v.optional(v.string()),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1000n),
      ),
    ),
    cardinality: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
  }),
  response: v.pipe(v.object({}), v.description('Chart instances organized by node')),
})

export const getApiV3StreamPathHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    options: v.optional(v.string()),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '60',
      ),
      v.metadata({ default: 60 }),
    ),
    cardinality: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  response: v.partial(
    v.object({
      nodes: v.pipe(
        v.array(
          v.partial(
            v.object({
              hostname: v.pipe(v.string(), v.description('Node hostname')),
              machine_guid: v.pipe(v.string(), v.description('Unique node identifier')),
              parent: v.pipe(v.string(), v.description('Hostname of parent node (if any)')),
              parent_guid: v.pipe(v.string(), v.description('Machine GUID of parent node')),
              streaming_status: v.pipe(
                v.picklist(['live', 'stale', 'offline']),
                v.description('Current streaming connection status'),
              ),
              path: v.pipe(
                v.array(v.string()),
                v.description('Complete path from this node to root parent'),
              ),
            }),
          ),
        ),
        v.description('Array of nodes with streaming path information'),
      ),
      omitted: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of nodes omitted due to cardinality limit'),
      ),
    }),
  ),
})

export const getApiV3VersionsHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    options: v.optional(v.string()),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '60',
      ),
      v.metadata({ default: 60 }),
    ),
    cardinality: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  response: v.partial(
    v.object({
      versions: v.pipe(
        v.array(
          v.partial(
            v.object({
              hostname: v.pipe(v.string(), v.description('Node hostname')),
              machine_guid: v.pipe(v.string(), v.description('Unique node identifier')),
              version: v.pipe(
                v.string(),
                v.description('Netdata agent version string'),
                v.metadata({ examples: ['v1.40.0'] }),
              ),
              build_info: v.pipe(v.string(), v.description('Build information and timestamp')),
              commit_hash: v.pipe(v.string(), v.description('Git commit hash of the build')),
              protocol_version: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Streaming protocol version supported'),
              ),
              features: v.pipe(
                v.array(v.string()),
                v.description('Feature flags and capabilities'),
              ),
            }),
          ),
        ),
        v.description('Array of version information per node'),
      ),
      omitted: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of nodes omitted due to cardinality limit'),
      ),
    }),
  ),
})

export const getApiV3ProgressHandler = defineHandler({
  query: v.object({
    transaction: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      transaction: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The transaction ID being tracked'),
      ),
      status: v.pipe(
        v.picklist(['running', 'completed', 'failed', 'cancelled']),
        v.description('Current status of the function execution'),
      ),
      percentage: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description('Completion percentage (0-100)'),
      ),
      message: v.pipe(
        v.string(),
        v.description('Human-readable status message or error description'),
      ),
      done: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items processed (if applicable)'),
      ),
      all: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of items to process (if applicable)'),
      ),
      eta_seconds: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Estimated time remaining in seconds (if available)'),
      ),
    }),
  ),
})

export const getApiV3FunctionHandler = defineHandler({
  query: v.object({
    function: v.string(),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 3600 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(3600),
        ),
        '60',
      ),
      v.metadata({ default: 60 }),
    ),
  }),
  response: v.union([
    v.pipe(v.object({}), v.description('Function-specific response data')),
    v.partial(
      v.object({
        transaction: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Transaction ID for progress tracking'),
        ),
        message: v.pipe(v.string(), v.description('Status message')),
      }),
    ),
  ]),
})

export const postApiV3FunctionHandler = defineHandler({
  query: v.object({
    function: v.string(),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 3600 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(3600),
        ),
        '60',
      ),
      v.metadata({ default: 60 }),
    ),
  }),
  json: v.pipe(v.object({}), v.description('Function-specific parameters (varies by function)')),
  response: v.object({}),
})

export const getApiV3FunctionsHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    options: v.optional(v.string()),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '60',
      ),
      v.metadata({ default: 60 }),
    ),
    cardinality: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  response: v.partial(
    v.object({
      nodes: v.pipe(
        v.array(
          v.partial(
            v.object({
              hostname: v.pipe(v.string(), v.description('Node hostname')),
              machine_guid: v.pipe(v.string(), v.description('Unique node identifier')),
              functions: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description('Function name'),
                        v.metadata({ examples: ['processes'] }),
                      ),
                      plugin: v.pipe(
                        v.string(),
                        v.description('Plugin providing this function'),
                        v.metadata({ examples: ['apps.plugin'] }),
                      ),
                      description: v.pipe(
                        v.string(),
                        v.description('Human-readable function description'),
                      ),
                      parameters: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              name: v.string(),
                              required: v.boolean(),
                              description: v.string(),
                            }),
                          ),
                        ),
                        v.description('Required or optional parameters'),
                      ),
                    }),
                  ),
                ),
                v.description('Functions available on this node'),
              ),
            }),
          ),
        ),
        v.description('Array of nodes with their available functions'),
      ),
      omitted: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of nodes omitted due to cardinality limit'),
      ),
    }),
  ),
})

export const getApiV3ConfigHandler = defineHandler({
  query: v.object({
    action: v.optional(
      v.picklist([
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
      ]),
      'tree',
    ),
    path: v.optional(v.string(), '/'),
    id: v.optional(v.string()),
    name: v.optional(v.string()),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 3600 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(10),
          v.maxValue(3600),
        ),
        '120',
      ),
      v.metadata({ default: 120 }),
    ),
  }),
  response: v.pipe(v.object({}), v.description('Action-specific response data')),
})

export const postApiV3ConfigHandler = defineHandler({
  query: v.object({
    action: v.optional(
      v.picklist([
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
      ]),
      'tree',
    ),
    path: v.optional(v.string(), '/'),
    id: v.optional(v.string()),
    name: v.optional(v.string()),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 3600 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(10),
          v.maxValue(3600),
        ),
        '120',
      ),
      v.metadata({ default: 120 }),
    ),
  }),
  json: v.pipe(v.object({}), v.description('Configuration-specific data structure')),
  response: v.object({}),
})

export const getApiV3SettingsHandler = defineHandler({
  query: v.object({ file: v.optional(v.picklist(['default', '']), 'default') }),
  response: v.looseObject({
    version: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('Current version number (auto-incremented on updates)'),
    ),
  }),
})

export const putApiV3SettingsHandler = defineHandler({
  query: v.object({ file: v.optional(v.picklist(['default', '']), 'default') }),
  json: v.looseObject({
    version: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(9223372036854775808n),
      ),
      v.description('Current version from GET request'),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
      errorMessage: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
    }),
  ),
})

export const getApiV3StreamInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      machine_guid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      machine_guid: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Node machine GUID'),
      ),
      hostname: v.pipe(v.string(), v.description('Node hostname')),
      streaming_mode: v.pipe(
        v.picklist(['sender', 'receiver', 'both', 'none']),
        v.description('Streaming mode of this node'),
      ),
      sender: v.pipe(
        v.partial(
          v.object({
            connected: v.pipe(
              v.boolean(),
              v.description('Whether sender is currently connected to parent'),
            ),
            parent_hostname: v.pipe(v.string(), v.description('Hostname of parent node')),
            uptime_seconds: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Connection uptime in seconds'),
            ),
            reconnects: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of reconnection attempts'),
            ),
            bytes_sent: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total bytes sent')),
            bytes_compressed: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Bytes after compression'),
            ),
            compression_ratio: v.pipe(
              v.number(),
              v.description('Compression ratio (original/compressed)'),
            ),
            buffer_used_bytes: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Current send buffer usage'),
            ),
            buffer_max_bytes: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Maximum send buffer size'),
            ),
            buffer_used_percentage: v.pipe(v.number(), v.description('Buffer fill percentage')),
            drops: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of dropped metrics due to buffer overflow'),
            ),
          }),
        ),
        v.description('Sender (child→parent) streaming information'),
      ),
      receiver: v.pipe(
        v.partial(
          v.object({
            children: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    machine_guid: v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    hostname: v.string(),
                    connected: v.boolean(),
                    uptime_seconds: v.pipe(v.number(), v.integer()),
                    bytes_received: v.pipe(v.number(), v.integer()),
                    replication_lag_seconds: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
              v.description('Connected child nodes'),
            ),
          }),
        ),
        v.description('Receiver (parent←children) streaming information'),
      ),
      protocol_version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Streaming protocol version'),
      ),
    }),
  ),
})

export const postApiV3RtcOfferHandler = defineHandler({
  response: v.pipe(
    v.partial(
      v.object({
        sdp: v.pipe(
          v.string(),
          v.description(
            'SDP answer from the server containing session information, media descriptions,\nICE credentials, DTLS fingerprint, and all gathered ICE candidates.\n',
          ),
        ),
        type: v.pipe(
          v.literal('answer'),
          v.description('SDP message type (always "answer" for responses)'),
        ),
      }),
    ),
    v.metadata({
      examples: [
        {
          sdp: 'v=0\no=- 987654321 2 IN IP4 192.168.1.100\ns=-\nt=0 0\na=group:BUNDLE 0\nm=application 9 UDP/DTLS/SCTP webrtc-datachannel\nc=IN IP4 192.168.1.100\na=candidate:1 1 udp 2130706431 192.168.1.100 54321 typ host\na=candidate:2 1 udp 1694498815 203.0.113.1 54321 typ srflx raddr 192.168.1.100 rport 54321\na=ice-ufrag:wxyz9876\na=ice-pwd:stuv5432wxyz1098abcd7654\na=fingerprint:sha-256 12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12:34:56:78:9A:BC:DE:F0:12\na=setup:active\na=mid:0\na=sctp-port:5000\na=max-message-size:5242880\n',
          type: 'answer',
        },
      ],
    }),
  ),
})

export const getApiV3ClaimHandler = defineHandler({
  query: v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      token: v.string(),
      url: v.pipe(v.string(), v.url()),
      rooms: v.string(),
    }),
  ),
  response: ClaimResponseSchema,
})

export const getApiV3BearerProtectionHandler = defineHandler({
  query: v.object({
    bearer_protection: v.optional(BearerProtectionValueSchema),
    claim_id: v.string(),
    machine_guid: v.string(),
    node_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      bearer_protection: v.pipe(
        v.boolean(),
        v.description(
          'Current bearer protection state after the operation (true = enabled, false = disabled)',
        ),
      ),
    }),
  ),
})

export const getApiV3BearerGetTokenHandler = defineHandler({
  query: v.object({
    claim_id: v.string(),
    machine_guid: v.string(),
    node_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('HTTP status code (always 200 for success)'),
        v.metadata({ examples: [200] }),
      ),
      mg: v.pipe(v.string(), v.description('Machine GUID of the agent that generated the token')),
      bearer_protection: v.pipe(
        v.boolean(),
        v.description('Current bearer protection state (true = enabled, false = disabled)'),
      ),
      token: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Bearer token UUID to use in Authorization header.\nFormat: `Authorization: Bearer <token>`\n',
        ),
      ),
      expiration: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp (seconds since epoch) when the token expires'),
      ),
    }),
  ),
})

export const getApiV3MeHandler = defineHandler({
  response: v.partial(
    v.object({
      auth: v.pipe(
        v.picklist(['cloud', 'bearer', 'god', 'none']),
        v.description(
          'Authentication method used for the current session.\n- cloud: Authenticated via Netdata Cloud\n- bearer: Authenticated using bearer token\n- god: God mode (debug builds only)\n- none: No authentication\n',
        ),
      ),
      cloud_account_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'Cloud account UUID associated with this session.\nZero UUID (00000000-0000-0000-0000-000000000000) when not cloud-authenticated.\n',
        ),
      ),
      client_name: v.pipe(
        v.string(),
        v.description(
          'Human-readable name of the client application.\nMay be empty for anonymous/local access.\nExamples: "Netdata Cloud", "API Script", "Custom Dashboard"\n',
        ),
      ),
      access: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'Array of access permissions granted to this session.\nPermissions are cumulative (multiple can be granted).\n',
        ),
      ),
      user_role: v.pipe(
        v.picklist(['admin', 'manager', 'troubleshooter', 'observer', 'member', 'billing', 'none']),
        v.description(
          'User role determining what operations are allowed.\n- admin: Full administrative access\n- manager: Management access with some restrictions\n- troubleshooter: Diagnostic and troubleshooting access\n- observer: Read-only access to metrics\n- member: Basic member access\n- billing: Billing-related access\n- none: No specific role\n',
        ),
      ),
    }),
  ),
})

export const getApiV2WeightsHandler = defineHandler({
  query: v.object({
    method: v.optional(v.picklist(['ks2', 'volume', 'anomaly-rate', 'value'])),
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    scope_instances: v.optional(v.string(), '*'),
    scope_labels: v.optional(v.string(), '*'),
    scope_dimensions: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    instances: v.optional(v.string(), '*'),
    labels: v.optional(v.string(), '*'),
    alerts: v.optional(v.string(), '*'),
    dimensions: v.optional(v.string(), '*'),
    baseline_after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    baseline_before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    points: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    time_group: v.optional(
      v.picklist([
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
      ]),
      'average',
    ),
    time_group_options: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
  }),
  response: Weights2Schema,
})

export const getApiV2AlertsHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    status: v.optional(v.string()),
    alert: v.optional(v.string()),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      '10000',
    ),
  }),
})

export const getApiV2AlertTransitionsHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    alert: v.optional(v.string()),
    transition: v.optional(v.string()),
    last: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    anchor_gi: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    f_status: v.optional(v.string()),
    f_type: v.optional(v.string()),
    f_role: v.optional(v.string()),
    f_class: v.optional(v.string()),
    f_component: v.optional(v.string()),
    f_node: v.optional(v.string()),
    f_alert: v.optional(v.string()),
    f_instance: v.optional(v.string()),
    f_context: v.optional(v.string()),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      '10000',
    ),
  }),
})

export const getApiV2AlertConfigHandler = defineHandler({
  query: v.object({
    config: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiV2InfoHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      '10000',
    ),
  }),
})

export const getApiV2NodeInstancesHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      '10000',
    ),
  }),
})

export const getApiV2VersionsHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      '10000',
    ),
  }),
})

export const getApiV2ProgressHandler = defineHandler({
  query: v.object({
    transaction: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiV2FunctionsHandler = defineHandler({
  query: v.object({
    scope_nodes: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
      ),
      '10000',
    ),
  }),
})

export const postApiV2RtcOfferHandler = defineHandler({})

export const getApiV2ClaimHandler = defineHandler({
  query: v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      token: v.string(),
      url: v.pipe(v.string(), v.url()),
      rooms: v.string(),
    }),
  ),
})

export const getApiV2BearerProtectionHandler = defineHandler({
  query: v.object({
    bearer_protection: v.optional(BearerProtectionValueSchema),
    claim_id: v.string(),
    machine_guid: v.string(),
    node_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      bearer_protection: v.pipe(
        v.boolean(),
        v.description(
          'Current bearer protection state after the operation (true = enabled, false = disabled)',
        ),
      ),
    }),
  ),
})

export const getApiV2BearerGetTokenHandler = defineHandler({
  query: v.object({
    claim_id: v.string(),
    machine_guid: v.string(),
    node_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const getApiV3WeightsHandler = defineHandler({
  query: v.object({
    method: v.optional(v.picklist(['ks2', 'volume', 'anomaly-rate', 'value'])),
    scope_nodes: v.optional(v.string(), '*'),
    scope_contexts: v.optional(v.string(), '*'),
    scope_instances: v.optional(v.string(), '*'),
    scope_labels: v.optional(v.string(), '*'),
    scope_dimensions: v.optional(v.string(), '*'),
    nodes: v.optional(v.string(), '*'),
    contexts: v.optional(v.string(), '*'),
    instances: v.optional(v.string(), '*'),
    labels: v.optional(v.string(), '*'),
    alerts: v.optional(v.string(), '*'),
    dimensions: v.optional(v.string(), '*'),
    baseline_after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    baseline_before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    points: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    time_group: v.optional(
      v.picklist([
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
      ]),
      'average',
    ),
    time_group_options: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
  }),
  response: Weights2Schema,
})

export const getApiV1WeightsHandler = defineHandler({
  query: v.object({
    method: v.optional(v.picklist(['ks2', 'volume', 'anomaly-rate', 'value'])),
    context: v.optional(v.string()),
    baseline_after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    baseline_before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    points: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    group: v.optional(
      v.picklist([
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
      ]),
      'average',
    ),
    group_options: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
  }),
  response: WeightsSchema,
})

export const getApiV1MetricCorrelationsHandler = defineHandler({
  query: v.object({
    method: v.optional(v.picklist(['ks2', 'volume', 'anomaly-rate', 'value'])),
    baseline_after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    baseline_before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    after: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '-600',
      ),
      v.metadata({ default: -600 }),
    ),
    before: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    points: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    tier: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      ['seconds', 'jsonwrap'],
    ),
    group: v.optional(
      v.picklist([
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
      ]),
      'average',
    ),
    group_options: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    cardinality_limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
  }),
  response: MetricCorrelationsSchema,
})

export const getApiV1FunctionHandler = defineHandler({
  query: v.object({
    function: v.string(),
    timeout: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getApiV1FunctionsHandler = defineHandler({})

export const getApiV1AlarmsHandler = defineHandler({
  query: v.partial(
    v.object({
      all: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AlarmsSchema,
})

export const getApiV1AlarmsValuesHandler = defineHandler({
  query: v.partial(
    v.object({
      all: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AlarmsValuesSchema,
})

export const getApiV1AlarmLogHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.array(AlarmLogEntrySchema),
})

export const getApiV1AlarmCountHandler = defineHandler({
  query: v.object({
    context: v.optional(v.string()),
    status: v.optional(
      v.picklist([
        'REMOVED',
        'UNDEFINED',
        'UNINITIALIZED',
        'CLEAR',
        'RAISED',
        'WARNING',
        'CRITICAL',
      ]),
      'RAISED',
    ),
  }),
  response: v.array(v.number()),
})

export const getApiV1AlarmVariablesHandler = defineHandler({
  query: v.object({ chart: v.optional(v.string(), 'system.cpu') }),
  response: AlarmVariablesSchema,
})

export const getApiV1ManageHealthHandler = defineHandler({
  query: v.partial(
    v.object({
      cmd: v.picklist(['DISABLE ALL', 'SILENCE ALL', 'DISABLE', 'SILENCE', 'RESET', 'LIST']),
      alarm: v.string(),
      chart: v.string(),
      context: v.string(),
      hosts: v.string(),
    }),
  ),
})

export const getApiV1AclkHandler = defineHandler({ response: AclkStateSchema })

export const getApiV1VariableHandler = defineHandler({
  query: v.object({ chart: v.string(), variable: v.string() }),
})

export const getApiV1RegistryHandler = defineHandler({
  query: v.object({
    action: v.picklist(['hello', 'access', 'delete', 'search', 'switch']),
    machine: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    name: v.optional(v.string()),
    url: v.optional(v.pipe(v.string(), v.url())),
    delete_url: v.optional(v.pipe(v.string(), v.url())),
    for: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  }),
  response: v.pipe(v.object({}), v.description('Response varies by action type')),
})

export const getApiV1DbengineStatsHandler = defineHandler({
  response: v.pipe(
    v.record(v.string(), v.pipe(v.object({}), v.description('Statistics for this specific tier'))),
    v.description(
      'Object with one property per tier (tier0, tier1, tier2, etc.) containing detailed statistics',
    ),
  ),
})

export const getApiV1MlInfoHandler = defineHandler({
  response: v.pipe(
    v.object({}),
    v.description('Machine learning detection configuration and status'),
  ),
})
