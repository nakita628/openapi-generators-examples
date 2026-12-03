import { Hono } from 'hono'
import {
  getV2beta1AccountsAccountIdClientsHandler,
  postV2beta1AccountsAccountIdClientsHandler,
  getV2beta1AccountsAccountIdClientsClientAccountIdHandler,
  putV2beta1AccountsAccountIdClientsClientAccountIdHandler,
  getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler,
  postV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler,
  getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdHandler,
  getV2beta1AccountsAccountIdClientsClientAccountIdUsersHandler,
  getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler,
  putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler,
  getV2beta1AccountsAccountIdCreativesHandler,
  postV2beta1AccountsAccountIdCreativesHandler,
  getV2beta1AccountsAccountIdCreativesCreativeIdHandler,
  putV2beta1AccountsAccountIdCreativesCreativeIdHandler,
  getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsHandler,
  postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddHandler,
  postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveHandler,
  postV2beta1AccountsAccountIdCreativesCreativeIdStopWatchingHandler,
  postV2beta1AccountsAccountIdCreativesCreativeIdWatchHandler,
  getV2beta1AccountsAccountIdFinalizedProposalsHandler,
  postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPauseHandler,
  postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResumeHandler,
  getV2beta1AccountsAccountIdProductsHandler,
  getV2beta1AccountsAccountIdProductsProductIdHandler,
  getV2beta1AccountsAccountIdProposalsHandler,
  postV2beta1AccountsAccountIdProposalsHandler,
  getV2beta1AccountsAccountIdProposalsProposalIdHandler,
  putV2beta1AccountsAccountIdProposalsProposalIdHandler,
  postV2beta1AccountsAccountIdProposalsProposalIdAcceptHandler,
  postV2beta1AccountsAccountIdProposalsProposalIdAddNoteHandler,
  postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiationHandler,
  postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetupHandler,
  postV2beta1AccountsAccountIdProposalsProposalIdPauseHandler,
  postV2beta1AccountsAccountIdProposalsProposalIdResumeHandler,
  getV2beta1AccountsAccountIdPublisherProfilesHandler,
  getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdHandler,
  getV2beta1FilterSetNameBidMetricsHandler,
  getV2beta1FilterSetNameBidResponseErrorsHandler,
  getV2beta1FilterSetNameBidResponsesWithoutBidsHandler,
  getV2beta1FilterSetNameFilteredBidRequestsHandler,
  getV2beta1FilterSetNameFilteredBidsHandler,
  getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesHandler,
  getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsHandler,
  getV2beta1FilterSetNameImpressionMetricsHandler,
  getV2beta1FilterSetNameLosingBidsHandler,
  getV2beta1FilterSetNameNonBillableWinningBidsHandler,
  getV2beta1NameHandler,
  deleteV2beta1NameHandler,
  getV2beta1OwnerNameFilterSetsHandler,
  postV2beta1OwnerNameFilterSetsHandler,
} from '../routes'

