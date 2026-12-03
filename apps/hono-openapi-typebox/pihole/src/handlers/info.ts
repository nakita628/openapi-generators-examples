import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      remote_addr: Type.Optional(
                        Type.String({
                          description: 'Address of requesting client',
                          examples: ['127.0.0.1'],
                        }),
                      ),
                    }),
                    Type.Object({
                      http_version: Type.Optional(
                        Type.String({ description: 'HTTP version of request', examples: ['1.1'] }),
                      ),
                    }),
                    Type.Object({
                      method: Type.Optional(
                        Type.String({ description: 'Request method', examples: ['GET'] }),
                      ),
                    }),
                    Type.Object({
                      headers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            name: Type.Optional(Type.String({ description: 'Header name' })),
                            value: Type.Optional(Type.String({ description: 'Header value' })),
                          }),
                          {
                            description: 'Request headers',
                            examples: [
                              [
                                { name: 'Accept', value: 'application/json' },
                                { name: 'Connection', value: 'keep-alive' },
                                { name: 'Pragma', value: 'no-cache' },
                              ],
                            ],
                          },
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf1,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      size: Type.Optional(
                        Type.Integer({
                          description: 'Database size in bytes',
                          examples: [3690496],
                        }),
                      ),
                      type: Type.Optional(
                        Type.String({
                          description: 'Database file type',
                          examples: ['Regular file'],
                        }),
                      ),
                      mode: Type.Optional(
                        Type.String({ description: 'Database file mode', examples: ['rw-r--r--'] }),
                      ),
                      atime: Type.Optional(
                        Type.Integer({
                          description: 'Timestamp of last access',
                          examples: [1611742120],
                        }),
                      ),
                      mtime: Type.Optional(
                        Type.Integer({
                          description: 'Timestamp of last modification',
                          examples: [1611742120],
                        }),
                      ),
                      ctime: Type.Optional(
                        Type.Integer({
                          description: 'Timestamp of last status change',
                          examples: [1611742120],
                        }),
                      ),
                      owner: Type.Optional(
                        Type.Object({
                          user: Type.Optional(
                            Type.Object({
                              uid: Type.Optional(
                                Type.Integer({
                                  description: 'UID of database owner',
                                  examples: [998],
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Name of database owner (user)',
                                  examples: ['pihole'],
                                }),
                              ),
                              info: Type.Optional(
                                Type.String({ description: 'User info', examples: [''] }),
                              ),
                            }),
                          ),
                          group: Type.Optional(
                            Type.Object({
                              gid: Type.Optional(
                                Type.Integer({
                                  description: 'GID of database owner',
                                  examples: [998],
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Name of database owner (group)',
                                  examples: ['pihole'],
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      queries: Type.Optional(
                        Type.Integer({
                          description: 'Number of queries in in-memory database',
                          examples: [536956],
                        }),
                      ),
                      earliest_timestamp: Type.Optional(
                        Type.Number({
                          description:
                            'Unix timestamp of the earliest query in the in-memory database (Defaults to 0.0 if no queries are stored in memory)',
                          examples: [1611742120.5],
                        }),
                      ),
                      queries_disk: Type.Optional(
                        Type.Integer({
                          description: 'Number of queries in on-disk database',
                          examples: [1234567],
                        }),
                      ),
                      earliest_timestamp_disk: Type.Optional(
                        Type.Number({
                          description:
                            'Unix timestamp of the earliest query in the on-disk database (Defaults to 0.0 if no queries are stored on disk)',
                          examples: [1608450520.3],
                        }),
                      ),
                      sqlite_version: Type.Optional(
                        Type.String({
                          description: 'Version of embedded SQLite3 engine',
                          examples: ['3.34.0'],
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      ftl: Type.Optional(
                        Type.Object({
                          database: Type.Optional(
                            Type.Object({
                              gravity: Type.Optional(
                                Type.Integer({
                                  description:
                                    'Number of collected exact domains on blocking lists',
                                  examples: [67906],
                                }),
                              ),
                              antigravity: Type.Optional(
                                Type.Integer({
                                  description:
                                    'Number of collected exact domains on allowing lists',
                                  examples: [0],
                                }),
                              ),
                              groups: Type.Optional(
                                Type.Integer({ description: 'Number of groups', examples: [6] }),
                              ),
                              lists: Type.Optional(
                                Type.Integer({ description: 'Number of lists', examples: [1] }),
                              ),
                              clients: Type.Optional(
                                Type.Integer({
                                  description: 'Number of configured clients',
                                  examples: [5],
                                }),
                              ),
                              domains: Type.Optional(
                                Type.Object({
                                  allowed: Type.Optional(
                                    Type.Object({
                                      total: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of allowed domains (total)',
                                          examples: [67906],
                                        }),
                                      ),
                                      enabled: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of allowed domains (enabled)',
                                          examples: [4],
                                        }),
                                      ),
                                    }),
                                  ),
                                  denied: Type.Optional(
                                    Type.Object({
                                      total: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of denied domains (total)',
                                          examples: [4],
                                        }),
                                      ),
                                      enabled: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of denied domains (enabled)',
                                          examples: [2],
                                        }),
                                      ),
                                    }),
                                  ),
                                }),
                              ),
                              regex: Type.Optional(
                                Type.Object({
                                  allowed: Type.Optional(
                                    Type.Object({
                                      total: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of allowed regex filters (total)',
                                          examples: [67906],
                                        }),
                                      ),
                                      enabled: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of allowed regex filters (enabled)',
                                          examples: [4],
                                        }),
                                      ),
                                    }),
                                  ),
                                  denied: Type.Optional(
                                    Type.Object({
                                      total: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of denied regex filters (total)',
                                          examples: [10],
                                        }),
                                      ),
                                      enabled: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of denied regex filters (enabled)',
                                          examples: [2],
                                        }),
                                      ),
                                    }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                          privacy_level: Type.Optional(
                            Type.Integer({
                              description: 'Currently used privacy level',
                              examples: [0],
                            }),
                          ),
                          query_frequency: Type.Optional(
                            Type.Number({
                              description: 'Average number of queries per second',
                              examples: [1.1],
                            }),
                          ),
                          clients: Type.Optional(
                            Type.Object({
                              total: Type.Optional(
                                Type.Integer({
                                  description: 'Number of clients FTL has seen in its lfetime',
                                  examples: [10],
                                }),
                              ),
                              active: Type.Optional(
                                Type.Integer({
                                  description: 'Number of clients actively using FTL',
                                  examples: [8],
                                }),
                              ),
                            }),
                          ),
                          pid: Type.Optional(
                            Type.Integer({ description: 'PID of FTL process', examples: [1234] }),
                          ),
                          uptime: Type.Optional(
                            Type.Number({
                              description: 'Uptime of FTL in milliseconds',
                              examples: [123456789],
                            }),
                          ),
                          '%mem': Type.Optional(
                            Type.Number({
                              description: 'Percentage of total RAM memory used by FTL',
                              examples: [0.1],
                            }),
                          ),
                          '%cpu': Type.Optional(
                            Type.Number({
                              description:
                                'Percentage of total CPU used by FTL (ten seconds average)',
                              examples: [1.2],
                            }),
                          ),
                          allow_destructive: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether or not FTL is allowed to perform destructive actions',
                              examples: [true],
                            }),
                          ),
                          dnsmasq: Type.Optional(
                            Type.Object(
                              {
                                dns_cache_inserted: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of inserted entries in DNS cache',
                                    examples: [8],
                                  }),
                                ),
                                dns_cache_live_freed: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of freed live entries in DNS cache',
                                    examples: [0],
                                  }),
                                ),
                                dns_queries_forwarded: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of forwarded DNS queries',
                                    examples: [2],
                                  }),
                                ),
                                dns_auth_answered: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DNS queries for authoritative zones',
                                    examples: [0],
                                  }),
                                ),
                                dns_local_answered: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DNS queries answered from local cache',
                                    examples: [74],
                                  }),
                                ),
                                dns_stale_answered: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Number of DNS queries answered from local cache (stale entries)',
                                    examples: [0],
                                  }),
                                ),
                                dns_unanswered: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of unanswered DNS queries',
                                    examples: [0],
                                  }),
                                ),
                                bootp: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of BOOTP requests',
                                    examples: [0],
                                  }),
                                ),
                                pxe: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of PXE requests',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_ack: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP ACK',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_decline: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP DECLINE',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_discover: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP DISCOVER',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_inform: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP INFORM',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_nak: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP NAK',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_offer: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP OFFER',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_release: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP RELEASE',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_request: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP REQUEST',
                                    examples: [0],
                                  }),
                                ),
                                noanswer: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Number of DHCP requests without answer (rapid commit)',
                                    examples: [0],
                                  }),
                                ),
                                leases_allocated_4: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of allocated IPv4 leases',
                                    examples: [0],
                                  }),
                                ),
                                leases_pruned_4: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of pruned IPv4 leases',
                                    examples: [0],
                                  }),
                                ),
                                leases_allocated_6: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of allocated IPv6 leases',
                                    examples: [0],
                                  }),
                                ),
                                leases_pruned_6: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of pruned IPv6 leases',
                                    examples: [0],
                                  }),
                                ),
                                tcp_connections: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of dedicated TCP workers',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_leasequery: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP lease queries',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_lease_unassigned: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP lease unassigned',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_lease_actve: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP lease active',
                                    examples: [0],
                                  }),
                                ),
                                dhcp_lease_unknown: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP lease unknown',
                                    examples: [0],
                                  }),
                                ),
                                dnssec_max_crypto_use: Type.Optional(
                                  Type.Integer({
                                    description: 'DNSSEC per-query crypto work HWM',
                                    examples: [0],
                                  }),
                                ),
                                dnssec_max_sig_fail: Type.Optional(
                                  Type.Integer({
                                    description: 'DNSSEC per-RRSet signature fails HWM',
                                    examples: [0],
                                  }),
                                ),
                                dnssec_max_work: Type.Optional(
                                  Type.Integer({
                                    description: 'DNSSEC per-query subqueries HWM',
                                    examples: [0],
                                  }),
                                ),
                              },
                              { description: 'Metrics from the embedded dnsmasq resolver' },
                            ),
                          ),
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      host: Type.Optional(
                        Type.Object({
                          uname: Type.Optional(
                            Type.Object({
                              domainname: Type.Optional(Type.String({ examples: ['(none)'] })),
                              machine: Type.Optional(Type.String({ examples: ['x86_64'] })),
                              nodename: Type.Optional(Type.String({ examples: ['raspberrypi'] })),
                              release: Type.Optional(
                                Type.String({ examples: ['5.15.0-52-generic'] }),
                              ),
                              sysname: Type.Optional(Type.String({ examples: ['Linux'] })),
                              version: Type.Optional(
                                Type.String({
                                  examples: ['#58-Ubuntu SMP Thu Oct 13 08:03:55 UTC 2022'],
                                }),
                              ),
                            }),
                          ),
                          model: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'Device model (if available, `null` otherwise)',
                                examples: ['Raspberry Pi Model 4B'],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          dmi: Type.Optional(
                            Type.Object({
                              bios: Type.Optional(
                                Type.Object({
                                  vendor: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description: 'BIOS vendor (if available, `null` otherwise)',
                                        examples: ['American Megatrends Inc.'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                }),
                              ),
                              board: Type.Optional(
                                Type.Object({
                                  name: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description: 'Board name (if available, `null` otherwise)',
                                        examples: ['Raspberry Pi 4 Model B Rev 1.4'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  vendor: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description:
                                          'Board vendor (if available, `null` otherwise)',
                                        examples: ['Raspberry Pi Foundation'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  version: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description:
                                          'Board version (if available, `null` otherwise)',
                                        examples: ['0x14'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                }),
                              ),
                              product: Type.Optional(
                                Type.Object({
                                  name: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description:
                                          'Product name (if available, `null` otherwise)',
                                        examples: ['Raspberry Pi 4 Model B Rev 1.4'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  version: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description:
                                          'Product version (if available, `null` otherwise)',
                                        examples: ['0x14'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  family: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description:
                                          'Product family (if available, `null` otherwise)',
                                        examples: ['Raspberry Pi 4 Model B Rev 1.4'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                }),
                              ),
                              sys: Type.Optional(
                                Type.Object({
                                  vendor: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description:
                                          'System vendor (if available, `null` otherwise)',
                                        examples: ['Raspberry Pi Foundation'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      sensors: Type.Optional(
                        Type.Object({
                          list: Type.Optional(
                            Type.Array(
                              Type.Object({
                                name: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Description of temperature sensor (if available, `null` otherwise)',
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                path: Type.Optional(
                                  Type.String({ description: 'Short path of temperature sensor' }),
                                ),
                                source: Type.Optional(
                                  Type.String({ description: 'Path-like device description' }),
                                ),
                                temps: Type.Optional(
                                  Type.Array(
                                    Type.Object({
                                      name: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            description:
                                              'Description of temperature sensor (if available, `null` otherwise)',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      value: Type.Optional(
                                        Type.Number({ description: 'Sensor value' }),
                                      ),
                                      max: Type.Optional(
                                        Type.Union([
                                          Type.Number({
                                            description:
                                              'Maximum sensor value (if available, `null` otherwise)',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      crit: Type.Optional(
                                        Type.Union([
                                          Type.Number({
                                            description:
                                              'Critical sensor value (if available, `null` otherwise)',
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      sensor: Type.Optional(
                                        Type.String({
                                          description: 'Short path of temperature sensor',
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              }),
                              {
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
                              },
                            ),
                          ),
                          cpu_temp: Type.Optional(
                            Type.Union([
                              Type.Number({
                                description:
                                  'CPU temperature (best guess, may be *null* if no sensor can be reliably identified, please report if you encounter this)',
                                examples: [48],
                              }),
                              Type.Null(),
                            ]),
                          ),
                          hot_limit: Type.Optional(
                            Type.Number({
                              description:
                                "Limit defined in FTL's config beyond which the CPU should be considered hot",
                              examples: [60],
                            }),
                          ),
                          unit: Type.Optional(
                            Type.String({ description: 'Sensor value unit', examples: ['C'] }),
                          ),
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf2,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(
                              Type.Integer({ description: 'ID of message', examples: [3] }),
                            ),
                            timestamp: Type.Optional(
                              Type.Number({
                                description: 'Unix timestamp of message',
                                examples: [123456789.123],
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({ description: 'Message type', examples: ['SUBNET'] }),
                            ),
                            plain: Type.Optional(
                              Type.String({
                                description: 'Plain message',
                                examples: ['Rate-limiting 192.168.2.42 for at least 5 seconds'],
                              }),
                            ),
                            html: Type.Optional(
                              Type.String({
                                description: 'HTML-formatted message',
                                examples: [
                                  'Client <code>192.168.2.42</code> has been rate-limited for at least 5 seconds (current limit: 1000 queries per 60 seconds)',
                                ],
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          message_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      count: Type.Optional(
                        Type.Integer({ description: 'Number of items', examples: [42] }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      metrics: Type.Optional(
                        Type.Object({
                          dns: Type.Optional(
                            Type.Object(
                              {
                                cache: Type.Optional(
                                  Type.Object(
                                    {
                                      size: Type.Optional(
                                        Type.Integer({ description: 'Cache size' }),
                                      ),
                                      inserted: Type.Optional(
                                        Type.Integer({ description: 'Number of inserted entries' }),
                                      ),
                                      evicted: Type.Optional(
                                        Type.Integer({ description: 'Number of evicted entries' }),
                                      ),
                                      expired: Type.Optional(
                                        Type.Integer({ description: 'Number of expired entries' }),
                                      ),
                                      immortal: Type.Optional(
                                        Type.Integer({ description: 'Number of immortal entries' }),
                                      ),
                                      content: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            type: Type.Optional(
                                              Type.Integer({
                                                description: 'RR type of cache entry',
                                              }),
                                            ),
                                            name: Type.Optional(
                                              Type.String({
                                                description: 'RR name of cache entry',
                                              }),
                                            ),
                                            count: Type.Optional(
                                              Type.Object(
                                                {
                                                  valid: Type.Optional(
                                                    Type.Integer({
                                                      description: 'Number of valid cache entries',
                                                    }),
                                                  ),
                                                  stale: Type.Optional(
                                                    Type.Integer({
                                                      description: 'Number of stale cache entries',
                                                    }),
                                                  ),
                                                },
                                                {
                                                  description:
                                                    'Number of cache entries for this RR type',
                                                },
                                              ),
                                            ),
                                          }),
                                          { description: 'Array of valid DNS cache entries' },
                                        ),
                                      ),
                                    },
                                    { description: 'Cache information' },
                                  ),
                                ),
                                replies: Type.Optional(
                                  Type.Object({
                                    forwarded: Type.Optional(
                                      Type.Integer({ description: 'Number of forwarded queries' }),
                                    ),
                                    unanswered: Type.Optional(
                                      Type.Integer({ description: 'Number of unanswered queries' }),
                                    ),
                                    local: Type.Optional(
                                      Type.Integer({
                                        description: 'Number of queries answered from local cache',
                                      }),
                                    ),
                                    optimized: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'Number of queries answered from local cache (stale entries)',
                                      }),
                                    ),
                                    auth: Type.Optional(
                                      Type.Integer({
                                        description: 'Number of queries for authoritative zones',
                                      }),
                                    ),
                                    sum: Type.Optional(
                                      Type.Integer({ description: 'Total number of queries' }),
                                    ),
                                  }),
                                ),
                              },
                              { description: 'DNS metrics' },
                            ),
                          ),
                          dhcp: Type.Optional(
                            Type.Object(
                              {
                                ack: Type.Optional(
                                  Type.Integer({ description: 'Number of DHCP ACKs' }),
                                ),
                                nak: Type.Optional(
                                  Type.Integer({ description: 'Number of DHCP NAKs' }),
                                ),
                                decline: Type.Optional(
                                  Type.Integer({ description: 'Number of DHCP declines' }),
                                ),
                                offer: Type.Optional(
                                  Type.Integer({ description: 'Number of DHCP offers' }),
                                ),
                                discover: Type.Optional(
                                  Type.Integer({ description: 'Number of DHCP discovers' }),
                                ),
                                inform: Type.Optional(
                                  Type.Integer({ description: 'Number of DHCP informs' }),
                                ),
                                request: Type.Optional(
                                  Type.Integer({ description: 'Number of DHCP requests' }),
                                ),
                                release: Type.Optional(
                                  Type.Integer({ description: 'Number of DHCP releases' }),
                                ),
                                noanswer: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of DHCP requests without answer',
                                  }),
                                ),
                                bootp: Type.Optional(
                                  Type.Integer({ description: 'Number of BOOTP requests' }),
                                ),
                                pxe: Type.Optional(
                                  Type.Integer({ description: 'Number of PXE requests' }),
                                ),
                                leases: Type.Optional(
                                  Type.Object(
                                    {
                                      allocated_4: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of allocated IPv4 leases',
                                        }),
                                      ),
                                      pruned_4: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of pruned IPv4 leases',
                                        }),
                                      ),
                                      allocated_6: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of allocated IPv6 leases',
                                        }),
                                      ),
                                      pruned_6: Type.Optional(
                                        Type.Integer({
                                          description: 'Number of pruned IPv6 leases',
                                        }),
                                      ),
                                    },
                                    { description: 'DHCP leases' },
                                  ),
                                ),
                              },
                              { description: 'DHCP metrics' },
                            ),
                          ),
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      https_port: Type.Optional(
                        Type.Integer({
                          description: 'HTTPS port of the Pi-hole webserver (0 if disabled)',
                        }),
                      ),
                      dns: Type.Optional(
                        Type.Boolean({
                          description:
                            'Whether the DNS server is up and running. False only in failed state',
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
