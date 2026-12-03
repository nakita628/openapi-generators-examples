import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ListreplacepermissionassociationsworkModel = {
  ListReplacePermissionAssociationsWorkQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListReplacePermissionAssociationsWorkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListReplacePermissionAssociationsWorkBody: t.Object({
    workIds: t.Optional(
      t.Array(StringSchema, {
        description:
          'A list of IDs. These values come from the <code>id</code>field of the <code>replacePermissionAssociationsWork</code>structure returned by the <a>ReplacePermissionAssociations</a> operation. ',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['IN_PROGRESS', 'COMPLETED', 'FAILED'], {
        description:
          'Specifies that you want to see only the details about requests with a status that matches this value.',
        default: undefined,
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          "Specifies that you want to receive the next page of results. Valid only if you received a <code>NextToken</code> response in the previous request. If you did, it indicates that more output is available. Set this parameter to the value provided by the previous call's <code>NextToken</code> response to request the next page of results.",
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        description:
          'Specifies the total number of results that you want included on each page of the response. If you do not include this parameter, it defaults to a value that is specific to the operation. If additional items exist beyond the number you specify, the <code>NextToken</code> response element is returned with a value (not null). Include the specified value as the <code>NextToken</code> request parameter in the next call to the operation to get the next part of the results. Note that the service might return fewer results than the maximum even when there are more results available. You should check <code>NextToken</code> after every operation to ensure that you receive all of the results.',
      }),
    ),
  }),
} as const

export type ListreplacepermissionassociationsworkModel = {
  [k in keyof typeof ListreplacepermissionassociationsworkModel]: UnwrapSchema<
    (typeof ListreplacepermissionassociationsworkModel)[k]
  >
}