export const v2beta1Handler = new Hono()
  .get(
    '/v2beta1/accounts/:accountId/clients',
    getV2beta1AccountsAccountIdClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta1/accounts/:accountId/clients',
    postV2beta1AccountsAccountIdClientsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId',
    getV2beta1AccountsAccountIdClientsClientAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId',
    putV2beta1AccountsAccountIdClientsClientAccountIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/invitations',
    getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/invitations',
    postV2beta1AccountsAccountIdClientsClientAccountIdInvitationsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/invitations/:invitationId',
    getV2beta1AccountsAccountIdClientsClientAccountIdInvitationsInvitationIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/users',
    getV2beta1AccountsAccountIdClientsClientAccountIdUsersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/users/:userId',
    getV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/users/:userId',
    putV2beta1AccountsAccountIdClientsClientAccountIdUsersUserIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/accounts/:accountId/creatives',
    getV2beta1AccountsAccountIdCreativesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta1/accounts/:accountId/creatives',
    postV2beta1AccountsAccountIdCreativesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/accounts/:accountId/creatives/:creativeId',
    getV2beta1AccountsAccountIdCreativesCreativeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2beta1/accounts/:accountId/creatives/:creativeId',
    putV2beta1AccountsAccountIdCreativesCreativeIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/accounts/:accountId/creatives/:creativeId/dealAssociations',
    getV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/creatives/:creativeId/dealAssociations:add',
    postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsAddHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/creatives/:creativeId/dealAssociations:remove',
    postV2beta1AccountsAccountIdCreativesCreativeIdDealAssociationsRemoveHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/creatives/:creativeId:stopWatching',
    postV2beta1AccountsAccountIdCreativesCreativeIdStopWatchingHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/creatives/:creativeId:watch',
    postV2beta1AccountsAccountIdCreativesCreativeIdWatchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/accounts/:accountId/finalizedProposals',
    getV2beta1AccountsAccountIdFinalizedProposalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta1/accounts/:accountId/finalizedProposals/:proposalId:pause',
    postV2beta1AccountsAccountIdFinalizedProposalsProposalIdPauseHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/finalizedProposals/:proposalId:resume',
    postV2beta1AccountsAccountIdFinalizedProposalsProposalIdResumeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/accounts/:accountId/products',
    getV2beta1AccountsAccountIdProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/accounts/:accountId/products/:productId',
    getV2beta1AccountsAccountIdProductsProductIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/accounts/:accountId/proposals',
    getV2beta1AccountsAccountIdProposalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta1/accounts/:accountId/proposals',
    postV2beta1AccountsAccountIdProposalsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/accounts/:accountId/proposals/:proposalId',
    getV2beta1AccountsAccountIdProposalsProposalIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2beta1/accounts/:accountId/proposals/:proposalId',
    putV2beta1AccountsAccountIdProposalsProposalIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta1/accounts/:accountId/proposals/:proposalId:accept',
    postV2beta1AccountsAccountIdProposalsProposalIdAcceptHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/proposals/:proposalId:addNote',
    postV2beta1AccountsAccountIdProposalsProposalIdAddNoteHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/proposals/:proposalId:cancelNegotiation',
    postV2beta1AccountsAccountIdProposalsProposalIdCancelNegotiationHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/proposals/:proposalId:completeSetup',
    postV2beta1AccountsAccountIdProposalsProposalIdCompleteSetupHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/proposals/:proposalId:pause',
    postV2beta1AccountsAccountIdProposalsProposalIdPauseHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2beta1/accounts/:accountId/proposals/:proposalId:resume',
    postV2beta1AccountsAccountIdProposalsProposalIdResumeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/accounts/:accountId/publisherProfiles',
    getV2beta1AccountsAccountIdPublisherProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/accounts/:accountId/publisherProfiles/:publisherProfileId',
    getV2beta1AccountsAccountIdPublisherProfilesPublisherProfileIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/:filterSetName/bidMetrics',
    getV2beta1FilterSetNameBidMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:filterSetName/bidResponseErrors',
    getV2beta1FilterSetNameBidResponseErrorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:filterSetName/bidResponsesWithoutBids',
    getV2beta1FilterSetNameBidResponsesWithoutBidsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:filterSetName/filteredBidRequests',
    getV2beta1FilterSetNameFilteredBidRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:filterSetName/filteredBids',
    getV2beta1FilterSetNameFilteredBidsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:filterSetName/filteredBids/:creativeStatusId/creatives',
    getV2beta1FilterSetNameFilteredBidsCreativeStatusIdCreativesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/:filterSetName/filteredBids/:creativeStatusId/details',
    getV2beta1FilterSetNameFilteredBidsCreativeStatusIdDetailsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2beta1/:filterSetName/impressionMetrics',
    getV2beta1FilterSetNameImpressionMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:filterSetName/losingBids',
    getV2beta1FilterSetNameLosingBidsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:filterSetName/nonBillableWinningBids',
    getV2beta1FilterSetNameNonBillableWinningBidsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:name',
    getV2beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2beta1/:name',
    deleteV2beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:ownerName/filterSets',
    getV2beta1OwnerNameFilterSetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta1/:ownerName/filterSets',
    postV2beta1OwnerNameFilterSetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
