import { Elysia, t } from 'elysia'
import {
  AddOrderDealsRequestSchema,
  AddOrderDealsResponseSchema,
  AddOrderNotesRequestSchema,
  AddOrderNotesResponseSchema,
  BuyerSchema,
  ContactInformationSchema,
  CreateOrdersRequestSchema,
  CreateOrdersResponseSchema,
  DealServingMetadataSchema,
  DealServingMetadataDealPauseStatusSchema,
  DealTermsSchema,
  DealTermsGuaranteedFixedPriceTermsSchema,
  DealTermsGuaranteedFixedPriceTermsBillingInfoSchema,
  DealTermsNonGuaranteedAuctionTermsSchema,
  DealTermsNonGuaranteedFixedPriceTermsSchema,
  DealTermsRubiconNonGuaranteedTermsSchema,
  DeleteOrderDealsRequestSchema,
  DeleteOrderDealsResponseSchema,
  DeliveryControlSchema,
  DeliveryControlFrequencyCapSchema,
  EditAllOrderDealsRequestSchema,
  EditAllOrderDealsResponseSchema,
  GetOrderDealsResponseSchema,
  GetOrderNotesResponseSchema,
  GetOrdersResponseSchema,
  MarketplaceDealSchema,
  MarketplaceDealPartySchema,
  MarketplaceLabelSchema,
  MarketplaceNoteSchema,
  PriceSchema,
  PricePerBuyerSchema,
  PrivateDataSchema,
  ProposalSchema,
  SellerSchema,
  SharedTargetingSchema,
  TargetingValueSchema,
  TargetingValueCreativeSizeSchema,
  TargetingValueDayPartTargetingSchema,
  TargetingValueDayPartTargetingDayPartSchema,
  TargetingValueDemogAgeCriteriaSchema,
  TargetingValueDemogGenderCriteriaSchema,
  TargetingValueRequestPlatformTargetingSchema,
  TargetingValueSizeSchema,
} from '../../components/schemas'
import { ProposalsModel } from './model'

