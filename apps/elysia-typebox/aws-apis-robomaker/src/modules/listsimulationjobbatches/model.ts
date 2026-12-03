import { t, type UnwrapSchema } from 'elysia'
import { FilterSchema } from '../../components/schemas'

export const ListsimulationjobbatchesModel = {
  ListSimulationJobBatchesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListSimulationJobBatchesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSimulationJobBatchesBody: t.Object({
    nextToken: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9_.\\-\\/+=]*',
        minLength: 1,
        maxLength: 2048,
        description:
          "If the previous paginated request did not return all of the remaining results, the response object's <code>nextToken</code> parameter value is set to a token. To retrieve the next set of results, call <code>ListSimulationJobBatches</code> again and assign that token to the request object's <code>nextToken</code> parameter. If there are no remaining results, the previous response object's NextToken parameter is set to null. ",
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'When this parameter is used, <code>ListSimulationJobBatches</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListSimulationJobBatches</code> request with the returned <code>nextToken</code> value. ',
      }),
    ),
    filters: t.Optional(
      t.Array(FilterSchema, {
        minItems: 1,
        maxItems: 1,
        description: 'Optional filters to limit results.',
      }),
    ),
  }),
} as const

export type ListsimulationjobbatchesModel = {
  [k in keyof typeof ListsimulationjobbatchesModel]: UnwrapSchema<
    (typeof ListsimulationjobbatchesModel)[k]
  >
}
