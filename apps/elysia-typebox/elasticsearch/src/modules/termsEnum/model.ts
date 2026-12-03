import { t, type UnwrapSchema } from 'elysia'
import {
  TypesDurationSchema,
  TypesFieldSchema,
  TypesShardStatisticsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../../components/schemas'

export const TermsEnumModel = {
  termsEnumParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  termsEnumBody: t.Object({
    field: TypesFieldSchema,
    size: t.Optional(
      t.Number({ description: 'The number of matching terms to return.', default: 10 }),
    ),
    timeout: t.Optional(TypesDurationSchema),
    case_insensitive: t.Optional(
      t.Boolean({
        description:
          'When `true`, the provided search string is matched against index terms without case sensitivity.',
        default: false,
      }),
    ),
    index_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    string: t.Optional(
      t.String({
        description:
          "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
      }),
    ),
    search_after: t.Optional(
      t.String({
        description:
          'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
      }),
    ),
  }),
  termsEnumResponse200: t.Object({
    _shards: TypesShardStatisticsSchema,
    terms: t.Array(t.String()),
    complete: t.Boolean({
      description:
        'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
    }),
  }),
  termsEnum1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  termsEnum1Body: t.Object({
    field: TypesFieldSchema,
    size: t.Optional(
      t.Number({ description: 'The number of matching terms to return.', default: 10 }),
    ),
    timeout: t.Optional(TypesDurationSchema),
    case_insensitive: t.Optional(
      t.Boolean({
        description:
          'When `true`, the provided search string is matched against index terms without case sensitivity.',
        default: false,
      }),
    ),
    index_filter: t.Optional(TypesQueryDslQueryContainerSchema),
    string: t.Optional(
      t.String({
        description:
          "The string to match at the start of indexed terms.\nIf it is not provided, all terms in the field are considered.\n\n> info\n> The prefix string cannot be larger than the largest possible keyword value, which is Lucene's term byte-length limit of 32766.",
      }),
    ),
    search_after: t.Optional(
      t.String({
        description:
          'The string after which terms in the index should be returned.\nIt allows for a form of pagination if the last result from one request is passed as the `search_after` parameter for a subsequent request.',
      }),
    ),
  }),
  termsEnum1Response200: t.Object({
    _shards: TypesShardStatisticsSchema,
    terms: t.Array(t.String()),
    complete: t.Boolean({
      description:
        'If `false`, the returned terms set may be incomplete and should be treated as approximate.\nThis can occur due to a few reasons, such as a request timeout or a node error.',
    }),
  }),
} as const

export type TermsEnumModel = {
  [k in keyof typeof TermsEnumModel]: UnwrapSchema<(typeof TermsEnumModel)[k]>
}
