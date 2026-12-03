import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClubMemberSchema,
  ClubRelationsSchema,
  ClubSchema,
  ClubSearchQueryCategorySchema,
  ClubSearchQueryOrderbySchema,
  ClubSearchQueryTypeSchema,
  ClubStaffSchema,
  ClubsSearchSchema,
  PaginationSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const clubsRouter = t.router({
  getClubsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': ClubSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubsIdMembers: t.procedure
    .input(type({ id: 'number.integer', 'page?': 'number.integer' }))
    .output(type(PaginationSchema).and(ClubMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubsIdStaff: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ClubStaffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubsIdRelations: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ClubRelationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClubs: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'q?': 'string',
        'type?': ClubSearchQueryTypeSchema,
        'category?': ClubSearchQueryCategorySchema,
        'order_by?': ClubSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
      }),
    )
    .output(ClubsSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
