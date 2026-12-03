import { Hono } from 'hono'
import {
  getGovernanceCommitteeHandler,
  getGovernanceCommitteeVotesHandler,
  getGovernanceCommitteeCcIdVotesHandler,
  getGovernanceDrepsHandler,
  getGovernanceDrepsDrepIdHandler,
  getGovernanceDrepsDrepIdDelegatorsHandler,
  getGovernanceDrepsDrepIdMetadataHandler,
  getGovernanceDrepsDrepIdUpdatesHandler,
  getGovernanceDrepsDrepIdVotesHandler,
  getGovernanceProposalsHandler,
  getGovernanceProposalsTxHashCertIndexHandler,
  getGovernanceProposalsTxHashCertIndexParametersHandler,
  getGovernanceProposalsTxHashCertIndexWithdrawalsHandler,
  getGovernanceProposalsTxHashCertIndexVotesHandler,
  getGovernanceProposalsTxHashCertIndexMetadataHandler,
  getGovernanceProposalsGovActionIdHandler,
  getGovernanceProposalsGovActionIdParametersHandler,
  getGovernanceProposalsGovActionIdWithdrawalsHandler,
  getGovernanceProposalsGovActionIdVotesHandler,
  getGovernanceProposalsGovActionIdMetadataHandler,
} from '../routes'

export const governanceHandler = new Hono()
  .get(
    '/governance/committee',
    getGovernanceCommitteeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/committee/votes',
    getGovernanceCommitteeVotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/committee/:cc_id/votes',
    getGovernanceCommitteeCcIdVotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/dreps',
    getGovernanceDrepsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/dreps/:drep_id',
    getGovernanceDrepsDrepIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/dreps/:drep_id/delegators',
    getGovernanceDrepsDrepIdDelegatorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/dreps/:drep_id/metadata',
    getGovernanceDrepsDrepIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/dreps/:drep_id/updates',
    getGovernanceDrepsDrepIdUpdatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/dreps/:drep_id/votes',
    getGovernanceDrepsDrepIdVotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals',
    getGovernanceProposalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals/:tx_hash/:cert_index',
    getGovernanceProposalsTxHashCertIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals/:tx_hash/:cert_index/parameters',
    getGovernanceProposalsTxHashCertIndexParametersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals/:tx_hash/:cert_index/withdrawals',
    getGovernanceProposalsTxHashCertIndexWithdrawalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals/:tx_hash/:cert_index/votes',
    getGovernanceProposalsTxHashCertIndexVotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals/:tx_hash/:cert_index/metadata',
    getGovernanceProposalsTxHashCertIndexMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals/:gov_action_id',
    getGovernanceProposalsGovActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals/:gov_action_id/parameters',
    getGovernanceProposalsGovActionIdParametersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals/:gov_action_id/withdrawals',
    getGovernanceProposalsGovActionIdWithdrawalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals/:gov_action_id/votes',
    getGovernanceProposalsGovActionIdVotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/governance/proposals/:gov_action_id/metadata',
    getGovernanceProposalsGovActionIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
