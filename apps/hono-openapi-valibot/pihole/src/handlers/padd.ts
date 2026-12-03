import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const paddHandler = new Hono().get(
  '/padd',
  describeRoute({
    summary: 'Get summarized data for PADD',
    tags: ['PADD'],
    operationId: 'get_padd',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                v.partial(
                  v.object({
                    recent_blocked: v.pipe(
                      v.nullable(v.string()),
                      v.description('Most recent blocked domain'),
                      v.metadata({ examples: ['bad.example.com'] }),
                    ),
                    top_domain: v.pipe(
                      v.nullable(v.string()),
                      v.description('Most requested domain'),
                      v.metadata({ examples: ['good.example.com'] }),
                    ),
                    top_blocked: v.pipe(
                      v.nullable(v.string()),
                      v.description('Most blocked domain'),
                      v.metadata({ examples: ['bad.example.com'] }),
                    ),
                    top_client: v.pipe(
                      v.nullable(v.string()),
                      v.description('Most active client'),
                      v.metadata({ examples: ['localhost'] }),
                    ),
                    active_clients: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of active clients'),
                      v.metadata({ examples: [22] }),
                    ),
                    gravity_size: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Gravity list size'),
                      v.metadata({ examples: [225382] }),
                    ),
                    blocking: v.pipe(
                      v.string(),
                      v.description('Blocking status'),
                      v.metadata({ examples: ['enabled'] }),
                    ),
                    queries: v.partial(
                      v.object({
                        total: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total number of queries within the last 24 hours'),
                          v.metadata({ examples: [92258] }),
                        ),
                        blocked: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of blocked queries'),
                          v.metadata({ examples: [4784] }),
                        ),
                        percent_blocked: v.pipe(
                          v.number(),
                          v.description('Percentage of blocked queries'),
                          v.metadata({ examples: [5.18] }),
                        ),
                        query_frequency: v.pipe(
                          v.number(),
                          v.description('Average number of queries per second'),
                          v.metadata({ examples: [1.1] }),
                        ),
                      }),
                    ),
                    cache: v.partial(
                      v.object({
                        size: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total cache size'),
                          v.metadata({ examples: [10000] }),
                        ),
                        inserted: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of inserted cache entries'),
                          v.metadata({ examples: [233] }),
                        ),
                        evicted: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of evicted cache entries'),
                          v.metadata({ examples: [0] }),
                        ),
                      }),
                    ),
                    iface: v.pipe(
                      v.partial(
                        v.object({
                          v4: v.pipe(
                            v.partial(
                              v.object({
                                addr: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Primary address'),
                                  v.metadata({ examples: ['192.168.2.11'] }),
                                ),
                                rx_bytes: v.pipe(
                                  v.partial(
                                    v.object({
                                      value: v.pipe(v.number(), v.metadata({ examples: [76.46] })),
                                      unit: v.pipe(v.string(), v.metadata({ examples: ['G'] })),
                                    }),
                                  ),
                                  v.description('Received bytes'),
                                ),
                                tx_bytes: v.pipe(
                                  v.partial(
                                    v.object({
                                      value: v.pipe(v.number(), v.metadata({ examples: [68.58] })),
                                      unit: v.pipe(v.string(), v.metadata({ examples: ['G'] })),
                                    }),
                                  ),
                                  v.description('Transmitted bytes'),
                                ),
                                num_addrs: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of addresses on the interface'),
                                  v.metadata({ examples: [1] }),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Interface name'),
                                  v.metadata({ examples: ['eth0'] }),
                                ),
                                gw_addr: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Gateway address'),
                                  v.metadata({ examples: ['192.168.2.1'] }),
                                ),
                              }),
                            ),
                            v.description('IPv4 interface'),
                          ),
                          v6: v.pipe(
                            v.partial(
                              v.object({
                                addr: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Primary address'),
                                  v.metadata({ examples: ['fe80::b0e4:1b1e:7b7d:5855'] }),
                                ),
                                num_addrs: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of addresses on the interface'),
                                  v.metadata({ examples: [3] }),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Interface name'),
                                  v.metadata({ examples: ['eth0'] }),
                                ),
                                gw_addr: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Gateway address'),
                                  v.metadata({ examples: ['fe80::b0e4:1b1e:7b7d:1b1e'] }),
                                ),
                              }),
                            ),
                            v.description('IPv6 interface'),
                          ),
                        }),
                      ),
                      v.description('Default interfaces'),
                    ),
                    node_name: v.pipe(
                      v.string(),
                      v.description("Pi-hole host's name"),
                      v.metadata({ examples: ['pihole'] }),
                    ),
                    host_model: v.pipe(
                      v.nullable(v.string()),
                      v.description('Host model'),
                      v.metadata({ examples: ['Raspberry Pi 3 Model B Plus Rev 1.3'] }),
                    ),
                    config: v.pipe(
                      v.partial(
                        v.object({
                          dhcp_active: v.pipe(
                            v.boolean(),
                            v.description('DHCP server status'),
                            v.metadata({ examples: [true] }),
                          ),
                          dhcp_start: v.pipe(
                            v.string(),
                            v.description('DHCP start address'),
                            v.metadata({ examples: ['192.168.0.1'] }),
                          ),
                          dhcp_end: v.pipe(
                            v.string(),
                            v.description('DHCP end address'),
                            v.metadata({ examples: ['192.168.0.254'] }),
                          ),
                          dhcp_ipv6: v.pipe(
                            v.boolean(),
                            v.description('DHCPv6 server status'),
                            v.metadata({ examples: [false] }),
                          ),
                          dns_domain: v.pipe(
                            v.string(),
                            v.description('DNS domain'),
                            v.metadata({ examples: ['lan'] }),
                          ),
                          dns_port: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('DNS port'),
                            v.metadata({ examples: [53] }),
                          ),
                          dns_num_upstreams: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of upstream DNS servers'),
                            v.metadata({ examples: [1] }),
                          ),
                          dns_dnssec: v.pipe(
                            v.boolean(),
                            v.description('DNSSEC status'),
                            v.metadata({ examples: [true] }),
                          ),
                          dns_revServer_active: v.pipe(
                            v.boolean(),
                            v.description('Reverse DNS server status'),
                            v.metadata({ examples: [false] }),
                          ),
                          privacy_level: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Privacy level'),
                            v.metadata({ examples: [0] }),
                          ),
                        }),
                      ),
                      v.description('Pi-hole configuration (excerpt)'),
                    ),
                    '%cpu': v.pipe(
                      v.number(),
                      v.description('CPU usage'),
                      v.metadata({ examples: [0] }),
                    ),
                    '%mem': v.pipe(
                      v.number(),
                      v.description('Memory usage'),
                      v.metadata({ examples: [1.5] }),
                    ),
                    pid: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description("FTL's process ID"),
                      v.metadata({ examples: [1639] }),
                    ),
                    sensors: v.partial(
                      v.object({
                        cpu_temp: v.pipe(
                          v.nullable(v.number()),
                          v.description('CPU temperature'),
                          v.metadata({ examples: [45] }),
                        ),
                        hot_limit: v.pipe(
                          v.number(),
                          v.description('Temperature limit'),
                          v.metadata({ examples: [80] }),
                        ),
                        unit: v.pipe(
                          v.string(),
                          v.description('Temperature unit'),
                          v.metadata({ examples: ['C'] }),
                        ),
                      }),
                    ),
                  }),
                ),
                v.partial(
                  v.object({
                    system: v.partial(
                      v.object({
                        uptime: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('How long the system has been running (seconds)'),
                          v.metadata({ examples: [67906] }),
                        ),
                        memory: v.pipe(
                          v.partial(
                            v.object({
                              ram: v.pipe(
                                v.partial(
                                  v.object({
                                    total: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Total RAM'),
                                      v.metadata({ examples: [10317877] }),
                                    ),
                                    free: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Total free RAM'),
                                      v.metadata({ examples: [308736] }),
                                    ),
                                    used: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Used RAM'),
                                      v.metadata({ examples: [8920416] }),
                                    ),
                                    available: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Total available RAM'),
                                      v.metadata({ examples: [972304] }),
                                    ),
                                    '%used': v.pipe(
                                      v.number(),
                                      v.description('Used RAM in percent'),
                                      v.metadata({ examples: [26.854] }),
                                    ),
                                  }),
                                ),
                                v.description('RAM'),
                              ),
                              swap: v.pipe(
                                v.partial(
                                  v.object({
                                    total: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Total swap'),
                                      v.metadata({ examples: [10317877] }),
                                    ),
                                    used: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Used swap'),
                                      v.metadata({ examples: [8920416] }),
                                    ),
                                    free: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Total free swap memory'),
                                      v.metadata({ examples: [308736] }),
                                    ),
                                    '%used': v.pipe(
                                      v.number(),
                                      v.description('Used swap in percent'),
                                      v.metadata({ examples: [1.67] }),
                                    ),
                                  }),
                                ),
                                v.description('swap memory'),
                              ),
                            }),
                          ),
                          v.description('Memory info given in kilobytes'),
                        ),
                        procs: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of current processes'),
                          v.metadata({ examples: [1452] }),
                        ),
                        cpu: v.pipe(
                          v.partial(
                            v.object({
                              nprocs: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of available processors'),
                                v.metadata({ examples: [8] }),
                              ),
                              '%cpu': v.pipe(
                                v.number(),
                                v.description(
                                  'Total CPU usage in percent (may be higher than 100% on multi-core systems and negative if the value cannot be computed)',
                                ),
                                v.metadata({ examples: [0] }),
                              ),
                              load: v.pipe(
                                v.partial(
                                  v.object({
                                    raw: v.pipe(
                                      v.array(v.number()),
                                      v.description('raw values'),
                                      v.metadata({ examples: [[0.58, 0.65, 0.67]] }),
                                    ),
                                    percent: v.pipe(
                                      v.array(v.number()),
                                      v.description('raw values'),
                                      v.metadata({ examples: [[7.25, 8.125, 8.375]] }),
                                    ),
                                  }),
                                ),
                                v.description('1, 5, and 15 minute load averages'),
                              ),
                            }),
                          ),
                          v.description('CPU info'),
                        ),
                        ftl: v.pipe(
                          v.partial(
                            v.object({
                              '%mem': v.pipe(
                                v.number(),
                                v.description('Percentage of total RAM memory used by FTL'),
                                v.metadata({ examples: [0.1] }),
                              ),
                              '%cpu': v.pipe(
                                v.number(),
                                v.description('Percentage of total CPU used by FTL'),
                                v.metadata({ examples: [1.2] }),
                              ),
                            }),
                          ),
                          v.description('FTL process info'),
                        ),
                      }),
                    ),
                  }),
                ),
                v.partial(
                  v.object({
                    version: v.partial(
                      v.object({
                        core: v.partial(
                          v.object({
                            local: v.partial(
                              v.object({
                                branch: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Local Pi-hole Core branch'),
                                  v.metadata({ examples: ['development'] }),
                                ),
                                version: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Local Pi-hole Core version'),
                                  v.metadata({ examples: ['v6.1'] }),
                                ),
                                hash: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Local Pi-hole Core hash'),
                                  v.metadata({ examples: ['955e36a9'] }),
                                ),
                              }),
                            ),
                            remote: v.partial(
                              v.object({
                                version: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Remote (Github) Pi-hole Core version (null if on custom branch)',
                                  ),
                                  v.metadata({ examples: ['v6.1'] }),
                                ),
                                hash: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Remote (Github) Pi-hole Core hash'),
                                  v.metadata({ examples: ['955e36a9'] }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        web: v.partial(
                          v.object({
                            local: v.partial(
                              v.object({
                                branch: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Local Pi-hole Web branch'),
                                  v.metadata({ examples: ['devel'] }),
                                ),
                                version: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Local Pi-hole Web version'),
                                  v.metadata({ examples: ['v6.1'] }),
                                ),
                                hash: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Local Pi-hole Web hash'),
                                  v.metadata({ examples: ['f69f7e88'] }),
                                ),
                              }),
                            ),
                            remote: v.partial(
                              v.object({
                                version: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Remote (Github) Pi-hole Web version (null if on custom branch)',
                                  ),
                                  v.metadata({ examples: ['v6.1'] }),
                                ),
                                hash: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Remote (Github) Pi-hole Web hash'),
                                  v.metadata({ examples: ['f69f7e88'] }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        ftl: v.partial(
                          v.object({
                            local: v.partial(
                              v.object({
                                branch: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Local Pi-hole FTL branch'),
                                  v.metadata({ examples: ['development'] }),
                                ),
                                version: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Local Pi-hole FTL version'),
                                  v.metadata({ examples: ['v6.1'] }),
                                ),
                                hash: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Local Pi-hole FTL hash'),
                                  v.metadata({ examples: ['64441ed6-dirty'] }),
                                ),
                                date: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Build time of your local Pi-hole FTL'),
                                  v.metadata({ examples: ['2023-01-09 20:25:24 +0100'] }),
                                ),
                              }),
                            ),
                            remote: v.partial(
                              v.object({
                                version: v.pipe(
                                  v.nullable(v.string()),
                                  v.description(
                                    'Remote (Github) Pi-hole FTL version (null if on custom branch)',
                                  ),
                                  v.metadata({ examples: ['v6.1'] }),
                                ),
                                hash: v.pipe(
                                  v.nullable(v.string()),
                                  v.description('Remote (Github) Pi-hole FTL hash'),
                                  v.metadata({ examples: ['64441ed6'] }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        docker: v.partial(
                          v.object({
                            local: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Local Pi-hole Docker image version (`null` if not running in Docker)',
                              ),
                              v.metadata({ examples: ['v6.1'] }),
                            ),
                            remote: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Remote (Docker Hub) Pi-hole Docker image version (`null` if not running in Docker)',
                              ),
                              v.metadata({ examples: ['v6.1'] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ]),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      error: v.partial(
                        v.object({
                          key: v.pipe(
                            v.string(),
                            v.description('Machine-readable error type'),
                            v.metadata({ examples: ['unauthorized'] }),
                          ),
                          message: v.pipe(
                            v.string(),
                            v.description('Human-readable error message'),
                            v.metadata({ examples: ['Unauthorized'] }),
                          ),
                          hint: v.pipe(
                            v.nullable(v.string()),
                            v.description('No additional data available'),
                            v.metadata({ examples: [null] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  v.description('Authentication required'),
                ),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ]),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    v.partial(
      v.object({
        full: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
