import { t, type UnwrapSchema } from 'elysia'
import { ActionIDsSchema } from '../../components/schemas'

export const ListsourceserveractionsModel = {
  ListSourceServerActionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListSourceServerActionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSourceServerActionsBody: t.Object({
    filters: t.Optional(
      t.Object(
        { actionIDs: t.Optional(t.Intersect([ActionIDsSchema, t.Unknown()])) },
        { description: 'Source server post migration custom action filters.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'Maximum amount of items to return when listing source server post migration custom actions.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description: 'Next token to use when listing source server post migration custom actions.',
      }),
    ),
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description: 'Source server ID.',
    }),
  }),
} as const

export type ListsourceserveractionsModel = {
  [k in keyof typeof ListsourceserveractionsModel]: UnwrapSchema<
    (typeof ListsourceserveractionsModel)[k]
  >
}
