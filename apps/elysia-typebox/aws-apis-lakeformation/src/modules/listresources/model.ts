import { t, type UnwrapSchema } from 'elysia'
import { FilterConditionSchema } from '../../components/schemas'

export const ListresourcesModel = {
  ListResourcesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListResourcesBody: t.Object({
    FilterConditionList: t.Optional(
      t.Array(FilterConditionSchema, {
        minItems: 1,
        maxItems: 20,
        description:
          'Any applicable row-level and/or column-level filtering conditions for the resources.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'The maximum number of resource results.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        description:
          'A continuation token, if this is not the first call to retrieve these resources.',
      }),
    ),
  }),
} as const

export type ListresourcesModel = {
  [k in keyof typeof ListresourcesModel]: UnwrapSchema<(typeof ListresourcesModel)[k]>
}
