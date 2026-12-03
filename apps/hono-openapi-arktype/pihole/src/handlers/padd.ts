import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type(
                type(
                  type(
                    type({
                      'recent_blocked?': type('string | null').describe(
                        'Most recent blocked domain',
                      ),
                      'top_domain?': type('string | null').describe('Most requested domain'),
                      'top_blocked?': type('string | null').describe('Most blocked domain'),
                      'top_client?': type('string | null').describe('Most active client'),
                      'active_clients?': type('number.integer').describe(
                        'Number of active clients',
                      ),
                      'gravity_size?': type('number.integer').describe('Gravity list size'),
                      'blocking?': type('string').describe('Blocking status'),
                      'queries?': type({
                        'total?': type('number.integer').describe(
                          'Total number of queries within the last 24 hours',
                        ),
                        'blocked?': type('number.integer').describe('Number of blocked queries'),
                        'percent_blocked?': type('number').describe(
                          'Percentage of blocked queries',
                        ),
                        'query_frequency?': type('number').describe(
                          'Average number of queries per second',
                        ),
                      }),
                      'cache?': type({
                        'size?': type('number.integer').describe('Total cache size'),
                        'inserted?': type('number.integer').describe(
                          'Number of inserted cache entries',
                        ),
                        'evicted?': type('number.integer').describe(
                          'Number of evicted cache entries',
                        ),
                      }),
                      'iface?': type({
                        'v4?': type({
                          'addr?': type('string | null').describe('Primary address'),
                          'rx_bytes?': type({ 'value?': 'number', 'unit?': 'string' }).describe(
                            'Received bytes',
                          ),
                          'tx_bytes?': type({ 'value?': 'number', 'unit?': 'string' }).describe(
                            'Transmitted bytes',
                          ),
                          'num_addrs?': type('number.integer').describe(
                            'Number of addresses on the interface',
                          ),
                          'name?': type('string').describe('Interface name'),
                          'gw_addr?': type('string | null').describe('Gateway address'),
                        }).describe('IPv4 interface'),
                        'v6?': type({
                          'addr?': type('string | null').describe('Primary address'),
                          'num_addrs?': type('number.integer').describe(
                            'Number of addresses on the interface',
                          ),
                          'name?': type('string').describe('Interface name'),
                          'gw_addr?': type('string | null').describe('Gateway address'),
                        }).describe('IPv6 interface'),
                      }).describe('Default interfaces'),
                      'node_name?': type('string').describe("Pi-hole host's name"),
                      'host_model?': type('string | null').describe('Host model'),
                      'config?': type({
                        'dhcp_active?': type('boolean').describe('DHCP server status'),
                        'dhcp_start?': type('string').describe('DHCP start address'),
                        'dhcp_end?': type('string').describe('DHCP end address'),
                        'dhcp_ipv6?': type('boolean').describe('DHCPv6 server status'),
                        'dns_domain?': type('string').describe('DNS domain'),
                        'dns_port?': type('number.integer').describe('DNS port'),
                        'dns_num_upstreams?': type('number.integer').describe(
                          'Number of upstream DNS servers',
                        ),
                        'dns_dnssec?': type('boolean').describe('DNSSEC status'),
                        'dns_revServer_active?': type('boolean').describe(
                          'Reverse DNS server status',
                        ),
                        'privacy_level?': type('number.integer').describe('Privacy level'),
                      }).describe('Pi-hole configuration (excerpt)'),
                      '%cpu?': type('number').describe('CPU usage'),
                      '%mem?': type('number').describe('Memory usage'),
                      'pid?': type('number.integer').describe("FTL's process ID"),
                      'sensors?': type({
                        'cpu_temp?': type('number | null').describe('CPU temperature'),
                        'hot_limit?': type('number').describe('Temperature limit'),
                        'unit?': type('string').describe('Temperature unit'),
                      }),
                    }),
                  ).and(
                    type({
                      'system?': type({
                        'uptime?': type('number.integer').describe(
                          'How long the system has been running (seconds)',
                        ),
                        'memory?': type({
                          'ram?': type({
                            'total?': type('number.integer').describe('Total RAM'),
                            'free?': type('number.integer').describe('Total free RAM'),
                            'used?': type('number.integer').describe('Used RAM'),
                            'available?': type('number.integer').describe('Total available RAM'),
                            '%used?': type('number').describe('Used RAM in percent'),
                          }).describe('RAM'),
                          'swap?': type({
                            'total?': type('number.integer').describe('Total swap'),
                            'used?': type('number.integer').describe('Used swap'),
                            'free?': type('number.integer').describe('Total free swap memory'),
                            '%used?': type('number').describe('Used swap in percent'),
                          }).describe('swap memory'),
                        }).describe('Memory info given in kilobytes'),
                        'procs?': type('number.integer').describe('Number of current processes'),
                        'cpu?': type({
                          'nprocs?': type('number.integer').describe(
                            'Number of available processors',
                          ),
                          '%cpu?': type('number').describe(
                            'Total CPU usage in percent (may be higher than 100% on multi-core systems and negative if the value cannot be computed)',
                          ),
                          'load?': type({
                            'raw?': type('number[]').describe('raw values'),
                            'percent?': type('number[]').describe('raw values'),
                          }).describe('1, 5, and 15 minute load averages'),
                        }).describe('CPU info'),
                        'ftl?': type({
                          '%mem?': type('number').describe(
                            'Percentage of total RAM memory used by FTL',
                          ),
                          '%cpu?': type('number').describe('Percentage of total CPU used by FTL'),
                        }).describe('FTL process info'),
                      }),
                    }),
                  ),
                ).and(
                  type({
                    'version?': type({
                      'core?': type({
                        'local?': type({
                          'branch?': type('string | null').describe('Local Pi-hole Core branch'),
                          'version?': type('string | null').describe('Local Pi-hole Core version'),
                          'hash?': type('string | null').describe('Local Pi-hole Core hash'),
                        }),
                        'remote?': type({
                          'version?': type('string | null').describe(
                            'Remote (Github) Pi-hole Core version (null if on custom branch)',
                          ),
                          'hash?': type('string | null').describe(
                            'Remote (Github) Pi-hole Core hash',
                          ),
                        }),
                      }),
                      'web?': type({
                        'local?': type({
                          'branch?': type('string | null').describe('Local Pi-hole Web branch'),
                          'version?': type('string | null').describe('Local Pi-hole Web version'),
                          'hash?': type('string | null').describe('Local Pi-hole Web hash'),
                        }),
                        'remote?': type({
                          'version?': type('string | null').describe(
                            'Remote (Github) Pi-hole Web version (null if on custom branch)',
                          ),
                          'hash?': type('string | null').describe(
                            'Remote (Github) Pi-hole Web hash',
                          ),
                        }),
                      }),
                      'ftl?': type({
                        'local?': type({
                          'branch?': type('string | null').describe('Local Pi-hole FTL branch'),
                          'version?': type('string | null').describe('Local Pi-hole FTL version'),
                          'hash?': type('string | null').describe('Local Pi-hole FTL hash'),
                          'date?': type('string | null').describe(
                            'Build time of your local Pi-hole FTL',
                          ),
                        }),
                        'remote?': type({
                          'version?': type('string | null').describe(
                            'Remote (Github) Pi-hole FTL version (null if on custom branch)',
                          ),
                          'hash?': type('string | null').describe(
                            'Remote (Github) Pi-hole FTL hash',
                          ),
                        }),
                      }),
                      'docker?': type({
                        'local?': type('string | null').describe(
                          'Local Pi-hole Docker image version (`null` if not running in Docker)',
                        ),
                        'remote?': type('string | null').describe(
                          'Remote (Docker Hub) Pi-hole Docker image version (`null` if not running in Docker)',
                        ),
                      }),
                    }),
                  }),
                ),
              ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  'error?': type({
                    'key?': type('string').describe('Machine-readable error type'),
                    'message?': type('string').describe('Human-readable error message'),
                    'hint?': type('string | null').describe('No additional data available'),
                  }),
                }).describe('Authentication required'),
              ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
