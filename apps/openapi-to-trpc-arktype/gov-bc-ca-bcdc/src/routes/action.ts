import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const actionRouter = t.router({
  getActionOrganizationActivityList: t.procedure.input(type({ 'id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionOrganizationActivityListHtml: t.procedure.input(type({ 'id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionOrganizationAutocomplete: t.procedure
    .input(type({ 'q?': 'string', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationFollowerCount: t.procedure.input(type({ 'id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionOrganizationFollowerList: t.procedure.input(type({ 'id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionOrganizationList: t.procedure
    .input(type({ 'offset?': 'number.integer', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationListForUser: t.procedure
    .input(type({ 'permission?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionOrganizationRevisionList: t.procedure.input(type({ 'id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionOrganizationShow: t.procedure
    .input(type({ 'id?': 'string', 'include_datasets?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageActivityList: t.procedure
    .input(type({ 'id?': 'string', 'offset?': 'number.integer', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageActivityListHtml: t.procedure
    .input(type({ 'id?': 'string', 'offset?': 'number.integer', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageAutocomplete: t.procedure
    .input(type({ 'q?': 'string', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageList: t.procedure
    .input(type({ 'offset?': 'number.integer', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageRelationshipsList: t.procedure
    .input(type({ 'id?': 'string', 'id2?': 'string', 'rel?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionPackageRevisionList: t.procedure.input(type({ 'id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionPackageSearch: t.procedure.input(type({ 'q?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionPackageShow: t.procedure.input(type({ 'id?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionRelatedList: t.procedure
    .input(
      type({
        'id?': 'string',
        'dataset?': 'string',
        'type_filter?': 'string',
        'sort?': 'string',
        'featured?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionResourceSearch: t.procedure
    .input(
      type({
        'query?': 'string',
        'fields?': 'string',
        'order_by?': 'string',
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionResourceShow: t.procedure
    .input(type({ 'id?': 'string', 'include_tracking?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionStatusShow: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionTagList: t.procedure
    .input(type({ 'offset?': 'number.integer', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
