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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          detailed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          restart: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({
            config: Type.Optional(
              Type.Object({
                dns: Type.Optional(
                  Type.Object({
                    upstreams: Type.Optional(Type.Array(Type.String())),
                    CNAMEdeepInspect: Type.Optional(Type.Boolean()),
                    blockESNI: Type.Optional(Type.Boolean()),
                    EDNS0ECS: Type.Optional(Type.Boolean()),
                    ignoreLocalhost: Type.Optional(Type.Boolean()),
                    showDNSSEC: Type.Optional(Type.Boolean()),
                    analyzeOnlyAandAAAA: Type.Optional(Type.Boolean()),
                    piholePTR: Type.Optional(Type.String()),
                    replyWhenBusy: Type.Optional(Type.String()),
                    blockTTL: Type.Optional(Type.Integer()),
                    hosts: Type.Optional(Type.Array(Type.String())),
                    domainNeeded: Type.Optional(Type.Boolean()),
                    expandHosts: Type.Optional(Type.Boolean()),
                    domain: Type.Optional(
                      Type.Object({
                        name: Type.Optional(Type.String()),
                        local: Type.Optional(Type.Boolean()),
                      }),
                    ),
                    bogusPriv: Type.Optional(Type.Boolean()),
                    dnssec: Type.Optional(Type.Boolean()),
                    interface: Type.Optional(Type.String()),
                    hostRecord: Type.Optional(Type.String()),
                    listeningMode: Type.Optional(Type.String()),
                    queryLogging: Type.Optional(Type.Boolean()),
                    cnameRecords: Type.Optional(Type.Array(Type.String())),
                    port: Type.Optional(Type.Integer()),
                    localise: Type.Optional(Type.Boolean()),
                    cache: Type.Optional(
                      Type.Object({
                        size: Type.Optional(Type.Integer()),
                        optimizer: Type.Optional(Type.Integer()),
                        upstreamBlockedTTL: Type.Optional(Type.Integer()),
                        rrtype: Type.Optional(Type.String()),
                      }),
                    ),
                    revServers: Type.Optional(Type.Array(Type.String())),
                    blocking: Type.Optional(
                      Type.Object({
                        active: Type.Optional(Type.Boolean()),
                        mode: Type.Optional(Type.String()),
                        edns: Type.Optional(Type.String()),
                      }),
                    ),
                    specialDomains: Type.Optional(
                      Type.Object({
                        mozillaCanary: Type.Optional(Type.Boolean()),
                        iCloudPrivateRelay: Type.Optional(Type.Boolean()),
                        designatedResolver: Type.Optional(Type.Boolean()),
                      }),
                    ),
                    reply: Type.Optional(
                      Type.Object({
                        host: Type.Optional(
                          Type.Object({
                            force4: Type.Optional(Type.Boolean()),
                            force6: Type.Optional(Type.Boolean()),
                            IPv4: Type.Optional(Type.String()),
                            IPv6: Type.Optional(Type.String()),
                          }),
                        ),
                        blocking: Type.Optional(
                          Type.Object({
                            force4: Type.Optional(Type.Boolean()),
                            force6: Type.Optional(Type.Boolean()),
                            IPv4: Type.Optional(Type.String()),
                            IPv6: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                    rateLimit: Type.Optional(
                      Type.Object({
                        count: Type.Optional(Type.Integer()),
                        interval: Type.Optional(Type.Integer()),
                      }),
                    ),
                  }),
                ),
                dhcp: Type.Optional(
                  Type.Object({
                    active: Type.Optional(Type.Boolean()),
                    start: Type.Optional(Type.String()),
                    end: Type.Optional(Type.String()),
                    router: Type.Optional(Type.String()),
                    netmask: Type.Optional(Type.String()),
                    leaseTime: Type.Optional(Type.String()),
                    ipv6: Type.Optional(Type.Boolean()),
                    rapidCommit: Type.Optional(Type.Boolean()),
                    multiDNS: Type.Optional(Type.Boolean()),
                    logging: Type.Optional(Type.Boolean()),
                    ignoreUnknownClients: Type.Optional(Type.Boolean()),
                    hosts: Type.Optional(Type.Array(Type.String())),
                  }),
                ),
                ntp: Type.Optional(
                  Type.Object({
                    ipv4: Type.Optional(
                      Type.Object({
                        active: Type.Optional(Type.Boolean()),
                        address: Type.Optional(Type.String()),
                      }),
                    ),
                    ipv6: Type.Optional(
                      Type.Object({
                        active: Type.Optional(Type.Boolean()),
                        address: Type.Optional(Type.String()),
                      }),
                    ),
                    sync: Type.Optional(
                      Type.Object({
                        active: Type.Optional(Type.Boolean()),
                        server: Type.Optional(Type.String()),
                        interval: Type.Optional(Type.Integer()),
                        count: Type.Optional(Type.Integer()),
                        rtc: Type.Optional(
                          Type.Object({
                            set: Type.Optional(Type.Boolean()),
                            device: Type.Optional(Type.String()),
                            utc: Type.Optional(Type.Boolean()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                resolver: Type.Optional(
                  Type.Object({
                    resolveIPv4: Type.Optional(Type.Boolean()),
                    resolveIPv6: Type.Optional(Type.Boolean()),
                    macNames: Type.Optional(Type.Boolean()),
                    networkNames: Type.Optional(Type.Boolean()),
                    refreshNames: Type.Optional(Type.String()),
                  }),
                ),
                database: Type.Optional(
                  Type.Object({
                    DBimport: Type.Optional(Type.Boolean()),
                    maxDBdays: Type.Optional(Type.Integer()),
                    DBinterval: Type.Optional(Type.Integer()),
                    useWAL: Type.Optional(Type.Boolean()),
                    forceDisk: Type.Optional(Type.Boolean()),
                    network: Type.Optional(
                      Type.Object({
                        parseARPcache: Type.Optional(Type.Boolean()),
                        expire: Type.Optional(Type.Integer()),
                      }),
                    ),
                  }),
                ),
                webserver: Type.Optional(
                  Type.Object({
                    domain: Type.Optional(Type.String()),
                    acl: Type.Optional(Type.String()),
                    port: Type.Optional(Type.String()),
                    threads: Type.Optional(Type.Integer()),
                    headers: Type.Optional(Type.Array(Type.String())),
                    serve_all: Type.Optional(Type.Boolean()),
                    advancedOpts: Type.Optional(Type.Array(Type.String())),
                    session: Type.Optional(
                      Type.Object({
                        timeout: Type.Optional(Type.Integer()),
                        restore: Type.Optional(Type.Boolean()),
                      }),
                    ),
                    tls: Type.Optional(
                      Type.Object({
                        cert: Type.Optional(Type.String()),
                        validity: Type.Optional(Type.Integer()),
                      }),
                    ),
                    paths: Type.Optional(
                      Type.Object({
                        webroot: Type.Optional(Type.String()),
                        webhome: Type.Optional(Type.String()),
                        prefix: Type.Optional(Type.String()),
                      }),
                    ),
                    interface: Type.Optional(
                      Type.Object({
                        boxed: Type.Optional(Type.Boolean()),
                        theme: Type.Optional(Type.String()),
                      }),
                    ),
                    api: Type.Optional(
                      Type.Object({
                        max_sessions: Type.Optional(Type.Integer()),
                        prettyJSON: Type.Optional(Type.Boolean()),
                        password: Type.Optional(
                          Type.String({
                            description:
                              '*Note:* Special write-only property used to change the password via the API.\n',
                          }),
                        ),
                        pwhash: Type.Optional(Type.String()),
                        totp_secret: Type.Optional(Type.String()),
                        app_pwhash: Type.Optional(Type.String()),
                        app_sudo: Type.Optional(Type.Boolean()),
                        cli_pw: Type.Optional(Type.Boolean()),
                        excludeClients: Type.Optional(Type.Array(Type.String())),
                        excludeDomains: Type.Optional(Type.Array(Type.String())),
                        maxHistory: Type.Optional(Type.Integer()),
                        maxClients: Type.Optional(Type.Integer()),
                        client_history_global_max: Type.Optional(Type.Boolean()),
                        allow_destructive: Type.Optional(Type.Boolean()),
                        temp: Type.Optional(
                          Type.Object({
                            limit: Type.Optional(Type.Number()),
                            unit: Type.Optional(Type.String()),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                files: Type.Optional(
                  Type.Object({
                    pid: Type.Optional(Type.String()),
                    database: Type.Optional(Type.String()),
                    tmp_db: Type.Optional(Type.String()),
                    gravity: Type.Optional(Type.String()),
                    gravity_tmp: Type.Optional(Type.String()),
                    macvendor: Type.Optional(Type.String()),
                    pcap: Type.Optional(Type.String()),
                    log: Type.Optional(
                      Type.Object({
                        ftl: Type.Optional(Type.String()),
                        dnsmasq: Type.Optional(Type.String()),
                        webserver: Type.Optional(Type.String()),
                      }),
                    ),
                  }),
                ),
                misc: Type.Optional(
                  Type.Object({
                    nice: Type.Optional(Type.Integer()),
                    delay_startup: Type.Optional(Type.Integer()),
                    addr2line: Type.Optional(Type.Boolean()),
                    etc_dnsmasq_d: Type.Optional(Type.Boolean()),
                    privacylevel: Type.Optional(Type.Integer()),
                    dnsmasq_lines: Type.Optional(Type.Array(Type.String())),
                    extraLogging: Type.Optional(Type.Boolean()),
                    readOnly: Type.Optional(Type.Boolean()),
                    normalizeCPU: Type.Optional(Type.Boolean()),
                    hide_dnsmasq_warn: Type.Optional(Type.Boolean()),
                    hide_connection_error: Type.Optional(Type.Boolean()),
                    check: Type.Optional(
                      Type.Object({
                        load: Type.Optional(Type.Boolean()),
                        shmem: Type.Optional(Type.Integer()),
                        disk: Type.Optional(Type.Integer()),
                      }),
                    ),
                  }),
                ),
                debug: Type.Optional(
                  Type.Object({
                    database: Type.Optional(Type.Boolean()),
                    networking: Type.Optional(Type.Boolean()),
                    locks: Type.Optional(Type.Boolean()),
                    queries: Type.Optional(Type.Boolean()),
                    flags: Type.Optional(Type.Boolean()),
                    shmem: Type.Optional(Type.Boolean()),
                    gc: Type.Optional(Type.Boolean()),
                    arp: Type.Optional(Type.Boolean()),
                    regex: Type.Optional(Type.Boolean()),
                    api: Type.Optional(Type.Boolean()),
                    tls: Type.Optional(Type.Boolean()),
                    overtime: Type.Optional(Type.Boolean()),
                    status: Type.Optional(Type.Boolean()),
                    caps: Type.Optional(Type.Boolean()),
                    dnssec: Type.Optional(Type.Boolean()),
                    vectors: Type.Optional(Type.Boolean()),
                    resolver: Type.Optional(Type.Boolean()),
                    edns0: Type.Optional(Type.Boolean()),
                    clients: Type.Optional(Type.Boolean()),
                    aliasclients: Type.Optional(Type.Boolean()),
                    events: Type.Optional(Type.Boolean()),
                    helper: Type.Optional(Type.Boolean()),
                    config: Type.Optional(Type.Boolean()),
                    inotify: Type.Optional(Type.Boolean()),
                    webserver: Type.Optional(Type.Boolean()),
                    extra: Type.Optional(Type.Boolean()),
                    reserved: Type.Optional(Type.Boolean()),
                    ntp: Type.Optional(Type.Boolean()),
                    netlink: Type.Optional(Type.Boolean()),
                    timing: Type.Optional(Type.Boolean()),
                    performance: Type.Optional(Type.Boolean()),
                    all: Type.Optional(Type.Boolean()),
                  }),
                ),
              }),
            ),
          }),
          Paths1authDeleteResponses404ContentApplication1jsonSchema,
        ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      config: Type.Optional(
                        Type.Object({
                          read_only: Type.Optional(
                            Type.Array(
                              Type.Object({
                                key: Type.Optional(
                                  Type.String({
                                    description: 'The name of the read-only property',
                                  }),
                                ),
                                reason: Type.Optional(
                                  Type.String({
                                    description:
                                      'The reason why this property is read-only (machine-readable)',
                                  }),
                                ),
                                description: Type.Optional(
                                  Type.String({
                                    description:
                                      'A human-readable description of the read-only reason',
                                  }),
                                ),
                              }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ element: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    validator('param', toStandardSchemaV1(Type.Object({ value: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
