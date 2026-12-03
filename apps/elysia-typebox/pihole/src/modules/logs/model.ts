import { t, type UnwrapSchema } from 'elysia'

export const LogsModel = {
  get_dns_logResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_dns_logResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_ftl_logQuery: t.Object({ nextID: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  get_ftl_logResponse200: t.Intersect([
    t.Object({
      log: t.Optional(
        t.Array(
          t.Object({
            timestamp: t.Optional(
              t.Number({ description: 'Unix timestamp of log line creation (server time)' }),
            ),
            message: t.Optional(t.String({ description: 'Log line content' })),
            prio: t.Optional(
              t.Union([t.String({ description: 'Log line priority (if available)' }), t.Null()]),
            ),
          }),
          {
            example: [
              { timestamp: 1611729969, message: 'started, version pi-hole-2.84 cachesize 10000' },
              { timestamp: 1611729969, message: 'reading /etc/resolv.conf' },
              { timestamp: 1611729969, message: 'read /etc/hosts - 7 addresses' },
              {
                timestamp: 1611729969,
                message: 'query[A] connectivity-check.ubuntu.com from 127.0.0.1',
              },
            ],
            description: 'Request headers',
          },
        ),
      ),
      nextID: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 229,
          description: 'Next ID to query if checking for new log lines',
        }),
      ),
      pid: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2258,
          description:
            'Process ID of FTL. When this changes, FTL was restarted and nextID should be reset to 0.',
        }),
      ),
      file: t.Optional(
        t.String({
          example: '/var/log/pihole/pihole.log',
          description: 'Path to respective log file on disk',
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_ftl_logResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_webserver_logResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_webserver_logResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type LogsModel = { [k in keyof typeof LogsModel]: UnwrapSchema<(typeof LogsModel)[k]> }
