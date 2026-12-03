import { t, type UnwrapSchema } from 'elysia'

export const GroupsModel = {
  GetGroupsQuery: t.Object({ NextToken: t.Optional(t.String()) }),
  GetGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetGroupsBody: t.Object({
    NextToken: t.Optional(
      t.String({ minLength: 1, maxLength: 100, description: 'Pagination token.' }),
    ),
  }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
