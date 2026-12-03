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

export const queriesHandler = new Hono()
  .get(
    '/queries',
    describeRoute({
      summary: 'Get queries',
      tags: ['Metrics'],
      operationId: 'get_queries',
      description:
        'Request query details.\nQuery parameters may be used to limit the number of results.\n\nBy default, this API callback returns the most recent 100 queries.\nThis can be changed using the parameter `length`.\n\nThis callback allows for fine-grained filtering by various parameters.\nAll query parameters are all optional and can be combined in any way:\n\n- Only show queries *from* a given timestamp on: Use parameter `from`\n- Only show queries *until* a given timestamp: Use parameter `until`\n- Only show queries sent to a specific upstream destination (may also be `cache`, `blocklist`, or `permitted`): Use parameter `upstream`\n- Only show queries for specific domains: Use parameter `domain`\n- Only show queries for specific clients: Use parameter `client`\n\nBy default, the returned queries always start at the most recent query.\nThis can be changed by supplying the parameter `cursor`.\nEach result of this API callback contains a `cursor` pointing the beginning of the next `length` queries chunk.\nThis provides a very fast and lightweight server-side pagination implementation.\n\nIf wildcards are supported for a parameter, you may specify `*` at any position in the parameter to match any number of characters.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      queries: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(
                              Type.Integer({ description: 'Query ID in the long-term database' }),
                            ),
                            time: Type.Optional(Type.Number({ description: 'Timestamp' })),
                            type: Type.Optional(Type.String({ description: 'Query type' })),
                            domain: Type.Optional(Type.String({ description: 'Queried domain' })),
                            cname: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: 'Domain blocked during deep CNAME inspection',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            status: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'Query status' }),
                                Type.Null(),
                              ]),
                            ),
                            client: Type.Optional(
                              Type.Object({
                                ip: Type.Optional(
                                  Type.String({ description: "Requesting client's IP address" }),
                                ),
                                name: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: "Requesting client's hostname (if available)",
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                            ),
                            dnssec: Type.Optional(
                              Type.Union([
                                Type.String({ description: 'DNSSEC status' }),
                                Type.Null(),
                              ]),
                            ),
                            reply: Type.Optional(
                              Type.Object({
                                type: Type.Optional(
                                  Type.Union([
                                    Type.String({ description: 'Reply type' }),
                                    Type.Null(),
                                  ]),
                                ),
                                time: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Time until the response was received (seconds, 0 if not available)',
                                  }),
                                ),
                              }),
                            ),
                            list_id: Type.Optional(
                              Type.Union([
                                Type.Integer({
                                  description:
                                    'ID of corresponding database table (adlist for anti-/gravity, else domainlist) (`NULL` if N/A)',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            upstream: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: 'IP or name + port of upstream server',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ede: Type.Optional(
                              Type.Object(
                                {
                                  code: Type.Optional(Type.Integer({ description: 'EDE code' })),
                                  text: Type.Optional(
                                    Type.Union([
                                      Type.String({ description: 'EDE message (if available)' }),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                { description: 'Extended DNS Error (EDE) information' },
                              ),
                            ),
                          }),
                          {
                            description: 'Data array',
                            examples: [
                              [
                                {
                                  time: 1581907991.539157,
                                  type: 'A',
                                  domain: 'community.stoplight.io',
                                  cname: null,
                                  status: 'FORWARDED',
                                  client: { ip: '192.168.0.14', name: 'desktop.lan' },
                                  dnssec: 'INSECURE',
                                  reply: { type: 'IP', time: 0.019 },
                                  list_id: null,
                                  upstream: 'localhost#5353',
                                  id: 112421354,
                                  ede: { code: 0, text: null },
                                },
                                {
                                  time: 1581907871.583821,
                                  type: 'AAAA',
                                  domain: 'api.github.com',
                                  cname: null,
                                  status: 'FORWARDED',
                                  client: { ip: '127.0.0.1', name: 'localhost' },
                                  dnssec: 'UNKNOWN',
                                  reply: { type: 'IP', time: 0.0123 },
                                  list_id: null,
                                  upstream: 'localhost#5353',
                                  id: 112421355,
                                  ede: { code: 0, text: null },
                                },
                              ],
                            ],
                          },
                        ),
                      ),
                      cursor: Type.Optional(
                        Type.Union([
                          Type.Integer({
                            description:
                              'Database ID of most recent query to show (null when there are no queries to show, e.g., at privacy level 3)',
                            examples: [175881],
                          }),
                          Type.Null(),
                        ]),
                      ),
                      recordsTotal: Type.Optional(
                        Type.Integer({
                          description: 'Total number of available queries',
                          examples: [1234],
                        }),
                      ),
                      recordsFiltered: Type.Optional(
                        Type.Integer({
                          description: 'Number of available queries after filtering',
                          examples: [1234],
                        }),
                      ),
                      draw: Type.Optional(
                        Type.Integer({
                          description: 'DataTables-specific integer (echos input value)',
                          examples: [1],
                        }),
                      ),
                      earliest_timestamp: Type.Optional(
                        Type.Number({
                          description:
                            'Earliest timestamp of queries in in-memory database (Unix time)',
                          examples: [1581900000],
                        }),
                      ),
                      earliest_timestamp_disk: Type.Optional(
                        Type.Number({
                          description:
                            'Earliest timestamp of queries in on-disk database (Unix time)',
                          examples: [1580000000],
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          until: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          start: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          domain: Type.Optional(Type.String()),
          client_ip: Type.Optional(Type.String()),
          client_name: Type.Optional(Type.String()),
          upstream: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          reply: Type.Optional(Type.String()),
          dnssec: Type.Optional(Type.String()),
          disk: Type.Optional(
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
  .get(
    '/queries/suggestions',
    describeRoute({
      summary: 'Get query filter suggestions',
      tags: ['Metrics'],
      operationId: 'get_suggestions',
      description:
        'This endpoint provides suggestions for filters suitable to be used with /queries\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      suggestions: Type.Optional(
                        Type.Object({
                          domain: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array of suggested domains',
                              examples: [['pi-hole.net', 'amazon.com']],
                            }),
                          ),
                          client_ip: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array of suggested client IP addresses',
                            }),
                          ),
                          client_name: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array of suggested client names',
                            }),
                          ),
                          upstream: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array of suggested upstreams',
                            }),
                          ),
                          type: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array of suggested query types',
                            }),
                          ),
                          status: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array of suggested query statuses',
                            }),
                          ),
                          reply: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array of suggested query replies',
                            }),
                          ),
                          dnssec: Type.Optional(
                            Type.Array(Type.String(), {
                              description: 'Array of suggested DNSSEC statuses',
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
