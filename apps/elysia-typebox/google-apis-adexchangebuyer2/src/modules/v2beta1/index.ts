import { Elysia } from 'elysia'
import {
  AbsoluteDateRangeSchema,
  AdSizeSchema,
  AdTechnologyProvidersSchema,
  AddDealAssociationRequestSchema,
  AppContextSchema,
  AuctionContextSchema,
  BidMetricsRowSchema,
  BidResponseWithoutBidsStatusRowSchema,
  BuyerSchema,
  CalloutStatusRowSchema,
  ClientSchema,
  ClientUserSchema,
  ClientUserInvitationSchema,
  ContactInformationSchema,
  CorrectionSchema,
  CreativeSchema,
  CreativeDealAssociationSchema,
  CreativeRestrictionsSchema,
  CreativeSizeSchema,
  CreativeSpecificationSchema,
  CreativeStatusRowSchema,
  CriteriaTargetingSchema,
  DateSchema,
  DayPartSchema,
  DayPartTargetingSchema,
  DealSchema,
  DealPauseStatusSchema,
  DealServingMetadataSchema,
  DealTermsSchema,
  DeliveryControlSchema,
  DisapprovalSchema,
  EmptySchema,
  FilterSetSchema,
  FilteredBidCreativeRowSchema,
  FilteredBidDetailRowSchema,
  FirstPartyMobileApplicationTargetingSchema,
  FrequencyCapSchema,
  GuaranteedFixedPriceTermsSchema,
  HtmlContentSchema,
  ImageSchema,
  ImpressionMetricsRowSchema,
  InventorySizeTargetingSchema,
  ListBidMetricsResponseSchema,
  ListBidResponseErrorsResponseSchema,
  ListBidResponsesWithoutBidsResponseSchema,
  ListClientUserInvitationsResponseSchema,
  ListClientUsersResponseSchema,
  ListClientsResponseSchema,
  ListCreativeStatusBreakdownByCreativeResponseSchema,
  ListCreativeStatusBreakdownByDetailResponseSchema,
  ListCreativesResponseSchema,
  ListDealAssociationsResponseSchema,
  ListFilterSetsResponseSchema,
  ListFilteredBidRequestsResponseSchema,
  ListFilteredBidsResponseSchema,
  ListImpressionMetricsResponseSchema,
  ListLosingBidsResponseSchema,
  ListNonBillableWinningBidsResponseSchema,
  ListProductsResponseSchema,
  ListProposalsResponseSchema,
  ListPublisherProfilesResponseSchema,
  LocationContextSchema,
  MarketplaceTargetingSchema,
  MetricValueSchema,
  MobileApplicationTargetingSchema,
  MoneySchema,
  NativeContentSchema,
  NonBillableWinningBidStatusRowSchema,
  NonGuaranteedAuctionTermsSchema,
  NonGuaranteedFixedPriceTermsSchema,
  NoteSchema,
  OperatingSystemTargetingSchema,
  PlacementTargetingSchema,
  PlatformContextSchema,
  PriceSchema,
  PricePerBuyerSchema,
  PrivateDataSchema,
  ProductSchema,
  ProposalSchema,
  PublisherProfileSchema,
  PublisherProfileMobileApplicationSchema,
  RealtimeTimeRangeSchema,
  RelativeDateRangeSchema,
  RemoveDealAssociationRequestSchema,
  RowDimensionsSchema,
  SecurityContextSchema,
  SellerSchema,
  ServingContextSchema,
  ServingRestrictionSchema,
  SizeSchema,
  TargetingCriteriaSchema,
  TargetingValueSchema,
  TechnologyTargetingSchema,
  TimeIntervalSchema,
  TimeOfDaySchema,
  UrlTargetingSchema,
  VideoContentSchema,
  VideoTargetingSchema,
} from '../../components/schemas'
import { V2beta1Model } from './model'

