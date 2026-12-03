import { t, type UnwrapSchema } from 'elysia'

export const ListsModel = {
  get_listsParams: t.Object({ list: t.String() }),
  get_listsResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_listsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  replace_listsBody: t.Intersect([
    t.Unknown(),
    t.Object({
      type: t.Optional(
        t.UnionEnum(['allow', 'block'], {
          example: 'block',
          description: 'Type of list',
          default: undefined,
        }),
      ),
    }),
    t.Unknown(),
    t.Unknown(),
  ]),
  replace_listsResponse200: t.Intersect([t.Unknown(), t.Unknown(), t.Unknown()]),
  replace_listsResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  replace_listsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_listsResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_listsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_listsResponse404: t.Unknown(),
  list_listsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['allow', 'block'], { default: undefined })),
  }),
  list_listsResponse200: t.Intersect([
    t.Object({
      lists: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ address: t.Optional(t.Unknown()) }),
            t.Unknown(),
            t.Unknown(),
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
              date_updated: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 1608435667,
                  description: 'Unix timestamp of last update of list content',
                  readOnly: true,
                }),
              ),
              number: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 20566,
                  description: 'Number of VALID domains on this list',
                  readOnly: true,
                }),
              ),
              invalid_domains: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'Number of INVALID domains on this list',
                  readOnly: true,
                }),
              ),
              abp_entries: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'Number of ABP entries on this list',
                  readOnly: true,
                }),
              ),
              status: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 2,
                  description: 'List status',
                  readOnly: true,
                }),
              ),
            }),
          ]),
          { description: 'Array of lists' },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  list_listsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  add_listQuery: t.Object({ type: t.UnionEnum(['allow', 'block'], { default: undefined }) }),
  add_listBody: t.Intersect([
    t.Object({
      address: t.Optional(
        t.Union([
          t.String({
            example: 'https://hosts-file.net/ad_servers.txt',
            description: 'Address of the list',
          }),
          t.Array(t.String(), {
            example: ['https://hosts-file.net/ad_servers.txt'],
            description: 'array of list addresses',
          }),
        ]),
      ),
    }),
    t.Object({
      comment: t.Optional(
        t.Union([
          t.String({
            example: 'Some comment for this list',
            description: 'User-provided free-text comment for this list',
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
    t.Object({
      enabled: t.Optional(
        t.Boolean({ example: true, description: 'Status of domain', default: true }),
      ),
    }),
  ]),
  add_listResponse201: t.Intersect([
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
                      t.String({ description: 'List that was added to the database' }),
                    ),
                  }),
                  { description: 'Array of lists that were successfully added to the database.\n' },
                ),
              ),
              errors: t.Optional(
                t.Array(
                  t.Object({
                    item: t.Optional(
                      t.String({ description: 'List that could not be added to the database' }),
                    ),
                    error: t.Optional(t.String({ description: 'Error message' })),
                  }),
                  { description: 'Array of errors that occurred during processing.\n' },
                ),
              ),
            },
            {
              example: {
                success: [
                  { item: 'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts' },
                  { item: 'https://mirror1.malwaredomains.com/files/justdomains' },
                ],
                errors: [
                  {
                    item: 'https://raw.githubusercontent.com/abc/def/master/hosts',
                    error: 'The item is already present',
                  },
                ],
              },
              description:
                'Object containing the number of lists that were successfully\nadded to the database and the number of lists that could not be\nadded to the database.\n',
            },
          ),
          t.Null(),
        ]),
      ),
    }),
    t.Unknown(),
  ]),
  add_listResponse400: t.Intersect([
    t.Object(
      {
        error: t.Optional(
          t.Object({
            key: t.Optional(t.String({ description: 'Machine-readable error type' })),
            message: t.Optional(t.String({ description: 'Human-readable error message' })),
            hint: t.Optional(t.Union([t.String({ description: 'Further details' }), t.Null()])),
          }),
        ),
      },
      { description: 'Bad request' },
    ),
    t.Unknown(),
  ]),
  add_listResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type ListsModel = { [k in keyof typeof ListsModel]: UnwrapSchema<(typeof ListsModel)[k]> }
