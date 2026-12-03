import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.intersect([
                  v.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
    validator(
      'query',
      v.object({
        detailed: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [false] }),
        ),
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
                v.intersect([
                  v.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
    validator(
      'query',
      v.object({
        restart: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    validator(
      'json',
      v.intersect([
        v.partial(
          v.object({
            config: v.partial(
              v.object({
                dns: v.partial(
                  v.object({
                    upstreams: v.array(v.string()),
                    CNAMEdeepInspect: v.boolean(),
                    blockESNI: v.boolean(),
                    EDNS0ECS: v.boolean(),
                    ignoreLocalhost: v.boolean(),
                    showDNSSEC: v.boolean(),
                    analyzeOnlyAandAAAA: v.boolean(),
                    piholePTR: v.string(),
                    replyWhenBusy: v.string(),
                    blockTTL: v.pipe(v.number(), v.integer()),
                    hosts: v.array(v.string()),
                    domainNeeded: v.boolean(),
                    expandHosts: v.boolean(),
                    domain: v.partial(v.object({ name: v.string(), local: v.boolean() })),
                    bogusPriv: v.boolean(),
                    dnssec: v.boolean(),
                    interface: v.string(),
                    hostRecord: v.string(),
                    listeningMode: v.string(),
                    queryLogging: v.boolean(),
                    cnameRecords: v.array(v.string()),
                    port: v.pipe(v.number(), v.integer()),
                    localise: v.boolean(),
                    cache: v.partial(
                      v.object({
                        size: v.pipe(v.number(), v.integer()),
                        optimizer: v.pipe(v.number(), v.integer()),
                        upstreamBlockedTTL: v.pipe(v.number(), v.integer()),
                        rrtype: v.string(),
                      }),
                    ),
                    revServers: v.array(v.string()),
                    blocking: v.partial(
                      v.object({ active: v.boolean(), mode: v.string(), edns: v.string() }),
                    ),
                    specialDomains: v.partial(
                      v.object({
                        mozillaCanary: v.boolean(),
                        iCloudPrivateRelay: v.boolean(),
                        designatedResolver: v.boolean(),
                      }),
                    ),
                    reply: v.partial(
                      v.object({
                        host: v.partial(
                          v.object({
                            force4: v.boolean(),
                            force6: v.boolean(),
                            IPv4: v.string(),
                            IPv6: v.string(),
                          }),
                        ),
                        blocking: v.partial(
                          v.object({
                            force4: v.boolean(),
                            force6: v.boolean(),
                            IPv4: v.string(),
                            IPv6: v.string(),
                          }),
                        ),
                      }),
                    ),
                    rateLimit: v.partial(
                      v.object({
                        count: v.pipe(v.number(), v.integer()),
                        interval: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
                dhcp: v.partial(
                  v.object({
                    active: v.boolean(),
                    start: v.string(),
                    end: v.string(),
                    router: v.string(),
                    netmask: v.string(),
                    leaseTime: v.string(),
                    ipv6: v.boolean(),
                    rapidCommit: v.boolean(),
                    multiDNS: v.boolean(),
                    logging: v.boolean(),
                    ignoreUnknownClients: v.boolean(),
                    hosts: v.array(v.string()),
                  }),
                ),
                ntp: v.partial(
                  v.object({
                    ipv4: v.partial(v.object({ active: v.boolean(), address: v.string() })),
                    ipv6: v.partial(v.object({ active: v.boolean(), address: v.string() })),
                    sync: v.partial(
                      v.object({
                        active: v.boolean(),
                        server: v.string(),
                        interval: v.pipe(v.number(), v.integer()),
                        count: v.pipe(v.number(), v.integer()),
                        rtc: v.partial(
                          v.object({ set: v.boolean(), device: v.string(), utc: v.boolean() }),
                        ),
                      }),
                    ),
                  }),
                ),
                resolver: v.partial(
                  v.object({
                    resolveIPv4: v.boolean(),
                    resolveIPv6: v.boolean(),
                    macNames: v.boolean(),
                    networkNames: v.boolean(),
                    refreshNames: v.string(),
                  }),
                ),
                database: v.partial(
                  v.object({
                    DBimport: v.boolean(),
                    maxDBdays: v.pipe(v.number(), v.integer()),
                    DBinterval: v.pipe(v.number(), v.integer()),
                    useWAL: v.boolean(),
                    forceDisk: v.boolean(),
                    network: v.partial(
                      v.object({
                        parseARPcache: v.boolean(),
                        expire: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
                webserver: v.partial(
                  v.object({
                    domain: v.string(),
                    acl: v.string(),
                    port: v.string(),
                    threads: v.pipe(v.number(), v.integer()),
                    headers: v.array(v.string()),
                    serve_all: v.boolean(),
                    advancedOpts: v.array(v.string()),
                    session: v.partial(
                      v.object({ timeout: v.pipe(v.number(), v.integer()), restore: v.boolean() }),
                    ),
                    tls: v.partial(
                      v.object({ cert: v.string(), validity: v.pipe(v.number(), v.integer()) }),
                    ),
                    paths: v.partial(
                      v.object({ webroot: v.string(), webhome: v.string(), prefix: v.string() }),
                    ),
                    interface: v.partial(v.object({ boxed: v.boolean(), theme: v.string() })),
                    api: v.partial(
                      v.object({
                        max_sessions: v.pipe(v.number(), v.integer()),
                        prettyJSON: v.boolean(),
                        password: v.pipe(
                          v.string(),
                          v.description(
                            '*Note:* Special write-only property used to change the password via the API.\n',
                          ),
                        ),
                        pwhash: v.string(),
                        totp_secret: v.string(),
                        app_pwhash: v.string(),
                        app_sudo: v.boolean(),
                        cli_pw: v.boolean(),
                        excludeClients: v.array(v.string()),
                        excludeDomains: v.array(v.string()),
                        maxHistory: v.pipe(v.number(), v.integer()),
                        maxClients: v.pipe(v.number(), v.integer()),
                        client_history_global_max: v.boolean(),
                        allow_destructive: v.boolean(),
                        temp: v.partial(v.object({ limit: v.number(), unit: v.string() })),
                      }),
                    ),
                  }),
                ),
                files: v.partial(
                  v.object({
                    pid: v.string(),
                    database: v.string(),
                    tmp_db: v.string(),
                    gravity: v.string(),
                    gravity_tmp: v.string(),
                    macvendor: v.string(),
                    pcap: v.string(),
                    log: v.partial(
                      v.object({ ftl: v.string(), dnsmasq: v.string(), webserver: v.string() }),
                    ),
                  }),
                ),
                misc: v.partial(
                  v.object({
                    nice: v.pipe(v.number(), v.integer()),
                    delay_startup: v.pipe(v.number(), v.integer()),
                    addr2line: v.boolean(),
                    etc_dnsmasq_d: v.boolean(),
                    privacylevel: v.pipe(v.number(), v.integer()),
                    dnsmasq_lines: v.array(v.string()),
                    extraLogging: v.boolean(),
                    readOnly: v.boolean(),
                    normalizeCPU: v.boolean(),
                    hide_dnsmasq_warn: v.boolean(),
                    hide_connection_error: v.boolean(),
                    check: v.partial(
                      v.object({
                        load: v.boolean(),
                        shmem: v.pipe(v.number(), v.integer()),
                        disk: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
                debug: v.partial(
                  v.object({
                    database: v.boolean(),
                    networking: v.boolean(),
                    locks: v.boolean(),
                    queries: v.boolean(),
                    flags: v.boolean(),
                    shmem: v.boolean(),
                    gc: v.boolean(),
                    arp: v.boolean(),
                    regex: v.boolean(),
                    api: v.boolean(),
                    tls: v.boolean(),
                    overtime: v.boolean(),
                    status: v.boolean(),
                    caps: v.boolean(),
                    dnssec: v.boolean(),
                    vectors: v.boolean(),
                    resolver: v.boolean(),
                    edns0: v.boolean(),
                    clients: v.boolean(),
                    aliasclients: v.boolean(),
                    events: v.boolean(),
                    helper: v.boolean(),
                    config: v.boolean(),
                    inotify: v.boolean(),
                    webserver: v.boolean(),
                    extra: v.boolean(),
                    reserved: v.boolean(),
                    ntp: v.boolean(),
                    netlink: v.boolean(),
                    timing: v.boolean(),
                    performance: v.boolean(),
                    all: v.boolean(),
                  }),
                ),
              }),
            ),
          }),
        ),
        Paths1authDeleteResponses404ContentApplication1jsonSchema,
      ]),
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
                v.intersect([
                  v.partial(
                    v.object({
                      config: v.partial(
                        v.object({
                          read_only: v.array(
                            v.partial(
                              v.object({
                                key: v.pipe(
                                  v.string(),
                                  v.description('The name of the read-only property'),
                                ),
                                reason: v.pipe(
                                  v.string(),
                                  v.description(
                                    'The reason why this property is read-only (machine-readable)',
                                  ),
                                ),
                                description: v.pipe(
                                  v.string(),
                                  v.description(
                                    'A human-readable description of the read-only reason',
                                  ),
                                ),
                              }),
                            ),
                          ),
                        }),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
    validator('param', v.object({ element: v.string() })),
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
                v.intersect([
                  v.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
    validator('param', v.object({ value: v.string() })),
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
                v.intersect([
                  v.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
