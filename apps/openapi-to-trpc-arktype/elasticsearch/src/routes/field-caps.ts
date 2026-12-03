import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalFieldCapsFieldCapabilitySchema,
  TypesExpandWildcardsSchema,
  TypesFieldsSchema,
  TypesIndicesSchema,
  TypesMappingRuntimeFieldsSchema,
  TypesQueryDslQueryContainerSchema,
} from '../components'

const t = initTRPC.create()

export const fieldCapsRouter = t.router({
  getFieldCaps: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'fields?': TypesFieldsSchema,
        'ignore_unavailable?': 'boolean',
        'include_unmapped?': 'boolean',
        'filters?': 'string | string[]',
        'types?': 'string[]',
        'include_empty_fields?': 'boolean',
        'index_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
        ),
      }),
    )
    .output(
      type({
        indices: TypesIndicesSchema.describe(
          'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
        ),
        fields: type({ '[string]': type({ '[string]': GlobalFieldCapsFieldCapabilitySchema }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFieldCaps: t.procedure
    .input(
      type({
        'allow_no_indices?': 'boolean',
        'expand_wildcards?': TypesExpandWildcardsSchema,
        'fields?': TypesFieldsSchema,
        'ignore_unavailable?': 'boolean',
        'include_unmapped?': 'boolean',
        'filters?': 'string | string[]',
        'types?': 'string[]',
        'include_empty_fields?': 'boolean',
        'index_filter?': TypesQueryDslQueryContainerSchema.describe(
          'Filter indices if the provided query rewrites to `match_none` on every shard.\n\nIMPORTANT: The filtering is done on a best-effort basis, it uses index statistics and mappings to rewrite queries to `match_none` instead of fully running the request.\nFor instance a range query over a date field can rewrite to `match_none` if all documents within a shard (including deleted documents) are outside of the provided range.\nHowever, not all queries can rewrite to `match_none` so this API may return an index even if the provided filter matches no document.',
        ),
        'runtime_mappings?': TypesMappingRuntimeFieldsSchema.describe(
          'Define ad-hoc runtime fields in the request similar to the way it is done in search requests.\nThese fields exist only as part of the query and take precedence over fields defined with the same name in the index mappings.',
        ),
      }),
    )
    .output(
      type({
        indices: TypesIndicesSchema.describe(
          'The list of indices where this field has the same type family, or null if all indices have the same type family for the field.',
        ),
        fields: type({ '[string]': type({ '[string]': GlobalFieldCapsFieldCapabilitySchema }) }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
