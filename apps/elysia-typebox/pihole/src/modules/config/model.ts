import { t, type UnwrapSchema } from 'elysia'

export const ConfigModel = {
  get_configQuery: t.Object({
    detailed: t.Optional(t.Boolean({ example: false, default: false })),
  }),
  get_configResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_configResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  patch_configQuery: t.Object({ restart: t.Optional(t.Boolean({ example: true, default: true })) }),
  patch_configBody: t.Intersect([
    t.Object({
      config: t.Optional(
        t.Object({
          dns: t.Optional(
            t.Object({
              upstreams: t.Optional(t.Array(t.String())),
              CNAMEdeepInspect: t.Optional(t.Boolean()),
              blockESNI: t.Optional(t.Boolean()),
              EDNS0ECS: t.Optional(t.Boolean()),
              ignoreLocalhost: t.Optional(t.Boolean()),
              showDNSSEC: t.Optional(t.Boolean()),
              analyzeOnlyAandAAAA: t.Optional(t.Boolean()),
              piholePTR: t.Optional(t.String()),
              replyWhenBusy: t.Optional(t.String()),
              blockTTL: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              hosts: t.Optional(t.Array(t.String())),
              domainNeeded: t.Optional(t.Boolean()),
              expandHosts: t.Optional(t.Boolean()),
              domain: t.Optional(
                t.Object({ name: t.Optional(t.String()), local: t.Optional(t.Boolean()) }),
              ),
              bogusPriv: t.Optional(t.Boolean()),
              dnssec: t.Optional(t.Boolean()),
              interface: t.Optional(t.String()),
              hostRecord: t.Optional(t.String()),
              listeningMode: t.Optional(t.String()),
              queryLogging: t.Optional(t.Boolean()),
              cnameRecords: t.Optional(t.Array(t.String())),
              port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              localise: t.Optional(t.Boolean()),
              cache: t.Optional(
                t.Object({
                  size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  optimizer: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  upstreamBlockedTTL: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  rrtype: t.Optional(t.String()),
                }),
              ),
              revServers: t.Optional(t.Array(t.String())),
              blocking: t.Optional(
                t.Object({
                  active: t.Optional(t.Boolean()),
                  mode: t.Optional(t.String()),
                  edns: t.Optional(t.String()),
                }),
              ),
              specialDomains: t.Optional(
                t.Object({
                  mozillaCanary: t.Optional(t.Boolean()),
                  iCloudPrivateRelay: t.Optional(t.Boolean()),
                  designatedResolver: t.Optional(t.Boolean()),
                }),
              ),
              reply: t.Optional(
                t.Object({
                  host: t.Optional(
                    t.Object({
                      force4: t.Optional(t.Boolean()),
                      force6: t.Optional(t.Boolean()),
                      IPv4: t.Optional(t.String()),
                      IPv6: t.Optional(t.String()),
                    }),
                  ),
                  blocking: t.Optional(
                    t.Object({
                      force4: t.Optional(t.Boolean()),
                      force6: t.Optional(t.Boolean()),
                      IPv4: t.Optional(t.String()),
                      IPv6: t.Optional(t.String()),
                    }),
                  ),
                }),
              ),
              rateLimit: t.Optional(
                t.Object({
                  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  interval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
            }),
          ),
          dhcp: t.Optional(
            t.Object({
              active: t.Optional(t.Boolean()),
              start: t.Optional(t.String()),
              end: t.Optional(t.String()),
              router: t.Optional(t.String()),
              netmask: t.Optional(t.String()),
              leaseTime: t.Optional(t.String()),
              ipv6: t.Optional(t.Boolean()),
              rapidCommit: t.Optional(t.Boolean()),
              multiDNS: t.Optional(t.Boolean()),
              logging: t.Optional(t.Boolean()),
              ignoreUnknownClients: t.Optional(t.Boolean()),
              hosts: t.Optional(t.Array(t.String())),
            }),
          ),
          ntp: t.Optional(
            t.Object({
              ipv4: t.Optional(
                t.Object({ active: t.Optional(t.Boolean()), address: t.Optional(t.String()) }),
              ),
              ipv6: t.Optional(
                t.Object({ active: t.Optional(t.Boolean()), address: t.Optional(t.String()) }),
              ),
              sync: t.Optional(
                t.Object({
                  active: t.Optional(t.Boolean()),
                  server: t.Optional(t.String()),
                  interval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  rtc: t.Optional(
                    t.Object({
                      set: t.Optional(t.Boolean()),
                      device: t.Optional(t.String()),
                      utc: t.Optional(t.Boolean()),
                    }),
                  ),
                }),
              ),
            }),
          ),
          resolver: t.Optional(
            t.Object({
              resolveIPv4: t.Optional(t.Boolean()),
              resolveIPv6: t.Optional(t.Boolean()),
              macNames: t.Optional(t.Boolean()),
              networkNames: t.Optional(t.Boolean()),
              refreshNames: t.Optional(t.String()),
            }),
          ),
          database: t.Optional(
            t.Object({
              DBimport: t.Optional(t.Boolean()),
              maxDBdays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              DBinterval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              useWAL: t.Optional(t.Boolean()),
              forceDisk: t.Optional(t.Boolean()),
              network: t.Optional(
                t.Object({
                  parseARPcache: t.Optional(t.Boolean()),
                  expire: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
            }),
          ),
          webserver: t.Optional(
            t.Object({
              domain: t.Optional(t.String()),
              acl: t.Optional(t.String()),
              port: t.Optional(t.String()),
              threads: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              headers: t.Optional(t.Array(t.String())),
              serve_all: t.Optional(t.Boolean()),
              advancedOpts: t.Optional(t.Array(t.String())),
              session: t.Optional(
                t.Object({
                  timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  restore: t.Optional(t.Boolean()),
                }),
              ),
              tls: t.Optional(
                t.Object({
                  cert: t.Optional(t.String()),
                  validity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
              paths: t.Optional(
                t.Object({
                  webroot: t.Optional(t.String()),
                  webhome: t.Optional(t.String()),
                  prefix: t.Optional(t.String()),
                }),
              ),
              interface: t.Optional(
                t.Object({ boxed: t.Optional(t.Boolean()), theme: t.Optional(t.String()) }),
              ),
              api: t.Optional(
                t.Object({
                  max_sessions: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  prettyJSON: t.Optional(t.Boolean()),
                  password: t.Optional(
                    t.String({
                      description:
                        '*Note:* Special write-only property used to change the password via the API.\n',
                    }),
                  ),
                  pwhash: t.Optional(t.String()),
                  totp_secret: t.Optional(t.String()),
                  app_pwhash: t.Optional(t.String()),
                  app_sudo: t.Optional(t.Boolean()),
                  cli_pw: t.Optional(t.Boolean()),
                  excludeClients: t.Optional(t.Array(t.String())),
                  excludeDomains: t.Optional(t.Array(t.String())),
                  maxHistory: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  maxClients: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  client_history_global_max: t.Optional(t.Boolean()),
                  allow_destructive: t.Optional(t.Boolean()),
                  temp: t.Optional(
                    t.Object({ limit: t.Optional(t.Number()), unit: t.Optional(t.String()) }),
                  ),
                }),
              ),
            }),
          ),
          files: t.Optional(
            t.Object({
              pid: t.Optional(t.String()),
              database: t.Optional(t.String()),
              tmp_db: t.Optional(t.String()),
              gravity: t.Optional(t.String()),
              gravity_tmp: t.Optional(t.String()),
              macvendor: t.Optional(t.String()),
              pcap: t.Optional(t.String()),
              log: t.Optional(
                t.Object({
                  ftl: t.Optional(t.String()),
                  dnsmasq: t.Optional(t.String()),
                  webserver: t.Optional(t.String()),
                }),
              ),
            }),
          ),
          misc: t.Optional(
            t.Object({
              nice: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              delay_startup: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              addr2line: t.Optional(t.Boolean()),
              etc_dnsmasq_d: t.Optional(t.Boolean()),
              privacylevel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              dnsmasq_lines: t.Optional(t.Array(t.String())),
              extraLogging: t.Optional(t.Boolean()),
              readOnly: t.Optional(t.Boolean()),
              normalizeCPU: t.Optional(t.Boolean()),
              hide_dnsmasq_warn: t.Optional(t.Boolean()),
              hide_connection_error: t.Optional(t.Boolean()),
              check: t.Optional(
                t.Object({
                  load: t.Optional(t.Boolean()),
                  shmem: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  disk: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                }),
              ),
            }),
          ),
          debug: t.Optional(
            t.Object({
              database: t.Optional(t.Boolean()),
              networking: t.Optional(t.Boolean()),
              locks: t.Optional(t.Boolean()),
              queries: t.Optional(t.Boolean()),
              flags: t.Optional(t.Boolean()),
              shmem: t.Optional(t.Boolean()),
              gc: t.Optional(t.Boolean()),
              arp: t.Optional(t.Boolean()),
              regex: t.Optional(t.Boolean()),
              api: t.Optional(t.Boolean()),
              tls: t.Optional(t.Boolean()),
              overtime: t.Optional(t.Boolean()),
              status: t.Optional(t.Boolean()),
              caps: t.Optional(t.Boolean()),
              dnssec: t.Optional(t.Boolean()),
              vectors: t.Optional(t.Boolean()),
              resolver: t.Optional(t.Boolean()),
              edns0: t.Optional(t.Boolean()),
              clients: t.Optional(t.Boolean()),
              aliasclients: t.Optional(t.Boolean()),
              events: t.Optional(t.Boolean()),
              helper: t.Optional(t.Boolean()),
              config: t.Optional(t.Boolean()),
              inotify: t.Optional(t.Boolean()),
              webserver: t.Optional(t.Boolean()),
              extra: t.Optional(t.Boolean()),
              reserved: t.Optional(t.Boolean()),
              ntp: t.Optional(t.Boolean()),
              netlink: t.Optional(t.Boolean()),
              timing: t.Optional(t.Boolean()),
              performance: t.Optional(t.Boolean()),
              all: t.Optional(t.Boolean()),
            }),
          ),
        }),
      ),
    }),
    t.Unknown(),
  ]),
  patch_configResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  patch_configResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_config_propsResponse200: t.Intersect([
    t.Object({
      config: t.Optional(
        t.Object({
          read_only: t.Optional(
            t.Array(
              t.Object({
                key: t.Optional(t.String({ description: 'The name of the read-only property' })),
                reason: t.Optional(
                  t.String({
                    description: 'The reason why this property is read-only (machine-readable)',
                  }),
                ),
                description: t.Optional(
                  t.String({ description: 'A human-readable description of the read-only reason' }),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_config_propsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_config_elemParams: t.Object({ element: t.String() }),
  get_config_elemResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_config_elemResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  add_array_itemParams: t.Object({ value: t.String() }),
  add_array_itemResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  add_array_itemResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_array_itemResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_array_itemResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_array_itemResponse404: t.Unknown(),
} as const

export type ConfigModel = { [k in keyof typeof ConfigModel]: UnwrapSchema<(typeof ConfigModel)[k]> }
