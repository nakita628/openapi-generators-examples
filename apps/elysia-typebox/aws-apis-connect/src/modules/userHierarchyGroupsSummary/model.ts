import { t, type UnwrapSchema } from 'elysia'

export const UserHierarchyGroupsSummaryModel = {
  ListUserHierarchyGroupsParams: t.Object({
    InstanceId: t.String({ minLength: 1, maxLength: 100 }),
  }),
  ListUserHierarchyGroupsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListUserHierarchyGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type UserHierarchyGroupsSummaryModel = {
  [k in keyof typeof UserHierarchyGroupsSummaryModel]: UnwrapSchema<
    (typeof UserHierarchyGroupsSummaryModel)[k]
  >
}
