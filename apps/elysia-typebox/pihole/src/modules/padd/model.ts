import { t, type UnwrapSchema } from 'elysia'

export const PaddModel = {
  get_paddQuery: t.Object({ full: t.Optional(t.Boolean()) }),
  get_paddResponse200: t.Intersect([
    t.Object({
      recent_blocked: t.Optional(
        t.Union([
          t.String({ example: 'bad.example.com', description: 'Most recent blocked domain' }),
          t.Null(),
        ]),
      ),
      top_domain: t.Optional(
        t.Union([
          t.String({ example: 'good.example.com', description: 'Most requested domain' }),
          t.Null(),
        ]),
      ),
      top_blocked: t.Optional(
        t.Union([
          t.String({ example: 'bad.example.com', description: 'Most blocked domain' }),
          t.Null(),
        ]),
      ),
      top_client: t.Optional(
        t.Union([t.String({ example: 'localhost', description: 'Most active client' }), t.Null()]),
      ),
      active_clients: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 22,
          description: 'Number of active clients',
        }),
      ),
      gravity_size: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 225382, description: 'Gravity list size' }),
      ),
      blocking: t.Optional(t.String({ example: 'enabled', description: 'Blocking status' })),
      queries: t.Optional(
        t.Object({
          total: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 92258,
              description: 'Total number of queries within the last 24 hours',
            }),
          ),
          blocked: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 4784,
              description: 'Number of blocked queries',
            }),
          ),
          percent_blocked: t.Optional(
            t.Number({ example: 5.18, description: 'Percentage of blocked queries' }),
          ),
          query_frequency: t.Optional(
            t.Number({ example: 1.1, description: 'Average number of queries per second' }),
          ),
        }),
      ),
      cache: t.Optional(
        t.Object({
          size: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 10000,
              description: 'Total cache size',
            }),
          ),
          inserted: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 233,
              description: 'Number of inserted cache entries',
            }),
          ),
          evicted: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'Number of evicted cache entries',
            }),
          ),
        }),
      ),
      iface: t.Optional(
        t.Object(
          {
            v4: t.Optional(
              t.Object(
                {
                  addr: t.Optional(
                    t.Union([
                      t.String({ example: '192.168.2.11', description: 'Primary address' }),
                      t.Null(),
                    ]),
                  ),
                  rx_bytes: t.Optional(
                    t.Object(
                      {
                        value: t.Optional(t.Number({ example: 76.46 })),
                        unit: t.Optional(t.String({ example: 'G' })),
                      },
                      { description: 'Received bytes' },
                    ),
                  ),
                  tx_bytes: t.Optional(
                    t.Object(
                      {
                        value: t.Optional(t.Number({ example: 68.58 })),
                        unit: t.Optional(t.String({ example: 'G' })),
                      },
                      { description: 'Transmitted bytes' },
                    ),
                  ),
                  num_addrs: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1,
                      description: 'Number of addresses on the interface',
                    }),
                  ),
                  name: t.Optional(t.String({ example: 'eth0', description: 'Interface name' })),
                  gw_addr: t.Optional(
                    t.Union([
                      t.String({ example: '192.168.2.1', description: 'Gateway address' }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'IPv4 interface' },
              ),
            ),
            v6: t.Optional(
              t.Object(
                {
                  addr: t.Optional(
                    t.Union([
                      t.String({
                        example: 'fe80::b0e4:1b1e:7b7d:5855',
                        description: 'Primary address',
                      }),
                      t.Null(),
                    ]),
                  ),
                  num_addrs: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 3,
                      description: 'Number of addresses on the interface',
                    }),
                  ),
                  name: t.Optional(t.String({ example: 'eth0', description: 'Interface name' })),
                  gw_addr: t.Optional(
                    t.Union([
                      t.String({
                        example: 'fe80::b0e4:1b1e:7b7d:1b1e',
                        description: 'Gateway address',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'IPv6 interface' },
              ),
            ),
          },
          { description: 'Default interfaces' },
        ),
      ),
      node_name: t.Optional(t.String({ example: 'pihole', description: "Pi-hole host's name" })),
      host_model: t.Optional(
        t.Union([
          t.String({ example: 'Raspberry Pi 3 Model B Plus Rev 1.3', description: 'Host model' }),
          t.Null(),
        ]),
      ),
      config: t.Optional(
        t.Object(
          {
            dhcp_active: t.Optional(
              t.Boolean({ example: true, description: 'DHCP server status' }),
            ),
            dhcp_start: t.Optional(
              t.String({ example: '192.168.0.1', description: 'DHCP start address' }),
            ),
            dhcp_end: t.Optional(
              t.String({ example: '192.168.0.254', description: 'DHCP end address' }),
            ),
            dhcp_ipv6: t.Optional(
              t.Boolean({ example: false, description: 'DHCPv6 server status' }),
            ),
            dns_domain: t.Optional(t.String({ example: 'lan', description: 'DNS domain' })),
            dns_port: t.Optional(
              t.Integer({ maximum: 9007199254740991, example: 53, description: 'DNS port' }),
            ),
            dns_num_upstreams: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description: 'Number of upstream DNS servers',
              }),
            ),
            dns_dnssec: t.Optional(t.Boolean({ example: true, description: 'DNSSEC status' })),
            dns_revServer_active: t.Optional(
              t.Boolean({ example: false, description: 'Reverse DNS server status' }),
            ),
            privacy_level: t.Optional(
              t.Integer({ maximum: 9007199254740991, example: 0, description: 'Privacy level' }),
            ),
          },
          { description: 'Pi-hole configuration (excerpt)' },
        ),
      ),
      '%cpu': t.Optional(t.Number({ example: 0, description: 'CPU usage' })),
      '%mem': t.Optional(t.Number({ example: 1.5, description: 'Memory usage' })),
      pid: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 1639, description: "FTL's process ID" }),
      ),
      sensors: t.Optional(
        t.Object({
          cpu_temp: t.Optional(
            t.Union([t.Number({ example: 45, description: 'CPU temperature' }), t.Null()]),
          ),
          hot_limit: t.Optional(t.Number({ example: 80, description: 'Temperature limit' })),
          unit: t.Optional(t.String({ example: 'C', description: 'Temperature unit' })),
        }),
      ),
    }),
    t.Object({
      system: t.Optional(
        t.Object({
          uptime: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 67906,
              description: 'How long the system has been running (seconds)',
            }),
          ),
          memory: t.Optional(
            t.Object(
              {
                ram: t.Optional(
                  t.Object(
                    {
                      total: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 10317877,
                          description: 'Total RAM',
                        }),
                      ),
                      free: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 308736,
                          description: 'Total free RAM',
                        }),
                      ),
                      used: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 8920416,
                          description: 'Used RAM',
                        }),
                      ),
                      available: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 972304,
                          description: 'Total available RAM',
                        }),
                      ),
                      '%used': t.Optional(
                        t.Number({ example: 26.854, description: 'Used RAM in percent' }),
                      ),
                    },
                    { description: 'RAM' },
                  ),
                ),
                swap: t.Optional(
                  t.Object(
                    {
                      total: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 10317877,
                          description: 'Total swap',
                        }),
                      ),
                      used: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 8920416,
                          description: 'Used swap',
                        }),
                      ),
                      free: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 308736,
                          description: 'Total free swap memory',
                        }),
                      ),
                      '%used': t.Optional(
                        t.Number({ example: 1.67, description: 'Used swap in percent' }),
                      ),
                    },
                    { description: 'swap memory' },
                  ),
                ),
              },
              { description: 'Memory info given in kilobytes' },
            ),
          ),
          procs: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1452,
              description: 'Number of current processes',
            }),
          ),
          cpu: t.Optional(
            t.Object(
              {
                nprocs: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 8,
                    description: 'Number of available processors',
                  }),
                ),
                '%cpu': t.Optional(
                  t.Number({
                    example: 0,
                    description:
                      'Total CPU usage in percent (may be higher than 100% on multi-core systems and negative if the value cannot be computed)',
                  }),
                ),
                load: t.Optional(
                  t.Object(
                    {
                      raw: t.Optional(
                        t.Array(t.Number(), {
                          example: [0.58, 0.65, 0.67],
                          description: 'raw values',
                        }),
                      ),
                      percent: t.Optional(
                        t.Array(t.Number(), {
                          example: [7.25, 8.125, 8.375],
                          description: 'raw values',
                        }),
                      ),
                    },
                    { description: '1, 5, and 15 minute load averages' },
                  ),
                ),
              },
              { description: 'CPU info' },
            ),
          ),
          ftl: t.Optional(
            t.Object(
              {
                '%mem': t.Optional(
                  t.Number({
                    example: 0.1,
                    description: 'Percentage of total RAM memory used by FTL',
                  }),
                ),
                '%cpu': t.Optional(
                  t.Number({ example: 1.2, description: 'Percentage of total CPU used by FTL' }),
                ),
              },
              { description: 'FTL process info' },
            ),
          ),
        }),
      ),
    }),
    t.Object({
      version: t.Optional(
        t.Object({
          core: t.Optional(
            t.Object({
              local: t.Optional(
                t.Object({
                  branch: t.Optional(
                    t.Union([
                      t.String({
                        example: 'development',
                        description: 'Local Pi-hole Core branch',
                      }),
                      t.Null(),
                    ]),
                  ),
                  version: t.Optional(
                    t.Union([
                      t.String({ example: 'v6.1', description: 'Local Pi-hole Core version' }),
                      t.Null(),
                    ]),
                  ),
                  hash: t.Optional(
                    t.Union([
                      t.String({ example: '955e36a9', description: 'Local Pi-hole Core hash' }),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
              remote: t.Optional(
                t.Object({
                  version: t.Optional(
                    t.Union([
                      t.String({
                        example: 'v6.1',
                        description:
                          'Remote (Github) Pi-hole Core version (null if on custom branch)',
                      }),
                      t.Null(),
                    ]),
                  ),
                  hash: t.Optional(
                    t.Union([
                      t.String({
                        example: '955e36a9',
                        description: 'Remote (Github) Pi-hole Core hash',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
            }),
          ),
          web: t.Optional(
            t.Object({
              local: t.Optional(
                t.Object({
                  branch: t.Optional(
                    t.Union([
                      t.String({ example: 'devel', description: 'Local Pi-hole Web branch' }),
                      t.Null(),
                    ]),
                  ),
                  version: t.Optional(
                    t.Union([
                      t.String({ example: 'v6.1', description: 'Local Pi-hole Web version' }),
                      t.Null(),
                    ]),
                  ),
                  hash: t.Optional(
                    t.Union([
                      t.String({ example: 'f69f7e88', description: 'Local Pi-hole Web hash' }),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
              remote: t.Optional(
                t.Object({
                  version: t.Optional(
                    t.Union([
                      t.String({
                        example: 'v6.1',
                        description:
                          'Remote (Github) Pi-hole Web version (null if on custom branch)',
                      }),
                      t.Null(),
                    ]),
                  ),
                  hash: t.Optional(
                    t.Union([
                      t.String({
                        example: 'f69f7e88',
                        description: 'Remote (Github) Pi-hole Web hash',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
            }),
          ),
          ftl: t.Optional(
            t.Object({
              local: t.Optional(
                t.Object({
                  branch: t.Optional(
                    t.Union([
                      t.String({ example: 'development', description: 'Local Pi-hole FTL branch' }),
                      t.Null(),
                    ]),
                  ),
                  version: t.Optional(
                    t.Union([
                      t.String({ example: 'v6.1', description: 'Local Pi-hole FTL version' }),
                      t.Null(),
                    ]),
                  ),
                  hash: t.Optional(
                    t.Union([
                      t.String({
                        example: '64441ed6-dirty',
                        description: 'Local Pi-hole FTL hash',
                      }),
                      t.Null(),
                    ]),
                  ),
                  date: t.Optional(
                    t.Union([
                      t.String({
                        example: '2023-01-09 20:25:24 +0100',
                        description: 'Build time of your local Pi-hole FTL',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
              remote: t.Optional(
                t.Object({
                  version: t.Optional(
                    t.Union([
                      t.String({
                        example: 'v6.1',
                        description:
                          'Remote (Github) Pi-hole FTL version (null if on custom branch)',
                      }),
                      t.Null(),
                    ]),
                  ),
                  hash: t.Optional(
                    t.Union([
                      t.String({
                        example: '64441ed6',
                        description: 'Remote (Github) Pi-hole FTL hash',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
            }),
          ),
          docker: t.Optional(
            t.Object({
              local: t.Optional(
                t.Union([
                  t.String({
                    example: 'v6.1',
                    description:
                      'Local Pi-hole Docker image version (`null` if not running in Docker)',
                  }),
                  t.Null(),
                ]),
              ),
              remote: t.Optional(
                t.Union([
                  t.String({
                    example: 'v6.1',
                    description:
                      'Remote (Docker Hub) Pi-hole Docker image version (`null` if not running in Docker)',
                  }),
                  t.Null(),
                ]),
              ),
            }),
          ),
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_paddResponse401: t.Intersect([
    t.Object(
      {
        error: t.Optional(
          t.Object({
            key: t.Optional(
              t.String({ example: 'unauthorized', description: 'Machine-readable error type' }),
            ),
            message: t.Optional(
              t.String({ example: 'Unauthorized', description: 'Human-readable error message' }),
            ),
            hint: t.Optional(
              t.Union([
                t.String({ example: null, description: 'No additional data available' }),
                t.Null(),
              ]),
            ),
          }),
        ),
      },
      { description: 'Authentication required' },
    ),
    t.Unknown(),
  ]),
} as const

export type PaddModel = { [k in keyof typeof PaddModel]: UnwrapSchema<(typeof PaddModel)[k]> }
