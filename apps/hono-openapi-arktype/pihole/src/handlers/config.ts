import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
      type({
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
                type(Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
      type({
        'restart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type(
        type({
          'config?': type({
            'dns?': type({
              'upstreams?': 'string[]',
              'CNAMEdeepInspect?': 'boolean',
              'blockESNI?': 'boolean',
              'EDNS0ECS?': 'boolean',
              'ignoreLocalhost?': 'boolean',
              'showDNSSEC?': 'boolean',
              'analyzeOnlyAandAAAA?': 'boolean',
              'piholePTR?': 'string',
              'replyWhenBusy?': 'string',
              'blockTTL?': 'number.integer',
              'hosts?': 'string[]',
              'domainNeeded?': 'boolean',
              'expandHosts?': 'boolean',
              'domain?': type({ 'name?': 'string', 'local?': 'boolean' }),
              'bogusPriv?': 'boolean',
              'dnssec?': 'boolean',
              'interface?': 'string',
              'hostRecord?': 'string',
              'listeningMode?': 'string',
              'queryLogging?': 'boolean',
              'cnameRecords?': 'string[]',
              'port?': 'number.integer',
              'localise?': 'boolean',
              'cache?': type({
                'size?': 'number.integer',
                'optimizer?': 'number.integer',
                'upstreamBlockedTTL?': 'number.integer',
                'rrtype?': 'string',
              }),
              'revServers?': 'string[]',
              'blocking?': type({ 'active?': 'boolean', 'mode?': 'string', 'edns?': 'string' }),
              'specialDomains?': type({
                'mozillaCanary?': 'boolean',
                'iCloudPrivateRelay?': 'boolean',
                'designatedResolver?': 'boolean',
              }),
              'reply?': type({
                'host?': type({
                  'force4?': 'boolean',
                  'force6?': 'boolean',
                  'IPv4?': 'string',
                  'IPv6?': 'string',
                }),
                'blocking?': type({
                  'force4?': 'boolean',
                  'force6?': 'boolean',
                  'IPv4?': 'string',
                  'IPv6?': 'string',
                }),
              }),
              'rateLimit?': type({ 'count?': 'number.integer', 'interval?': 'number.integer' }),
            }),
            'dhcp?': type({
              'active?': 'boolean',
              'start?': 'string',
              'end?': 'string',
              'router?': 'string',
              'netmask?': 'string',
              'leaseTime?': 'string',
              'ipv6?': 'boolean',
              'rapidCommit?': 'boolean',
              'multiDNS?': 'boolean',
              'logging?': 'boolean',
              'ignoreUnknownClients?': 'boolean',
              'hosts?': 'string[]',
            }),
            'ntp?': type({
              'ipv4?': type({ 'active?': 'boolean', 'address?': 'string' }),
              'ipv6?': type({ 'active?': 'boolean', 'address?': 'string' }),
              'sync?': type({
                'active?': 'boolean',
                'server?': 'string',
                'interval?': 'number.integer',
                'count?': 'number.integer',
                'rtc?': type({ 'set?': 'boolean', 'device?': 'string', 'utc?': 'boolean' }),
              }),
            }),
            'resolver?': type({
              'resolveIPv4?': 'boolean',
              'resolveIPv6?': 'boolean',
              'macNames?': 'boolean',
              'networkNames?': 'boolean',
              'refreshNames?': 'string',
            }),
            'database?': type({
              'DBimport?': 'boolean',
              'maxDBdays?': 'number.integer',
              'DBinterval?': 'number.integer',
              'useWAL?': 'boolean',
              'forceDisk?': 'boolean',
              'network?': type({ 'parseARPcache?': 'boolean', 'expire?': 'number.integer' }),
            }),
            'webserver?': type({
              'domain?': 'string',
              'acl?': 'string',
              'port?': 'string',
              'threads?': 'number.integer',
              'headers?': 'string[]',
              'serve_all?': 'boolean',
              'advancedOpts?': 'string[]',
              'session?': type({ 'timeout?': 'number.integer', 'restore?': 'boolean' }),
              'tls?': type({ 'cert?': 'string', 'validity?': 'number.integer' }),
              'paths?': type({ 'webroot?': 'string', 'webhome?': 'string', 'prefix?': 'string' }),
              'interface?': type({ 'boxed?': 'boolean', 'theme?': 'string' }),
              'api?': type({
                'max_sessions?': 'number.integer',
                'prettyJSON?': 'boolean',
                'password?': type('string').describe(
                  '*Note:* Special write-only property used to change the password via the API.\n',
                ),
                'pwhash?': 'string',
                'totp_secret?': 'string',
                'app_pwhash?': 'string',
                'app_sudo?': 'boolean',
                'cli_pw?': 'boolean',
                'excludeClients?': 'string[]',
                'excludeDomains?': 'string[]',
                'maxHistory?': 'number.integer',
                'maxClients?': 'number.integer',
                'client_history_global_max?': 'boolean',
                'allow_destructive?': 'boolean',
                'temp?': type({ 'limit?': 'number', 'unit?': 'string' }),
              }),
            }),
            'files?': type({
              'pid?': 'string',
              'database?': 'string',
              'tmp_db?': 'string',
              'gravity?': 'string',
              'gravity_tmp?': 'string',
              'macvendor?': 'string',
              'pcap?': 'string',
              'log?': type({ 'ftl?': 'string', 'dnsmasq?': 'string', 'webserver?': 'string' }),
            }),
            'misc?': type({
              'nice?': 'number.integer',
              'delay_startup?': 'number.integer',
              'addr2line?': 'boolean',
              'etc_dnsmasq_d?': 'boolean',
              'privacylevel?': 'number.integer',
              'dnsmasq_lines?': 'string[]',
              'extraLogging?': 'boolean',
              'readOnly?': 'boolean',
              'normalizeCPU?': 'boolean',
              'hide_dnsmasq_warn?': 'boolean',
              'hide_connection_error?': 'boolean',
              'check?': type({
                'load?': 'boolean',
                'shmem?': 'number.integer',
                'disk?': 'number.integer',
              }),
            }),
            'debug?': type({
              'database?': 'boolean',
              'networking?': 'boolean',
              'locks?': 'boolean',
              'queries?': 'boolean',
              'flags?': 'boolean',
              'shmem?': 'boolean',
              'gc?': 'boolean',
              'arp?': 'boolean',
              'regex?': 'boolean',
              'api?': 'boolean',
              'tls?': 'boolean',
              'overtime?': 'boolean',
              'status?': 'boolean',
              'caps?': 'boolean',
              'dnssec?': 'boolean',
              'vectors?': 'boolean',
              'resolver?': 'boolean',
              'edns0?': 'boolean',
              'clients?': 'boolean',
              'aliasclients?': 'boolean',
              'events?': 'boolean',
              'helper?': 'boolean',
              'config?': 'boolean',
              'inotify?': 'boolean',
              'webserver?': 'boolean',
              'extra?': 'boolean',
              'reserved?': 'boolean',
              'ntp?': 'boolean',
              'netlink?': 'boolean',
              'timing?': 'boolean',
              'performance?': 'boolean',
              'all?': 'boolean',
            }),
          }),
        }),
      ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(
                  type({
                    'config?': type({
                      'read_only?': type(
                        type({
                          'key?': type('string').describe('The name of the read-only property'),
                          'reason?': type('string').describe(
                            'The reason why this property is read-only (machine-readable)',
                          ),
                          'description?': type('string').describe(
                            'A human-readable description of the read-only reason',
                          ),
                        }),
                      ).array(),
                    }),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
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
                type(Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ element: 'string' })),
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ value: 'string' })),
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
