import { t, type UnwrapSchema } from 'elysia'

export const ClientsModel = {
  get_clientsParams: t.Object({ client: t.String() }),
  get_clientsResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_clientsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  replace_clientParams: t.Object({ client: t.String() }),
  replace_clientBody: t.Intersect([t.Intersect([t.Unknown(), t.Unknown()]), t.Unknown()]),
  replace_clientResponse200: t.Intersect([t.Unknown(), t.Unknown(), t.Unknown()]),
  replace_clientResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  replace_clientResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_clientParams: t.Object({ client: t.String() }),
  delete_clientResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_clientResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_clientResponse404: t.Unknown(),
  list_clientsResponse200: t.Intersect([
    t.Object({
      clients: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ client: t.Optional(t.Unknown()) }),
            t.Unknown(),
            t.Unknown(),
            t.Object({
              id: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 1,
                  description: 'Database ID',
                  readOnly: true,
                }),
              ),
              date_added: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 1611239095,
                  description: 'Unix timestamp of item addition',
                  readOnly: true,
                }),
              ),
              date_modified: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 1611239099,
                  description: 'Unix timestamp of last item modification',
                  readOnly: true,
                }),
              ),
              name: t.ReadonlyOptional(
                t.Union([
                  t.String({
                    example: 'localhost',
                    description: 'hostname (only if available)',
                    readOnly: true,
                  }),
                  t.Null(),
                ]),
              ),
            }),
          ]),
          { description: 'Array of clients' },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  list_clientsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  add_clientBody: t.Intersect([
    t.Intersect([
      t.Object({
        client: t.Optional(
          t.Union([
            t.String({
              example: '127.0.0.1',
              description: 'client IP / MAC / hostname / interface',
            }),
            t.Array(t.String(), {
              example: ['127.0.0.1', '192.168.2.12'],
              description: 'array of client IPs / MACs / hostnames / interfaces',
            }),
          ]),
        ),
      }),
      t.Object({
        comment: t.Optional(
          t.Union([
            t.String({
              example: 'Some comment for this client',
              description: 'User-provided free-text comment for this client',
              default: null,
            }),
            t.Null(),
          ]),
        ),
      }),
      t.Object({
        groups: t.Optional(
          t.Array(t.Integer({ maximum: 9007199254740991 }), {
            description: 'Array of group IDs',
            default: [0],
          }),
        ),
      }),
    ]),
    t.Unknown(),
  ]),
  add_clientResponse201: t.Intersect([
    t.Unknown(),
    t.Object({
      processed: t.Optional(
        t.Union([
          t.Object(
            {
              success: t.Optional(
                t.Array(
                  t.Object({
                    item: t.Optional(
                      t.String({ description: 'Client that was added to the database' }),
                    ),
                  }),
                  {
                    description: 'Array of clients that were successfully added to the database.\n',
                  },
                ),
              ),
              errors: t.Optional(
                t.Array(
                  t.Object({
                    item: t.Optional(
                      t.String({ description: 'Client that could not be added to the database' }),
                    ),
                    error: t.Optional(t.String({ description: 'Error message' })),
                  }),
                  { description: 'Array of errors that occurred during processing.\n' },
                ),
              ),
            },
            {
              example: {
                success: [{ item: '127.0.0.1' }, { item: '::1' }],
                errors: [{ item: '192.168.2.5', error: 'The item is already present' }],
              },
              description:
                'Object containing the number of clients that were successfully\nadded to the database and the number of clients that could not be\nadded to the database.\n',
            },
          ),
          t.Null(),
        ]),
      ),
    }),
    t.Unknown(),
  ]),
  add_clientResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  add_clientResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_client_suggestionsQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991, default: 50 })),
  }),
  get_client_suggestionsResponse200: t.Intersect([
    t.Object({
      clients: t.Optional(
        t.Array(
          t.Object({
            hwaddr: t.Optional(t.Union([t.String({ example: '12:34:56:78:9A:BC' }), t.Null()])),
            macVendor: t.Optional(t.Union([t.String({ example: 'Espressif Inc.' }), t.Null()])),
            lastQuery: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1683305917 })),
            addresses: t.Optional(
              t.Union([
                t.String({
                  example: '127.0.0.1,::1',
                  description: 'Comma-separated list of IP addresses',
                }),
                t.Null(),
              ]),
            ),
            names: t.Optional(
              t.Union([
                t.String({
                  example: 'localhost,ip6-localhost',
                  description: 'Comma-separated list of hostnames (if available)',
                }),
                t.Null(),
              ]),
            ),
          }),
        ),
      ),
    }),
    t.Unknown(),
  ]),
  get_client_suggestionsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type ClientsModel = {
  [k in keyof typeof ClientsModel]: UnwrapSchema<(typeof ClientsModel)[k]>
}
