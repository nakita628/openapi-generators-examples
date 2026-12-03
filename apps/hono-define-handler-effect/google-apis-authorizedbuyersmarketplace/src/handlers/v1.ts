import { Hono } from 'hono'
import {
  postV1AuctionPackageSubscribeClientsHandler,
  postV1AuctionPackageUnsubscribeClientsHandler,
  postV1BuyerProposalsSendRfpHandler,
  postV1DealAddCreativeHandler,
  postV1DealSetReadyToServeHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameAcceptHandler,
  postV1NameActivateHandler,
  postV1NameDeactivateHandler,
  postV1NamePauseHandler,
  postV1NameResumeHandler,
  postV1NameSubscribeHandler,
  postV1NameUnsubscribeHandler,
  getV1ParentAuctionPackagesHandler,
  getV1ParentClientsHandler,
  postV1ParentClientsHandler,
  getV1ParentDealsHandler,
  postV1ParentDealsBatchUpdateHandler,
  getV1ParentFinalizedDealsHandler,
  getV1ParentProposalsHandler,
  getV1ParentPublisherProfilesHandler,
  getV1ParentUsersHandler,
  postV1ParentUsersHandler,
  postV1ProposalAddNoteHandler,
  postV1ProposalCancelNegotiationHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:auctionPackage:subscribeClients',
    postV1AuctionPackageSubscribeClientsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:auctionPackage:unsubscribeClients',
    postV1AuctionPackageUnsubscribeClientsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:buyer/proposals:sendRfp',
    postV1BuyerProposalsSendRfpHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:deal:addCreative',
    postV1DealAddCreativeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:deal:setReadyToServe',
    postV1DealSetReadyToServeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:accept',
    postV1NameAcceptHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:activate',
    postV1NameActivateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:deactivate',
    postV1NameDeactivateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:pause',
    postV1NamePauseHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:resume',
    postV1NameResumeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:subscribe',
    postV1NameSubscribeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:unsubscribe',
    postV1NameUnsubscribeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/auctionPackages',
    getV1ParentAuctionPackagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/clients',
    getV1ParentClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/clients',
    postV1ParentClientsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/deals',
    getV1ParentDealsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/deals:batchUpdate',
    postV1ParentDealsBatchUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/finalizedDeals',
    getV1ParentFinalizedDealsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/proposals',
    getV1ParentProposalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/publisherProfiles',
    getV1ParentPublisherProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/users',
    getV1ParentUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/users',
    postV1ParentUsersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:proposal:addNote',
    postV1ProposalAddNoteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:proposal:cancelNegotiation',
    postV1ProposalCancelNegotiationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
