import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const configHandler = new Hono()
  .get(
    '/config',
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/config/_properties', (c) => { throw new Error('Not implemented') })
  .get('/config/:element', sValidator('param', v.object({ element: v.string() })), (c) => { throw new Error('Not implemented') })
  .put('/config/:element/:value', sValidator('param', v.object({ value: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/config/:element/:value', (c) => { throw new Error('Not implemented') })
