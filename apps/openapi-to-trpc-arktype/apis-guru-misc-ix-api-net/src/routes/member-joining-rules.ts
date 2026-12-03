import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  MemberJoiningRuleRequestSchema,
  MemberJoiningRuleSchema,
  MemberJoiningRuleUpdatePartialSchema,
  MemberJoiningRuleUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const memberJoiningRulesRouter = t.router({
  getMemberJoiningRules: t.procedure
    .input(type({ 'id?': 'string[]', 'network_service?': 'string' }))
    .output(type(MemberJoiningRuleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMemberJoiningRules: t.procedure
    .input(MemberJoiningRuleRequestSchema)
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberJoiningRulesId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(MemberJoiningRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMemberJoiningRulesId: t.procedure
    .input(type({ id: type('string').describe(''), body: MemberJoiningRuleUpdateSchema }))
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMemberJoiningRulesId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMemberJoiningRulesId: t.procedure
    .input(type({ id: type('string').describe(''), body: MemberJoiningRuleUpdatePartialSchema }))
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
