import { t, type UnwrapSchema } from 'elysia'
import { ListNotificationRulesFilterSchema } from '../../components/schemas'

export const ListnotificationrulesModel = {
  ListNotificationRulesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListNotificationRulesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListNotificationRulesBody: t.Object({
    Filters: t.Optional(
      t.Array(ListNotificationRulesFilterSchema, {
        description:
          '<p>The filters to use to return information by service or resource type. For valid values, see <a>ListNotificationRulesFilter</a>.</p> <note> <p>A filter with the same name can appear more than once when used with OR statements. Filters with different names should be applied with AND statements.</p> </note>',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '^[\\w/+=]+$',
        description:
          'An enumeration token that, when provided in a request, returns the next batch of the results.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'A non-negative integer used to limit the number of returned results. The maximum number of results that can be returned is 100.',
      }),
    ),
  }),
} as const

export type ListnotificationrulesModel = {
  [k in keyof typeof ListnotificationrulesModel]: UnwrapSchema<
    (typeof ListnotificationrulesModel)[k]
  >
}
