import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateMembershipRequestSchema,
  EmptyResponseSchema,
  MembershipCompactSchema,
  MembershipRequestSchema,
  MembershipResponseSchema,
  NextPageSchema,
} from '../components'

const t = initTRPC.create()

export const membershipsRouter = t.router({
  getMemberships: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'parent?': 'string',
        'member?': 'string',
        'resource_subtype?': "'project_membership'",
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'string',
        'opt_fields?': type("'offset' | 'path' | 'uri'").array(),
      }),
    )
    .output(type({ 'data?': type(MembershipCompactSchema).array(), 'next_page?': NextPageSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMemberships: t.procedure
    .input(type({ 'opt_pretty?': 'boolean', 'data?': CreateMembershipRequestSchema }))
    .output(type({ 'data?': MembershipResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMembershipsMembershipGid: t.procedure
    .input(type({ membership_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': MembershipResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMembershipsMembershipGid: t.procedure
    .input(
      type({
        membership_gid: 'string',
        'opt_pretty?': 'boolean',
        'data?': MembershipRequestSchema,
      }),
    )
    .output(type({ 'data?': MembershipResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMembershipsMembershipGid: t.procedure
    .input(type({ membership_gid: 'string', 'opt_pretty?': 'boolean' }))
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
