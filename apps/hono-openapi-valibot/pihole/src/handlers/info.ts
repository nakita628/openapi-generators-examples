import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.intersect([
                  v.partial(
                    v.object({
                      remote_addr: v.pipe(
                        v.string(),
                        v.description('Address of requesting client'),
                        v.metadata({ examples: ['127.0.0.1'] }),
                      ),
                    }),
                  ),
                  v.partial(
                    v.object({
                      http_version: v.pipe(
                        v.string(),
                        v.description('HTTP version of request'),
                        v.metadata({ examples: ['1.1'] }),
                      ),
                    }),
                  ),
                  v.partial(
                    v.object({
                      method: v.pipe(
                        v.string(),
                        v.description('Request method'),
                        v.metadata({ examples: ['GET'] }),
                      ),
                    }),
                  ),
                  v.partial(
                    v.object({
                      headers: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(v.string(), v.description('Header name')),
                              value: v.pipe(v.string(), v.description('Header value')),
                            }),
                          ),
                        ),
                        v.description('Request headers'),
                        v.metadata({
                          examples: [
                            [
                              { name: 'Accept', value: 'application/json' },
                              { name: 'Connection', value: 'keep-alive' },
                              { name: 'Pragma', value: 'no-cache' },
                            ],
                          ],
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
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf1),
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
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.partial(
                    v.object({
                      size: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Database size in bytes'),
                        v.metadata({ examples: [3690496] }),
                      ),
                      type: v.pipe(
                        v.string(),
                        v.description('Database file type'),
                        v.metadata({ examples: ['Regular file'] }),
                      ),
                      mode: v.pipe(
                        v.string(),
                        v.description('Database file mode'),
                        v.metadata({ examples: ['rw-r--r--'] }),
                      ),
                      atime: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Timestamp of last access'),
                        v.metadata({ examples: [1611742120] }),
                      ),
                      mtime: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Timestamp of last modification'),
                        v.metadata({ examples: [1611742120] }),
                      ),
                      ctime: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Timestamp of last status change'),
                        v.metadata({ examples: [1611742120] }),
                      ),
                      owner: v.partial(
                        v.object({
                          user: v.partial(
                            v.object({
                              uid: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('UID of database owner'),
                                v.metadata({ examples: [998] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Name of database owner (user)'),
                                v.metadata({ examples: ['pihole'] }),
                              ),
                              info: v.pipe(
                                v.string(),
                                v.description('User info'),
                                v.metadata({ examples: [''] }),
                              ),
                            }),
                          ),
                          group: v.partial(
                            v.object({
                              gid: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('GID of database owner'),
                                v.metadata({ examples: [998] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Name of database owner (group)'),
                                v.metadata({ examples: ['pihole'] }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      queries: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of queries in in-memory database'),
                        v.metadata({ examples: [536956] }),
                      ),
                      earliest_timestamp: v.pipe(
                        v.number(),
                        v.description(
                          'Unix timestamp of the earliest query in the in-memory database (Defaults to 0.0 if no queries are stored in memory)',
                        ),
                        v.metadata({ examples: [1611742120.5] }),
                      ),
                      queries_disk: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of queries in on-disk database'),
                        v.metadata({ examples: [1234567] }),
                      ),
                      earliest_timestamp_disk: v.pipe(
                        v.number(),
                        v.description(
                          'Unix timestamp of the earliest query in the on-disk database (Defaults to 0.0 if no queries are stored on disk)',
                        ),
                        v.metadata({ examples: [1608450520.3] }),
                      ),
                      sqlite_version: v.pipe(
                        v.string(),
                        v.description('Version of embedded SQLite3 engine'),
                        v.metadata({ examples: ['3.34.0'] }),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.partial(
                    v.object({
                      ftl: v.partial(
                        v.object({
                          database: v.partial(
                            v.object({
                              gravity: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Number of collected exact domains on blocking lists',
                                ),
                                v.metadata({ examples: [67906] }),
                              ),
                              antigravity: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Number of collected exact domains on allowing lists',
                                ),
                                v.metadata({ examples: [0] }),
                              ),
                              groups: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of groups'),
                                v.metadata({ examples: [6] }),
                              ),
                              lists: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of lists'),
                                v.metadata({ examples: [1] }),
                              ),
                              clients: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of configured clients'),
                                v.metadata({ examples: [5] }),
                              ),
                              domains: v.partial(
                                v.object({
                                  allowed: v.partial(
                                    v.object({
                                      total: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of allowed domains (total)'),
                                        v.metadata({ examples: [67906] }),
                                      ),
                                      enabled: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of allowed domains (enabled)'),
                                        v.metadata({ examples: [4] }),
                                      ),
                                    }),
                                  ),
                                  denied: v.partial(
                                    v.object({
                                      total: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of denied domains (total)'),
                                        v.metadata({ examples: [4] }),
                                      ),
                                      enabled: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of denied domains (enabled)'),
                                        v.metadata({ examples: [2] }),
                                      ),
                                    }),
                                  ),
                                }),
                              ),
                              regex: v.partial(
                                v.object({
                                  allowed: v.partial(
                                    v.object({
                                      total: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of allowed regex filters (total)'),
                                        v.metadata({ examples: [67906] }),
                                      ),
                                      enabled: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of allowed regex filters (enabled)'),
                                        v.metadata({ examples: [4] }),
                                      ),
                                    }),
                                  ),
                                  denied: v.partial(
                                    v.object({
                                      total: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of denied regex filters (total)'),
                                        v.metadata({ examples: [10] }),
                                      ),
                                      enabled: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of denied regex filters (enabled)'),
                                        v.metadata({ examples: [2] }),
                                      ),
                                    }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                          privacy_level: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Currently used privacy level'),
                            v.metadata({ examples: [0] }),
                          ),
                          query_frequency: v.pipe(
                            v.number(),
                            v.description('Average number of queries per second'),
                            v.metadata({ examples: [1.1] }),
                          ),
                          clients: v.partial(
                            v.object({
                              total: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of clients FTL has seen in its lfetime'),
                                v.metadata({ examples: [10] }),
                              ),
                              active: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of clients actively using FTL'),
                                v.metadata({ examples: [8] }),
                              ),
                            }),
                          ),
                          pid: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('PID of FTL process'),
                            v.metadata({ examples: [1234] }),
                          ),
                          uptime: v.pipe(
                            v.number(),
                            v.description('Uptime of FTL in milliseconds'),
                            v.metadata({ examples: [123456789] }),
                          ),
                          '%mem': v.pipe(
                            v.number(),
                            v.description('Percentage of total RAM memory used by FTL'),
                            v.metadata({ examples: [0.1] }),
                          ),
                          '%cpu': v.pipe(
                            v.number(),
                            v.description(
                              'Percentage of total CPU used by FTL (ten seconds average)',
                            ),
                            v.metadata({ examples: [1.2] }),
                          ),
                          allow_destructive: v.pipe(
                            v.boolean(),
                            v.description(
                              'Whether or not FTL is allowed to perform destructive actions',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                          dnsmasq: v.pipe(
                            v.partial(
                              v.object({
                                dns_cache_inserted: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of inserted entries in DNS cache'),
                                  v.metadata({ examples: [8] }),
                                ),
                                dns_cache_live_freed: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of freed live entries in DNS cache'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dns_queries_forwarded: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of forwarded DNS queries'),
                                  v.metadata({ examples: [2] }),
                                ),
                                dns_auth_answered: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DNS queries for authoritative zones'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dns_local_answered: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DNS queries answered from local cache'),
                                  v.metadata({ examples: [74] }),
                                ),
                                dns_stale_answered: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Number of DNS queries answered from local cache (stale entries)',
                                  ),
                                  v.metadata({ examples: [0] }),
                                ),
                                dns_unanswered: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of unanswered DNS queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                bootp: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of BOOTP requests'),
                                  v.metadata({ examples: [0] }),
                                ),
                                pxe: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of PXE requests'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_ack: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP ACK'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_decline: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP DECLINE'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_discover: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP DISCOVER'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_inform: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP INFORM'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_nak: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP NAK'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_offer: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP OFFER'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_release: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP RELEASE'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_request: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP REQUEST'),
                                  v.metadata({ examples: [0] }),
                                ),
                                noanswer: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Number of DHCP requests without answer (rapid commit)',
                                  ),
                                  v.metadata({ examples: [0] }),
                                ),
                                leases_allocated_4: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of allocated IPv4 leases'),
                                  v.metadata({ examples: [0] }),
                                ),
                                leases_pruned_4: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of pruned IPv4 leases'),
                                  v.metadata({ examples: [0] }),
                                ),
                                leases_allocated_6: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of allocated IPv6 leases'),
                                  v.metadata({ examples: [0] }),
                                ),
                                leases_pruned_6: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of pruned IPv6 leases'),
                                  v.metadata({ examples: [0] }),
                                ),
                                tcp_connections: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of dedicated TCP workers'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_leasequery: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP lease queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_lease_unassigned: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP lease unassigned'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_lease_actve: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP lease active'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dhcp_lease_unknown: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP lease unknown'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dnssec_max_crypto_use: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('DNSSEC per-query crypto work HWM'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dnssec_max_sig_fail: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('DNSSEC per-RRSet signature fails HWM'),
                                  v.metadata({ examples: [0] }),
                                ),
                                dnssec_max_work: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('DNSSEC per-query subqueries HWM'),
                                  v.metadata({ examples: [0] }),
                                ),
                              }),
                            ),
                            v.description('Metrics from the embedded dnsmasq resolver'),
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
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.partial(
                    v.object({
                      host: v.partial(
                        v.object({
                          uname: v.partial(
                            v.object({
                              domainname: v.pipe(v.string(), v.metadata({ examples: ['(none)'] })),
                              machine: v.pipe(v.string(), v.metadata({ examples: ['x86_64'] })),
                              nodename: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['raspberrypi'] }),
                              ),
                              release: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['5.15.0-52-generic'] }),
                              ),
                              sysname: v.pipe(v.string(), v.metadata({ examples: ['Linux'] })),
                              version: v.pipe(
                                v.string(),
                                v.metadata({
                                  examples: ['#58-Ubuntu SMP Thu Oct 13 08:03:55 UTC 2022'],
                                }),
                              ),
                            }),
                          ),
                          model: v.pipe(
                            v.nullable(v.string()),
                            v.description('Device model (if available, `null` otherwise)'),
                            v.metadata({ examples: ['Raspberry Pi Model 4B'] }),
                          ),
                          dmi: v.partial(
                            v.object({
                              bios: v.partial(
                                v.object({
                                  vendor: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('BIOS vendor (if available, `null` otherwise)'),
                                    v.metadata({ examples: ['American Megatrends Inc.'] }),
                                  ),
                                }),
                              ),
                              board: v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Board name (if available, `null` otherwise)'),
                                    v.metadata({ examples: ['Raspberry Pi 4 Model B Rev 1.4'] }),
                                  ),
                                  vendor: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Board vendor (if available, `null` otherwise)'),
                                    v.metadata({ examples: ['Raspberry Pi Foundation'] }),
                                  ),
                                  version: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Board version (if available, `null` otherwise)'),
                                    v.metadata({ examples: ['0x14'] }),
                                  ),
                                }),
                              ),
                              product: v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Product name (if available, `null` otherwise)'),
                                    v.metadata({ examples: ['Raspberry Pi 4 Model B Rev 1.4'] }),
                                  ),
                                  version: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Product version (if available, `null` otherwise)',
                                    ),
                                    v.metadata({ examples: ['0x14'] }),
                                  ),
                                  family: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Product family (if available, `null` otherwise)',
                                    ),
                                    v.metadata({ examples: ['Raspberry Pi 4 Model B Rev 1.4'] }),
                                  ),
                                }),
                              ),
                              sys: v.partial(
                                v.object({
                                  vendor: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('System vendor (if available, `null` otherwise)'),
                                    v.metadata({ examples: ['Raspberry Pi Foundation'] }),
                                  ),
                                }),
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
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.partial(
                    v.object({
                      sensors: v.partial(
                        v.object({
                          list: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.nullable(v.string()),
                                    v.description(
                                      'Description of temperature sensor (if available, `null` otherwise)',
                                    ),
                                  ),
                                  path: v.pipe(
                                    v.string(),
                                    v.description('Short path of temperature sensor'),
                                  ),
                                  source: v.pipe(
                                    v.string(),
                                    v.description('Path-like device description'),
                                  ),
                                  temps: v.array(
                                    v.partial(
                                      v.object({
                                        name: v.pipe(
                                          v.nullable(v.string()),
                                          v.description(
                                            'Description of temperature sensor (if available, `null` otherwise)',
                                          ),
                                        ),
                                        value: v.pipe(v.number(), v.description('Sensor value')),
                                        max: v.pipe(
                                          v.nullable(v.number()),
                                          v.description(
                                            'Maximum sensor value (if available, `null` otherwise)',
                                          ),
                                        ),
                                        crit: v.pipe(
                                          v.nullable(v.number()),
                                          v.description(
                                            'Critical sensor value (if available, `null` otherwise)',
                                          ),
                                        ),
                                        sensor: v.pipe(
                                          v.string(),
                                          v.description('Short path of temperature sensor'),
                                        ),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Sensor information (temperature)'),
                            v.metadata({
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
                            }),
                          ),
                          cpu_temp: v.pipe(
                            v.nullable(v.number()),
                            v.description(
                              'CPU temperature (best guess, may be *null* if no sensor can be reliably identified, please report if you encounter this)',
                            ),
                            v.metadata({ examples: [48] }),
                          ),
                          hot_limit: v.pipe(
                            v.number(),
                            v.description(
                              "Limit defined in FTL's config beyond which the CPU should be considered hot",
                            ),
                            v.metadata({ examples: [60] }),
                          ),
                          unit: v.pipe(
                            v.string(),
                            v.description('Sensor value unit'),
                            v.metadata({ examples: ['C'] }),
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
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf2),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.partial(
                    v.object({
                      messages: v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('ID of message'),
                              v.metadata({ examples: [3] }),
                            ),
                            timestamp: v.pipe(
                              v.number(),
                              v.description('Unix timestamp of message'),
                              v.metadata({ examples: [123456789.123] }),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description('Message type'),
                              v.metadata({ examples: ['SUBNET'] }),
                            ),
                            plain: v.pipe(
                              v.string(),
                              v.description('Plain message'),
                              v.metadata({
                                examples: ['Rate-limiting 192.168.2.42 for at least 5 seconds'],
                              }),
                            ),
                            html: v.pipe(
                              v.string(),
                              v.description('HTML-formatted message'),
                              v.metadata({
                                examples: [
                                  'Client <code>192.168.2.42</code> has been rate-limited for at least 5 seconds (current limit: 1000 queries per 60 seconds)',
                                ],
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
      v.object({
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.intersect([
                  v.partial(
                    v.object({
                      count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of items'),
                        v.metadata({ examples: [42] }),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.partial(
                    v.object({
                      metrics: v.partial(
                        v.object({
                          dns: v.pipe(
                            v.partial(
                              v.object({
                                cache: v.pipe(
                                  v.partial(
                                    v.object({
                                      size: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Cache size'),
                                      ),
                                      inserted: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of inserted entries'),
                                      ),
                                      evicted: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of evicted entries'),
                                      ),
                                      expired: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of expired entries'),
                                      ),
                                      immortal: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of immortal entries'),
                                      ),
                                      content: v.pipe(
                                        v.array(
                                          v.partial(
                                            v.object({
                                              type: v.pipe(
                                                v.pipe(v.number(), v.integer()),
                                                v.description('RR type of cache entry'),
                                              ),
                                              name: v.pipe(
                                                v.string(),
                                                v.description('RR name of cache entry'),
                                              ),
                                              count: v.pipe(
                                                v.partial(
                                                  v.object({
                                                    valid: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description(
                                                        'Number of valid cache entries',
                                                      ),
                                                    ),
                                                    stale: v.pipe(
                                                      v.pipe(v.number(), v.integer()),
                                                      v.description(
                                                        'Number of stale cache entries',
                                                      ),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'Number of cache entries for this RR type',
                                                ),
                                              ),
                                            }),
                                          ),
                                        ),
                                        v.description('Array of valid DNS cache entries'),
                                      ),
                                    }),
                                  ),
                                  v.description('Cache information'),
                                ),
                                replies: v.partial(
                                  v.object({
                                    forwarded: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Number of forwarded queries'),
                                    ),
                                    unanswered: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Number of unanswered queries'),
                                    ),
                                    local: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Number of queries answered from local cache'),
                                    ),
                                    optimized: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Number of queries answered from local cache (stale entries)',
                                      ),
                                    ),
                                    auth: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Number of queries for authoritative zones'),
                                    ),
                                    sum: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Total number of queries'),
                                    ),
                                  }),
                                ),
                              }),
                            ),
                            v.description('DNS metrics'),
                          ),
                          dhcp: v.pipe(
                            v.partial(
                              v.object({
                                ack: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP ACKs'),
                                ),
                                nak: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP NAKs'),
                                ),
                                decline: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP declines'),
                                ),
                                offer: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP offers'),
                                ),
                                discover: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP discovers'),
                                ),
                                inform: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP informs'),
                                ),
                                request: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP requests'),
                                ),
                                release: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP releases'),
                                ),
                                noanswer: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of DHCP requests without answer'),
                                ),
                                bootp: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of BOOTP requests'),
                                ),
                                pxe: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of PXE requests'),
                                ),
                                leases: v.pipe(
                                  v.partial(
                                    v.object({
                                      allocated_4: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of allocated IPv4 leases'),
                                      ),
                                      pruned_4: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of pruned IPv4 leases'),
                                      ),
                                      allocated_6: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of allocated IPv6 leases'),
                                      ),
                                      pruned_6: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of pruned IPv6 leases'),
                                      ),
                                    }),
                                  ),
                                  v.description('DHCP leases'),
                                ),
                              }),
                            ),
                            v.description('DHCP metrics'),
                          ),
                        }),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.partial(
                    v.object({
                      https_port: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('HTTPS port of the Pi-hole webserver (0 if disabled)'),
                      ),
                      dns: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether the DNS server is up and running. False only in failed state',
                        ),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
