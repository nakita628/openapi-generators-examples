import { t, type UnwrapSchema } from 'elysia'

export const InfoModel = {
  get_clientResponse200: t.Intersect([
    t.Object({
      remote_addr: t.Optional(
        t.String({ example: '127.0.0.1', description: 'Address of requesting client' }),
      ),
    }),
    t.Object({
      http_version: t.Optional(
        t.String({ example: '1.1', description: 'HTTP version of request' }),
      ),
    }),
    t.Object({ method: t.Optional(t.String({ example: 'GET', description: 'Request method' })) }),
    t.Object({
      headers: t.Optional(
        t.Array(
          t.Object({
            name: t.Optional(t.String({ description: 'Header name' })),
            value: t.Optional(t.String({ description: 'Header value' })),
          }),
          {
            example: [
              { name: 'Accept', value: 'application/json' },
              { name: 'Connection', value: 'keep-alive' },
              { name: 'Pragma', value: 'no-cache' },
            ],
            description: 'Request headers',
          },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  get_systeminfoResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_systeminfoResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_dbinfoResponse200: t.Intersect([
    t.Object({
      size: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 3690496,
          description: 'Database size in bytes',
        }),
      ),
      type: t.Optional(t.String({ example: 'Regular file', description: 'Database file type' })),
      mode: t.Optional(t.String({ example: 'rw-r--r--', description: 'Database file mode' })),
      atime: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1611742120,
          description: 'Timestamp of last access',
        }),
      ),
      mtime: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1611742120,
          description: 'Timestamp of last modification',
        }),
      ),
      ctime: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1611742120,
          description: 'Timestamp of last status change',
        }),
      ),
      owner: t.Optional(
        t.Object({
          user: t.Optional(
            t.Object({
              uid: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 998,
                  description: 'UID of database owner',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'pihole', description: 'Name of database owner (user)' }),
              ),
              info: t.Optional(t.String({ example: '', description: 'User info' })),
            }),
          ),
          group: t.Optional(
            t.Object({
              gid: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 998,
                  description: 'GID of database owner',
                }),
              ),
              name: t.Optional(
                t.String({ example: 'pihole', description: 'Name of database owner (group)' }),
              ),
            }),
          ),
        }),
      ),
      queries: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 536956,
          description: 'Number of queries in in-memory database',
        }),
      ),
      earliest_timestamp: t.Optional(
        t.Number({
          example: 1611742120.5,
          description:
            'Unix timestamp of the earliest query in the in-memory database (Defaults to 0.0 if no queries are stored in memory)',
        }),
      ),
      queries_disk: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1234567,
          description: 'Number of queries in on-disk database',
        }),
      ),
      earliest_timestamp_disk: t.Optional(
        t.Number({
          example: 1608450520.3,
          description:
            'Unix timestamp of the earliest query in the on-disk database (Defaults to 0.0 if no queries are stored on disk)',
        }),
      ),
      sqlite_version: t.Optional(
        t.String({ example: '3.34.0', description: 'Version of embedded SQLite3 engine' }),
      ),
    }),
    t.Unknown(),
  ]),
  get_ftlinfoResponse200: t.Intersect([
    t.Object({
      ftl: t.Optional(
        t.Object({
          database: t.Optional(
            t.Object({
              gravity: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 67906,
                  description: 'Number of collected exact domains on blocking lists',
                }),
              ),
              antigravity: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'Number of collected exact domains on allowing lists',
                }),
              ),
              groups: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 6,
                  description: 'Number of groups',
                }),
              ),
              lists: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 1,
                  description: 'Number of lists',
                }),
              ),
              clients: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 5,
                  description: 'Number of configured clients',
                }),
              ),
              domains: t.Optional(
                t.Object({
                  allowed: t.Optional(
                    t.Object({
                      total: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 67906,
                          description: 'Number of allowed domains (total)',
                        }),
                      ),
                      enabled: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 4,
                          description: 'Number of allowed domains (enabled)',
                        }),
                      ),
                    }),
                  ),
                  denied: t.Optional(
                    t.Object({
                      total: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 4,
                          description: 'Number of denied domains (total)',
                        }),
                      ),
                      enabled: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 2,
                          description: 'Number of denied domains (enabled)',
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              regex: t.Optional(
                t.Object({
                  allowed: t.Optional(
                    t.Object({
                      total: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 67906,
                          description: 'Number of allowed regex filters (total)',
                        }),
                      ),
                      enabled: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 4,
                          description: 'Number of allowed regex filters (enabled)',
                        }),
                      ),
                    }),
                  ),
                  denied: t.Optional(
                    t.Object({
                      total: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 10,
                          description: 'Number of denied regex filters (total)',
                        }),
                      ),
                      enabled: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          example: 2,
                          description: 'Number of denied regex filters (enabled)',
                        }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          privacy_level: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 0,
              description: 'Currently used privacy level',
            }),
          ),
          query_frequency: t.Optional(
            t.Number({ example: 1.1, description: 'Average number of queries per second' }),
          ),
          clients: t.Optional(
            t.Object({
              total: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 10,
                  description: 'Number of clients FTL has seen in its lfetime',
                }),
              ),
              active: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 8,
                  description: 'Number of clients actively using FTL',
                }),
              ),
            }),
          ),
          pid: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1234,
              description: 'PID of FTL process',
            }),
          ),
          uptime: t.Optional(
            t.Number({ example: 123456789, description: 'Uptime of FTL in milliseconds' }),
          ),
          '%mem': t.Optional(
            t.Number({ example: 0.1, description: 'Percentage of total RAM memory used by FTL' }),
          ),
          '%cpu': t.Optional(
            t.Number({
              example: 1.2,
              description: 'Percentage of total CPU used by FTL (ten seconds average)',
            }),
          ),
          allow_destructive: t.Optional(
            t.Boolean({
              example: true,
              description: 'Whether or not FTL is allowed to perform destructive actions',
            }),
          ),
          dnsmasq: t.Optional(
            t.Object(
              {
                dns_cache_inserted: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 8,
                    description: 'Number of inserted entries in DNS cache',
                  }),
                ),
                dns_cache_live_freed: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of freed live entries in DNS cache',
                  }),
                ),
                dns_queries_forwarded: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 2,
                    description: 'Number of forwarded DNS queries',
                  }),
                ),
                dns_auth_answered: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DNS queries for authoritative zones',
                  }),
                ),
                dns_local_answered: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 74,
                    description: 'Number of DNS queries answered from local cache',
                  }),
                ),
                dns_stale_answered: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DNS queries answered from local cache (stale entries)',
                  }),
                ),
                dns_unanswered: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of unanswered DNS queries',
                  }),
                ),
                bootp: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of BOOTP requests',
                  }),
                ),
                pxe: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of PXE requests',
                  }),
                ),
                dhcp_ack: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP ACK',
                  }),
                ),
                dhcp_decline: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP DECLINE',
                  }),
                ),
                dhcp_discover: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP DISCOVER',
                  }),
                ),
                dhcp_inform: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP INFORM',
                  }),
                ),
                dhcp_nak: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP NAK',
                  }),
                ),
                dhcp_offer: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP OFFER',
                  }),
                ),
                dhcp_release: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP RELEASE',
                  }),
                ),
                dhcp_request: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP REQUEST',
                  }),
                ),
                noanswer: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP requests without answer (rapid commit)',
                  }),
                ),
                leases_allocated_4: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of allocated IPv4 leases',
                  }),
                ),
                leases_pruned_4: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of pruned IPv4 leases',
                  }),
                ),
                leases_allocated_6: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of allocated IPv6 leases',
                  }),
                ),
                leases_pruned_6: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of pruned IPv6 leases',
                  }),
                ),
                tcp_connections: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of dedicated TCP workers',
                  }),
                ),
                dhcp_leasequery: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP lease queries',
                  }),
                ),
                dhcp_lease_unassigned: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP lease unassigned',
                  }),
                ),
                dhcp_lease_actve: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP lease active',
                  }),
                ),
                dhcp_lease_unknown: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of DHCP lease unknown',
                  }),
                ),
                dnssec_max_crypto_use: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'DNSSEC per-query crypto work HWM',
                  }),
                ),
                dnssec_max_sig_fail: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'DNSSEC per-RRSet signature fails HWM',
                  }),
                ),
                dnssec_max_work: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'DNSSEC per-query subqueries HWM',
                  }),
                ),
              },
              { description: 'Metrics from the embedded dnsmasq resolver' },
            ),
          ),
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_ftlinfoResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_hostinfoResponse200: t.Intersect([
    t.Object({
      host: t.Optional(
        t.Object({
          uname: t.Optional(
            t.Object({
              domainname: t.Optional(t.String({ example: '(none)' })),
              machine: t.Optional(t.String({ example: 'x86_64' })),
              nodename: t.Optional(t.String({ example: 'raspberrypi' })),
              release: t.Optional(t.String({ example: '5.15.0-52-generic' })),
              sysname: t.Optional(t.String({ example: 'Linux' })),
              version: t.Optional(
                t.String({ example: '#58-Ubuntu SMP Thu Oct 13 08:03:55 UTC 2022' }),
              ),
            }),
          ),
          model: t.Optional(
            t.Union([
              t.String({
                example: 'Raspberry Pi Model 4B',
                description: 'Device model (if available, `null` otherwise)',
              }),
              t.Null(),
            ]),
          ),
          dmi: t.Optional(
            t.Object({
              bios: t.Optional(
                t.Object({
                  vendor: t.Optional(
                    t.Union([
                      t.String({
                        example: 'American Megatrends Inc.',
                        description: 'BIOS vendor (if available, `null` otherwise)',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
              board: t.Optional(
                t.Object({
                  name: t.Optional(
                    t.Union([
                      t.String({
                        example: 'Raspberry Pi 4 Model B Rev 1.4',
                        description: 'Board name (if available, `null` otherwise)',
                      }),
                      t.Null(),
                    ]),
                  ),
                  vendor: t.Optional(
                    t.Union([
                      t.String({
                        example: 'Raspberry Pi Foundation',
                        description: 'Board vendor (if available, `null` otherwise)',
                      }),
                      t.Null(),
                    ]),
                  ),
                  version: t.Optional(
                    t.Union([
                      t.String({
                        example: '0x14',
                        description: 'Board version (if available, `null` otherwise)',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
              product: t.Optional(
                t.Object({
                  name: t.Optional(
                    t.Union([
                      t.String({
                        example: 'Raspberry Pi 4 Model B Rev 1.4',
                        description: 'Product name (if available, `null` otherwise)',
                      }),
                      t.Null(),
                    ]),
                  ),
                  version: t.Optional(
                    t.Union([
                      t.String({
                        example: '0x14',
                        description: 'Product version (if available, `null` otherwise)',
                      }),
                      t.Null(),
                    ]),
                  ),
                  family: t.Optional(
                    t.Union([
                      t.String({
                        example: 'Raspberry Pi 4 Model B Rev 1.4',
                        description: 'Product family (if available, `null` otherwise)',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
              sys: t.Optional(
                t.Object({
                  vendor: t.Optional(
                    t.Union([
                      t.String({
                        example: 'Raspberry Pi Foundation',
                        description: 'System vendor (if available, `null` otherwise)',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_hostinfoResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_sensorsResponse200: t.Intersect([
    t.Object({
      sensors: t.Optional(
        t.Object({
          list: t.Optional(
            t.Array(
              t.Object({
                name: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Description of temperature sensor (if available, `null` otherwise)',
                    }),
                    t.Null(),
                  ]),
                ),
                path: t.Optional(t.String({ description: 'Short path of temperature sensor' })),
                source: t.Optional(t.String({ description: 'Path-like device description' })),
                temps: t.Optional(
                  t.Array(
                    t.Object({
                      name: t.Optional(
                        t.Union([
                          t.String({
                            description:
                              'Description of temperature sensor (if available, `null` otherwise)',
                          }),
                          t.Null(),
                        ]),
                      ),
                      value: t.Optional(t.Number({ description: 'Sensor value' })),
                      max: t.Optional(
                        t.Union([
                          t.Number({
                            description: 'Maximum sensor value (if available, `null` otherwise)',
                          }),
                          t.Null(),
                        ]),
                      ),
                      crit: t.Optional(
                        t.Union([
                          t.Number({
                            description: 'Critical sensor value (if available, `null` otherwise)',
                          }),
                          t.Null(),
                        ]),
                      ),
                      sensor: t.Optional(
                        t.String({ description: 'Short path of temperature sensor' }),
                      ),
                    }),
                  ),
                ),
              }),
              {
                example: [
                  {
                    name: 'amdgpu',
                    path: 'hwmon1',
                    source: 'devices/pci0000:00/0000:00:08.1/0000:05:00.0',
                    temps: [{ name: 'edge', value: 40, max: null, crit: null, sensor: 'temp1' }],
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
                      { name: 'CPUTIN', value: 40, max: null, crit: null, sensor: 'temp2' },
                    ],
                  },
                  {
                    name: 'k10temp',
                    path: 'hwmon3',
                    source: 'devices/pci0000:00/0000:00:18.3',
                    temps: [
                      { name: 'Tdie', value: 58.875, max: 70, crit: null, sensor: 'temp1' },
                      { name: 'Tctl', value: 58.875, max: null, crit: null, sensor: 'temp2' },
                    ],
                  },
                  {
                    name: 'coretemp',
                    path: 'hwmon4',
                    source: 'devices/platform/coretemp.0',
                    temps: [
                      { name: 'Package id 0', value: 48, max: 100, crit: 100, sensor: 'temp1' },
                      { name: 'Core 0', value: 48, max: 100, crit: 100, sensor: 'temp2' },
                      { name: 'Core 1', value: 47, max: 100, crit: 100, sensor: 'temp3' },
                    ],
                  },
                ],
                description: 'Sensor information (temperature)',
              },
            ),
          ),
          cpu_temp: t.Optional(
            t.Union([
              t.Number({
                example: 48,
                description:
                  'CPU temperature (best guess, may be *null* if no sensor can be reliably identified, please report if you encounter this)',
              }),
              t.Null(),
            ]),
          ),
          hot_limit: t.Optional(
            t.Number({
              example: 60,
              description:
                "Limit defined in FTL's config beyond which the CPU should be considered hot",
            }),
          ),
          unit: t.Optional(t.String({ example: 'C', description: 'Sensor value unit' })),
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_sensorsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_versionResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_messagesResponse200: t.Intersect([
    t.Object({
      messages: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(
              t.Integer({ maximum: 9007199254740991, example: 3, description: 'ID of message' }),
            ),
            timestamp: t.Optional(
              t.Number({ example: 123456789.123, description: 'Unix timestamp of message' }),
            ),
            type: t.Optional(t.String({ example: 'SUBNET', description: 'Message type' })),
            plain: t.Optional(
              t.String({
                example: 'Rate-limiting 192.168.2.42 for at least 5 seconds',
                description: 'Plain message',
              }),
            ),
            html: t.Optional(
              t.String({
                example:
                  'Client <code>192.168.2.42</code> has been rate-limited for at least 5 seconds (current limit: 1000 queries per 60 seconds)',
                description: 'HTML-formatted message',
              }),
            ),
          }),
        ),
      ),
    }),
    t.Unknown(),
  ]),
  delete_messageParams: t.Object({ message_id: t.Integer({ maximum: 9007199254740991 }) }),
  delete_messageResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_messageResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_messageResponse404: t.Unknown(),
  get_messages_countResponse200: t.Intersect([
    t.Object({
      count: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 42, description: 'Number of items' }),
      ),
    }),
    t.Unknown(),
  ]),
  get_metricsinfoResponse200: t.Intersect([
    t.Object({
      metrics: t.Optional(
        t.Object({
          dns: t.Optional(
            t.Object(
              {
                cache: t.Optional(
                  t.Object(
                    {
                      size: t.Optional(
                        t.Integer({ maximum: 9007199254740991, description: 'Cache size' }),
                      ),
                      inserted: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of inserted entries',
                        }),
                      ),
                      evicted: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of evicted entries',
                        }),
                      ),
                      expired: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of expired entries',
                        }),
                      ),
                      immortal: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of immortal entries',
                        }),
                      ),
                      content: t.Optional(
                        t.Array(
                          t.Object({
                            type: t.Optional(
                              t.Integer({
                                maximum: 9007199254740991,
                                description: 'RR type of cache entry',
                              }),
                            ),
                            name: t.Optional(t.String({ description: 'RR name of cache entry' })),
                            count: t.Optional(
                              t.Object(
                                {
                                  valid: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description: 'Number of valid cache entries',
                                    }),
                                  ),
                                  stale: t.Optional(
                                    t.Integer({
                                      maximum: 9007199254740991,
                                      description: 'Number of stale cache entries',
                                    }),
                                  ),
                                },
                                { description: 'Number of cache entries for this RR type' },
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
                replies: t.Optional(
                  t.Object({
                    forwarded: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of forwarded queries',
                      }),
                    ),
                    unanswered: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of unanswered queries',
                      }),
                    ),
                    local: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of queries answered from local cache',
                      }),
                    ),
                    optimized: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of queries answered from local cache (stale entries)',
                      }),
                    ),
                    auth: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Number of queries for authoritative zones',
                      }),
                    ),
                    sum: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Total number of queries',
                      }),
                    ),
                  }),
                ),
              },
              { description: 'DNS metrics' },
            ),
          ),
          dhcp: t.Optional(
            t.Object(
              {
                ack: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of DHCP ACKs' }),
                ),
                nak: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of DHCP NAKs' }),
                ),
                decline: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of DHCP declines' }),
                ),
                offer: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of DHCP offers' }),
                ),
                discover: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of DHCP discovers' }),
                ),
                inform: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of DHCP informs' }),
                ),
                request: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of DHCP requests' }),
                ),
                release: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of DHCP releases' }),
                ),
                noanswer: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'Number of DHCP requests without answer',
                  }),
                ),
                bootp: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of BOOTP requests' }),
                ),
                pxe: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'Number of PXE requests' }),
                ),
                leases: t.Optional(
                  t.Object(
                    {
                      allocated_4: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of allocated IPv4 leases',
                        }),
                      ),
                      pruned_4: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of pruned IPv4 leases',
                        }),
                      ),
                      allocated_6: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Number of allocated IPv6 leases',
                        }),
                      ),
                      pruned_6: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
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
    t.Unknown(),
  ]),
  get_metricsinfoResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_logininfoResponse200: t.Intersect([
    t.Object({
      https_port: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'HTTPS port of the Pi-hole webserver (0 if disabled)',
        }),
      ),
      dns: t.Optional(
        t.Boolean({
          description: 'Whether the DNS server is up and running. False only in failed state',
        }),
      ),
    }),
    t.Unknown(),
  ]),
} as const

export type InfoModel = { [k in keyof typeof InfoModel]: UnwrapSchema<(typeof InfoModel)[k]> }
