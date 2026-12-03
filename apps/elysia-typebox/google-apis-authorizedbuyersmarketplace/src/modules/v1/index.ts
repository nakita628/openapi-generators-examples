import { Elysia } from 'elysia'
import {
  AdSizeSchema,
  AuctionPackageSchema,
  BatchUpdateDealsRequestSchema,
  BatchUpdateDealsResponseSchema,
  ClientSchema,
  ClientUserSchema,
  ContactSchema,
  CreativeRequirementsSchema,
  CriteriaTargetingSchema,
  DayPartSchema,
  DayPartTargetingSchema,
  DealSchema,
  DealPausingInfoSchema,
  DeliveryControlSchema,
  EmptySchema,
  FinalizedDealSchema,
  FirstPartyMobileApplicationTargetingSchema,
  FrequencyCapSchema,
  InventorySizeTargetingSchema,
  InventoryTypeTargetingSchema,
  ListAuctionPackagesResponseSchema,
  ListClientUsersResponseSchema,
  ListClientsResponseSchema,
  ListDealsResponseSchema,
  ListFinalizedDealsResponseSchema,
  ListProposalsResponseSchema,
  ListPublisherProfilesResponseSchema,
  MarketplaceTargetingSchema,
  MobileApplicationTargetingSchema,
  MoneySchema,
  NoteSchema,
  OperatingSystemTargetingSchema,
  PlacementTargetingSchema,
  PreferredDealTermsSchema,
  PriceSchema,
  PrivateAuctionTermsSchema,
  PrivateDataSchema,
  ProgrammaticGuaranteedTermsSchema,
  ProposalSchema,
  PublisherProfileSchema,
  PublisherProfileMobileApplicationSchema,
  RtbMetricsSchema,
  SendRfpRequestSchema,
  TechnologyTargetingSchema,
  TimeOfDaySchema,
  TimeZoneSchema,
  UpdateDealRequestSchema,
  UriTargetingSchema,
  VideoTargetingSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AdSize: AdSizeSchema,
    AuctionPackage: AuctionPackageSchema,
    BatchUpdateDealsRequest: BatchUpdateDealsRequestSchema,
    BatchUpdateDealsResponse: BatchUpdateDealsResponseSchema,
    Client: ClientSchema,
    ClientUser: ClientUserSchema,
    Contact: ContactSchema,
    CreativeRequirements: CreativeRequirementsSchema,
    CriteriaTargeting: CriteriaTargetingSchema,
    DayPart: DayPartSchema,
    DayPartTargeting: DayPartTargetingSchema,
    Deal: DealSchema,
    DealPausingInfo: DealPausingInfoSchema,
    DeliveryControl: DeliveryControlSchema,
    Empty: EmptySchema,
    FinalizedDeal: FinalizedDealSchema,
    FirstPartyMobileApplicationTargeting: FirstPartyMobileApplicationTargetingSchema,
    FrequencyCap: FrequencyCapSchema,
    InventorySizeTargeting: InventorySizeTargetingSchema,
    InventoryTypeTargeting: InventoryTypeTargetingSchema,
    ListAuctionPackagesResponse: ListAuctionPackagesResponseSchema,
    ListClientUsersResponse: ListClientUsersResponseSchema,
    ListClientsResponse: ListClientsResponseSchema,
    ListDealsResponse: ListDealsResponseSchema,
    ListFinalizedDealsResponse: ListFinalizedDealsResponseSchema,
    ListProposalsResponse: ListProposalsResponseSchema,
    ListPublisherProfilesResponse: ListPublisherProfilesResponseSchema,
    MarketplaceTargeting: MarketplaceTargetingSchema,
    MobileApplicationTargeting: MobileApplicationTargetingSchema,
    Money: MoneySchema,
    Note: NoteSchema,
    OperatingSystemTargeting: OperatingSystemTargetingSchema,
    PlacementTargeting: PlacementTargetingSchema,
    PreferredDealTerms: PreferredDealTermsSchema,
    Price: PriceSchema,
    PrivateAuctionTerms: PrivateAuctionTermsSchema,
    PrivateData: PrivateDataSchema,
    ProgrammaticGuaranteedTerms: ProgrammaticGuaranteedTermsSchema,
    Proposal: ProposalSchema,
    PublisherProfile: PublisherProfileSchema,
    PublisherProfileMobileApplication: PublisherProfileMobileApplicationSchema,
    RtbMetrics: RtbMetricsSchema,
    SendRfpRequest: SendRfpRequestSchema,
    TechnologyTargeting: TechnologyTargetingSchema,
    TimeOfDay: TimeOfDaySchema,
    TimeZone: TimeZoneSchema,
    UpdateDealRequest: UpdateDealRequestSchema,
    UriTargeting: UriTargetingSchema,
    VideoTargeting: VideoTargetingSchema,
  })
  .post('/v1/:parent/proposals:sendRfp', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersProposalsSendRfpParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersProposalsSendRfpQuery,
    body: 'SendRfpRequest',
    response: { 200: 'Proposal' },
    detail: {
      tags: ['buyers'],
      description:
        'Sends a request for proposal (RFP) to a publisher to initiate the negotiation regarding certain inventory. In the RFP, buyers can specify the deal type, deal terms, start and end dates, targeting, and a message to the publisher. Once the RFP is sent, a proposal in `SELLER_REVIEW_REQUESTED` state will be created and returned in the response. The publisher may review your request and respond with detailed deals in the proposal.',
      operationId: 'authorizedbuyersmarketplace.buyers.proposals.sendRfp',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersPublisherProfilesGetParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersPublisherProfilesGetQuery,
    response: { 200: 'PublisherProfile' },
    detail: {
      tags: ['buyers'],
      description: 'Gets the requested publisher profile by name.',
      operationId: 'authorizedbuyersmarketplace.buyers.publisherProfiles.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersClientsUsersDeleteParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersClientsUsersDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['buyers'],
      description:
        "Deletes an existing client user. The client user will lose access to the Authorized Buyers UI. Note that if a client user is deleted, the user's access to the UI can't be restored unless a new client user is created and activated.",
      operationId: 'authorizedbuyersmarketplace.buyers.clients.users.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersProposalsDealsPatchParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersProposalsDealsPatchQuery,
    body: 'Deal',
    response: { 200: 'Deal' },
    detail: {
      tags: ['buyers'],
      description:
        'Updates the given deal at the buyer known revision number. If the server revision has advanced since the passed-in proposal.proposal_revision an ABORTED error message will be returned. The revision number is incremented by the server whenever the proposal or its constituent deals are updated. Note: The revision number is kept at a proposal level. The buyer of the API is expected to keep track of the revision number after the last update operation and send it in as part of the next update request. This way, if there are further changes on the server (for example, seller making new updates), then the server can detect conflicts and reject the proposed changes.',
      operationId: 'authorizedbuyersmarketplace.buyers.proposals.deals.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .get('/v1/:parent/auctionPackages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersAuctionPackagesListParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersAuctionPackagesListQuery,
    response: { 200: 'ListAuctionPackagesResponse' },
    detail: {
      tags: ['buyers'],
      description: 'List the auction packages subscribed by a buyer and its clients.',
      operationId: 'authorizedbuyersmarketplace.buyers.auctionPackages.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .get('/v1/:parent/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersClientsListParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersClientsListQuery,
    response: { 200: 'ListClientsResponse' },
    detail: {
      tags: ['buyers'],
      description: 'Lists all the clients for the current buyer.',
      operationId: 'authorizedbuyersmarketplace.buyers.clients.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .post('/v1/:parent/clients', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersClientsCreateParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersClientsCreateQuery,
    body: 'Client',
    response: { 200: 'Client' },
    detail: {
      tags: ['buyers'],
      description: 'Creates a new client.',
      operationId: 'authorizedbuyersmarketplace.buyers.clients.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .get('/v1/:parent/deals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersProposalsDealsListParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersProposalsDealsListQuery,
    response: { 200: 'ListDealsResponse' },
    detail: {
      tags: ['buyers'],
      description:
        'Lists all deals in a proposal. To retrieve only the finalized revision deals regardless if a deal is being renegotiated, see the FinalizedDeals resource.',
      operationId: 'authorizedbuyersmarketplace.buyers.proposals.deals.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .post('/v1/:parent/deals:batchUpdate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersProposalsDealsBatchUpdateParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersProposalsDealsBatchUpdateQuery,
    body: 'BatchUpdateDealsRequest',
    response: { 200: 'BatchUpdateDealsResponse' },
    detail: {
      tags: ['buyers'],
      description: 'Batch updates multiple deals in the same proposal.',
      operationId: 'authorizedbuyersmarketplace.buyers.proposals.deals.batchUpdate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .get('/v1/:parent/finalizedDeals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersFinalizedDealsListParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersFinalizedDealsListQuery,
    response: { 200: 'ListFinalizedDealsResponse' },
    detail: {
      tags: ['buyers'],
      description:
        'Lists finalized deals. Use the URL path "/v1/buyers/{accountId}/finalizedDeals" to list finalized deals for the current buyer and its clients. Bidders can use the URL path "/v1/bidders/{accountId}/finalizedDeals" to list finalized deals for the bidder, its buyers and all their clients.',
      operationId: 'authorizedbuyersmarketplace.buyers.finalizedDeals.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .get('/v1/:parent/proposals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersProposalsListParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersProposalsListQuery,
    response: { 200: 'ListProposalsResponse' },
    detail: {
      tags: ['buyers'],
      description:
        'Lists proposals. A filter expression (list filter syntax) may be specified to filter the results. This will not list finalized versions of proposals that are being renegotiated; to retrieve these use the finalizedProposals resource.',
      operationId: 'authorizedbuyersmarketplace.buyers.proposals.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .get('/v1/:parent/publisherProfiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersPublisherProfilesListParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersPublisherProfilesListQuery,
    response: { 200: 'ListPublisherProfilesResponse' },
    detail: {
      tags: ['buyers'],
      description:
        "Lists publisher profiles. The returned publisher profiles aren't in any defined order. The order of the results might change. A new publisher profile can appear in any place in the list of returned results.",
      operationId: 'authorizedbuyersmarketplace.buyers.publisherProfiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .get('/v1/:parent/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersClientsUsersListParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersClientsUsersListQuery,
    response: { 200: 'ListClientUsersResponse' },
    detail: {
      tags: ['buyers'],
      description: 'Lists all client users for a specified client.',
      operationId: 'authorizedbuyersmarketplace.buyers.clients.users.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
  .post('/v1/:parent/users', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.authorizedbuyersmarketplaceBuyersClientsUsersCreateParams,
    query: V1Model.authorizedbuyersmarketplaceBuyersClientsUsersCreateQuery,
    body: 'ClientUser',
    response: { 200: 'ClientUser' },
    detail: {
      tags: ['buyers'],
      description:
        'Creates a new client user in "INVITED" state. An email invitation will be sent to the new user, once accepted the user will become active.',
      operationId: 'authorizedbuyersmarketplace.buyers.clients.users.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
          Oauth2c: ['https://www.googleapis.com/auth/authorized-buyers-marketplace'],
        },
      ],
    },
  })
