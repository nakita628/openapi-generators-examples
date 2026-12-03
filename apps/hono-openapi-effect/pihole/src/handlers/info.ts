import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      remote_addr: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Address of requesting client',
                          jsonSchemaExamples: ['127.0.0.1'],
                        }),
                      ),
                    })
                    const M1 = Schema.Struct({
                      http_version: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'HTTP version of request',
                          jsonSchemaExamples: ['1.1'],
                        }),
                      ),
                    })
                    const M2 = Schema.Struct({
                      method: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Request method',
                          jsonSchemaExamples: ['GET'],
                        }),
                      ),
                    })
                    const M3 = Schema.Struct({
                      headers: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Header name' }),
                            ),
                            value: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Header value' }),
                            ),
                          }),
                        ).annotate({
                          description: 'Request headers',
                          jsonSchemaExamples: [
                            [
                              { name: 'Accept', value: 'application/json' },
                              { name: 'Connection', value: 'keep-alive' },
                              { name: 'Pragma', value: 'no-cache' },
                            ],
                          ],
                        }),
                      ),
                    })
                    const M4 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type &
                      typeof M1.Type &
                      typeof M2.Type &
                      typeof M3.Type &
                      typeof M4.Type =>
                      Schema.is(M0)(input) &&
                      Schema.is(M1)(input) &&
                      Schema.is(M2)(input) &&
                      Schema.is(M3)(input) &&
                      Schema.is(M4)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                            Schema.decodeUnknownEffect(M3)(input),
                            Schema.decodeUnknownEffect(M4)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf1,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      size: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Database size in bytes',
                          jsonSchemaExamples: [3690496],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Database file type',
                          jsonSchemaExamples: ['Regular file'],
                        }),
                      ),
                      mode: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Database file mode',
                          jsonSchemaExamples: ['rw-r--r--'],
                        }),
                      ),
                      atime: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Timestamp of last access',
                          jsonSchemaExamples: [1611742120],
                        }),
                      ),
                      mtime: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Timestamp of last modification',
                          jsonSchemaExamples: [1611742120],
                        }),
                      ),
                      ctime: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Timestamp of last status change',
                          jsonSchemaExamples: [1611742120],
                        }),
                      ),
                      owner: Schema.optionalKey(
                        Schema.Struct({
                          user: Schema.optionalKey(
                            Schema.Struct({
                              uid: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'UID of database owner',
                                  jsonSchemaExamples: [998],
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Name of database owner (user)',
                                  jsonSchemaExamples: ['pihole'],
                                }),
                              ),
                              info: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'User info',
                                  jsonSchemaExamples: [''],
                                }),
                              ),
                            }),
                          ),
                          group: Schema.optionalKey(
                            Schema.Struct({
                              gid: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'GID of database owner',
                                  jsonSchemaExamples: [998],
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Name of database owner (group)',
                                  jsonSchemaExamples: ['pihole'],
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                      queries: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of queries in in-memory database',
                          jsonSchemaExamples: [536956],
                        }),
                      ),
                      earliest_timestamp: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'Unix timestamp of the earliest query in the in-memory database (Defaults to 0.0 if no queries are stored in memory)',
                          jsonSchemaExamples: [1611742120.5],
                        }),
                      ),
                      queries_disk: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of queries in on-disk database',
                          jsonSchemaExamples: [1234567],
                        }),
                      ),
                      earliest_timestamp_disk: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'Unix timestamp of the earliest query in the on-disk database (Defaults to 0.0 if no queries are stored on disk)',
                          jsonSchemaExamples: [1608450520.3],
                        }),
                      ),
                      sqlite_version: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Version of embedded SQLite3 engine',
                          jsonSchemaExamples: ['3.34.0'],
                        }),
                      ),
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      ftl: Schema.optionalKey(
                        Schema.Struct({
                          database: Schema.optionalKey(
                            Schema.Struct({
                              gravity: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Number of collected exact domains on blocking lists',
                                  jsonSchemaExamples: [67906],
                                }),
                              ),
                              antigravity: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Number of collected exact domains on allowing lists',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              groups: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of groups',
                                  jsonSchemaExamples: [6],
                                }),
                              ),
                              lists: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of lists',
                                  jsonSchemaExamples: [1],
                                }),
                              ),
                              clients: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of configured clients',
                                  jsonSchemaExamples: [5],
                                }),
                              ),
                              domains: Schema.optionalKey(
                                Schema.Struct({
                                  allowed: Schema.optionalKey(
                                    Schema.Struct({
                                      total: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Number of allowed domains (total)',
                                          jsonSchemaExamples: [67906],
                                        }),
                                      ),
                                      enabled: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Number of allowed domains (enabled)',
                                          jsonSchemaExamples: [4],
                                        }),
                                      ),
                                    }),
                                  ),
                                  denied: Schema.optionalKey(
                                    Schema.Struct({
                                      total: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Number of denied domains (total)',
                                          jsonSchemaExamples: [4],
                                        }),
                                      ),
                                      enabled: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Number of denied domains (enabled)',
                                          jsonSchemaExamples: [2],
                                        }),
                                      ),
                                    }),
                                  ),
                                }),
                              ),
                              regex: Schema.optionalKey(
                                Schema.Struct({
                                  allowed: Schema.optionalKey(
                                    Schema.Struct({
                                      total: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Number of allowed regex filters (total)',
                                          jsonSchemaExamples: [67906],
                                        }),
                                      ),
                                      enabled: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Number of allowed regex filters (enabled)',
                                          jsonSchemaExamples: [4],
                                        }),
                                      ),
                                    }),
                                  ),
                                  denied: Schema.optionalKey(
                                    Schema.Struct({
                                      total: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Number of denied regex filters (total)',
                                          jsonSchemaExamples: [10],
                                        }),
                                      ),
                                      enabled: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description: 'Number of denied regex filters (enabled)',
                                          jsonSchemaExamples: [2],
                                        }),
                                      ),
                                    }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                          privacy_level: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Currently used privacy level',
                              jsonSchemaExamples: [0],
                            }),
                          ),
                          query_frequency: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'Average number of queries per second',
                              jsonSchemaExamples: [1.1],
                            }),
                          ),
                          clients: Schema.optionalKey(
                            Schema.Struct({
                              total: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of clients FTL has seen in its lfetime',
                                  jsonSchemaExamples: [10],
                                }),
                              ),
                              active: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of clients actively using FTL',
                                  jsonSchemaExamples: [8],
                                }),
                              ),
                            }),
                          ),
                          pid: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'PID of FTL process',
                              jsonSchemaExamples: [1234],
                            }),
                          ),
                          uptime: Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'Uptime of FTL in milliseconds',
                              jsonSchemaExamples: [123456789],
                            }),
                          ),
                          '%mem': Schema.optionalKey(
                            Schema.Number.annotate({
                              description: 'Percentage of total RAM memory used by FTL',
                              jsonSchemaExamples: [0.1],
                            }),
                          ),
                          '%cpu': Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                'Percentage of total CPU used by FTL (ten seconds average)',
                              jsonSchemaExamples: [1.2],
                            }),
                          ),
                          allow_destructive: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Whether or not FTL is allowed to perform destructive actions',
                              jsonSchemaExamples: [true],
                            }),
                          ),
                          dnsmasq: Schema.optionalKey(
                            Schema.Struct({
                              dns_cache_inserted: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of inserted entries in DNS cache',
                                  jsonSchemaExamples: [8],
                                }),
                              ),
                              dns_cache_live_freed: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of freed live entries in DNS cache',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dns_queries_forwarded: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of forwarded DNS queries',
                                  jsonSchemaExamples: [2],
                                }),
                              ),
                              dns_auth_answered: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DNS queries for authoritative zones',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dns_local_answered: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DNS queries answered from local cache',
                                  jsonSchemaExamples: [74],
                                }),
                              ),
                              dns_stale_answered: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Number of DNS queries answered from local cache (stale entries)',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dns_unanswered: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of unanswered DNS queries',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              bootp: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of BOOTP requests',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              pxe: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of PXE requests',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_ack: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP ACK',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_decline: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP DECLINE',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_discover: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP DISCOVER',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_inform: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP INFORM',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_nak: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP NAK',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_offer: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP OFFER',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_release: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP RELEASE',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_request: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP REQUEST',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              noanswer: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'Number of DHCP requests without answer (rapid commit)',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              leases_allocated_4: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of allocated IPv4 leases',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              leases_pruned_4: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of pruned IPv4 leases',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              leases_allocated_6: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of allocated IPv6 leases',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              leases_pruned_6: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of pruned IPv6 leases',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              tcp_connections: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of dedicated TCP workers',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_leasequery: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP lease queries',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_lease_unassigned: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP lease unassigned',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_lease_actve: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP lease active',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dhcp_lease_unknown: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP lease unknown',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dnssec_max_crypto_use: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'DNSSEC per-query crypto work HWM',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dnssec_max_sig_fail: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'DNSSEC per-RRSet signature fails HWM',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                              dnssec_max_work: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'DNSSEC per-query subqueries HWM',
                                  jsonSchemaExamples: [0],
                                }),
                              ),
                            }).annotate({
                              description: 'Metrics from the embedded dnsmasq resolver',
                            }),
                          ),
                        }),
                      ),
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      host: Schema.optionalKey(
                        Schema.Struct({
                          uname: Schema.optionalKey(
                            Schema.Struct({
                              domainname: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['(none)'] }),
                              ),
                              machine: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['x86_64'] }),
                              ),
                              nodename: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['raspberrypi'] }),
                              ),
                              release: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: ['5.15.0-52-generic'],
                                }),
                              ),
                              sysname: Schema.optionalKey(
                                Schema.String.annotate({ jsonSchemaExamples: ['Linux'] }),
                              ),
                              version: Schema.optionalKey(
                                Schema.String.annotate({
                                  jsonSchemaExamples: [
                                    '#58-Ubuntu SMP Thu Oct 13 08:03:55 UTC 2022',
                                  ],
                                }),
                              ),
                            }),
                          ),
                          model: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Device model (if available, `null` otherwise)',
                              jsonSchemaExamples: ['Raspberry Pi Model 4B'],
                            }),
                          ),
                          dmi: Schema.optionalKey(
                            Schema.Struct({
                              bios: Schema.optionalKey(
                                Schema.Struct({
                                  vendor: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description: 'BIOS vendor (if available, `null` otherwise)',
                                      jsonSchemaExamples: ['American Megatrends Inc.'],
                                    }),
                                  ),
                                }),
                              ),
                              board: Schema.optionalKey(
                                Schema.Struct({
                                  name: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description: 'Board name (if available, `null` otherwise)',
                                      jsonSchemaExamples: ['Raspberry Pi 4 Model B Rev 1.4'],
                                    }),
                                  ),
                                  vendor: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description: 'Board vendor (if available, `null` otherwise)',
                                      jsonSchemaExamples: ['Raspberry Pi Foundation'],
                                    }),
                                  ),
                                  version: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description: 'Board version (if available, `null` otherwise)',
                                      jsonSchemaExamples: ['0x14'],
                                    }),
                                  ),
                                }),
                              ),
                              product: Schema.optionalKey(
                                Schema.Struct({
                                  name: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description: 'Product name (if available, `null` otherwise)',
                                      jsonSchemaExamples: ['Raspberry Pi 4 Model B Rev 1.4'],
                                    }),
                                  ),
                                  version: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description:
                                        'Product version (if available, `null` otherwise)',
                                      jsonSchemaExamples: ['0x14'],
                                    }),
                                  ),
                                  family: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description:
                                        'Product family (if available, `null` otherwise)',
                                      jsonSchemaExamples: ['Raspberry Pi 4 Model B Rev 1.4'],
                                    }),
                                  ),
                                }),
                              ),
                              sys: Schema.optionalKey(
                                Schema.Struct({
                                  vendor: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description: 'System vendor (if available, `null` otherwise)',
                                      jsonSchemaExamples: ['Raspberry Pi Foundation'],
                                    }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      sensors: Schema.optionalKey(
                        Schema.Struct({
                          list: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                name: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Description of temperature sensor (if available, `null` otherwise)',
                                  }),
                                ),
                                path: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Short path of temperature sensor',
                                  }),
                                ),
                                source: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Path-like device description',
                                  }),
                                ),
                                temps: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      name: Schema.optionalKey(
                                        Schema.NullOr(Schema.String).annotate({
                                          description:
                                            'Description of temperature sensor (if available, `null` otherwise)',
                                        }),
                                      ),
                                      value: Schema.optionalKey(
                                        Schema.Number.annotate({ description: 'Sensor value' }),
                                      ),
                                      max: Schema.optionalKey(
                                        Schema.NullOr(Schema.Number).annotate({
                                          description:
                                            'Maximum sensor value (if available, `null` otherwise)',
                                        }),
                                      ),
                                      crit: Schema.optionalKey(
                                        Schema.NullOr(Schema.Number).annotate({
                                          description:
                                            'Critical sensor value (if available, `null` otherwise)',
                                        }),
                                      ),
                                      sensor: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'Short path of temperature sensor',
                                        }),
                                      ),
                                    }),
                                  ),
                                ),
                              }),
                            ).annotate({
                              description: 'Sensor information (temperature)',
                              jsonSchemaExamples: [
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
                          cpu_temp: Schema.optionalKey(
                            Schema.NullOr(Schema.Number).annotate({
                              description:
                                'CPU temperature (best guess, may be *null* if no sensor can be reliably identified, please report if you encounter this)',
                              jsonSchemaExamples: [48],
                            }),
                          ),
                          hot_limit: Schema.optionalKey(
                            Schema.Number.annotate({
                              description:
                                "Limit defined in FTL's config beyond which the CPU should be considered hot",
                              jsonSchemaExamples: [60],
                            }),
                          ),
                          unit: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Sensor value unit',
                              jsonSchemaExamples: ['C'],
                            }),
                          ),
                        }),
                      ),
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf2,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      messages: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'ID of message',
                                jsonSchemaExamples: [3],
                              }),
                            ),
                            timestamp: Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'Unix timestamp of message',
                                jsonSchemaExamples: [123456789.123],
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Message type',
                                jsonSchemaExamples: ['SUBNET'],
                              }),
                            ),
                            plain: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Plain message',
                                jsonSchemaExamples: [
                                  'Rate-limiting 192.168.2.42 for at least 5 seconds',
                                ],
                              }),
                            ),
                            html: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'HTML-formatted message',
                                jsonSchemaExamples: [
                                  'Client <code>192.168.2.42</code> has been rate-limited for at least 5 seconds (current limit: 1000 queries per 60 seconds)',
                                ],
                              }),
                            ),
                          }),
                        ),
                      ),
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      count: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of items',
                          jsonSchemaExamples: [42],
                        }),
                      ),
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      metrics: Schema.optionalKey(
                        Schema.Struct({
                          dns: Schema.optionalKey(
                            Schema.Struct({
                              cache: Schema.optionalKey(
                                Schema.Struct({
                                  size: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Cache size',
                                    }),
                                  ),
                                  inserted: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of inserted entries',
                                    }),
                                  ),
                                  evicted: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of evicted entries',
                                    }),
                                  ),
                                  expired: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of expired entries',
                                    }),
                                  ),
                                  immortal: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of immortal entries',
                                    }),
                                  ),
                                  content: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        type: Schema.optionalKey(
                                          Schema.Number.check(Schema.isInt()).annotate({
                                            description: 'RR type of cache entry',
                                          }),
                                        ),
                                        name: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description: 'RR name of cache entry',
                                          }),
                                        ),
                                        count: Schema.optionalKey(
                                          Schema.Struct({
                                            valid: Schema.optionalKey(
                                              Schema.Number.check(Schema.isInt()).annotate({
                                                description: 'Number of valid cache entries',
                                              }),
                                            ),
                                            stale: Schema.optionalKey(
                                              Schema.Number.check(Schema.isInt()).annotate({
                                                description: 'Number of stale cache entries',
                                              }),
                                            ),
                                          }).annotate({
                                            description: 'Number of cache entries for this RR type',
                                          }),
                                        ),
                                      }),
                                    ).annotate({ description: 'Array of valid DNS cache entries' }),
                                  ),
                                }).annotate({ description: 'Cache information' }),
                              ),
                              replies: Schema.optionalKey(
                                Schema.Struct({
                                  forwarded: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of forwarded queries',
                                    }),
                                  ),
                                  unanswered: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of unanswered queries',
                                    }),
                                  ),
                                  local: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of queries answered from local cache',
                                    }),
                                  ),
                                  optimized: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Number of queries answered from local cache (stale entries)',
                                    }),
                                  ),
                                  auth: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of queries for authoritative zones',
                                    }),
                                  ),
                                  sum: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Total number of queries',
                                    }),
                                  ),
                                }),
                              ),
                            }).annotate({ description: 'DNS metrics' }),
                          ),
                          dhcp: Schema.optionalKey(
                            Schema.Struct({
                              ack: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP ACKs',
                                }),
                              ),
                              nak: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP NAKs',
                                }),
                              ),
                              decline: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP declines',
                                }),
                              ),
                              offer: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP offers',
                                }),
                              ),
                              discover: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP discovers',
                                }),
                              ),
                              inform: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP informs',
                                }),
                              ),
                              request: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP requests',
                                }),
                              ),
                              release: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP releases',
                                }),
                              ),
                              noanswer: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of DHCP requests without answer',
                                }),
                              ),
                              bootp: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of BOOTP requests',
                                }),
                              ),
                              pxe: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of PXE requests',
                                }),
                              ),
                              leases: Schema.optionalKey(
                                Schema.Struct({
                                  allocated_4: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of allocated IPv4 leases',
                                    }),
                                  ),
                                  pruned_4: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of pruned IPv4 leases',
                                    }),
                                  ),
                                  allocated_6: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of allocated IPv6 leases',
                                    }),
                                  ),
                                  pruned_6: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description: 'Number of pruned IPv6 leases',
                                    }),
                                  ),
                                }).annotate({ description: 'DHCP leases' }),
                              ),
                            }).annotate({ description: 'DHCP metrics' }),
                          ),
                        }),
                      ),
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      https_port: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'HTTPS port of the Pi-hole webserver (0 if disabled)',
                        }),
                      ),
                      dns: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Whether the DNS server is up and running. False only in failed state',
                        }),
                      ),
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
