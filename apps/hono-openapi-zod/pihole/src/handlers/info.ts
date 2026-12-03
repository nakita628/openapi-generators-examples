import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const infoHandler = new Hono()
  .get(
    '/info/client',
    describeRoute({
      summary: 'Get information about requesting client',
      tags: ['FTL information'],
      security: [],
      operationId: 'get_client',
      description:
        'The property `timer` may contain additional details concerning a temporary en-/disabling.\nIt is `null` when no timer is active (the current status is permanent).\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z.intersection(
                        z.object({
                          remote_addr: z
                            .string()
                            .meta({
                              description: 'Address of requesting client',
                              examples: ['127.0.0.1'],
                            })
                            .exactOptional(),
                        }),
                        z.object({
                          http_version: z
                            .string()
                            .meta({ description: 'HTTP version of request', examples: ['1.1'] })
                            .exactOptional(),
                        }),
                      ),
                      z.object({
                        method: z
                          .string()
                          .meta({ description: 'Request method', examples: ['GET'] })
                          .exactOptional(),
                      }),
                    ),
                    z.object({
                      headers: z
                        .array(
                          z.object({
                            name: z.string().meta({ description: 'Header name' }).exactOptional(),
                            value: z.string().meta({ description: 'Header value' }).exactOptional(),
                          }),
                        )
                        .meta({
                          description: 'Request headers',
                          examples: [
                            [
                              { name: 'Accept', value: 'application/json' },
                              { name: 'Connection', value: 'keep-alive' },
                              { name: 'Pragma', value: 'no-cache' },
                            ],
                          ],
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
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/system',
    describeRoute({
      summary: 'Get info about various system parameters',
      tags: ['FTL information'],
      operationId: 'get_systeminfo',
      description: 'This API hook returns a collection of various system infos.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf1),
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
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/database',
    describeRoute({
      summary: 'Get info about long-term database',
      tags: ['FTL information'],
      operationId: 'get_dbinfo',
      description:
        'This API hook returns a collection of various long-term database properties infos.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    size: z
                      .int()
                      .meta({ description: 'Database size in bytes', examples: [3690496] })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({ description: 'Database file type', examples: ['Regular file'] })
                      .exactOptional(),
                    mode: z
                      .string()
                      .meta({ description: 'Database file mode', examples: ['rw-r--r--'] })
                      .exactOptional(),
                    atime: z
                      .int()
                      .meta({ description: 'Timestamp of last access', examples: [1611742120] })
                      .exactOptional(),
                    mtime: z
                      .int()
                      .meta({
                        description: 'Timestamp of last modification',
                        examples: [1611742120],
                      })
                      .exactOptional(),
                    ctime: z
                      .int()
                      .meta({
                        description: 'Timestamp of last status change',
                        examples: [1611742120],
                      })
                      .exactOptional(),
                    owner: z
                      .object({
                        user: z
                          .object({
                            uid: z
                              .int()
                              .meta({ description: 'UID of database owner', examples: [998] })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({
                                description: 'Name of database owner (user)',
                                examples: ['pihole'],
                              })
                              .exactOptional(),
                            info: z
                              .string()
                              .meta({ description: 'User info', examples: [''] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        group: z
                          .object({
                            gid: z
                              .int()
                              .meta({ description: 'GID of database owner', examples: [998] })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({
                                description: 'Name of database owner (group)',
                                examples: ['pihole'],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    queries: z
                      .int()
                      .meta({
                        description: 'Number of queries in in-memory database',
                        examples: [536956],
                      })
                      .exactOptional(),
                    earliest_timestamp: z
                      .number()
                      .meta({
                        description:
                          'Unix timestamp of the earliest query in the in-memory database (Defaults to 0.0 if no queries are stored in memory)',
                        examples: [1611742120.5],
                      })
                      .exactOptional(),
                    queries_disk: z
                      .int()
                      .meta({
                        description: 'Number of queries in on-disk database',
                        examples: [1234567],
                      })
                      .exactOptional(),
                    earliest_timestamp_disk: z
                      .number()
                      .meta({
                        description:
                          'Unix timestamp of the earliest query in the on-disk database (Defaults to 0.0 if no queries are stored on disk)',
                        examples: [1608450520.3],
                      })
                      .exactOptional(),
                    sqlite_version: z
                      .string()
                      .meta({
                        description: 'Version of embedded SQLite3 engine',
                        examples: ['3.34.0'],
                      })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/ftl',
    describeRoute({
      summary: 'Get info about various ftl parameters',
      tags: ['FTL information'],
      operationId: 'get_ftlinfo',
      description: 'This API hook returns a collection of various ftl infos.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    ftl: z
                      .object({
                        database: z
                          .object({
                            gravity: z
                              .int()
                              .meta({
                                description: 'Number of collected exact domains on blocking lists',
                                examples: [67906],
                              })
                              .exactOptional(),
                            antigravity: z
                              .int()
                              .meta({
                                description: 'Number of collected exact domains on allowing lists',
                                examples: [0],
                              })
                              .exactOptional(),
                            groups: z
                              .int()
                              .meta({ description: 'Number of groups', examples: [6] })
                              .exactOptional(),
                            lists: z
                              .int()
                              .meta({ description: 'Number of lists', examples: [1] })
                              .exactOptional(),
                            clients: z
                              .int()
                              .meta({ description: 'Number of configured clients', examples: [5] })
                              .exactOptional(),
                            domains: z
                              .object({
                                allowed: z
                                  .object({
                                    total: z
                                      .int()
                                      .meta({
                                        description: 'Number of allowed domains (total)',
                                        examples: [67906],
                                      })
                                      .exactOptional(),
                                    enabled: z
                                      .int()
                                      .meta({
                                        description: 'Number of allowed domains (enabled)',
                                        examples: [4],
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                denied: z
                                  .object({
                                    total: z
                                      .int()
                                      .meta({
                                        description: 'Number of denied domains (total)',
                                        examples: [4],
                                      })
                                      .exactOptional(),
                                    enabled: z
                                      .int()
                                      .meta({
                                        description: 'Number of denied domains (enabled)',
                                        examples: [2],
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            regex: z
                              .object({
                                allowed: z
                                  .object({
                                    total: z
                                      .int()
                                      .meta({
                                        description: 'Number of allowed regex filters (total)',
                                        examples: [67906],
                                      })
                                      .exactOptional(),
                                    enabled: z
                                      .int()
                                      .meta({
                                        description: 'Number of allowed regex filters (enabled)',
                                        examples: [4],
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                                denied: z
                                  .object({
                                    total: z
                                      .int()
                                      .meta({
                                        description: 'Number of denied regex filters (total)',
                                        examples: [10],
                                      })
                                      .exactOptional(),
                                    enabled: z
                                      .int()
                                      .meta({
                                        description: 'Number of denied regex filters (enabled)',
                                        examples: [2],
                                      })
                                      .exactOptional(),
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        privacy_level: z
                          .int()
                          .meta({ description: 'Currently used privacy level', examples: [0] })
                          .exactOptional(),
                        query_frequency: z
                          .number()
                          .meta({
                            description: 'Average number of queries per second',
                            examples: [1.1],
                          })
                          .exactOptional(),
                        clients: z
                          .object({
                            total: z
                              .int()
                              .meta({
                                description: 'Number of clients FTL has seen in its lfetime',
                                examples: [10],
                              })
                              .exactOptional(),
                            active: z
                              .int()
                              .meta({
                                description: 'Number of clients actively using FTL',
                                examples: [8],
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        pid: z
                          .int()
                          .meta({ description: 'PID of FTL process', examples: [1234] })
                          .exactOptional(),
                        uptime: z
                          .number()
                          .meta({
                            description: 'Uptime of FTL in milliseconds',
                            examples: [123456789],
                          })
                          .exactOptional(),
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
                            description:
                              'Percentage of total CPU used by FTL (ten seconds average)',
                            examples: [1.2],
                          })
                          .exactOptional(),
                        allow_destructive: z
                          .boolean()
                          .meta({
                            description:
                              'Whether or not FTL is allowed to perform destructive actions',
                            examples: [true],
                          })
                          .exactOptional(),
                        dnsmasq: z
                          .object({
                            dns_cache_inserted: z
                              .int()
                              .meta({
                                description: 'Number of inserted entries in DNS cache',
                                examples: [8],
                              })
                              .exactOptional(),
                            dns_cache_live_freed: z
                              .int()
                              .meta({
                                description: 'Number of freed live entries in DNS cache',
                                examples: [0],
                              })
                              .exactOptional(),
                            dns_queries_forwarded: z
                              .int()
                              .meta({
                                description: 'Number of forwarded DNS queries',
                                examples: [2],
                              })
                              .exactOptional(),
                            dns_auth_answered: z
                              .int()
                              .meta({
                                description: 'Number of DNS queries for authoritative zones',
                                examples: [0],
                              })
                              .exactOptional(),
                            dns_local_answered: z
                              .int()
                              .meta({
                                description: 'Number of DNS queries answered from local cache',
                                examples: [74],
                              })
                              .exactOptional(),
                            dns_stale_answered: z
                              .int()
                              .meta({
                                description:
                                  'Number of DNS queries answered from local cache (stale entries)',
                                examples: [0],
                              })
                              .exactOptional(),
                            dns_unanswered: z
                              .int()
                              .meta({
                                description: 'Number of unanswered DNS queries',
                                examples: [0],
                              })
                              .exactOptional(),
                            bootp: z
                              .int()
                              .meta({ description: 'Number of BOOTP requests', examples: [0] })
                              .exactOptional(),
                            pxe: z
                              .int()
                              .meta({ description: 'Number of PXE requests', examples: [0] })
                              .exactOptional(),
                            dhcp_ack: z
                              .int()
                              .meta({ description: 'Number of DHCP ACK', examples: [0] })
                              .exactOptional(),
                            dhcp_decline: z
                              .int()
                              .meta({ description: 'Number of DHCP DECLINE', examples: [0] })
                              .exactOptional(),
                            dhcp_discover: z
                              .int()
                              .meta({ description: 'Number of DHCP DISCOVER', examples: [0] })
                              .exactOptional(),
                            dhcp_inform: z
                              .int()
                              .meta({ description: 'Number of DHCP INFORM', examples: [0] })
                              .exactOptional(),
                            dhcp_nak: z
                              .int()
                              .meta({ description: 'Number of DHCP NAK', examples: [0] })
                              .exactOptional(),
                            dhcp_offer: z
                              .int()
                              .meta({ description: 'Number of DHCP OFFER', examples: [0] })
                              .exactOptional(),
                            dhcp_release: z
                              .int()
                              .meta({ description: 'Number of DHCP RELEASE', examples: [0] })
                              .exactOptional(),
                            dhcp_request: z
                              .int()
                              .meta({ description: 'Number of DHCP REQUEST', examples: [0] })
                              .exactOptional(),
                            noanswer: z
                              .int()
                              .meta({
                                description:
                                  'Number of DHCP requests without answer (rapid commit)',
                                examples: [0],
                              })
                              .exactOptional(),
                            leases_allocated_4: z
                              .int()
                              .meta({
                                description: 'Number of allocated IPv4 leases',
                                examples: [0],
                              })
                              .exactOptional(),
                            leases_pruned_4: z
                              .int()
                              .meta({ description: 'Number of pruned IPv4 leases', examples: [0] })
                              .exactOptional(),
                            leases_allocated_6: z
                              .int()
                              .meta({
                                description: 'Number of allocated IPv6 leases',
                                examples: [0],
                              })
                              .exactOptional(),
                            leases_pruned_6: z
                              .int()
                              .meta({ description: 'Number of pruned IPv6 leases', examples: [0] })
                              .exactOptional(),
                            tcp_connections: z
                              .int()
                              .meta({
                                description: 'Number of dedicated TCP workers',
                                examples: [0],
                              })
                              .exactOptional(),
                            dhcp_leasequery: z
                              .int()
                              .meta({ description: 'Number of DHCP lease queries', examples: [0] })
                              .exactOptional(),
                            dhcp_lease_unassigned: z
                              .int()
                              .meta({
                                description: 'Number of DHCP lease unassigned',
                                examples: [0],
                              })
                              .exactOptional(),
                            dhcp_lease_actve: z
                              .int()
                              .meta({ description: 'Number of DHCP lease active', examples: [0] })
                              .exactOptional(),
                            dhcp_lease_unknown: z
                              .int()
                              .meta({ description: 'Number of DHCP lease unknown', examples: [0] })
                              .exactOptional(),
                            dnssec_max_crypto_use: z
                              .int()
                              .meta({
                                description: 'DNSSEC per-query crypto work HWM',
                                examples: [0],
                              })
                              .exactOptional(),
                            dnssec_max_sig_fail: z
                              .int()
                              .meta({
                                description: 'DNSSEC per-RRSet signature fails HWM',
                                examples: [0],
                              })
                              .exactOptional(),
                            dnssec_max_work: z
                              .int()
                              .meta({
                                description: 'DNSSEC per-query subqueries HWM',
                                examples: [0],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Metrics from the embedded dnsmasq resolver' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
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
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/host',
    describeRoute({
      summary: 'Get info about various host parameters',
      tags: ['FTL information'],
      operationId: 'get_hostinfo',
      description: 'This API hook returns a collection of host infos.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    host: z
                      .object({
                        uname: z
                          .object({
                            domainname: z
                              .string()
                              .meta({ examples: ['(none)'] })
                              .exactOptional(),
                            machine: z
                              .string()
                              .meta({ examples: ['x86_64'] })
                              .exactOptional(),
                            nodename: z
                              .string()
                              .meta({ examples: ['raspberrypi'] })
                              .exactOptional(),
                            release: z
                              .string()
                              .meta({ examples: ['5.15.0-52-generic'] })
                              .exactOptional(),
                            sysname: z
                              .string()
                              .meta({ examples: ['Linux'] })
                              .exactOptional(),
                            version: z
                              .string()
                              .meta({ examples: ['#58-Ubuntu SMP Thu Oct 13 08:03:55 UTC 2022'] })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        model: z
                          .string()
                          .nullable()
                          .meta({
                            description: 'Device model (if available, `null` otherwise)',
                            examples: ['Raspberry Pi Model 4B'],
                          })
                          .exactOptional(),
                        dmi: z
                          .object({
                            bios: z
                              .object({
                                vendor: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'BIOS vendor (if available, `null` otherwise)',
                                    examples: ['American Megatrends Inc.'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            board: z
                              .object({
                                name: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Board name (if available, `null` otherwise)',
                                    examples: ['Raspberry Pi 4 Model B Rev 1.4'],
                                  })
                                  .exactOptional(),
                                vendor: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Board vendor (if available, `null` otherwise)',
                                    examples: ['Raspberry Pi Foundation'],
                                  })
                                  .exactOptional(),
                                version: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Board version (if available, `null` otherwise)',
                                    examples: ['0x14'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            product: z
                              .object({
                                name: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Product name (if available, `null` otherwise)',
                                    examples: ['Raspberry Pi 4 Model B Rev 1.4'],
                                  })
                                  .exactOptional(),
                                version: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Product version (if available, `null` otherwise)',
                                    examples: ['0x14'],
                                  })
                                  .exactOptional(),
                                family: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Product family (if available, `null` otherwise)',
                                    examples: ['Raspberry Pi 4 Model B Rev 1.4'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            sys: z
                              .object({
                                vendor: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'System vendor (if available, `null` otherwise)',
                                    examples: ['Raspberry Pi Foundation'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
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
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/sensors',
    describeRoute({
      summary: 'Get info about various sensors',
      tags: ['FTL information'],
      operationId: 'get_sensors',
      description: 'This API hook returns a collection of various sensors.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    sensors: z
                      .object({
                        list: z
                          .array(
                            z.object({
                              name: z
                                .string()
                                .nullable()
                                .meta({
                                  description:
                                    'Description of temperature sensor (if available, `null` otherwise)',
                                })
                                .exactOptional(),
                              path: z
                                .string()
                                .meta({ description: 'Short path of temperature sensor' })
                                .exactOptional(),
                              source: z
                                .string()
                                .meta({ description: 'Path-like device description' })
                                .exactOptional(),
                              temps: z
                                .array(
                                  z.object({
                                    name: z
                                      .string()
                                      .nullable()
                                      .meta({
                                        description:
                                          'Description of temperature sensor (if available, `null` otherwise)',
                                      })
                                      .exactOptional(),
                                    value: z
                                      .number()
                                      .meta({ description: 'Sensor value' })
                                      .exactOptional(),
                                    max: z
                                      .number()
                                      .nullable()
                                      .meta({
                                        description:
                                          'Maximum sensor value (if available, `null` otherwise)',
                                      })
                                      .exactOptional(),
                                    crit: z
                                      .number()
                                      .nullable()
                                      .meta({
                                        description:
                                          'Critical sensor value (if available, `null` otherwise)',
                                      })
                                      .exactOptional(),
                                    sensor: z
                                      .string()
                                      .meta({ description: 'Short path of temperature sensor' })
                                      .exactOptional(),
                                  }),
                                )
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description: 'Sensor information (temperature)',
                            examples: [
                              [
                                {
                                  name: 'amdgpu',
                                  path: 'hwmon1',
                                  source: 'devices/pci0000:00/0000:00:08.1/0000:05:00.0',
                                  temps: [
                                    {
                                      name: 'edge',
                                      value: 40,
                                      max: null,
                                      crit: null,
                                      sensor: 'temp1',
                                    },
                                  ],
                                },
                                {
                                  name: 'nct6793',
                                  path: 'hwmon2',
                                  source: 'devices/platform/nct6775.656',
                                  temps: [
                                    {
                                      name: 'SMBUSMASTER 0',
                                      value: 59.5,
                                      max: null,
                                      crit: null,
                                      sensor: 'temp1',
                                    },
                                    {
                                      name: 'CPUTIN',
                                      value: 40,
                                      max: null,
                                      crit: null,
                                      sensor: 'temp2',
                                    },
                                  ],
                                },
                                {
                                  name: 'k10temp',
                                  path: 'hwmon3',
                                  source: 'devices/pci0000:00/0000:00:18.3',
                                  temps: [
                                    {
                                      name: 'Tdie',
                                      value: 58.875,
                                      max: 70,
                                      crit: null,
                                      sensor: 'temp1',
                                    },
                                    {
                                      name: 'Tctl',
                                      value: 58.875,
                                      max: null,
                                      crit: null,
                                      sensor: 'temp2',
                                    },
                                  ],
                                },
                                {
                                  name: 'coretemp',
                                  path: 'hwmon4',
                                  source: 'devices/platform/coretemp.0',
                                  temps: [
                                    {
                                      name: 'Package id 0',
                                      value: 48,
                                      max: 100,
                                      crit: 100,
                                      sensor: 'temp1',
                                    },
                                    {
                                      name: 'Core 0',
                                      value: 48,
                                      max: 100,
                                      crit: 100,
                                      sensor: 'temp2',
                                    },
                                    {
                                      name: 'Core 1',
                                      value: 47,
                                      max: 100,
                                      crit: 100,
                                      sensor: 'temp3',
                                    },
                                  ],
                                },
                              ],
                            ],
                          })
                          .exactOptional(),
                        cpu_temp: z
                          .number()
                          .nullable()
                          .meta({
                            description:
                              'CPU temperature (best guess, may be *null* if no sensor can be reliably identified, please report if you encounter this)',
                            examples: [48],
                          })
                          .exactOptional(),
                        hot_limit: z
                          .number()
                          .meta({
                            description:
                              "Limit defined in FTL's config beyond which the CPU should be considered hot",
                            examples: [60],
                          })
                          .exactOptional(),
                        unit: z
                          .string()
                          .meta({ description: 'Sensor value unit', examples: ['C'] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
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
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/version',
    describeRoute({
      summary: 'Get Pi-hole version',
      tags: ['FTL information'],
      operationId: 'get_version',
      description: 'Request versions of the individual Pi-hole components\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf2),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/messages',
    describeRoute({
      summary: 'Get Pi-hole diagnosis messages',
      tags: ['FTL information'],
      operationId: 'get_messages',
      description: 'Request Pi-hole diagnosis messages\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    messages: z
                      .array(
                        z.object({
                          id: z
                            .int()
                            .meta({ description: 'ID of message', examples: [3] })
                            .exactOptional(),
                          timestamp: z
                            .number()
                            .meta({
                              description: 'Unix timestamp of message',
                              examples: [123456789.123],
                            })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({ description: 'Message type', examples: ['SUBNET'] })
                            .exactOptional(),
                          plain: z
                            .string()
                            .meta({
                              description: 'Plain message',
                              examples: ['Rate-limiting 192.168.2.42 for at least 5 seconds'],
                            })
                            .exactOptional(),
                          html: z
                            .string()
                            .meta({
                              description: 'HTML-formatted message',
                              examples: [
                                'Client <code>192.168.2.42</code> has been rate-limited for at least 5 seconds (current limit: 1000 queries per 60 seconds)',
                              ],
                            })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/info/messages/:message_id',
    describeRoute({
      summary: 'Delete Pi-hole diagnosis message',
      tags: ['FTL information'],
      operationId: 'delete_message',
      description:
        'You may specify multiple IDs to delete multiple messages at once (comma-separated in the path like `1,2,3`)\n',
      responses: {
        '204': { description: 'Item deleted' },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                uri_error: {
                  summary: 'ID of message to delete is missing',
                  value: {
                    error: {
                      key: 'uri_error',
                      message: 'Specify ID of message to delete in path',
                      hint: '/api/info/messages',
                    },
                    tooK: 0.003,
                  },
                },
                bad_request: {
                  summary: 'ID of message to delete is invalid',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'Invalid ID in path',
                      hint: '/api/info/messages/486741168746857468758478',
                    },
                    tooK: 0.003,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1auth/delete/responses/404/content/application~1json/schema',
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/messages/count',
    describeRoute({
      summary: 'Get count of Pi-hole diagnosis messages',
      tags: ['FTL information'],
      operationId: 'get_messages_count',
      description: 'Request number of Pi-hole diagnosis messages\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    count: z
                      .int()
                      .meta({ description: 'Number of items', examples: [42] })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/metrics',
    describeRoute({
      summary: 'Get metrics info',
      tags: ['FTL information'],
      operationId: 'get_metricsinfo',
      description: 'This API hook returns live information about the DNS and DHCP metrics.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    metrics: z
                      .object({
                        dns: z
                          .object({
                            cache: z
                              .object({
                                size: z.int().meta({ description: 'Cache size' }).exactOptional(),
                                inserted: z
                                  .int()
                                  .meta({ description: 'Number of inserted entries' })
                                  .exactOptional(),
                                evicted: z
                                  .int()
                                  .meta({ description: 'Number of evicted entries' })
                                  .exactOptional(),
                                expired: z
                                  .int()
                                  .meta({ description: 'Number of expired entries' })
                                  .exactOptional(),
                                immortal: z
                                  .int()
                                  .meta({ description: 'Number of immortal entries' })
                                  .exactOptional(),
                                content: z
                                  .array(
                                    z.object({
                                      type: z
                                        .int()
                                        .meta({ description: 'RR type of cache entry' })
                                        .exactOptional(),
                                      name: z
                                        .string()
                                        .meta({ description: 'RR name of cache entry' })
                                        .exactOptional(),
                                      count: z
                                        .object({
                                          valid: z
                                            .int()
                                            .meta({ description: 'Number of valid cache entries' })
                                            .exactOptional(),
                                          stale: z
                                            .int()
                                            .meta({ description: 'Number of stale cache entries' })
                                            .exactOptional(),
                                        })
                                        .meta({
                                          description: 'Number of cache entries for this RR type',
                                        })
                                        .exactOptional(),
                                    }),
                                  )
                                  .meta({ description: 'Array of valid DNS cache entries' })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Cache information' })
                              .exactOptional(),
                            replies: z
                              .object({
                                forwarded: z
                                  .int()
                                  .meta({ description: 'Number of forwarded queries' })
                                  .exactOptional(),
                                unanswered: z
                                  .int()
                                  .meta({ description: 'Number of unanswered queries' })
                                  .exactOptional(),
                                local: z
                                  .int()
                                  .meta({
                                    description: 'Number of queries answered from local cache',
                                  })
                                  .exactOptional(),
                                optimized: z
                                  .int()
                                  .meta({
                                    description:
                                      'Number of queries answered from local cache (stale entries)',
                                  })
                                  .exactOptional(),
                                auth: z
                                  .int()
                                  .meta({
                                    description: 'Number of queries for authoritative zones',
                                  })
                                  .exactOptional(),
                                sum: z
                                  .int()
                                  .meta({ description: 'Total number of queries' })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'DNS metrics' })
                          .exactOptional(),
                        dhcp: z
                          .object({
                            ack: z
                              .int()
                              .meta({ description: 'Number of DHCP ACKs' })
                              .exactOptional(),
                            nak: z
                              .int()
                              .meta({ description: 'Number of DHCP NAKs' })
                              .exactOptional(),
                            decline: z
                              .int()
                              .meta({ description: 'Number of DHCP declines' })
                              .exactOptional(),
                            offer: z
                              .int()
                              .meta({ description: 'Number of DHCP offers' })
                              .exactOptional(),
                            discover: z
                              .int()
                              .meta({ description: 'Number of DHCP discovers' })
                              .exactOptional(),
                            inform: z
                              .int()
                              .meta({ description: 'Number of DHCP informs' })
                              .exactOptional(),
                            request: z
                              .int()
                              .meta({ description: 'Number of DHCP requests' })
                              .exactOptional(),
                            release: z
                              .int()
                              .meta({ description: 'Number of DHCP releases' })
                              .exactOptional(),
                            noanswer: z
                              .int()
                              .meta({ description: 'Number of DHCP requests without answer' })
                              .exactOptional(),
                            bootp: z
                              .int()
                              .meta({ description: 'Number of BOOTP requests' })
                              .exactOptional(),
                            pxe: z
                              .int()
                              .meta({ description: 'Number of PXE requests' })
                              .exactOptional(),
                            leases: z
                              .object({
                                allocated_4: z
                                  .int()
                                  .meta({ description: 'Number of allocated IPv4 leases' })
                                  .exactOptional(),
                                pruned_4: z
                                  .int()
                                  .meta({ description: 'Number of pruned IPv4 leases' })
                                  .exactOptional(),
                                allocated_6: z
                                  .int()
                                  .meta({ description: 'Number of allocated IPv6 leases' })
                                  .exactOptional(),
                                pruned_6: z
                                  .int()
                                  .meta({ description: 'Number of pruned IPv6 leases' })
                                  .exactOptional(),
                              })
                              .meta({ description: 'DHCP leases' })
                              .exactOptional(),
                          })
                          .meta({ description: 'DHCP metrics' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                metrics: {
                  summary: 'Server metrics',
                  value: {
                    metrics: {
                      dns: {
                        cache: {
                          size: 10000,
                          inserted: 4060,
                          evicted: 0,
                          expired: 0,
                          immortal: 0,
                          content: [
                            { type: 0, name: 'OTHER', count: { valid: 0, stale: 0 } },
                            { type: 1, name: 'A', count: { valid: 14, stale: 3 } },
                            { type: 28, name: 'AAAA', count: { valid: 12, stale: 1 } },
                            { type: 5, name: 'CNAME', count: { valid: 5, stale: 3 } },
                            { type: 43, name: 'DS', count: { valid: 34, stale: 21 } },
                            { type: 48, name: 'DNSKEY', count: { valid: 1, stale: 0 } },
                          ],
                        },
                        replies: {
                          optimized: 1,
                          local: 84,
                          auth: 0,
                          forwarded: 46,
                          unanswered: 0,
                          sum: 131,
                        },
                      },
                      dhcp: {
                        ack: 0,
                        nak: 0,
                        decline: 0,
                        offer: 0,
                        discover: 0,
                        inform: 0,
                        request: 0,
                        release: 0,
                        noanswer: 0,
                        bootp: 0,
                        pxe: 0,
                        leases: { allocated_4: 0, pruned_4: 0, allocated_6: 0, pruned_6: 0 },
                      },
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/login',
    describeRoute({
      summary: 'Login page related information',
      tags: ['FTL information'],
      operationId: 'get_logininfo',
      security: [],
      description:
        'This API hook returns information used on the login page to possibly display messages/warnings.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    https_port: z
                      .int()
                      .meta({ description: 'HTTPS port of the Pi-hole webserver (0 if disabled)' })
                      .exactOptional(),
                    dns: z
                      .boolean()
                      .meta({
                        description:
                          'Whether the DNS server is up and running. False only in failed state',
                      })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