export const proposals = new Elysia()
  .model({
    AddOrderDealsRequest: AddOrderDealsRequestSchema,
    AddOrderDealsResponse: AddOrderDealsResponseSchema,
    AddOrderNotesRequest: AddOrderNotesRequestSchema,
    AddOrderNotesResponse: AddOrderNotesResponseSchema,
    Buyer: BuyerSchema,
    ContactInformation: ContactInformationSchema,
    CreateOrdersRequest: CreateOrdersRequestSchema,
    CreateOrdersResponse: CreateOrdersResponseSchema,
    DealServingMetadata: DealServingMetadataSchema,
    DealServingMetadataDealPauseStatus: DealServingMetadataDealPauseStatusSchema,
    DealTerms: DealTermsSchema,
    DealTermsGuaranteedFixedPriceTerms: DealTermsGuaranteedFixedPriceTermsSchema,
    DealTermsGuaranteedFixedPriceTermsBillingInfo:
      DealTermsGuaranteedFixedPriceTermsBillingInfoSchema,
    DealTermsNonGuaranteedAuctionTerms: DealTermsNonGuaranteedAuctionTermsSchema,
    DealTermsNonGuaranteedFixedPriceTerms: DealTermsNonGuaranteedFixedPriceTermsSchema,
    DealTermsRubiconNonGuaranteedTerms: DealTermsRubiconNonGuaranteedTermsSchema,
    DeleteOrderDealsRequest: DeleteOrderDealsRequestSchema,
    DeleteOrderDealsResponse: DeleteOrderDealsResponseSchema,
    DeliveryControl: DeliveryControlSchema,
    DeliveryControlFrequencyCap: DeliveryControlFrequencyCapSchema,
    EditAllOrderDealsRequest: EditAllOrderDealsRequestSchema,
    EditAllOrderDealsResponse: EditAllOrderDealsResponseSchema,
    GetOrderDealsResponse: GetOrderDealsResponseSchema,
    GetOrderNotesResponse: GetOrderNotesResponseSchema,
    GetOrdersResponse: GetOrdersResponseSchema,
    MarketplaceDeal: MarketplaceDealSchema,
    MarketplaceDealParty: MarketplaceDealPartySchema,
    MarketplaceLabel: MarketplaceLabelSchema,
    MarketplaceNote: MarketplaceNoteSchema,
    Price: PriceSchema,
    PricePerBuyer: PricePerBuyerSchema,
    PrivateData: PrivateDataSchema,
    Proposal: ProposalSchema,
    Seller: SellerSchema,
    SharedTargeting: SharedTargetingSchema,
    TargetingValue: TargetingValueSchema,
    TargetingValueCreativeSize: TargetingValueCreativeSizeSchema,
    TargetingValueDayPartTargeting: TargetingValueDayPartTargetingSchema,
    TargetingValueDayPartTargetingDayPart: TargetingValueDayPartTargetingDayPartSchema,
    TargetingValueDemogAgeCriteria: TargetingValueDemogAgeCriteriaSchema,
    TargetingValueDemogGenderCriteria: TargetingValueDemogGenderCriteriaSchema,
    TargetingValueRequestPlatformTargeting: TargetingValueRequestPlatformTargetingSchema,
    TargetingValueSize: TargetingValueSizeSchema,
  })
  .post('/proposals/insert', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ProposalsModel.adexchangebuyerProposalsInsertQuery,
    body: 'CreateOrdersRequest',
    response: { 200: 'CreateOrdersResponse' },
    detail: {
      tags: ['proposals'],
      description: 'Create the given list of proposals',
      operationId: 'adexchangebuyer.proposals.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/proposals/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ProposalsModel.adexchangebuyerProposalsSearchQuery,
    response: { 200: 'GetOrdersResponse' },
    detail: {
      tags: ['proposals'],
      description: 'Search for proposals using pql query',
      operationId: 'adexchangebuyer.proposals.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/proposals/:proposalId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProposalsModel.adexchangebuyerProposalsGetParams,
    query: ProposalsModel.adexchangebuyerProposalsGetQuery,
    response: { 200: 'Proposal' },
    detail: {
      tags: ['proposals'],
      description: 'Get a proposal given its id',
      operationId: 'adexchangebuyer.proposals.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/proposals/:proposalId/deals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProposalsModel.adexchangebuyerMarketplacedealsListParams,
    query: ProposalsModel.adexchangebuyerMarketplacedealsListQuery,
    response: { 200: 'GetOrderDealsResponse' },
    detail: {
      tags: ['marketplacedeals'],
      description: 'List all the deals for a given proposal',
      operationId: 'adexchangebuyer.marketplacedeals.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/proposals/:proposalId/deals/delete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProposalsModel.adexchangebuyerMarketplacedealsDeleteParams,
    query: ProposalsModel.adexchangebuyerMarketplacedealsDeleteQuery,
    body: 'DeleteOrderDealsRequest',
    response: { 200: 'DeleteOrderDealsResponse' },
    detail: {
      tags: ['marketplacedeals'],
      description: 'Delete the specified deals from the proposal',
      operationId: 'adexchangebuyer.marketplacedeals.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/proposals/:proposalId/deals/insert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProposalsModel.adexchangebuyerMarketplacedealsInsertParams,
    query: ProposalsModel.adexchangebuyerMarketplacedealsInsertQuery,
    body: 'AddOrderDealsRequest',
    response: { 200: 'AddOrderDealsResponse' },
    detail: {
      tags: ['marketplacedeals'],
      description: 'Add new deals for the specified proposal',
      operationId: 'adexchangebuyer.marketplacedeals.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/proposals/:proposalId/deals/update', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProposalsModel.adexchangebuyerMarketplacedealsUpdateParams,
    query: ProposalsModel.adexchangebuyerMarketplacedealsUpdateQuery,
    body: 'EditAllOrderDealsRequest',
    response: { 200: 'EditAllOrderDealsResponse' },
    detail: {
      tags: ['marketplacedeals'],
      description: 'Replaces all the deals in the proposal with the passed in deals',
      operationId: 'adexchangebuyer.marketplacedeals.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/proposals/:proposalId/notes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProposalsModel.adexchangebuyerMarketplacenotesListParams,
    query: ProposalsModel.adexchangebuyerMarketplacenotesListQuery,
    response: { 200: 'GetOrderNotesResponse' },
    detail: {
      tags: ['marketplacenotes'],
      description: 'Get all the notes associated with a proposal',
      operationId: 'adexchangebuyer.marketplacenotes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/proposals/:proposalId/notes/insert', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProposalsModel.adexchangebuyerMarketplacenotesInsertParams,
    query: ProposalsModel.adexchangebuyerMarketplacenotesInsertQuery,
    body: 'AddOrderNotesRequest',
    response: { 200: 'AddOrderNotesResponse' },
    detail: {
      tags: ['marketplacenotes'],
      description: 'Add notes to the proposal',
      operationId: 'adexchangebuyer.marketplacenotes.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .post('/proposals/:proposalId/setupcomplete', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ProposalsModel.adexchangebuyerProposalsSetupcompleteParams,
    query: ProposalsModel.adexchangebuyerProposalsSetupcompleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['proposals'],
      description: 'Update the given proposal to indicate that setup has been completed.',
      operationId: 'adexchangebuyer.proposals.setupcomplete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .put('/proposals/:proposalId/:revisionNumber/:updateAction', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProposalsModel.adexchangebuyerProposalsUpdateParams,
    query: ProposalsModel.adexchangebuyerProposalsUpdateQuery,
    body: 'Proposal',
    response: { 200: 'Proposal' },
    detail: {
      tags: ['proposals'],
      description: 'Update the given proposal',
      operationId: 'adexchangebuyer.proposals.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .patch('/proposals/:proposalId/:revisionNumber/:updateAction', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ProposalsModel.adexchangebuyerProposalsPatchParams,
    query: ProposalsModel.adexchangebuyerProposalsPatchQuery,
    body: 'Proposal',
    response: { 200: 'Proposal' },
    detail: {
      tags: ['proposals'],
      description: 'Update the given proposal. This method supports patch semantics.',
      operationId: 'adexchangebuyer.proposals.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
