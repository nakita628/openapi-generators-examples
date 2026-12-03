import { t, type UnwrapSchema } from 'elysia'

export const HistoryModel = {
  get_activity_metricsResponse200: t.Intersect([
    t.Object({
      history: t.Optional(
        t.Array(
          t.Object({
            timestamp: t.Optional(t.Number({ description: 'Timestamp' })),
            total: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Total number of queries' }),
            ),
            cached: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of cached queries' }),
            ),
            blocked: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of blocked queries' }),
            ),
            forwarded: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of forwarded queries' }),
            ),
          }),
          {
            example: [
              {
                timestamp: 1511819900.539157,
                total: 2134,
                cached: 525,
                blocked: 413,
                forwarded: 1196,
              },
              {
                timestamp: 1511820500.583821,
                total: 2014,
                cached: 52,
                blocked: 43,
                forwarded: 1910,
              },
            ],
            description: 'Data array',
          },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  get_activity_metricsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_client_metricsQuery: t.Object({ N: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  get_client_metricsResponse200: t.Intersect([
    t.Object({
      clients: t.Optional(
        t.Record(
          t.String(),
          t.Object({
            name: t.Optional(t.Union([t.String({ description: 'Client name' }), t.Null()])),
            total: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Total number of queries' }),
            ),
          }),
          {
            example: {
              '127.0.0.1': { name: 'localhost', total: 13428 },
              '::1': { name: 'ip6-localnet', total: 2100 },
              '192.168.1.1': { name: null, total: 254 },
              '::': { name: 'pi.hole', total: 29 },
              '0.0.0.0': { name: 'other clients', total: 14 },
            },
            description: 'Data corresponding to the individual clients',
          },
        ),
      ),
      history: t.Optional(
        t.Array(
          t.Object({
            timestamp: t.Optional(t.Number({ description: 'Timestamp' })),
            data: t.Optional(
              t.Record(
                t.String(),
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Number of queries for the corresponding client',
                }),
                { description: 'Data corresponding to the individual clients' },
              ),
            ),
          }),
          {
            example: [
              {
                timestamp: 1511819900.539157,
                data: { '127.0.0.1': 35, '::1': 63, '192.168.1.1': 20, '::': 9, '0.0.0.0': 0 },
              },
              {
                timestamp: 1511820500.583821,
                data: { '127.0.0.1': 10, '::1': 44, '192.168.1.1': 56, '::': 52 },
              },
            ],
            description: 'Data array',
          },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  get_client_metricsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_activity_metrics_databaseQuery: t.Object({
    from: t.Integer({ maximum: 9007199254740991 }),
    until: t.Integer({ maximum: 9007199254740991 }),
  }),
  get_activity_metrics_databaseResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_activity_metrics_databaseResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_client_metrics_databaseResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_client_metrics_databaseResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type HistoryModel = {
  [k in keyof typeof HistoryModel]: UnwrapSchema<(typeof HistoryModel)[k]>
}
