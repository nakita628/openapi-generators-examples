import { t, type UnwrapSchema } from 'elysia'

export const QueriesModel = {
  get_queriesQuery: t.Object({
    from: t.Optional(t.Number()),
    until: t.Optional(t.Number()),
    length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    domain: t.Optional(t.String()),
    client_ip: t.Optional(t.String()),
    client_name: t.Optional(t.String()),
    upstream: t.Optional(t.String()),
    type: t.Optional(t.String()),
    status: t.Optional(t.String()),
    reply: t.Optional(t.String()),
    dnssec: t.Optional(t.String()),
    disk: t.Optional(t.Boolean({ default: false })),
  }),
  get_queriesResponse200: t.Intersect([
    t.Object({
      queries: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Query ID in the long-term database',
              }),
            ),
            time: t.Optional(t.Number({ description: 'Timestamp' })),
            type: t.Optional(t.String({ description: 'Query type' })),
            domain: t.Optional(t.String({ description: 'Queried domain' })),
            cname: t.Optional(
              t.Union([
                t.String({ description: 'Domain blocked during deep CNAME inspection' }),
                t.Null(),
              ]),
            ),
            status: t.Optional(t.Union([t.String({ description: 'Query status' }), t.Null()])),
            client: t.Optional(
              t.Object({
                ip: t.Optional(t.String({ description: "Requesting client's IP address" })),
                name: t.Optional(
                  t.Union([
                    t.String({ description: "Requesting client's hostname (if available)" }),
                    t.Null(),
                  ]),
                ),
              }),
            ),
            dnssec: t.Optional(t.Union([t.String({ description: 'DNSSEC status' }), t.Null()])),
            reply: t.Optional(
              t.Object({
                type: t.Optional(t.Union([t.String({ description: 'Reply type' }), t.Null()])),
                time: t.Optional(
                  t.Number({
                    description:
                      'Time until the response was received (seconds, 0 if not available)',
                  }),
                ),
              }),
            ),
            list_id: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'ID of corresponding database table (adlist for anti-/gravity, else domainlist) (`NULL` if N/A)',
                }),
                t.Null(),
              ]),
            ),
            upstream: t.Optional(
              t.Union([
                t.String({ description: 'IP or name + port of upstream server' }),
                t.Null(),
              ]),
            ),
            ede: t.Optional(
              t.Object(
                {
                  code: t.Optional(
                    t.Integer({ maximum: 9007199254740991, description: 'EDE code' }),
                  ),
                  text: t.Optional(
                    t.Union([t.String({ description: 'EDE message (if available)' }), t.Null()]),
                  ),
                },
                { description: 'Extended DNS Error (EDE) information' },
              ),
            ),
          }),
          {
            example: [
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
            description: 'Data array',
          },
        ),
      ),
      cursor: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            example: 175881,
            description:
              'Database ID of most recent query to show (null when there are no queries to show, e.g., at privacy level 3)',
          }),
          t.Null(),
        ]),
      ),
      recordsTotal: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1234,
          description: 'Total number of available queries',
        }),
      ),
      recordsFiltered: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1234,
          description: 'Number of available queries after filtering',
        }),
      ),
      draw: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'DataTables-specific integer (echos input value)',
        }),
      ),
      earliest_timestamp: t.Optional(
        t.Number({
          example: 1581900000,
          description: 'Earliest timestamp of queries in in-memory database (Unix time)',
        }),
      ),
      earliest_timestamp_disk: t.Optional(
        t.Number({
          example: 1580000000,
          description: 'Earliest timestamp of queries in on-disk database (Unix time)',
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_queriesResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_suggestionsResponse200: t.Intersect([
    t.Object({
      suggestions: t.Optional(
        t.Object({
          domain: t.Optional(
            t.Array(t.String(), {
              example: ['pi-hole.net', 'amazon.com'],
              description: 'Array of suggested domains',
            }),
          ),
          client_ip: t.Optional(
            t.Array(t.String(), { description: 'Array of suggested client IP addresses' }),
          ),
          client_name: t.Optional(
            t.Array(t.String(), { description: 'Array of suggested client names' }),
          ),
          upstream: t.Optional(
            t.Array(t.String(), { description: 'Array of suggested upstreams' }),
          ),
          type: t.Optional(t.Array(t.String(), { description: 'Array of suggested query types' })),
          status: t.Optional(
            t.Array(t.String(), { description: 'Array of suggested query statuses' }),
          ),
          reply: t.Optional(
            t.Array(t.String(), { description: 'Array of suggested query replies' }),
          ),
          dnssec: t.Optional(
            t.Array(t.String(), { description: 'Array of suggested DNSSEC statuses' }),
          ),
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_suggestionsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type QueriesModel = {
  [k in keyof typeof QueriesModel]: UnwrapSchema<(typeof QueriesModel)[k]>
}
