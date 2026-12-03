import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  get_groupsParams: t.Object({ name: t.String() }),
  get_groupsResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_groupsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  replace_groupParams: t.Object({ name: t.String() }),
  replace_groupBody: t.Intersect([
    t.Object({ name: t.Optional(t.Unknown()) }),
    t.Unknown(),
    t.Unknown(),
  ]),
  replace_groupResponse200: t.Intersect([t.Unknown(), t.Unknown(), t.Unknown()]),
  replace_groupResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  replace_groupResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_groupParams: t.Object({ name: t.String() }),
  delete_groupResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_groupResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_groupResponse404: t.Unknown(),
  list_groupsResponse200: t.Intersect([
    t.Object({
      groups: t.Optional(
        t.Array(
          t.Intersect([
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
            }),
          ]),
        ),
      ),
    }),
    t.Unknown(),
  ]),
  list_groupsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  add_groupBody: t.Intersect([
    t.Object({
      name: t.Optional(
        t.Union([
          t.String({ example: 'test_group', description: 'Group name' }),
          t.Array(t.String(), {
            example: ['test1', 'test2', 'test3'],
            description: 'array of group names',
          }),
        ]),
      ),
    }),
    t.Object({
      comment: t.Optional(
        t.Union([
          t.String({
            example: 'Some comment for this group',
            description: 'User-provided free-text comment for this group',
            default: null,
          }),
          t.Null(),
        ]),
      ),
    }),
    t.Object({
      enabled: t.Optional(
        t.Boolean({ example: true, description: 'Status of item', default: true }),
      ),
    }),
  ]),
  add_groupResponse201: t.Intersect([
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
                      t.String({ description: 'Group that was added to the database' }),
                    ),
                  }),
                  {
                    description: 'Array of groups that were successfully added to the database.\n',
                  },
                ),
              ),
              errors: t.Optional(
                t.Array(
                  t.Object({
                    item: t.Optional(
                      t.String({ description: 'Group that could not be added to the database' }),
                    ),
                    error: t.Optional(t.String({ description: 'Error message' })),
                  }),
                  { description: 'Array of errors that occurred during processing.\n' },
                ),
              ),
            },
            {
              example: {
                success: [{ item: 'Home-Automation' }, { item: 'Children' }],
                errors: [{ item: 'Garden', error: 'The item is already present' }],
              },
              description:
                'Object containing the number of groups that were successfully\nadded to the database and the number of groups that could not be\nadded to the database.\n',
            },
          ),
          t.Null(),
        ]),
      ),
    }),
    t.Unknown(),
  ]),
  add_groupResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  add_groupResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
