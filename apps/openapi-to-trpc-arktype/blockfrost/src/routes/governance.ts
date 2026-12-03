import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommitteeSchema,
  CommitteeVotesSchema,
  DrepDelegatorsSchema,
  DrepMetadataSchema,
  DrepSchema,
  DrepUpdatesSchema,
  DrepVotesSchema,
  DrepsSchema,
  ProposalMetadataSchema,
  ProposalMetadataV2Schema,
  ProposalParametersSchema,
  ProposalSchema,
  ProposalVotesSchema,
  ProposalWithdrawalsSchema,
  ProposalsSchema,
} from '../components'

const t = initTRPC.create()

export const governanceRouter = t.router({
  getGovernanceCommittee: t.procedure.output(CommitteeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGovernanceCommitteeVotes: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CommitteeVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceCommitteeCcIdVotes: t.procedure
    .input(
      type({
        cc_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(CommitteeVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDreps: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
        'order_by?': "'amount'",
        'retired?': 'boolean',
        'expired?': 'boolean',
      }),
    )
    .output(DrepsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDrepsDrepId: t.procedure
    .input(type({ drep_id: 'string' }))
    .output(DrepSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDrepsDrepIdDelegators: t.procedure
    .input(
      type({
        drep_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(DrepDelegatorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDrepsDrepIdMetadata: t.procedure
    .input(type({ drep_id: 'string' }))
    .output(DrepMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDrepsDrepIdUpdates: t.procedure
    .input(
      type({
        drep_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(DrepUpdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceDrepsDrepIdVotes: t.procedure
    .input(
      type({
        drep_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(DrepVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposals: t.procedure
    .input(
      type({
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ProposalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsTxHashCertIndex: t.procedure
    .input(type({ tx_hash: 'string', cert_index: 'number.integer' }))
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsTxHashCertIndexParameters: t.procedure
    .input(type({ tx_hash: 'string', cert_index: 'number.integer' }))
    .output(ProposalParametersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsTxHashCertIndexWithdrawals: t.procedure
    .input(
      type({
        tx_hash: 'string',
        cert_index: 'number.integer',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ProposalWithdrawalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsTxHashCertIndexVotes: t.procedure
    .input(
      type({
        tx_hash: 'string',
        cert_index: 'number.integer',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ProposalVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsTxHashCertIndexMetadata: t.procedure
    .input(type({ tx_hash: 'string', cert_index: 'number.integer' }))
    .output(ProposalMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsGovActionId: t.procedure
    .input(type({ gov_action_id: 'string' }))
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsGovActionIdParameters: t.procedure
    .input(type({ gov_action_id: 'string' }))
    .output(ProposalParametersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsGovActionIdWithdrawals: t.procedure
    .input(
      type({
        gov_action_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ProposalWithdrawalsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsGovActionIdVotes: t.procedure
    .input(
      type({
        gov_action_id: 'string',
        'count?': 'number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= 1 & number.integer <= 21474836',
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(ProposalVotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGovernanceProposalsGovActionIdMetadata: t.procedure
    .input(type({ gov_action_id: 'string' }))
    .output(ProposalMetadataV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
