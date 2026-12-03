import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EntitiesBatchResponseSchema,
  EntitiesQueryResponseSchema,
  EntityAncestryResponseSchema,
  EntitySchema,
  JsonObjectSchema,
} from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntities: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        'limit?': 'number.integer >= 0',
        'filter?': 'string[]',
        'offset?': 'number.integer >= 0',
        'after?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'order?': 'string[]',
      }),
    )
    .output(type(EntitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByUidUid: t.procedure
    .input(type({ uid: 'string' }))
    .output(EntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEntitiesByUidUid: t.procedure.input(type({ uid: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEntitiesByNameKindNamespaceName: t.procedure
    .input(type({ kind: 'string', namespace: 'string', name: 'string' }))
    .output(EntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByNameKindNamespaceNameAncestry: t.procedure
    .input(type({ kind: 'string', namespace: 'string', name: 'string' }))
    .output(EntityAncestryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesByRefs: t.procedure
    .input(
      type({
        'filter?': 'string[]',
        entityRefs: 'string[]',
        'fields?': 'string[]',
        'query?': JsonObjectSchema,
      }),
    )
    .output(EntitiesBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesByQuery: t.procedure
    .input(
      type({
        'fields?': 'string[]',
        'limit?': 'number.integer >= 0',
        'offset?': 'number.integer >= 0',
        'orderField?': type(type('string').describe('A two-item tuple of [field, order].')).array(),
        'cursor?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'filter?': 'string[]',
        'totalItems?': "'include' | 'exclude'",
        'fullTextFilterTerm?': 'string',
        'fullTextFilterFields?': 'string[]',
      }),
    )
    .output(EntitiesQueryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesByQuery: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': 'number',
        'offset?': 'number',
        'orderBy?': type(type({ field: 'string', order: "'asc' | 'desc'" })).array(),
        'fullTextFilter?': type({ 'term?': 'string', 'fields?': 'string[]' }),
        'fields?': 'string[]',
        'totalItems?': type("'include' | 'exclude'").describe(
          "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
        ),
        'query?': JsonObjectSchema,
      }),
    )
    .output(EntitiesQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
