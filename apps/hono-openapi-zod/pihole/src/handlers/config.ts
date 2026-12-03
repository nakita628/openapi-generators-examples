import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const configHandler = new Hono()
  .get(
    '/config',
    describeRoute({
      summary: 'Get current configuration of your Pi-hole',
      tags: ['Pi-hole configuration'],
      operationId: 'get_config',
      description: 'This API hook returns infos about the config of your Pi-hole.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                config: {
                  $ref: '#/paths/~1config/patch/requestBody/content/application~1json/examples/config',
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
    validator(
      'query',
      z.object({
        detailed: z
          .stringbool()
          .default(false)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/config',
    describeRoute({
      summary: 'Change configuration of your Pi-hole',
      tags: ['Pi-hole configuration'],
      operationId: 'patch_config',
      description:
        'This API hook allows to modify the config of your Pi-hole. This endpoint supports changing multiple properties at once when you specify several in the payload. See examples below.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                config: {
                  $ref: '#/paths/~1config/patch/requestBody/content/application~1json/examples/config',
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
    validator(
      'query',
      z.object({
        restart: z
          .stringbool()
          .default(true)
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z.intersection(
        z.object({
          config: z
            .object({
              dns: z
                .object({
                  upstreams: z.array(z.string()).exactOptional(),
                  CNAMEdeepInspect: z.boolean().exactOptional(),
                  blockESNI: z.boolean().exactOptional(),
                  EDNS0ECS: z.boolean().exactOptional(),
                  ignoreLocalhost: z.boolean().exactOptional(),
                  showDNSSEC: z.boolean().exactOptional(),
                  analyzeOnlyAandAAAA: z.boolean().exactOptional(),
                  piholePTR: z.string().exactOptional(),
                  replyWhenBusy: z.string().exactOptional(),
                  blockTTL: z.int().exactOptional(),
                  hosts: z.array(z.string()).exactOptional(),
                  domainNeeded: z.boolean().exactOptional(),
                  expandHosts: z.boolean().exactOptional(),
                  domain: z
                    .object({
                      name: z.string().exactOptional(),
                      local: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                  bogusPriv: z.boolean().exactOptional(),
                  dnssec: z.boolean().exactOptional(),
                  interface: z.string().exactOptional(),
                  hostRecord: z.string().exactOptional(),
                  listeningMode: z.string().exactOptional(),
                  queryLogging: z.boolean().exactOptional(),
                  cnameRecords: z.array(z.string()).exactOptional(),
                  port: z.int().exactOptional(),
                  localise: z.boolean().exactOptional(),
                  cache: z
                    .object({
                      size: z.int().exactOptional(),
                      optimizer: z.int().exactOptional(),
                      upstreamBlockedTTL: z.int().exactOptional(),
                      rrtype: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  revServers: z.array(z.string()).exactOptional(),
                  blocking: z
                    .object({
                      active: z.boolean().exactOptional(),
                      mode: z.string().exactOptional(),
                      edns: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  specialDomains: z
                    .object({
                      mozillaCanary: z.boolean().exactOptional(),
                      iCloudPrivateRelay: z.boolean().exactOptional(),
                      designatedResolver: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                  reply: z
                    .object({
                      host: z
                        .object({
                          force4: z.boolean().exactOptional(),
                          force6: z.boolean().exactOptional(),
                          IPv4: z.string().exactOptional(),
                          IPv6: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      blocking: z
                        .object({
                          force4: z.boolean().exactOptional(),
                          force6: z.boolean().exactOptional(),
                          IPv4: z.string().exactOptional(),
                          IPv6: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  rateLimit: z
                    .object({ count: z.int().exactOptional(), interval: z.int().exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
              dhcp: z
                .object({
                  active: z.boolean().exactOptional(),
                  start: z.string().exactOptional(),
                  end: z.string().exactOptional(),
                  router: z.string().exactOptional(),
                  netmask: z.string().exactOptional(),
                  leaseTime: z.string().exactOptional(),
                  ipv6: z.boolean().exactOptional(),
                  rapidCommit: z.boolean().exactOptional(),
                  multiDNS: z.boolean().exactOptional(),
                  logging: z.boolean().exactOptional(),
                  ignoreUnknownClients: z.boolean().exactOptional(),
                  hosts: z.array(z.string()).exactOptional(),
                })
                .exactOptional(),
              ntp: z
                .object({
                  ipv4: z
                    .object({
                      active: z.boolean().exactOptional(),
                      address: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      active: z.boolean().exactOptional(),
                      address: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  sync: z
                    .object({
                      active: z.boolean().exactOptional(),
                      server: z.string().exactOptional(),
                      interval: z.int().exactOptional(),
                      count: z.int().exactOptional(),
                      rtc: z
                        .object({
                          set: z.boolean().exactOptional(),
                          device: z.string().exactOptional(),
                          utc: z.boolean().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              resolver: z
                .object({
                  resolveIPv4: z.boolean().exactOptional(),
                  resolveIPv6: z.boolean().exactOptional(),
                  macNames: z.boolean().exactOptional(),
                  networkNames: z.boolean().exactOptional(),
                  refreshNames: z.string().exactOptional(),
                })
                .exactOptional(),
              database: z
                .object({
                  DBimport: z.boolean().exactOptional(),
                  maxDBdays: z.int().exactOptional(),
                  DBinterval: z.int().exactOptional(),
                  useWAL: z.boolean().exactOptional(),
                  forceDisk: z.boolean().exactOptional(),
                  network: z
                    .object({
                      parseARPcache: z.boolean().exactOptional(),
                      expire: z.int().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              webserver: z
                .object({
                  domain: z.string().exactOptional(),
                  acl: z.string().exactOptional(),
                  port: z.string().exactOptional(),
                  threads: z.int().exactOptional(),
                  headers: z.array(z.string()).exactOptional(),
                  serve_all: z.boolean().exactOptional(),
                  advancedOpts: z.array(z.string()).exactOptional(),
                  session: z
                    .object({
                      timeout: z.int().exactOptional(),
                      restore: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                  tls: z
                    .object({ cert: z.string().exactOptional(), validity: z.int().exactOptional() })
                    .exactOptional(),
                  paths: z
                    .object({
                      webroot: z.string().exactOptional(),
                      webhome: z.string().exactOptional(),
                      prefix: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  interface: z
                    .object({
                      boxed: z.boolean().exactOptional(),
                      theme: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  api: z
                    .object({
                      max_sessions: z.int().exactOptional(),
                      prettyJSON: z.boolean().exactOptional(),
                      password: z
                        .string()
                        .meta({
                          description:
                            '*Note:* Special write-only property used to change the password via the API.\n',
                        })
                        .exactOptional(),
                      pwhash: z.string().exactOptional(),
                      totp_secret: z.string().exactOptional(),
                      app_pwhash: z.string().exactOptional(),
                      app_sudo: z.boolean().exactOptional(),
                      cli_pw: z.boolean().exactOptional(),
                      excludeClients: z.array(z.string()).exactOptional(),
                      excludeDomains: z.array(z.string()).exactOptional(),
                      maxHistory: z.int().exactOptional(),
                      maxClients: z.int().exactOptional(),
                      client_history_global_max: z.boolean().exactOptional(),
                      allow_destructive: z.boolean().exactOptional(),
                      temp: z
                        .object({
                          limit: z.number().exactOptional(),
                          unit: z.string().exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              files: z
                .object({
                  pid: z.string().exactOptional(),
                  database: z.string().exactOptional(),
                  tmp_db: z.string().exactOptional(),
                  gravity: z.string().exactOptional(),
                  gravity_tmp: z.string().exactOptional(),
                  macvendor: z.string().exactOptional(),
                  pcap: z.string().exactOptional(),
                  log: z
                    .object({
                      ftl: z.string().exactOptional(),
                      dnsmasq: z.string().exactOptional(),
                      webserver: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              misc: z
                .object({
                  nice: z.int().exactOptional(),
                  delay_startup: z.int().exactOptional(),
                  addr2line: z.boolean().exactOptional(),
                  etc_dnsmasq_d: z.boolean().exactOptional(),
                  privacylevel: z.int().exactOptional(),
                  dnsmasq_lines: z.array(z.string()).exactOptional(),
                  extraLogging: z.boolean().exactOptional(),
                  readOnly: z.boolean().exactOptional(),
                  normalizeCPU: z.boolean().exactOptional(),
                  hide_dnsmasq_warn: z.boolean().exactOptional(),
                  hide_connection_error: z.boolean().exactOptional(),
                  check: z
                    .object({
                      load: z.boolean().exactOptional(),
                      shmem: z.int().exactOptional(),
                      disk: z.int().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              debug: z
                .object({
                  database: z.boolean().exactOptional(),
                  networking: z.boolean().exactOptional(),
                  locks: z.boolean().exactOptional(),
                  queries: z.boolean().exactOptional(),
                  flags: z.boolean().exactOptional(),
                  shmem: z.boolean().exactOptional(),
                  gc: z.boolean().exactOptional(),
                  arp: z.boolean().exactOptional(),
                  regex: z.boolean().exactOptional(),
                  api: z.boolean().exactOptional(),
                  tls: z.boolean().exactOptional(),
                  overtime: z.boolean().exactOptional(),
                  status: z.boolean().exactOptional(),
                  caps: z.boolean().exactOptional(),
                  dnssec: z.boolean().exactOptional(),
                  vectors: z.boolean().exactOptional(),
                  resolver: z.boolean().exactOptional(),
                  edns0: z.boolean().exactOptional(),
                  clients: z.boolean().exactOptional(),
                  aliasclients: z.boolean().exactOptional(),
                  events: z.boolean().exactOptional(),
                  helper: z.boolean().exactOptional(),
                  config: z.boolean().exactOptional(),
                  inotify: z.boolean().exactOptional(),
                  webserver: z.boolean().exactOptional(),
                  extra: z.boolean().exactOptional(),
                  reserved: z.boolean().exactOptional(),
                  ntp: z.boolean().exactOptional(),
                  netlink: z.boolean().exactOptional(),
                  timing: z.boolean().exactOptional(),
                  performance: z.boolean().exactOptional(),
                  all: z.boolean().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/_properties',
    describeRoute({
      summary: 'Get special properties of your Pi-hole configuration',
      tags: ['Pi-hole configuration'],
      operationId: 'get_config_props',
      description:
        'This API hook returns a list of special properties in your Pi-hole configuration.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    config: z
                      .object({
                        read_only: z
                          .array(
                            z.object({
                              key: z
                                .string()
                                .meta({ description: 'The name of the read-only property' })
                                .exactOptional(),
                              reason: z
                                .string()
                                .meta({
                                  description:
                                    'The reason why this property is read-only (machine-readable)',
                                })
                                .exactOptional(),
                              description: z
                                .string()
                                .meta({
                                  description:
                                    'A human-readable description of the read-only reason',
                                })
                                .exactOptional(),
                            }),
                          )
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                props: {
                  summary: 'All read-only properties',
                  value: {
                    config: {
                      read_only: [
                        {
                          key: 'misc.readOnly',
                          reason: 'read_only',
                          description: 'Variable can only be set in pihole.toml, not via API',
                        },
                        {
                          key: 'webserver.api.pwhash',
                          reason: 'env_var',
                          description: 'Set via environment variable',
                        },
                      ],
                    },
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
    '/config/:element',
    describeRoute({
      summary: 'Get specific part of current configuration of your Pi-hole',
      tags: ['Pi-hole configuration'],
      operationId: 'get_config_elem',
      description:
        "This API hook returns infos about the requested subset of your Pi-hole's configuration.\nThe response will be a filtered JSON object and a subset of the full `GET /config` response.\n",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
              examples: {
                config: {
                  $ref: '#/paths/~1config/patch/requestBody/content/application~1json/examples/config',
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
    validator('param', z.object({ element: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/config/:element/:value',
    describeRoute({
      summary: 'Add config array item',
      tags: ['Pi-hole configuration'],
      operationId: 'add_array_item',
      description: '*Note:* There will be no content on success.\n',
      responses: {
        '201': { description: 'Item created' },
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
                invalid_path_depth: {
                  summary: 'Invalid path',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'Invalid path depth',
                      hint: 'Use, e.g., DELETE /config/dns/upstreams/127.0.0.1 to remove "127.0.0.1" from config.dns.upstreams',
                    },
                    took: 0.003,
                  },
                },
                item_already_present: {
                  summary: 'Item to be added exists already',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'Item already present',
                      hint: 'Uniqueness of items is enforced',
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
    validator('param', z.object({ value: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/config/:element/:value',
    describeRoute({
      summary: 'Delete config array item',
      tags: ['Pi-hole configuration'],
      operationId: 'delete_array_item',
      description: '*Note:* There will be no content on success.\n',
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
                invalid_path_depth: {
                  $ref: '#/paths/~1config~1{element}~1{value}/put/responses/400/content/application~1json/examples/invalid_path_depth',
                },
                item_already_present: {
                  $ref: '#/paths/~1config~1{element}~1{value}/put/responses/400/content/application~1json/examples/item_already_present',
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
          description: 'Item not found',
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
    (c) => { throw new Error('Not implemented') },
  )
