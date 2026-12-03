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

export const actionHandler = new Hono()
  .post(
    '/action/gravity',
    describeRoute({
      summary: 'Run gravity',
      tags: ['Actions'],
      operationId: 'action_gravity',
      description:
        "Update Pi-hole's adlists by running `pihole -g`. The output of the process is streamed with chunked encoding. Use the optional `color` query parameter to include ANSI color escape codes in the output. Only one run can be in progress at a time, a request while one is running is refused with 409.\n",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      '[i] Neutrino emissions detected...\n\n[✓] Pulling blocklist source list into range\n\n[i] Preparing new gravity database...\n[✓] Preparing new gravity database\n[i] Using libz compression\n\n[i] Target: https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts\n[✓] Status: Retrieval successful\n[i] Imported 172502 domains, ignoring 3 non-domain entries\n    Sample of non-domain entries:\n      - 0.0.0.0\n      - fe\n      - ff\n[i] List stayed unchanged\n\n[i] Target: https://v.firebog.net/hosts/AdguardDNS.txt\n[✓] Status: No changes detected\n[i] Imported 47225 domains\n\n[✓] Creating new gravity databases\n[✓] Storing downloaded domains in new gravity database\n[✓] Building tree\n[✓] Swapping databases\n[✓] The old database remains available.\n[i] Number of gravity domains: 219727 (215440 unique domains)\n[i] Number of exact blacklisted domains: 0\n[i] Number of regex blacklist filters: 2\n[i] Number of exact whitelisted domains: 0\n[i] Number of regex whitelist filters: 0\n[✓] Cleaning up stray matter\n\n[✓] FTL is listening on port\n   [✓] UDP (IPv4)\n   [✓] TCP (IPv4)\n   [✓] UDP (IPv6)\n   [✓] TCP (IPv6)\n\n[✓] Pi-hole blocking is enabled\n',
                    ],
                  }),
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
        '409': {
          description: 'Conflict',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        error: Type.Optional(
                          Type.Object({
                            key: Type.Optional(
                              Type.String({
                                description: 'Machine-readable error type',
                                examples: ['gravity_running'],
                              }),
                            ),
                            message: Type.Optional(
                              Type.String({
                                description: 'Human-readable error message',
                                examples: ['Gravity is already running'],
                              }),
                            ),
                            hint: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: 'No additional data available',
                                  examples: [null],
                                }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      },
                      { description: 'Another gravity run is still in progress.\n' },
                    ),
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
          color: Type.Optional(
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
  .post(
    '/action/restartdns',
    describeRoute({
      summary: 'Restart pihole-FTL',
      tags: ['Actions'],
      operationId: 'action_restartdns',
      description: 'Restarts the pihole-FTL service\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0,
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
  .post(
    '/action/flush/logs',
    describeRoute({
      summary: 'Flush the DNS logs',
      tags: ['Actions'],
      operationId: 'action_flushlogs',
      description:
        "Flushes the DNS logs. This includes emptying the DNS log file and purging the most recent 24 hours from both the database and FTL's internal memory.\n",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0,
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
  .post(
    '/action/flush/arp',
    describeRoute({
      summary: 'Flush the network table',
      tags: ['Actions'],
      operationId: 'action_flusharp',
      deprecated: true,
      description:
        "Deprecated! Use '/action/flush/network' instead.\nFlushes the network table. This includes removing both all known devices and their associated addresses.\n",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      status: Type.Optional(
                        Type.String({
                          description: 'Key indicating the status of the request',
                          examples: ['success'],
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
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      error: Type.Optional(
                        Type.Object({
                          key: Type.Optional(
                            Type.String({
                              description: 'Machine-readable error type',
                              examples: ['forbidden'],
                            }),
                          ),
                          message: Type.Optional(
                            Type.String({
                              description: 'Human-readable error message',
                              examples: ['<Action name> is not allowed'],
                            }),
                          ),
                          hint: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'No additional data available',
                                examples: ['Check setting webserver.api.allow_destructive'],
                              }),
                              Type.Null(),
                            ]),
                          ),
                        }),
                      ),
                    },
                    {
                      description:
                        'The request was valid, but the server is refusing the action.\n',
                    },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/flush/network',
    describeRoute({
      summary: 'Flush the network table',
      tags: ['Actions'],
      operationId: 'action_flushnetwork',
      description:
        'Flushes the network table. This includes removing both all known devices and their associated addresses.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0,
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
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1action1flush1arpPostResponses403ContentApplication1jsonSchemaAllOf0,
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