export const v2beta1 = new Elysia()
  .model({
    AbsoluteDateRange: AbsoluteDateRangeSchema,
    AdSize: AdSizeSchema,
    AdTechnologyProviders: AdTechnologyProvidersSchema,
    AddDealAssociationRequest: AddDealAssociationRequestSchema,
    AppContext: AppContextSchema,
    AuctionContext: AuctionContextSchema,
    BidMetricsRow: BidMetricsRowSchema,
    BidResponseWithoutBidsStatusRow: BidResponseWithoutBidsStatusRowSchema,
    Buyer: BuyerSchema,
    CalloutStatusRow: CalloutStatusRowSchema,
    Client: ClientSchema,
    ClientUser: ClientUserSchema,
    ClientUserInvitation: ClientUserInvitationSchema,
    ContactInformation: ContactInformationSchema,
    Correction: CorrectionSchema,
    Creative: CreativeSchema,
    CreativeDealAssociation: CreativeDealAssociationSchema,
    CreativeRestrictions: CreativeRestrictionsSchema,
    CreativeSize: CreativeSizeSchema,
    CreativeSpecification: CreativeSpecificationSchema,
    CreativeStatusRow: CreativeStatusRowSchema,
    CriteriaTargeting: CriteriaTargetingSchema,
    Date: DateSchema,
    DayPart: DayPartSchema,
    DayPartTargeting: DayPartTargetingSchema,
    Deal: DealSchema,
    DealPauseStatus: DealPauseStatusSchema,
    DealServingMetadata: DealServingMetadataSchema,
    DealTerms: DealTermsSchema,
    DeliveryControl: DeliveryControlSchema,
    Disapproval: DisapprovalSchema,
    Empty: EmptySchema,
    FilterSet: FilterSetSchema,
    FilteredBidCreativeRow: FilteredBidCreativeRowSchema,
    FilteredBidDetailRow: FilteredBidDetailRowSchema,
    FirstPartyMobileApplicationTargeting: FirstPartyMobileApplicationTargetingSchema,
    FrequencyCap: FrequencyCapSchema,
    GuaranteedFixedPriceTerms: GuaranteedFixedPriceTermsSchema,
    HtmlContent: HtmlContentSchema,
    Image: ImageSchema,
    ImpressionMetricsRow: ImpressionMetricsRowSchema,
    InventorySizeTargeting: InventorySizeTargetingSchema,
    ListBidMetricsResponse: ListBidMetricsResponseSchema,
    ListBidResponseErrorsResponse: ListBidResponseErrorsResponseSchema,
    ListBidResponsesWithoutBidsResponse: ListBidResponsesWithoutBidsResponseSchema,
    ListClientUserInvitationsResponse: ListClientUserInvitationsResponseSchema,
    ListClientUsersResponse: ListClientUsersResponseSchema,
    ListClientsResponse: ListClientsResponseSchema,
    ListCreativeStatusBreakdownByCreativeResponse:
      ListCreativeStatusBreakdownByCreativeResponseSchema,
    ListCreativeStatusBreakdownByDetailResponse: ListCreativeStatusBreakdownByDetailResponseSchema,
    ListCreativesResponse: ListCreativesResponseSchema,
    ListDealAssociationsResponse: ListDealAssociationsResponseSchema,
    ListFilterSetsResponse: ListFilterSetsResponseSchema,
    ListFilteredBidRequestsResponse: ListFilteredBidRequestsResponseSchema,
    ListFilteredBidsResponse: ListFilteredBidsResponseSchema,
    ListImpressionMetricsResponse: ListImpressionMetricsResponseSchema,
    ListLosingBidsResponse: ListLosingBidsResponseSchema,
    ListNonBillableWinningBidsResponse: ListNonBillableWinningBidsResponseSchema,
    ListProductsResponse: ListProductsResponseSchema,
    ListProposalsResponse: ListProposalsResponseSchema,
    ListPublisherProfilesResponse: ListPublisherProfilesResponseSchema,
    LocationContext: LocationContextSchema,
    MarketplaceTargeting: MarketplaceTargetingSchema,
    MetricValue: MetricValueSchema,
    MobileApplicationTargeting: MobileApplicationTargetingSchema,
    Money: MoneySchema,
    NativeContent: NativeContentSchema,
    NonBillableWinningBidStatusRow: NonBillableWinningBidStatusRowSchema,
    NonGuaranteedAuctionTerms: NonGuaranteedAuctionTermsSchema,
    NonGuaranteedFixedPriceTerms: NonGuaranteedFixedPriceTermsSchema,
    Note: NoteSchema,
    OperatingSystemTargeting: OperatingSystemTargetingSchema,
    PlacementTargeting: PlacementTargetingSchema,
    PlatformContext: PlatformContextSchema,
    Price: PriceSchema,
    PricePerBuyer: PricePerBuyerSchema,
    PrivateData: PrivateDataSchema,
    Product: ProductSchema,
    Proposal: ProposalSchema,
    PublisherProfile: PublisherProfileSchema,
    PublisherProfileMobileApplication: PublisherProfileMobileApplicationSchema,
    RealtimeTimeRange: RealtimeTimeRangeSchema,
    RelativeDateRange: RelativeDateRangeSchema,
    RemoveDealAssociationRequest: RemoveDealAssociationRequestSchema,
    RowDimensions: RowDimensionsSchema,
    SecurityContext: SecurityContextSchema,
    Seller: SellerSchema,
    ServingContext: ServingContextSchema,
    ServingRestriction: ServingRestrictionSchema,
    Size: SizeSchema,
    TargetingCriteria: TargetingCriteriaSchema,
    TargetingValue: TargetingValueSchema,
    TechnologyTargeting: TechnologyTargetingSchema,
    TimeInterval: TimeIntervalSchema,
    TimeOfDay: TimeOfDaySchema,
    UrlTargeting: UrlTargetingSchema,
    VideoContent: VideoContentSchema,
    VideoTargeting: VideoTargetingSchema,
  })
  .get('/v2beta1/accounts/:accountId/clients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsClientsListParams,
    query: V2beta1Model.adexchangebuyer2AccountsClientsListQuery,
    response: { 200: 'ListClientsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all the clients for the current sponsor buyer.',
      operationId: 'adexchangebuyer2.accounts.clients.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/v2beta1/accounts/:accountId/clients', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsClientsCreateParams,
    query: V2beta1Model.adexchangebuyer2AccountsClientsCreateQuery,
    body: 'Client',
    response: { 200: 'Client' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a new client buyer.',
      operationId: 'adexchangebuyer2.accounts.clients.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/accounts/:accountId/clients/:clientAccountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsClientsGetParams,
    query: V2beta1Model.adexchangebuyer2AccountsClientsGetQuery,
    response: { 200: 'Client' },
    detail: {
      tags: ['accounts'],
      description: 'Gets a client buyer with a given client account ID.',
      operationId: 'adexchangebuyer2.accounts.clients.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .put('/v2beta1/accounts/:accountId/clients/:clientAccountId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsClientsUpdateParams,
    query: V2beta1Model.adexchangebuyer2AccountsClientsUpdateQuery,
    body: 'Client',
    response: { 200: 'Client' },
    detail: {
      tags: ['accounts'],
      description: 'Updates an existing client buyer.',
      operationId: 'adexchangebuyer2.accounts.clients.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/invitations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2AccountsClientsInvitationsListParams,
      query: V2beta1Model.adexchangebuyer2AccountsClientsInvitationsListQuery,
      response: { 200: 'ListClientUserInvitationsResponse' },
      detail: {
        tags: ['accounts'],
        description: 'Lists all the client users invitations for a client with a given account ID.',
        operationId: 'adexchangebuyer2.accounts.clients.invitations.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .post(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/invitations',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2AccountsClientsInvitationsCreateParams,
      query: V2beta1Model.adexchangebuyer2AccountsClientsInvitationsCreateQuery,
      body: 'ClientUserInvitation',
      response: { 200: 'ClientUserInvitation' },
      detail: {
        tags: ['accounts'],
        description:
          'Creates and sends out an email invitation to access an Ad Exchange client buyer account.',
        operationId: 'adexchangebuyer2.accounts.clients.invitations.create',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .get(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/invitations/:invitationId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2AccountsClientsInvitationsGetParams,
      query: V2beta1Model.adexchangebuyer2AccountsClientsInvitationsGetQuery,
      response: { 200: 'ClientUserInvitation' },
      detail: {
        tags: ['accounts'],
        description: 'Retrieves an existing client user invitation.',
        operationId: 'adexchangebuyer2.accounts.clients.invitations.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .get('/v2beta1/accounts/:accountId/clients/:clientAccountId/users', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsClientsUsersListParams,
    query: V2beta1Model.adexchangebuyer2AccountsClientsUsersListQuery,
    response: { 200: 'ListClientUsersResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists all the known client users for a specified sponsor buyer account ID.',
      operationId: 'adexchangebuyer2.accounts.clients.users.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/users/:userId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2AccountsClientsUsersGetParams,
      query: V2beta1Model.adexchangebuyer2AccountsClientsUsersGetQuery,
      response: { 200: 'ClientUser' },
      detail: {
        tags: ['accounts'],
        description: 'Retrieves an existing client user.',
        operationId: 'adexchangebuyer2.accounts.clients.users.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .put(
    '/v2beta1/accounts/:accountId/clients/:clientAccountId/users/:userId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2AccountsClientsUsersUpdateParams,
      query: V2beta1Model.adexchangebuyer2AccountsClientsUsersUpdateQuery,
      body: 'ClientUser',
      response: { 200: 'ClientUser' },
      detail: {
        tags: ['accounts'],
        description:
          'Updates an existing client user. Only the user status can be changed on update.',
        operationId: 'adexchangebuyer2.accounts.clients.users.update',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .get('/v2beta1/accounts/:accountId/creatives', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsCreativesListParams,
    query: V2beta1Model.adexchangebuyer2AccountsCreativesListQuery,
    response: { 200: 'ListCreativesResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists creatives.',
      operationId: 'adexchangebuyer2.accounts.creatives.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/v2beta1/accounts/:accountId/creatives', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsCreativesCreateParams,
    query: V2beta1Model.adexchangebuyer2AccountsCreativesCreateQuery,
    body: 'Creative',
    response: { 200: 'Creative' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a creative.',
      operationId: 'adexchangebuyer2.accounts.creatives.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/accounts/:accountId/creatives/:creativeId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsCreativesGetParams,
    query: V2beta1Model.adexchangebuyer2AccountsCreativesGetQuery,
    response: { 200: 'Creative' },
    detail: {
      tags: ['accounts'],
      description: 'Gets a creative.',
      operationId: 'adexchangebuyer2.accounts.creatives.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .put('/v2beta1/accounts/:accountId/creatives/:creativeId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsCreativesUpdateParams,
    query: V2beta1Model.adexchangebuyer2AccountsCreativesUpdateQuery,
    body: 'Creative',
    response: { 200: 'Creative' },
    detail: {
      tags: ['accounts'],
      description: 'Updates a creative.',
      operationId: 'adexchangebuyer2.accounts.creatives.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get(
    '/v2beta1/accounts/:accountId/creatives/:creativeId/dealAssociations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2AccountsCreativesDealAssociationsListParams,
      query: V2beta1Model.adexchangebuyer2AccountsCreativesDealAssociationsListQuery,
      response: { 200: 'ListDealAssociationsResponse' },
      detail: {
        tags: ['accounts'],
        description: 'List all creative-deal associations.',
        operationId: 'adexchangebuyer2.accounts.creatives.dealAssociations.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .post(
    '/v2beta1/accounts/:accountId/creatives/:creativeId/dealAssociations:add',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2AccountsCreativesDealAssociationsAddParams,
      query: V2beta1Model.adexchangebuyer2AccountsCreativesDealAssociationsAddQuery,
      body: 'AddDealAssociationRequest',
      response: { 200: 'Empty' },
      detail: {
        tags: ['accounts'],
        description: 'Associate an existing deal with a creative.',
        operationId: 'adexchangebuyer2.accounts.creatives.dealAssociations.add',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .post(
    '/v2beta1/accounts/:accountId/creatives/:creativeId/dealAssociations:remove',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2AccountsCreativesDealAssociationsRemoveParams,
      query: V2beta1Model.adexchangebuyer2AccountsCreativesDealAssociationsRemoveQuery,
      body: 'RemoveDealAssociationRequest',
      response: { 200: 'Empty' },
      detail: {
        tags: ['accounts'],
        description: 'Remove the association between a deal and a creative.',
        operationId: 'adexchangebuyer2.accounts.creatives.dealAssociations.remove',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .get('/v2beta1/accounts/:accountId/finalizedProposals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsFinalizedProposalsListParams,
    query: V2beta1Model.adexchangebuyer2AccountsFinalizedProposalsListQuery,
    response: { 200: 'ListProposalsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'List finalized proposals, regardless if a proposal is being renegotiated. A filter expression (PQL query) may be specified to filter the results. The notes will not be returned.',
      operationId: 'adexchangebuyer2.accounts.finalizedProposals.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/accounts/:accountId/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsProductsListParams,
    query: V2beta1Model.adexchangebuyer2AccountsProductsListQuery,
    response: { 200: 'ListProductsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'List all products visible to the buyer (optionally filtered by the specified PQL query).',
      operationId: 'adexchangebuyer2.accounts.products.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/accounts/:accountId/products/:productId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsProductsGetParams,
    query: V2beta1Model.adexchangebuyer2AccountsProductsGetQuery,
    response: { 200: 'Product' },
    detail: {
      tags: ['accounts'],
      description: 'Gets the requested product by ID.',
      operationId: 'adexchangebuyer2.accounts.products.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/accounts/:accountId/proposals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsProposalsListParams,
    query: V2beta1Model.adexchangebuyer2AccountsProposalsListQuery,
    response: { 200: 'ListProposalsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        "List proposals. A filter expression (PQL query) may be specified to filter the results. To retrieve all finalized proposals, regardless if a proposal is being renegotiated, see the FinalizedProposals resource. Note that Bidder/ChildSeat relationships differ from the usual behavior. A Bidder account can only see its child seats' proposals by specifying the ChildSeat's accountId in the request path.",
      operationId: 'adexchangebuyer2.accounts.proposals.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/v2beta1/accounts/:accountId/proposals', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsProposalsCreateParams,
    query: V2beta1Model.adexchangebuyer2AccountsProposalsCreateQuery,
    body: 'Proposal',
    response: { 200: 'Proposal' },
    detail: {
      tags: ['accounts'],
      description:
        'Create the given proposal. Each created proposal and any deals it contains are assigned a unique ID by the server.',
      operationId: 'adexchangebuyer2.accounts.proposals.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/accounts/:accountId/proposals/:proposalId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsProposalsGetParams,
    query: V2beta1Model.adexchangebuyer2AccountsProposalsGetQuery,
    response: { 200: 'Proposal' },
    detail: {
      tags: ['accounts'],
      description: 'Gets a proposal given its ID. The proposal is returned at its head revision.',
      operationId: 'adexchangebuyer2.accounts.proposals.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .put('/v2beta1/accounts/:accountId/proposals/:proposalId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsProposalsUpdateParams,
    query: V2beta1Model.adexchangebuyer2AccountsProposalsUpdateQuery,
    body: 'Proposal',
    response: { 200: 'Proposal' },
    detail: {
      tags: ['accounts'],
      description:
        'Update the given proposal at the client known revision number. If the server revision has advanced since the passed-in `proposal.proposal_revision`, an `ABORTED` error message will be returned. Only the buyer-modifiable fields of the proposal will be updated. Note that the deals in the proposal will be updated to match the passed-in copy. If a passed-in deal does not have a `deal_id`, the server will assign a new unique ID and create the deal. If passed-in deal has a `deal_id`, it will be updated to match the passed-in copy. Any existing deals not present in the passed-in proposal will be deleted. It is an error to pass in a deal with a `deal_id` not present at head.',
      operationId: 'adexchangebuyer2.accounts.proposals.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/accounts/:accountId/publisherProfiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2AccountsPublisherProfilesListParams,
    query: V2beta1Model.adexchangebuyer2AccountsPublisherProfilesListQuery,
    response: { 200: 'ListPublisherProfilesResponse' },
    detail: {
      tags: ['accounts'],
      description: 'List all publisher profiles visible to the buyer',
      operationId: 'adexchangebuyer2.accounts.publisherProfiles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get(
    '/v2beta1/accounts/:accountId/publisherProfiles/:publisherProfileId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2AccountsPublisherProfilesGetParams,
      query: V2beta1Model.adexchangebuyer2AccountsPublisherProfilesGetQuery,
      response: { 200: 'PublisherProfile' },
      detail: {
        tags: ['accounts'],
        description: 'Gets the requested publisher profile by id.',
        operationId: 'adexchangebuyer2.accounts.publisherProfiles.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .get('/v2beta1/:filterSetName/bidMetrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsBidMetricsListParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsBidMetricsListQuery,
    response: { 200: 'ListBidMetricsResponse' },
    detail: {
      tags: ['bidders'],
      description: 'Lists all metrics that are measured in terms of number of bids.',
      operationId: 'adexchangebuyer2.bidders.filterSets.bidMetrics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/:filterSetName/bidResponseErrors', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsBidResponseErrorsListParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsBidResponseErrorsListQuery,
    response: { 200: 'ListBidResponseErrorsResponse' },
    detail: {
      tags: ['bidders'],
      description:
        'List all errors that occurred in bid responses, with the number of bid responses affected for each reason.',
      operationId: 'adexchangebuyer2.bidders.filterSets.bidResponseErrors.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/:filterSetName/bidResponsesWithoutBids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsBidResponsesWithoutBidsListParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsBidResponsesWithoutBidsListQuery,
    response: { 200: 'ListBidResponsesWithoutBidsResponse' },
    detail: {
      tags: ['bidders'],
      description:
        'List all reasons for which bid responses were considered to have no applicable bids, with the number of bid responses affected for each reason.',
      operationId: 'adexchangebuyer2.bidders.filterSets.bidResponsesWithoutBids.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/:filterSetName/filteredBidRequests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsFilteredBidRequestsListParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsFilteredBidRequestsListQuery,
    response: { 200: 'ListFilteredBidRequestsResponse' },
    detail: {
      tags: ['bidders'],
      description:
        'List all reasons that caused a bid request not to be sent for an impression, with the number of bid requests not sent for each reason.',
      operationId: 'adexchangebuyer2.bidders.filterSets.filteredBidRequests.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/:filterSetName/filteredBids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsFilteredBidsListParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsFilteredBidsListQuery,
    response: { 200: 'ListFilteredBidsResponse' },
    detail: {
      tags: ['bidders'],
      description:
        'List all reasons for which bids were filtered, with the number of bids filtered for each reason.',
      operationId: 'adexchangebuyer2.bidders.filterSets.filteredBids.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get(
    '/v2beta1/:filterSetName/filteredBids/:creativeStatusId/creatives',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2BiddersFilterSetsFilteredBidsCreativesListParams,
      query: V2beta1Model.adexchangebuyer2BiddersFilterSetsFilteredBidsCreativesListQuery,
      response: { 200: 'ListCreativeStatusBreakdownByCreativeResponse' },
      detail: {
        tags: ['bidders'],
        description:
          'List all creatives associated with a specific reason for which bids were filtered, with the number of bids filtered for each creative.',
        operationId: 'adexchangebuyer2.bidders.filterSets.filteredBids.creatives.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .get(
    '/v2beta1/:filterSetName/filteredBids/:creativeStatusId/details',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V2beta1Model.adexchangebuyer2BiddersFilterSetsFilteredBidsDetailsListParams,
      query: V2beta1Model.adexchangebuyer2BiddersFilterSetsFilteredBidsDetailsListQuery,
      response: { 200: 'ListCreativeStatusBreakdownByDetailResponse' },
      detail: {
        tags: ['bidders'],
        description:
          'List all details associated with a specific reason for which bids were filtered, with the number of bids filtered for each detail.',
        operationId: 'adexchangebuyer2.bidders.filterSets.filteredBids.details.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
            Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
          },
        ],
      },
    },
  )
  .get('/v2beta1/:filterSetName/impressionMetrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsImpressionMetricsListParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsImpressionMetricsListQuery,
    response: { 200: 'ListImpressionMetricsResponse' },
    detail: {
      tags: ['bidders'],
      description: 'Lists all metrics that are measured in terms of number of impressions.',
      operationId: 'adexchangebuyer2.bidders.filterSets.impressionMetrics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/:filterSetName/losingBids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsLosingBidsListParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsLosingBidsListQuery,
    response: { 200: 'ListLosingBidsResponse' },
    detail: {
      tags: ['bidders'],
      description:
        'List all reasons for which bids lost in the auction, with the number of bids that lost for each reason.',
      operationId: 'adexchangebuyer2.bidders.filterSets.losingBids.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/:filterSetName/nonBillableWinningBids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsNonBillableWinningBidsListParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsNonBillableWinningBidsListQuery,
    response: { 200: 'ListNonBillableWinningBidsResponse' },
    detail: {
      tags: ['bidders'],
      description:
        'List all reasons for which winning bids were not billable, with the number of bids not billed for each reason.',
      operationId: 'adexchangebuyer2.bidders.filterSets.nonBillableWinningBids.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/:filterSetName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsGetParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsGetQuery,
    response: { 200: 'FilterSet' },
    detail: {
      tags: ['bidders'],
      description: 'Retrieves the requested filter set for the account with the given account ID.',
      operationId: 'adexchangebuyer2.bidders.filterSets.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .delete('/v2beta1/:filterSetName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsDeleteParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['bidders'],
      description: 'Deletes the requested filter set from the account with the given account ID.',
      operationId: 'adexchangebuyer2.bidders.filterSets.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/v2beta1/:filterSetName/filterSets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsListParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsListQuery,
    response: { 200: 'ListFilterSetsResponse' },
    detail: {
      tags: ['bidders'],
      description: 'Lists all filter sets for the account with the given account ID.',
      operationId: 'adexchangebuyer2.bidders.filterSets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/v2beta1/:filterSetName/filterSets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2beta1Model.adexchangebuyer2BiddersFilterSetsCreateParams,
    query: V2beta1Model.adexchangebuyer2BiddersFilterSetsCreateQuery,
    body: 'FilterSet',
    response: { 200: 'FilterSet' },
    detail: {
      tags: ['bidders'],
      description: 'Creates the specified filter set for the account with the given account ID.',
      operationId: 'adexchangebuyer2.bidders.filterSets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
