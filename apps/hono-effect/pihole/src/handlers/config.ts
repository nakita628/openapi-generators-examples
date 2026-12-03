import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const configHandler = new Hono()
  .get(
    '/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detailed: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [false] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/config',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          restart: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            config: Schema.optionalKey(
              Schema.Struct({
                dns: Schema.optionalKey(
                  Schema.Struct({
                    upstreams: Schema.optionalKey(Schema.Array(Schema.String)),
                    CNAMEdeepInspect: Schema.optionalKey(Schema.Boolean),
                    blockESNI: Schema.optionalKey(Schema.Boolean),
                    EDNS0ECS: Schema.optionalKey(Schema.Boolean),
                    ignoreLocalhost: Schema.optionalKey(Schema.Boolean),
                    showDNSSEC: Schema.optionalKey(Schema.Boolean),
                    analyzeOnlyAandAAAA: Schema.optionalKey(Schema.Boolean),
                    piholePTR: Schema.optionalKey(Schema.String),
                    replyWhenBusy: Schema.optionalKey(Schema.String),
                    blockTTL: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    hosts: Schema.optionalKey(Schema.Array(Schema.String)),
                    domainNeeded: Schema.optionalKey(Schema.Boolean),
                    expandHosts: Schema.optionalKey(Schema.Boolean),
                    domain: Schema.optionalKey(
                      Schema.Struct({
                        name: Schema.optionalKey(Schema.String),
                        local: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    bogusPriv: Schema.optionalKey(Schema.Boolean),
                    dnssec: Schema.optionalKey(Schema.Boolean),
                    interface: Schema.optionalKey(Schema.String),
                    hostRecord: Schema.optionalKey(Schema.String),
                    listeningMode: Schema.optionalKey(Schema.String),
                    queryLogging: Schema.optionalKey(Schema.Boolean),
                    cnameRecords: Schema.optionalKey(Schema.Array(Schema.String)),
                    port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    localise: Schema.optionalKey(Schema.Boolean),
                    cache: Schema.optionalKey(
                      Schema.Struct({
                        size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        optimizer: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        upstreamBlockedTTL: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        rrtype: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    revServers: Schema.optionalKey(Schema.Array(Schema.String)),
                    blocking: Schema.optionalKey(
                      Schema.Struct({
                        active: Schema.optionalKey(Schema.Boolean),
                        mode: Schema.optionalKey(Schema.String),
                        edns: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    specialDomains: Schema.optionalKey(
                      Schema.Struct({
                        mozillaCanary: Schema.optionalKey(Schema.Boolean),
                        iCloudPrivateRelay: Schema.optionalKey(Schema.Boolean),
                        designatedResolver: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    reply: Schema.optionalKey(
                      Schema.Struct({
                        host: Schema.optionalKey(
                          Schema.Struct({
                            force4: Schema.optionalKey(Schema.Boolean),
                            force6: Schema.optionalKey(Schema.Boolean),
                            IPv4: Schema.optionalKey(Schema.String),
                            IPv6: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        blocking: Schema.optionalKey(
                          Schema.Struct({
                            force4: Schema.optionalKey(Schema.Boolean),
                            force6: Schema.optionalKey(Schema.Boolean),
                            IPv4: Schema.optionalKey(Schema.String),
                            IPv6: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                    rateLimit: Schema.optionalKey(
                      Schema.Struct({
                        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  }),
                ),
                dhcp: Schema.optionalKey(
                  Schema.Struct({
                    active: Schema.optionalKey(Schema.Boolean),
                    start: Schema.optionalKey(Schema.String),
                    end: Schema.optionalKey(Schema.String),
                    router: Schema.optionalKey(Schema.String),
                    netmask: Schema.optionalKey(Schema.String),
                    leaseTime: Schema.optionalKey(Schema.String),
                    ipv6: Schema.optionalKey(Schema.Boolean),
                    rapidCommit: Schema.optionalKey(Schema.Boolean),
                    multiDNS: Schema.optionalKey(Schema.Boolean),
                    logging: Schema.optionalKey(Schema.Boolean),
                    ignoreUnknownClients: Schema.optionalKey(Schema.Boolean),
                    hosts: Schema.optionalKey(Schema.Array(Schema.String)),
                  }),
                ),
                ntp: Schema.optionalKey(
                  Schema.Struct({
                    ipv4: Schema.optionalKey(
                      Schema.Struct({
                        active: Schema.optionalKey(Schema.Boolean),
                        address: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    ipv6: Schema.optionalKey(
                      Schema.Struct({
                        active: Schema.optionalKey(Schema.Boolean),
                        address: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    sync: Schema.optionalKey(
                      Schema.Struct({
                        active: Schema.optionalKey(Schema.Boolean),
                        server: Schema.optionalKey(Schema.String),
                        interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        rtc: Schema.optionalKey(
                          Schema.Struct({
                            set: Schema.optionalKey(Schema.Boolean),
                            device: Schema.optionalKey(Schema.String),
                            utc: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                resolver: Schema.optionalKey(
                  Schema.Struct({
                    resolveIPv4: Schema.optionalKey(Schema.Boolean),
                    resolveIPv6: Schema.optionalKey(Schema.Boolean),
                    macNames: Schema.optionalKey(Schema.Boolean),
                    networkNames: Schema.optionalKey(Schema.Boolean),
                    refreshNames: Schema.optionalKey(Schema.String),
                  }),
                ),
                database: Schema.optionalKey(
                  Schema.Struct({
                    DBimport: Schema.optionalKey(Schema.Boolean),
                    maxDBdays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    DBinterval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    useWAL: Schema.optionalKey(Schema.Boolean),
                    forceDisk: Schema.optionalKey(Schema.Boolean),
                    network: Schema.optionalKey(
                      Schema.Struct({
                        parseARPcache: Schema.optionalKey(Schema.Boolean),
                        expire: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  }),
                ),
                webserver: Schema.optionalKey(
                  Schema.Struct({
                    domain: Schema.optionalKey(Schema.String),
                    acl: Schema.optionalKey(Schema.String),
                    port: Schema.optionalKey(Schema.String),
                    threads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    headers: Schema.optionalKey(Schema.Array(Schema.String)),
                    serve_all: Schema.optionalKey(Schema.Boolean),
                    advancedOpts: Schema.optionalKey(Schema.Array(Schema.String)),
                    session: Schema.optionalKey(
                      Schema.Struct({
                        timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        restore: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                    tls: Schema.optionalKey(
                      Schema.Struct({
                        cert: Schema.optionalKey(Schema.String),
                        validity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                    paths: Schema.optionalKey(
                      Schema.Struct({
                        webroot: Schema.optionalKey(Schema.String),
                        webhome: Schema.optionalKey(Schema.String),
                        prefix: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    interface: Schema.optionalKey(
                      Schema.Struct({
                        boxed: Schema.optionalKey(Schema.Boolean),
                        theme: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    api: Schema.optionalKey(
                      Schema.Struct({
                        max_sessions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        prettyJSON: Schema.optionalKey(Schema.Boolean),
                        password: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              '*Note:* Special write-only property used to change the password via the API.\n',
                          }),
                        ),
                        pwhash: Schema.optionalKey(Schema.String),
                        totp_secret: Schema.optionalKey(Schema.String),
                        app_pwhash: Schema.optionalKey(Schema.String),
                        app_sudo: Schema.optionalKey(Schema.Boolean),
                        cli_pw: Schema.optionalKey(Schema.Boolean),
                        excludeClients: Schema.optionalKey(Schema.Array(Schema.String)),
                        excludeDomains: Schema.optionalKey(Schema.Array(Schema.String)),
                        maxHistory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        maxClients: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        client_history_global_max: Schema.optionalKey(Schema.Boolean),
                        allow_destructive: Schema.optionalKey(Schema.Boolean),
                        temp: Schema.optionalKey(
                          Schema.Struct({
                            limit: Schema.optionalKey(Schema.Number),
                            unit: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                files: Schema.optionalKey(
                  Schema.Struct({
                    pid: Schema.optionalKey(Schema.String),
                    database: Schema.optionalKey(Schema.String),
                    tmp_db: Schema.optionalKey(Schema.String),
                    gravity: Schema.optionalKey(Schema.String),
                    gravity_tmp: Schema.optionalKey(Schema.String),
                    macvendor: Schema.optionalKey(Schema.String),
                    pcap: Schema.optionalKey(Schema.String),
                    log: Schema.optionalKey(
                      Schema.Struct({
                        ftl: Schema.optionalKey(Schema.String),
                        dnsmasq: Schema.optionalKey(Schema.String),
                        webserver: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                misc: Schema.optionalKey(
                  Schema.Struct({
                    nice: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    delay_startup: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    addr2line: Schema.optionalKey(Schema.Boolean),
                    etc_dnsmasq_d: Schema.optionalKey(Schema.Boolean),
                    privacylevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    dnsmasq_lines: Schema.optionalKey(Schema.Array(Schema.String)),
                    extraLogging: Schema.optionalKey(Schema.Boolean),
                    readOnly: Schema.optionalKey(Schema.Boolean),
                    normalizeCPU: Schema.optionalKey(Schema.Boolean),
                    hide_dnsmasq_warn: Schema.optionalKey(Schema.Boolean),
                    hide_connection_error: Schema.optionalKey(Schema.Boolean),
                    check: Schema.optionalKey(
                      Schema.Struct({
                        load: Schema.optionalKey(Schema.Boolean),
                        shmem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        disk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      }),
                    ),
                  }),
                ),
                debug: Schema.optionalKey(
                  Schema.Struct({
                    database: Schema.optionalKey(Schema.Boolean),
                    networking: Schema.optionalKey(Schema.Boolean),
                    locks: Schema.optionalKey(Schema.Boolean),
                    queries: Schema.optionalKey(Schema.Boolean),
                    flags: Schema.optionalKey(Schema.Boolean),
                    shmem: Schema.optionalKey(Schema.Boolean),
                    gc: Schema.optionalKey(Schema.Boolean),
                    arp: Schema.optionalKey(Schema.Boolean),
                    regex: Schema.optionalKey(Schema.Boolean),
                    api: Schema.optionalKey(Schema.Boolean),
                    tls: Schema.optionalKey(Schema.Boolean),
                    overtime: Schema.optionalKey(Schema.Boolean),
                    status: Schema.optionalKey(Schema.Boolean),
                    caps: Schema.optionalKey(Schema.Boolean),
                    dnssec: Schema.optionalKey(Schema.Boolean),
                    vectors: Schema.optionalKey(Schema.Boolean),
                    resolver: Schema.optionalKey(Schema.Boolean),
                    edns0: Schema.optionalKey(Schema.Boolean),
                    clients: Schema.optionalKey(Schema.Boolean),
                    aliasclients: Schema.optionalKey(Schema.Boolean),
                    events: Schema.optionalKey(Schema.Boolean),
                    helper: Schema.optionalKey(Schema.Boolean),
                    config: Schema.optionalKey(Schema.Boolean),
                    inotify: Schema.optionalKey(Schema.Boolean),
                    webserver: Schema.optionalKey(Schema.Boolean),
                    extra: Schema.optionalKey(Schema.Boolean),
                    reserved: Schema.optionalKey(Schema.Boolean),
                    ntp: Schema.optionalKey(Schema.Boolean),
                    netlink: Schema.optionalKey(Schema.Boolean),
                    timing: Schema.optionalKey(Schema.Boolean),
                    performance: Schema.optionalKey(Schema.Boolean),
                    all: Schema.optionalKey(Schema.Boolean),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get('/config/_properties', (c) => { throw new Error('Not implemented') })
  .get(
    '/config/:element',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ element: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/config/:element/:value',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/config/:element/:value', (c) => { throw new Error('Not implemented') })
