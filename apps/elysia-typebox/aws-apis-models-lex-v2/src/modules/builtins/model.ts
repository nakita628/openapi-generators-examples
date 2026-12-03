import { t, type UnwrapSchema } from 'elysia'
import {
  BuiltInIntentSortAttributeSchema,
  BuiltInSlotTypeSortAttributeSchema,
  SortOrderSchema,
} from '../../components/schemas'

export const BuiltinsModel = {
  ListBuiltInIntentsParams: t.Object({ localeId: t.String() }),
  ListBuiltInIntentsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListBuiltInIntentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBuiltInIntentsBody: t.Object({
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(t.Intersect([BuiltInIntentSortAttributeSchema, t.Unknown()])),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Specifies attributes for sorting a list of built-in intents.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 20,
        maximum: 20,
        description:
          'The maximum number of built-in intents to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'If the response from the <code>ListBuiltInIntents</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      }),
    ),
  }),
  ListBuiltInSlotTypesParams: t.Object({ localeId: t.String() }),
  ListBuiltInSlotTypesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListBuiltInSlotTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListBuiltInSlotTypesBody: t.Object({
    sortBy: t.Optional(
      t.Object(
        {
          attribute: t.Optional(t.Intersect([BuiltInSlotTypeSortAttributeSchema, t.Unknown()])),
          order: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
        },
        { description: 'Specifies attributes for sorting a list of built-in slot types.' },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 20,
        maximum: 20,
        description:
          'The maximum number of built-in slot types to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          'If the response from the <code>ListBuiltInSlotTypes</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response. Use that token in the <code>nextToken</code> parameter to return the next page of results.',
      }),
    ),
  }),
} as const

export type BuiltinsModel = {
  [k in keyof typeof BuiltinsModel]: UnwrapSchema<(typeof BuiltinsModel)[k]>
}
