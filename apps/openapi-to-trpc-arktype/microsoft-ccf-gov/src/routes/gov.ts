import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  EncryptedRecoveryShareSchema,
  GetCommitOutSchema,
  GetTxStatusOutSchema,
  IdentityTypeSchema,
  JavascriptAppCaseSchema,
  JavascriptAppSchema,
  JavascriptModulesSchema,
  JoinPolicySchema,
  JsonSchema,
  JwkInfoSchema,
  MemberSchema,
  MembersSchema,
  NodeSchema,
  NodesSchema,
  ProposalListSchema,
  ProposalSchema,
  RecoveryResponseSchema,
  ServiceInfoSchema,
  StateDigestSchema,
  TransactionIdSchema,
  TransactionSchema,
  Uint64Schema,
  UserSchema,
  UsersSchema,
} from '../components'

const t = initTRPC.create()

export const govRouter = t.router({
  getGovApi: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovCommit: t.procedure
    .input(
      type({
        'api-version?': 'string',
        'view_history?': BooleanSchema,
        'view_history_since?': Uint64Schema,
      }),
    )
    .output(GetCommitOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposals: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(ProposalListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalId: t.procedure
    .input(type({ proposalId: type('string').and(/^[a-f0-9]{64}$/), 'api-version?': 'string' }))
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalIdActions: t.procedure
    .input(type({ proposalId: type('string').and(/^[a-f0-9]{64}$/), 'api-version?': 'string' }))
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersProposalsProposalIdBallotsMemberId: t.procedure
    .input(
      type({
        proposalId: type('string').and(/^[a-f0-9]{64}$/),
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsProposalIdBallotsMemberIdSubmit: t.procedure
    .input(
      type({
        proposalId: type('string').and(/^[a-f0-9]{64}$/),
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': 'string',
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsProposalIdWithdraw: t.procedure
    .input(type({ proposalId: type('string').and(/^[a-f0-9]{64}$/), 'api-version?': 'string' }))
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersProposalsCreate: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovMembersStateDigestsMemberId: t.procedure
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': 'string',
      }),
    )
    .output(StateDigestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersStateDigestsMemberIdAck: t.procedure
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovMembersStateDigestsMemberIdUpdate: t.procedure
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': 'string',
      }),
    )
    .output(StateDigestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovReceipt: t.procedure
    .input(type({ 'api-version?': 'string', transaction_id: TransactionIdSchema }))
    .output(JsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovReceiptCose: t.procedure
    .input(
      type({
        'api-version?': 'string',
        transaction_id: TransactionIdSchema,
        'identity_type?': IdentityTypeSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovRecoveryEncryptedSharesMemberId: t.procedure
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': 'string',
      }),
    )
    .output(EncryptedRecoveryShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGovRecoveryMembersMemberIdRecover: t.procedure
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': 'string',
      }),
    )
    .output(RecoveryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceConstitution: t.procedure.input(type({ 'api-version?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGovServiceInfo: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(ServiceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptApp: t.procedure
    .input(type({ 'api-version?': 'string', 'case?': JavascriptAppCaseSchema }))
    .output(JavascriptAppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptModules: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(JavascriptModulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJavascriptModulesModuleName: t.procedure
    .input(type({ moduleName: 'string', 'api-version?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJoinPolicy: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(JoinPolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceJwk: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(JwkInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceMembers: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceMembersMemberId: t.procedure
    .input(
      type({
        memberId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': 'string',
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceNodes: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(NodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceNodesNodeId: t.procedure
    .input(
      type({
        nodeId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': 'string',
      }),
    )
    .output(NodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceTransactionsCommit: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceTransactionsTransactionId: t.procedure
    .input(
      type({ transactionId: type('string').and(/^[0-9]+\.[0-9]+$/), 'api-version?': 'string' }),
    )
    .output(TransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceUsers: t.procedure
    .input(type({ 'api-version?': 'string' }))
    .output(UsersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovServiceUsersUserId: t.procedure
    .input(
      type({
        userId: type('string')
          .and(/^([a-f0-9]{64}|did:key:z[1-9A-HJ-NP-Za-km-z]+)$/)
          .narrow((data, ctx) => [...data].length <= 3552 || ctx.mustBe('at most 3552 characters')),
        'api-version?': 'string',
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovTx: t.procedure
    .input(type({ 'api-version?': 'string', transaction_id: TransactionIdSchema }))
    .output(GetTxStatusOutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
