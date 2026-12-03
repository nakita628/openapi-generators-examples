import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.intersection(
                z.intersection(
                  z.intersection(
                    z.object({
                      recent_blocked: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Most recent blocked domain',
                          examples: ['bad.example.com'],
                        })
                        .exactOptional(),
                      top_domain: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Most requested domain',
                          examples: ['good.example.com'],
                        })
                        .exactOptional(),
                      top_blocked: z
                        .string()
                        .nullable()
                        .meta({ description: 'Most blocked domain', examples: ['bad.example.com'] })
                        .exactOptional(),
                      top_client: z
                        .string()
                        .nullable()
                        .meta({ description: 'Most active client', examples: ['localhost'] })
                        .exactOptional(),
                      active_clients: z
                        .int()
                        .meta({ description: 'Number of active clients', examples: [22] })
                        .exactOptional(),
                      gravity_size: z
                        .int()
                        .meta({ description: 'Gravity list size', examples: [225382] })
                        .exactOptional(),
                      blocking: z
                        .string()
                        .meta({ description: 'Blocking status', examples: ['enabled'] })
                        .exactOptional(),
                      queries: z
                        .object({
                          total: z
                            .int()
                            .meta({
                              description: 'Total number of queries within the last 24 hours',
                              examples: [92258],
                            })
                            .exactOptional(),
                          blocked: z
                            .int()
                            .meta({ description: 'Number of blocked queries', examples: [4784] })
                            .exactOptional(),
                          percent_blocked: z
                            .number()
                            .meta({
                              description: 'Percentage of blocked queries',
                              examples: [5.18],
                            })
                            .exactOptional(),
                          query_frequency: z
                            .number()
                            .meta({
                              description: 'Average number of queries per second',
                              examples: [1.1],
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      cache: z
                        .object({
                          size: z
                            .int()
                            .meta({ description: 'Total cache size', examples: [10000] })
                            .exactOptional(),
                          inserted: z
                            .int()
                            .meta({
                              description: 'Number of inserted cache entries',
                              examples: [233],
                            })
                            .exactOptional(),
                          evicted: z
                            .int()
                            .meta({ description: 'Number of evicted cache entries', examples: [0] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      iface: z
                        .object({
                          v4: z
                            .object({
                              addr: z
                                .string()
                                .nullable()
                                .meta({
                                  description: 'Primary address',
                                  examples: ['192.168.2.11'],
                                })
                                .exactOptional(),
                              rx_bytes: z
                                .object({
                                  value: z
                                    .number()
                                    .meta({ examples: [76.46] })
                                    .exactOptional(),
                                  unit: z
                                    .string()
                                    .meta({ examples: ['G'] })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Received bytes' })
                                .exactOptional(),
                              tx_bytes: z
                                .object({
                                  value: z
                                    .number()
                                    .meta({ examples: [68.58] })
                                    .exactOptional(),
                                  unit: z
                                    .string()
                                    .meta({ examples: ['G'] })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Transmitted bytes' })
                                .exactOptional(),
                              num_addrs: z
                                .int()
                                .meta({
                                  description: 'Number of addresses on the interface',
                                  examples: [1],
                                })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ description: 'Interface name', examples: ['eth0'] })
                                .exactOptional(),
                              gw_addr: z
                                .string()
                                .nullable()
                                .meta({ description: 'Gateway address', examples: ['192.168.2.1'] })
                                .exactOptional(),
                            })
                            .meta({ description: 'IPv4 interface' })
                            .exactOptional(),
                          v6: z
                            .object({
                              addr: z
                                .string()
                                .nullable()
                                .meta({
                                  description: 'Primary address',
                                  examples: ['fe80::b0e4:1b1e:7b7d:5855'],
                                })
                                .exactOptional(),
                              num_addrs: z
                                .int()
                                .meta({
                                  description: 'Number of addresses on the interface',
                                  examples: [3],
                                })
                                .exactOptional(),
                              name: z
                                .string()
                                .meta({ description: 'Interface name', examples: ['eth0'] })
                                .exactOptional(),
                              gw_addr: z
                                .string()
                                .nullable()
                                .meta({
                                  description: 'Gateway address',
                                  examples: ['fe80::b0e4:1b1e:7b7d:1b1e'],
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'IPv6 interface' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Default interfaces' })
                        .exactOptional(),
                      node_name: z
                        .string()
                        .meta({ description: "Pi-hole host's name", examples: ['pihole'] })
                        .exactOptional(),
                      host_model: z
                        .string()
                        .nullable()
                        .meta({
                          description: 'Host model',
                          examples: ['Raspberry Pi 3 Model B Plus Rev 1.3'],
                        })
                        .exactOptional(),
                      config: z
                        .object({
                          dhcp_active: z
                            .boolean()
                            .meta({ description: 'DHCP server status', examples: [true] })
                            .exactOptional(),
                          dhcp_start: z
                            .string()
                            .meta({ description: 'DHCP start address', examples: ['192.168.0.1'] })
                            .exactOptional(),
                          dhcp_end: z
                            .string()
                            .meta({ description: 'DHCP end address', examples: ['192.168.0.254'] })
                            .exactOptional(),
                          dhcp_ipv6: z
                            .boolean()
                            .meta({ description: 'DHCPv6 server status', examples: [false] })
                            .exactOptional(),
                          dns_domain: z
                            .string()
                            .meta({ description: 'DNS domain', examples: ['lan'] })
                            .exactOptional(),
                          dns_port: z
                            .int()
                            .meta({ description: 'DNS port', examples: [53] })
                            .exactOptional(),
                          dns_num_upstreams: z
                            .int()
                            .meta({ description: 'Number of upstream DNS servers', examples: [1] })
                            .exactOptional(),
                          dns_dnssec: z
                            .boolean()
                            .meta({ description: 'DNSSEC status', examples: [true] })
                            .exactOptional(),
                          dns_revServer_active: z
                            .boolean()
                            .meta({ description: 'Reverse DNS server status', examples: [false] })
                            .exactOptional(),
                          privacy_level: z
                            .int()
                            .meta({ description: 'Privacy level', examples: [0] })
                            .exactOptional(),
                        })
                        .meta({ description: 'Pi-hole configuration (excerpt)' })
                        .exactOptional(),
                      '%cpu': z
                        .number()
                        .meta({ description: 'CPU usage', examples: [0] })
                        .exactOptional(),
                      '%mem': z
                        .number()
                        .meta({ description: 'Memory usage', examples: [1.5] })
                        .exactOptional(),
                      pid: z
                        .int()
                        .meta({ description: "FTL's process ID", examples: [1639] })
                        .exactOptional(),
                      sensors: z
                        .object({
                          cpu_temp: z
                            .number()
                            .nullable()
                            .meta({ description: 'CPU temperature', examples: [45] })
                            .exactOptional(),
                          hot_limit: z
                            .number()
                            .meta({ description: 'Temperature limit', examples: [80] })
                            .exactOptional(),
                          unit: z
                            .string()
                            .meta({ description: 'Temperature unit', examples: ['C'] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    }),
                    z.object({
                      system: z
                        .object({
                          uptime: z
                            .int()
                            .meta({
                              description: 'How long the system has been running (seconds)',
                              examples: [67906],
                            })
                            .exactOptional(),
                          memory: z
                            .object({
                              ram: z
                                .object({
                                  total: z
                                    .int()
                                    .meta({ description: 'Total RAM', examples: [10317877] })
                                    .exactOptional(),
                                  free: z
                                    .int()
                                    .meta({ description: 'Total free RAM', examples: [308736] })
                                    .exactOptional(),
                                  used: z
                                    .int()
                                    .meta({ description: 'Used RAM', examples: [8920416] })
                                    .exactOptional(),
                                  available: z
                                    .int()
                                    .meta({
                                      description: 'Total available RAM',
                                      examples: [972304],
                                    })
                                    .exactOptional(),
                                  '%used': z
                                    .number()
                                    .meta({
                                      description: 'Used RAM in percent',
                                      examples: [26.854],
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: 'RAM' })
                                .exactOptional(),
                              swap: z
                                .object({
                                  total: z
                                    .int()
                                    .meta({ description: 'Total swap', examples: [10317877] })
                                    .exactOptional(),
                                  used: z
                                    .int()
                                    .meta({ description: 'Used swap', examples: [8920416] })
                                    .exactOptional(),
                                  free: z
                                    .int()
                                    .meta({
                                      description: 'Total free swap memory',
                                      examples: [308736],
                                    })
                                    .exactOptional(),
                                  '%used': z
                                    .number()
                                    .meta({ description: 'Used swap in percent', examples: [1.67] })
                                    .exactOptional(),
                                })
                                .meta({ description: 'swap memory' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Memory info given in kilobytes' })
                            .exactOptional(),
                          procs: z
                            .int()
                            .meta({ description: 'Number of current processes', examples: [1452] })
                            .exactOptional(),
                          cpu: z
                            .object({
                              nprocs: z
                                .int()
                                .meta({
                                  description: 'Number of available processors',
                                  examples: [8],
                                })
                                .exactOptional(),
                              '%cpu': z
                                .number()
                                .meta({
                                  description:
                                    'Total CPU usage in percent (may be higher than 100% on multi-core systems and negative if the value cannot be computed)',
                                  examples: [0],
                                })
                                .exactOptional(),
                              load: z
                                .object({
                                  raw: z
                                    .array(z.number())
                                    .meta({
                                      description: 'raw values',
                                      examples: [[0.58, 0.65, 0.67]],
                                    })
                                    .exactOptional(),
                                  percent: z
                                    .array(z.number())
                                    .meta({
                                      description: 'raw values',
                                      examples: [[7.25, 8.125, 8.375]],
                                    })
                                    .exactOptional(),
                                })
                                .meta({ description: '1, 5, and 15 minute load averages' })
                                .exactOptional(),
                            })
                            .meta({ description: 'CPU info' })
                            .exactOptional(),
                          ftl: z
                            .object({
                              '%mem': z
                                .number()
                                .meta({
                                  description: 'Percentage of total RAM memory used by FTL',
                                  examples: [0.1],
                                })
                                .exactOptional(),
                              '%cpu': z
                                .number()
                                .meta({
                                  description: 'Percentage of total CPU used by FTL',
                                  examples: [1.2],
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'FTL process info' })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    }),
                  ),
                  z.object({
                    version: z
                      .object({
                        core: z
                          .object({
                            local: z
                              .object({
                                branch: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Local Pi-hole Core branch',
                                    examples: ['development'],
                                  })
                                  .exactOptional(),
                                version: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Local Pi-hole Core version',
                                    examples: ['v6.1'],
                                  })
                                  .exactOptional(),
                                hash: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Local Pi-hole Core hash',
                                    examples: ['955e36a9'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            remote: z
                              .object({
                                version: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Remote (Github) Pi-hole Core version (null if on custom branch)',
                                    examples: ['v6.1'],
                                  })
                                  .exactOptional(),
                                hash: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Remote (Github) Pi-hole Core hash',
                                    examples: ['955e36a9'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        web: z
                          .object({
                            local: z
                              .object({
                                branch: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Local Pi-hole Web branch',
                                    examples: ['devel'],
                                  })
                                  .exactOptional(),
                                version: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Local Pi-hole Web version',
                                    examples: ['v6.1'],
                                  })
                                  .exactOptional(),
                                hash: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Local Pi-hole Web hash',
                                    examples: ['f69f7e88'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            remote: z
                              .object({
                                version: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Remote (Github) Pi-hole Web version (null if on custom branch)',
                                    examples: ['v6.1'],
                                  })
                                  .exactOptional(),
                                hash: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Remote (Github) Pi-hole Web hash',
                                    examples: ['f69f7e88'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        ftl: z
                          .object({
                            local: z
                              .object({
                                branch: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Local Pi-hole FTL branch',
                                    examples: ['development'],
                                  })
                                  .exactOptional(),
                                version: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Local Pi-hole FTL version',
                                    examples: ['v6.1'],
                                  })
                                  .exactOptional(),
                                hash: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Local Pi-hole FTL hash',
                                    examples: ['64441ed6-dirty'],
                                  })
                                  .exactOptional(),
                                date: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Build time of your local Pi-hole FTL',
                                    examples: ['2023-01-09 20:25:24 +0100'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            remote: z
                              .object({
                                version: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description:
                                      'Remote (Github) Pi-hole FTL version (null if on custom branch)',
                                    examples: ['v6.1'],
                                  })
                                  .exactOptional(),
                                hash: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Remote (Github) Pi-hole FTL hash',
                                    examples: ['64441ed6'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        docker: z
                          .object({
                            local: z
                              .string()
                              .nullable()
                              .meta({
                                description:
                                  'Local Pi-hole Docker image version (`null` if not running in Docker)',
                                examples: ['v6.1'],
                              })
                              .exactOptional(),
                            remote: z
                              .string()
                              .nullable()
                              .meta({
                                description:
                                  'Remote (Docker Hub) Pi-hole Docker image version (`null` if not running in Docker)',
                                examples: ['v6.1'],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                ),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z
                  .object({
                    error: z
                      .object({
                        key: z
                          .string()
                          .meta({
                            description: 'Machine-readable error type',
                            examples: ['unauthorized'],
                          })
                          .exactOptional(),
                        message: z
                          .string()
                          .meta({
                            description: 'Human-readable error message',
                            examples: ['Unauthorized'],
                          })
                          .exactOptional(),
                        hint: z
                          .string()
                          .nullable()
                          .meta({ description: 'No additional data available', examples: [null] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Authentication required' }),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ),
            ),
          },
        },
      },
    },
  }),
  validator('query', z.object({ full: z.stringbool().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
