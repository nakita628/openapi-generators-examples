import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(
                  type(
                    type(
                      type(
                        type({
                          'remote_addr?': type('string').describe('Address of requesting client'),
                        }),
                      ).and(
                        type({
                          'http_version?': type('string').describe('HTTP version of request'),
                        }),
                      ),
                    ).and(type({ 'method?': type('string').describe('Request method') })),
                  ).and(
                    type({
                      'headers?': type(
                        type({
                          'name?': type('string').describe('Header name'),
                          'value?': type('string').describe('Header value'),
                        }),
                      )
                        .array()
                        .describe('Request headers'),
                    }),
                  ),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf1).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({
                    'size?': type('number.integer').describe('Database size in bytes'),
                    'type?': type('string').describe('Database file type'),
                    'mode?': type('string').describe('Database file mode'),
                    'atime?': type('number.integer').describe('Timestamp of last access'),
                    'mtime?': type('number.integer').describe('Timestamp of last modification'),
                    'ctime?': type('number.integer').describe('Timestamp of last status change'),
                    'owner?': type({
                      'user?': type({
                        'uid?': type('number.integer').describe('UID of database owner'),
                        'name?': type('string').describe('Name of database owner (user)'),
                        'info?': type('string').describe('User info'),
                      }),
                      'group?': type({
                        'gid?': type('number.integer').describe('GID of database owner'),
                        'name?': type('string').describe('Name of database owner (group)'),
                      }),
                    }),
                    'queries?': type('number.integer').describe(
                      'Number of queries in in-memory database',
                    ),
                    'earliest_timestamp?': type('number').describe(
                      'Unix timestamp of the earliest query in the in-memory database (Defaults to 0.0 if no queries are stored in memory)',
                    ),
                    'queries_disk?': type('number.integer').describe(
                      'Number of queries in on-disk database',
                    ),
                    'earliest_timestamp_disk?': type('number').describe(
                      'Unix timestamp of the earliest query in the on-disk database (Defaults to 0.0 if no queries are stored on disk)',
                    ),
                    'sqlite_version?': type('string').describe(
                      'Version of embedded SQLite3 engine',
                    ),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(
                  type({
                    'ftl?': type({
                      'database?': type({
                        'gravity?': type('number.integer').describe(
                          'Number of collected exact domains on blocking lists',
                        ),
                        'antigravity?': type('number.integer').describe(
                          'Number of collected exact domains on allowing lists',
                        ),
                        'groups?': type('number.integer').describe('Number of groups'),
                        'lists?': type('number.integer').describe('Number of lists'),
                        'clients?': type('number.integer').describe('Number of configured clients'),
                        'domains?': type({
                          'allowed?': type({
                            'total?': type('number.integer').describe(
                              'Number of allowed domains (total)',
                            ),
                            'enabled?': type('number.integer').describe(
                              'Number of allowed domains (enabled)',
                            ),
                          }),
                          'denied?': type({
                            'total?': type('number.integer').describe(
                              'Number of denied domains (total)',
                            ),
                            'enabled?': type('number.integer').describe(
                              'Number of denied domains (enabled)',
                            ),
                          }),
                        }),
                        'regex?': type({
                          'allowed?': type({
                            'total?': type('number.integer').describe(
                              'Number of allowed regex filters (total)',
                            ),
                            'enabled?': type('number.integer').describe(
                              'Number of allowed regex filters (enabled)',
                            ),
                          }),
                          'denied?': type({
                            'total?': type('number.integer').describe(
                              'Number of denied regex filters (total)',
                            ),
                            'enabled?': type('number.integer').describe(
                              'Number of denied regex filters (enabled)',
                            ),
                          }),
                        }),
                      }),
                      'privacy_level?': type('number.integer').describe(
                        'Currently used privacy level',
                      ),
                      'query_frequency?': type('number').describe(
                        'Average number of queries per second',
                      ),
                      'clients?': type({
                        'total?': type('number.integer').describe(
                          'Number of clients FTL has seen in its lfetime',
                        ),
                        'active?': type('number.integer').describe(
                          'Number of clients actively using FTL',
                        ),
                      }),
                      'pid?': type('number.integer').describe('PID of FTL process'),
                      'uptime?': type('number').describe('Uptime of FTL in milliseconds'),
                      '%mem?': type('number').describe(
                        'Percentage of total RAM memory used by FTL',
                      ),
                      '%cpu?': type('number').describe(
                        'Percentage of total CPU used by FTL (ten seconds average)',
                      ),
                      'allow_destructive?': type('boolean').describe(
                        'Whether or not FTL is allowed to perform destructive actions',
                      ),
                      'dnsmasq?': type({
                        'dns_cache_inserted?': type('number.integer').describe(
                          'Number of inserted entries in DNS cache',
                        ),
                        'dns_cache_live_freed?': type('number.integer').describe(
                          'Number of freed live entries in DNS cache',
                        ),
                        'dns_queries_forwarded?': type('number.integer').describe(
                          'Number of forwarded DNS queries',
                        ),
                        'dns_auth_answered?': type('number.integer').describe(
                          'Number of DNS queries for authoritative zones',
                        ),
                        'dns_local_answered?': type('number.integer').describe(
                          'Number of DNS queries answered from local cache',
                        ),
                        'dns_stale_answered?': type('number.integer').describe(
                          'Number of DNS queries answered from local cache (stale entries)',
                        ),
                        'dns_unanswered?': type('number.integer').describe(
                          'Number of unanswered DNS queries',
                        ),
                        'bootp?': type('number.integer').describe('Number of BOOTP requests'),
                        'pxe?': type('number.integer').describe('Number of PXE requests'),
                        'dhcp_ack?': type('number.integer').describe('Number of DHCP ACK'),
                        'dhcp_decline?': type('number.integer').describe('Number of DHCP DECLINE'),
                        'dhcp_discover?':
                          type('number.integer').describe('Number of DHCP DISCOVER'),
                        'dhcp_inform?': type('number.integer').describe('Number of DHCP INFORM'),
                        'dhcp_nak?': type('number.integer').describe('Number of DHCP NAK'),
                        'dhcp_offer?': type('number.integer').describe('Number of DHCP OFFER'),
                        'dhcp_release?': type('number.integer').describe('Number of DHCP RELEASE'),
                        'dhcp_request?': type('number.integer').describe('Number of DHCP REQUEST'),
                        'noanswer?': type('number.integer').describe(
                          'Number of DHCP requests without answer (rapid commit)',
                        ),
                        'leases_allocated_4?': type('number.integer').describe(
                          'Number of allocated IPv4 leases',
                        ),
                        'leases_pruned_4?': type('number.integer').describe(
                          'Number of pruned IPv4 leases',
                        ),
                        'leases_allocated_6?': type('number.integer').describe(
                          'Number of allocated IPv6 leases',
                        ),
                        'leases_pruned_6?': type('number.integer').describe(
                          'Number of pruned IPv6 leases',
                        ),
                        'tcp_connections?': type('number.integer').describe(
                          'Number of dedicated TCP workers',
                        ),
                        'dhcp_leasequery?': type('number.integer').describe(
                          'Number of DHCP lease queries',
                        ),
                        'dhcp_lease_unassigned?': type('number.integer').describe(
                          'Number of DHCP lease unassigned',
                        ),
                        'dhcp_lease_actve?': type('number.integer').describe(
                          'Number of DHCP lease active',
                        ),
                        'dhcp_lease_unknown?': type('number.integer').describe(
                          'Number of DHCP lease unknown',
                        ),
                        'dnssec_max_crypto_use?': type('number.integer').describe(
                          'DNSSEC per-query crypto work HWM',
                        ),
                        'dnssec_max_sig_fail?': type('number.integer').describe(
                          'DNSSEC per-RRSet signature fails HWM',
                        ),
                        'dnssec_max_work?': type('number.integer').describe(
                          'DNSSEC per-query subqueries HWM',
                        ),
                      }).describe('Metrics from the embedded dnsmasq resolver'),
                    }),
                  }),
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({
                    'host?': type({
                      'uname?': type({
                        'domainname?': 'string',
                        'machine?': 'string',
                        'nodename?': 'string',
                        'release?': 'string',
                        'sysname?': 'string',
                        'version?': 'string',
                      }),
                      'model?': type('string | null').describe(
                        'Device model (if available, `null` otherwise)',
                      ),
                      'dmi?': type({
                        'bios?': type({
                          'vendor?': type('string | null').describe(
                            'BIOS vendor (if available, `null` otherwise)',
                          ),
                        }),
                        'board?': type({
                          'name?': type('string | null').describe(
                            'Board name (if available, `null` otherwise)',
                          ),
                          'vendor?': type('string | null').describe(
                            'Board vendor (if available, `null` otherwise)',
                          ),
                          'version?': type('string | null').describe(
                            'Board version (if available, `null` otherwise)',
                          ),
                        }),
                        'product?': type({
                          'name?': type('string | null').describe(
                            'Product name (if available, `null` otherwise)',
                          ),
                          'version?': type('string | null').describe(
                            'Product version (if available, `null` otherwise)',
                          ),
                          'family?': type('string | null').describe(
                            'Product family (if available, `null` otherwise)',
                          ),
                        }),
                        'sys?': type({
                          'vendor?': type('string | null').describe(
                            'System vendor (if available, `null` otherwise)',
                          ),
                        }),
                      }),
                    }),
                  }),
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({
                    'sensors?': type({
                      'list?': type(
                        type({
                          'name?': type('string | null').describe(
                            'Description of temperature sensor (if available, `null` otherwise)',
                          ),
                          'path?': type('string').describe('Short path of temperature sensor'),
                          'source?': type('string').describe('Path-like device description'),
                          'temps?': type(
                            type({
                              'name?': type('string | null').describe(
                                'Description of temperature sensor (if available, `null` otherwise)',
                              ),
                              'value?': type('number').describe('Sensor value'),
                              'max?': type('number | null').describe(
                                'Maximum sensor value (if available, `null` otherwise)',
                              ),
                              'crit?': type('number | null').describe(
                                'Critical sensor value (if available, `null` otherwise)',
                              ),
                              'sensor?': type('string').describe(
                                'Short path of temperature sensor',
                              ),
                            }),
                          ).array(),
                        }),
                      )
                        .array()
                        .describe('Sensor information (temperature)'),
                      'cpu_temp?': type('number | null').describe(
                        'CPU temperature (best guess, may be *null* if no sensor can be reliably identified, please report if you encounter this)',
                      ),
                      'hot_limit?': type('number').describe(
                        "Limit defined in FTL's config beyond which the CPU should be considered hot",
                      ),
                      'unit?': type('string').describe('Sensor value unit'),
                    }),
                  }),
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf2).and(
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
                type(
                  type({
                    'messages?': type(
                      type({
                        'id?': type('number.integer').describe('ID of message'),
                        'timestamp?': type('number').describe('Unix timestamp of message'),
                        'type?': type('string').describe('Message type'),
                        'plain?': type('string').describe('Plain message'),
                        'html?': type('string').describe('HTML-formatted message'),
                      }),
                    ).array(),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
      type({
        message_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type(type({ 'count?': type('number.integer').describe('Number of items') })).and(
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
                type(
                  type({
                    'metrics?': type({
                      'dns?': type({
                        'cache?': type({
                          'size?': type('number.integer').describe('Cache size'),
                          'inserted?': type('number.integer').describe(
                            'Number of inserted entries',
                          ),
                          'evicted?': type('number.integer').describe('Number of evicted entries'),
                          'expired?': type('number.integer').describe('Number of expired entries'),
                          'immortal?': type('number.integer').describe(
                            'Number of immortal entries',
                          ),
                          'content?': type(
                            type({
                              'type?': type('number.integer').describe('RR type of cache entry'),
                              'name?': type('string').describe('RR name of cache entry'),
                              'count?': type({
                                'valid?': type('number.integer').describe(
                                  'Number of valid cache entries',
                                ),
                                'stale?': type('number.integer').describe(
                                  'Number of stale cache entries',
                                ),
                              }).describe('Number of cache entries for this RR type'),
                            }),
                          )
                            .array()
                            .describe('Array of valid DNS cache entries'),
                        }).describe('Cache information'),
                        'replies?': type({
                          'forwarded?': type('number.integer').describe(
                            'Number of forwarded queries',
                          ),
                          'unanswered?': type('number.integer').describe(
                            'Number of unanswered queries',
                          ),
                          'local?': type('number.integer').describe(
                            'Number of queries answered from local cache',
                          ),
                          'optimized?': type('number.integer').describe(
                            'Number of queries answered from local cache (stale entries)',
                          ),
                          'auth?': type('number.integer').describe(
                            'Number of queries for authoritative zones',
                          ),
                          'sum?': type('number.integer').describe('Total number of queries'),
                        }),
                      }).describe('DNS metrics'),
                      'dhcp?': type({
                        'ack?': type('number.integer').describe('Number of DHCP ACKs'),
                        'nak?': type('number.integer').describe('Number of DHCP NAKs'),
                        'decline?': type('number.integer').describe('Number of DHCP declines'),
                        'offer?': type('number.integer').describe('Number of DHCP offers'),
                        'discover?': type('number.integer').describe('Number of DHCP discovers'),
                        'inform?': type('number.integer').describe('Number of DHCP informs'),
                        'request?': type('number.integer').describe('Number of DHCP requests'),
                        'release?': type('number.integer').describe('Number of DHCP releases'),
                        'noanswer?': type('number.integer').describe(
                          'Number of DHCP requests without answer',
                        ),
                        'bootp?': type('number.integer').describe('Number of BOOTP requests'),
                        'pxe?': type('number.integer').describe('Number of PXE requests'),
                        'leases?': type({
                          'allocated_4?': type('number.integer').describe(
                            'Number of allocated IPv4 leases',
                          ),
                          'pruned_4?': type('number.integer').describe(
                            'Number of pruned IPv4 leases',
                          ),
                          'allocated_6?': type('number.integer').describe(
                            'Number of allocated IPv6 leases',
                          ),
                          'pruned_6?': type('number.integer').describe(
                            'Number of pruned IPv6 leases',
                          ),
                        }).describe('DHCP leases'),
                      }).describe('DHCP metrics'),
                    }),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({
                    'https_port?': type('number.integer').describe(
                      'HTTPS port of the Pi-hole webserver (0 if disabled)',
                    ),
                    'dns?': type('boolean').describe(
                      'Whether the DNS server is up and running. False only in failed state',
                    ),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
