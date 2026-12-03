import { t, type UnwrapSchema } from 'elysia'
import { FilterNameSchema, FilterValuesSchema } from '../../components/schemas'

export const ListimagescanfindingaggregationsModel = {
  ListImageScanFindingAggregationsQuery: t.Object({ nextToken: t.Optional(t.String()) }),
  ListImageScanFindingAggregationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListImageScanFindingAggregationsBody: t.Object({
    filter: t.Optional(
      t.Object(
        {
          name: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
          values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
        },
        {
          description:
            'A filter name and value pair that is used to return a more specific list of results from a list operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
        },
      ),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 65535,
        description:
          'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
      }),
    ),
  }),
} as const

export type ListimagescanfindingaggregationsModel = {
  [k in keyof typeof ListimagescanfindingaggregationsModel]: UnwrapSchema<
    (typeof ListimagescanfindingaggregationsModel)[k]
  >
}
