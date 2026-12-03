import { t, type UnwrapSchema } from 'elysia'
import { ListEventTypesFilterSchema } from '../../components/schemas'

export const ListeventtypesModel = {
  ListEventTypesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListEventTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListEventTypesBody: t.Object({
    Filters: t.Optional(
      t.Array(ListEventTypesFilterSchema, {
        description: 'The filters to use to return information by service or resource type.',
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
          'A non-negative integer used to limit the number of returned results. The default number is 50. The maximum number of results that can be returned is 100.',
      }),
    ),
  }),
} as const

export type ListeventtypesModel = {
  [k in keyof typeof ListeventtypesModel]: UnwrapSchema<(typeof ListeventtypesModel)[k]>
}
