import { Elysia } from 'elysia'
import {
  CommitteeSchema,
  CommitteeVotesSchema,
  DrepSchema,
  DrepDelegatorsSchema,
  DrepMetadataSchema,
  DrepUpdatesSchema,
  DrepVotesSchema,
  DrepsSchema,
  ProposalSchema,
  ProposalMetadataSchema,
  ProposalMetadataV2Schema,
  ProposalParametersSchema,
  ProposalVotesSchema,
  ProposalWithdrawalsSchema,
  ProposalsSchema,
} from '../../components/schemas'
import { GovernanceModel } from './model'

export const governance = new Elysia()
  .model({
    Committee: CommitteeSchema,
    CommitteeVotes: CommitteeVotesSchema,
    Drep: DrepSchema,
    DrepDelegators: DrepDelegatorsSchema,
    DrepMetadata: DrepMetadataSchema,
    DrepUpdates: DrepUpdatesSchema,
    DrepVotes: DrepVotesSchema,
    Dreps: DrepsSchema,
    Proposal: ProposalSchema,
    ProposalMetadata: ProposalMetadataSchema,
    ProposalMetadataV2: ProposalMetadataV2Schema,
    ProposalParameters: ProposalParametersSchema,
    ProposalVotes: ProposalVotesSchema,
    ProposalWithdrawals: ProposalWithdrawalsSchema,
    Proposals: ProposalsSchema,
  })
  .get('/governance/committee', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'Committee',
      400: GovernanceModel.getGovernanceCommitteeResponse400,
      403: GovernanceModel.getGovernanceCommitteeResponse403,
      404: GovernanceModel.getGovernanceCommitteeResponse404,
      418: GovernanceModel.getGovernanceCommitteeResponse418,
      429: GovernanceModel.getGovernanceCommitteeResponse429,
      500: GovernanceModel.getGovernanceCommitteeResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Constitutional committee',
      description:
        'Information about the currently active constitutional committee\n\nWhen `is_dissolved` is `true`, the committee has been removed by an enacted `NoConfidence` governance action; `quorum` and `members` still describe the last seated committee for historical reference.\n',
      operationId: 'getGovernanceCommittee',
    },
  })
  .get('/governance/committee/votes', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovernanceModel.getGovernanceCommitteeVotesQuery,
    response: {
      200: 'CommitteeVotes',
      400: GovernanceModel.getGovernanceCommitteeVotesResponse400,
      403: GovernanceModel.getGovernanceCommitteeVotesResponse403,
      418: GovernanceModel.getGovernanceCommitteeVotesResponse418,
      429: GovernanceModel.getGovernanceCommitteeVotesResponse429,
      500: GovernanceModel.getGovernanceCommitteeVotesResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Constitutional committee votes',
      description:
        'History of all votes cast by constitutional committee members across all committees (current and past). Not scoped to the currently active committee.',
      operationId: 'getGovernanceCommitteeVotes',
    },
  })
  .get('/governance/committee/:cc_id/votes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceCommitteeByCc_idVotesParams,
    query: GovernanceModel.getGovernanceCommitteeByCc_idVotesQuery,
    response: {
      200: 'CommitteeVotes',
      400: GovernanceModel.getGovernanceCommitteeByCc_idVotesResponse400,
      403: GovernanceModel.getGovernanceCommitteeByCc_idVotesResponse403,
      418: GovernanceModel.getGovernanceCommitteeByCc_idVotesResponse418,
      429: GovernanceModel.getGovernanceCommitteeByCc_idVotesResponse429,
      500: GovernanceModel.getGovernanceCommitteeByCc_idVotesResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Constitutional committee member votes',
      description:
        'Votes cast under a given constitutional committee credential. Accepts both the CIP-129 hot bech32 (`cc_hot1...`) and the cold bech32 (`cc_cold1...`).\nWhen queried by a cold credential, this returns votes cast by any hot key that the cold key has authorized over time (so the result aggregates across hot-key rotations).',
      operationId: 'getGovernanceCommitteeByCc_idVotes',
    },
  })
  .get('/governance/dreps', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovernanceModel.getGovernanceDrepsQuery,
    response: {
      200: 'Dreps',
      400: GovernanceModel.getGovernanceDrepsResponse400,
      403: GovernanceModel.getGovernanceDrepsResponse403,
      418: GovernanceModel.getGovernanceDrepsResponse418,
      429: GovernanceModel.getGovernanceDrepsResponse429,
      500: GovernanceModel.getGovernanceDrepsResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Delegate Representatives (DReps)',
      description: 'Return the information about Delegate Representatives (DReps)',
      operationId: 'getGovernanceDreps',
    },
  })
  .get('/governance/dreps/:drep_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceDrepsByDrep_idParams,
    response: {
      200: 'Drep',
      400: GovernanceModel.getGovernanceDrepsByDrep_idResponse400,
      403: GovernanceModel.getGovernanceDrepsByDrep_idResponse403,
      418: GovernanceModel.getGovernanceDrepsByDrep_idResponse418,
      429: GovernanceModel.getGovernanceDrepsByDrep_idResponse429,
      500: GovernanceModel.getGovernanceDrepsByDrep_idResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Specific DRep',
      description: 'DRep information.',
      operationId: 'getGovernanceDrepsByDrep_id',
    },
  })
  .get('/governance/dreps/:drep_id/delegators', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceDrepsByDrep_idDelegatorsParams,
    query: GovernanceModel.getGovernanceDrepsByDrep_idDelegatorsQuery,
    response: {
      200: 'DrepDelegators',
      400: GovernanceModel.getGovernanceDrepsByDrep_idDelegatorsResponse400,
      403: GovernanceModel.getGovernanceDrepsByDrep_idDelegatorsResponse403,
      418: GovernanceModel.getGovernanceDrepsByDrep_idDelegatorsResponse418,
      429: GovernanceModel.getGovernanceDrepsByDrep_idDelegatorsResponse429,
      500: GovernanceModel.getGovernanceDrepsByDrep_idDelegatorsResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'DRep delegators',
      description: 'List of Drep delegators.',
      operationId: 'getGovernanceDrepsByDrep_idDelegators',
    },
  })
  .get('/governance/dreps/:drep_id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceDrepsByDrep_idMetadataParams,
    response: {
      200: 'DrepMetadata',
      400: GovernanceModel.getGovernanceDrepsByDrep_idMetadataResponse400,
      403: GovernanceModel.getGovernanceDrepsByDrep_idMetadataResponse403,
      418: GovernanceModel.getGovernanceDrepsByDrep_idMetadataResponse418,
      429: GovernanceModel.getGovernanceDrepsByDrep_idMetadataResponse429,
      500: GovernanceModel.getGovernanceDrepsByDrep_idMetadataResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'DRep metadata',
      description: 'DRep metadata information.',
      operationId: 'getGovernanceDrepsByDrep_idMetadata',
    },
  })
  .get('/governance/dreps/:drep_id/updates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceDrepsByDrep_idUpdatesParams,
    query: GovernanceModel.getGovernanceDrepsByDrep_idUpdatesQuery,
    response: {
      200: 'DrepUpdates',
      400: GovernanceModel.getGovernanceDrepsByDrep_idUpdatesResponse400,
      403: GovernanceModel.getGovernanceDrepsByDrep_idUpdatesResponse403,
      418: GovernanceModel.getGovernanceDrepsByDrep_idUpdatesResponse418,
      429: GovernanceModel.getGovernanceDrepsByDrep_idUpdatesResponse429,
      500: GovernanceModel.getGovernanceDrepsByDrep_idUpdatesResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'DRep updates',
      description: 'List of certificate updates to the DRep.',
      operationId: 'getGovernanceDrepsByDrep_idUpdates',
    },
  })
  .get('/governance/dreps/:drep_id/votes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceDrepsByDrep_idVotesParams,
    query: GovernanceModel.getGovernanceDrepsByDrep_idVotesQuery,
    response: {
      200: 'DrepVotes',
      400: GovernanceModel.getGovernanceDrepsByDrep_idVotesResponse400,
      403: GovernanceModel.getGovernanceDrepsByDrep_idVotesResponse403,
      418: GovernanceModel.getGovernanceDrepsByDrep_idVotesResponse418,
      429: GovernanceModel.getGovernanceDrepsByDrep_idVotesResponse429,
      500: GovernanceModel.getGovernanceDrepsByDrep_idVotesResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'DRep votes',
      description: 'History of Drep votes.',
      operationId: 'getGovernanceDrepsByDrep_idVotes',
    },
  })
  .get('/governance/proposals', ({ query }) => { throw new Error('Not implemented') }, {
    query: GovernanceModel.getGovernanceProposalsQuery,
    response: {
      200: 'Proposals',
      400: GovernanceModel.getGovernanceProposalsResponse400,
      403: GovernanceModel.getGovernanceProposalsResponse403,
      418: GovernanceModel.getGovernanceProposalsResponse418,
      429: GovernanceModel.getGovernanceProposalsResponse429,
      500: GovernanceModel.getGovernanceProposalsResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Proposals',
      description: 'Return the information about Proposals',
      operationId: 'getGovernanceProposals',
    },
  })
  .get('/governance/proposals/:gov_action_id/:cert_index', ({ params }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexParams,
    response: {
      200: 'Proposal',
      400: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexResponse400,
      403: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexResponse403,
      418: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexResponse418,
      429: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexResponse429,
      500: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Specific proposal',
      description: 'Proposal information.',
      operationId: 'getGovernanceProposalsByGov_action_idByCert_index',
    },
  })
  .get('/governance/proposals/:gov_action_id/:cert_index/parameters', ({ params }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexParametersParams,
    response: {
      200: 'ProposalParameters',
      400: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexParametersResponse400,
      403: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexParametersResponse403,
      404: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexParametersResponse404,
      418: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexParametersResponse418,
      429: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexParametersResponse429,
      500: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexParametersResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Specific parameters proposal',
      description: 'Parameters proposal details.',
      operationId: 'getGovernanceProposalsByGov_action_idByCert_indexParameters',
    },
  })
  .get('/governance/proposals/:gov_action_id/:cert_index/withdrawals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexWithdrawalsParams,
    query: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexWithdrawalsQuery,
    response: {
      200: 'ProposalWithdrawals',
      400: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexWithdrawalsResponse400,
      403: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexWithdrawalsResponse403,
      404: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexWithdrawalsResponse404,
      418: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexWithdrawalsResponse418,
      429: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexWithdrawalsResponse429,
      500: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexWithdrawalsResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Specific withdrawals proposal',
      description: 'Withdrawal proposal details.',
      operationId: 'getGovernanceProposalsByGov_action_idByCert_indexWithdrawals',
    },
  })
  .get('/governance/proposals/:gov_action_id/:cert_index/votes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexVotesParams,
    query: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexVotesQuery,
    response: {
      200: 'ProposalVotes',
      400: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexVotesResponse400,
      403: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexVotesResponse403,
      418: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexVotesResponse418,
      429: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexVotesResponse429,
      500: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexVotesResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Proposal votes',
      description: 'History of Proposal votes.',
      operationId: 'getGovernanceProposalsByGov_action_idByCert_indexVotes',
    },
  })
  .get('/governance/proposals/:gov_action_id/:cert_index/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexMetadataParams,
    response: {
      200: 'ProposalMetadata',
      400: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexMetadataResponse400,
      403: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexMetadataResponse403,
      418: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexMetadataResponse418,
      429: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexMetadataResponse429,
      500: GovernanceModel.getGovernanceProposalsByGov_action_idByCert_indexMetadataResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'Specific proposal metadata',
      description:
        'Proposal metadata information.\n\nIf this endpoint returns `404` or empty metadata for a known proposal, the off-chain metadata could not be fetched (e.g. unreachable URL or hash mismatch). Use the [`/governance/proposals/{gov_action_id}/metadata`](#tag/cardano--governance/GET/governance/proposals/{gov_action_id}/metadata) variant instead — it always returns the anchor `url` and `hash` along with an `error` object describing the fetch failure, so you can retrieve the metadata manually if needed.\n',
      operationId: 'getGovernanceProposalsByGov_action_idByCert_indexMetadata',
    },
  })
  .get('/governance/proposals/:gov_action_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceProposalsByGov_action_idParams,
    response: {
      200: 'Proposal',
      400: GovernanceModel.getGovernanceProposalsByGov_action_idResponse400,
      403: GovernanceModel.getGovernanceProposalsByGov_action_idResponse403,
      418: GovernanceModel.getGovernanceProposalsByGov_action_idResponse418,
      429: GovernanceModel.getGovernanceProposalsByGov_action_idResponse429,
      500: GovernanceModel.getGovernanceProposalsByGov_action_idResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'GovActionID proposal',
      description: 'Proposal information.',
      operationId: 'getGovernanceProposalsByGov_action_id',
    },
  })
  .get('/governance/proposals/:gov_action_id/parameters', ({ params }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceProposalsByGov_action_idParametersParams,
    response: {
      200: 'ProposalParameters',
      400: GovernanceModel.getGovernanceProposalsByGov_action_idParametersResponse400,
      403: GovernanceModel.getGovernanceProposalsByGov_action_idParametersResponse403,
      404: GovernanceModel.getGovernanceProposalsByGov_action_idParametersResponse404,
      418: GovernanceModel.getGovernanceProposalsByGov_action_idParametersResponse418,
      429: GovernanceModel.getGovernanceProposalsByGov_action_idParametersResponse429,
      500: GovernanceModel.getGovernanceProposalsByGov_action_idParametersResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'GovActionID Proposal parameters',
      description: 'Parameters proposal details.',
      operationId: 'getGovernanceProposalsByGov_action_idParameters',
    },
  })
  .get('/governance/proposals/:gov_action_id/withdrawals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceProposalsByGov_action_idWithdrawalsParams,
    query: GovernanceModel.getGovernanceProposalsByGov_action_idWithdrawalsQuery,
    response: {
      200: 'ProposalWithdrawals',
      400: GovernanceModel.getGovernanceProposalsByGov_action_idWithdrawalsResponse400,
      403: GovernanceModel.getGovernanceProposalsByGov_action_idWithdrawalsResponse403,
      404: GovernanceModel.getGovernanceProposalsByGov_action_idWithdrawalsResponse404,
      418: GovernanceModel.getGovernanceProposalsByGov_action_idWithdrawalsResponse418,
      429: GovernanceModel.getGovernanceProposalsByGov_action_idWithdrawalsResponse429,
      500: GovernanceModel.getGovernanceProposalsByGov_action_idWithdrawalsResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'GovActionID Proposal withdrawals',
      description: 'Withdrawal proposal details.',
      operationId: 'getGovernanceProposalsByGov_action_idWithdrawals',
    },
  })
  .get('/governance/proposals/:gov_action_id/votes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceProposalsByGov_action_idVotesParams,
    query: GovernanceModel.getGovernanceProposalsByGov_action_idVotesQuery,
    response: {
      200: 'ProposalVotes',
      400: GovernanceModel.getGovernanceProposalsByGov_action_idVotesResponse400,
      403: GovernanceModel.getGovernanceProposalsByGov_action_idVotesResponse403,
      418: GovernanceModel.getGovernanceProposalsByGov_action_idVotesResponse418,
      429: GovernanceModel.getGovernanceProposalsByGov_action_idVotesResponse429,
      500: GovernanceModel.getGovernanceProposalsByGov_action_idVotesResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'GovActionID Proposal votes',
      description: 'History of Proposal votes.',
      operationId: 'getGovernanceProposalsByGov_action_idVotes',
    },
  })
  .get('/governance/proposals/:gov_action_id/metadata', ({ params }) => { throw new Error('Not implemented') }, {
    params: GovernanceModel.getGovernanceProposalsByGov_action_idMetadataParams,
    response: {
      200: 'ProposalMetadataV2',
      400: GovernanceModel.getGovernanceProposalsByGov_action_idMetadataResponse400,
      403: GovernanceModel.getGovernanceProposalsByGov_action_idMetadataResponse403,
      418: GovernanceModel.getGovernanceProposalsByGov_action_idMetadataResponse418,
      429: GovernanceModel.getGovernanceProposalsByGov_action_idMetadataResponse429,
      500: GovernanceModel.getGovernanceProposalsByGov_action_idMetadataResponse500,
    },
    detail: {
      tags: ['Cardano » Governance'],
      summary: 'GovActionID proposal metadata',
      description: 'Proposal metadata information.',
      operationId: 'getGovernanceProposalsByGov_action_idMetadata',
    },
  })
