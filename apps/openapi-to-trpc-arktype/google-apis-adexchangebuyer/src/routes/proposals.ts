import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddOrderDealsResponseSchema,
  AddOrderNotesResponseSchema,
  BuyerSchema,
  ContactInformationSchema,
  CreateOrdersResponseSchema,
  DeleteOrderDealsResponseSchema,
  EditAllOrderDealsResponseSchema,
  GetOrderDealsResponseSchema,
  GetOrderNotesResponseSchema,
  GetOrdersResponseSchema,
  MarketplaceDealSchema,
  MarketplaceLabelSchema,
  MarketplaceNoteSchema,
  PrivateDataSchema,
  ProposalSchema,
  SellerSchema,
} from '../components'

const t = initTRPC.create()

export const proposalsRouter = t.router({
  postProposalsInsert: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'proposals?': type(ProposalSchema).array().describe('The list of proposals to create.'),
        'webPropertyCode?': type('string').describe(
          'Web property id of the seller creating these orders',
        ),
      }),
    )
    .output(CreateOrdersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsSearch: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'pqlQuery?': 'string',
      }),
    )
    .output(GetOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalId: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        proposalId: 'string',
      }),
    )
    .output(ProposalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalIdDeals: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        proposalId: 'string',
        'pqlQuery?': 'string',
      }),
    )
    .output(GetOrderDealsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsDelete: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        proposalId: 'string',
        'dealIds?': type('string[]').describe('List of deals to delete for a given proposal'),
        'proposalRevisionNumber?': type('string').describe(
          'The last known proposal revision number.',
        ),
        'updateAction?': type('string').describe(
          'Indicates an optional action to take on the proposal',
        ),
      }),
    )
    .output(DeleteOrderDealsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsInsert: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        proposalId: 'string',
        'deals?': type(MarketplaceDealSchema).array().describe('The list of deals to add'),
        'proposalRevisionNumber?': type('string').describe(
          'The last known proposal revision number.',
        ),
        'updateAction?': type('string').describe(
          'Indicates an optional action to take on the proposal',
        ),
      }),
    )
    .output(AddOrderDealsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdDealsUpdate: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        proposalId: 'string',
        'deals?': type(MarketplaceDealSchema)
          .array()
          .describe(
            'List of deals to edit. Service may perform 3 different operations based on comparison of deals in this list vs deals already persisted in database: 1. Add new deal to proposal If a deal in this list does not exist in the proposal, the service will create a new deal and add it to the proposal. Validation will follow AddOrderDealsRequest. 2. Update existing deal in the proposal If a deal in this list already exist in the proposal, the service will update that existing deal to this new deal in the request. Validation will follow UpdateOrderDealsRequest. 3. Delete deals from the proposal (just need the id) If a existing deal in the proposal is not present in this list, the service will delete that deal from the proposal. Validation will follow DeleteOrderDealsRequest.',
          ),
        'proposal?': ProposalSchema.describe(
          'If specified, also updates the proposal in the batch transaction. This is useful when the proposal and the deals need to be updated in one transaction.',
        ),
        'proposalRevisionNumber?': type('string').describe(
          'The last known revision number for the proposal.',
        ),
        'updateAction?': type('string').describe(
          'Indicates an optional action to take on the proposal',
        ),
      }),
    )
    .output(EditAllOrderDealsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProposalsProposalIdNotes: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        proposalId: 'string',
        'pqlQuery?': 'string',
      }),
    )
    .output(GetOrderNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdNotesInsert: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        proposalId: 'string',
        'notes?': type(MarketplaceNoteSchema).array().describe('The list of notes to add.'),
      }),
    )
    .output(AddOrderNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProposalsProposalIdSetupcomplete: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        proposalId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProposalsProposalIdRevisionNumberUpdateAction: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        proposalId: 'string',
        revisionNumber: 'string',
        updateAction:
          "'accept' | 'cancel' | 'propose' | 'proposeAndAccept' | 'unknownAction' | 'updateNonTerms'",
        'billedBuyer?': BuyerSchema.describe(
          'Reference to the buyer that will get billed for this proposal. (readonly)',
        ),
        'buyer?': BuyerSchema.describe(
          'Reference to the buyer on the proposal. (readonly, except on create)',
        ),
        'buyerContacts?': type(ContactInformationSchema)
          .array()
          .describe('Optional contact information of the buyer. (seller-readonly)'),
        'buyerPrivateData?': PrivateDataSchema.describe(
          'Private data for buyer. (hidden from seller).',
        ),
        'dbmAdvertiserIds?': type('string[]').describe(
          'IDs of DBM advertisers permission to this proposal.',
        ),
        'hasBuyerSignedOff?': type('boolean').describe(
          'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
        ),
        'hasSellerSignedOff?': type('boolean').describe(
          'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
        ),
        'inventorySource?': type('string').describe(
          'What exchange will provide this inventory (readonly, except on create).',
        ),
        'isRenegotiating?': type('boolean').describe(
          'True if the proposal is being renegotiated (readonly).',
        ),
        'isSetupComplete?': type('boolean').describe(
          'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
        ),
        'labels?': type(MarketplaceLabelSchema)
          .array()
          .describe('List of labels associated with the proposal. (readonly)'),
        'lastUpdaterOrCommentorRole?': type('string').describe(
          'The role of the last user that either updated the proposal or left a comment. (readonly)',
        ),
        'name?': type('string').describe('The name for the proposal (updatable)'),
        'negotiationId?': type('string').describe(
          'Optional negotiation id if this proposal is a preferred deal proposal.',
        ),
        'originatorRole?': type('string').describe(
          'Indicates whether the buyer/seller created the proposal.(readonly)',
        ),
        'privateAuctionId?': type('string').describe(
          'Optional private auction id if this proposal is a private auction proposal.',
        ),
        'proposalState?': type('string').describe('The current state of the proposal. (readonly)'),
        'revisionTimeMs?': type('string').describe(
          'The time (ms since epoch) when the proposal was last revised (readonly).',
        ),
        'seller?': SellerSchema.describe(
          'Reference to the seller on the proposal. (readonly, except on create)',
        ),
        'sellerContacts?': type(ContactInformationSchema)
          .array()
          .describe('Optional contact information of the seller (buyer-readonly).'),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProposalsProposalIdRevisionNumberUpdateAction: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        proposalId: 'string',
        revisionNumber: 'string',
        updateAction:
          "'accept' | 'cancel' | 'propose' | 'proposeAndAccept' | 'unknownAction' | 'updateNonTerms'",
        'billedBuyer?': BuyerSchema.describe(
          'Reference to the buyer that will get billed for this proposal. (readonly)',
        ),
        'buyer?': BuyerSchema.describe(
          'Reference to the buyer on the proposal. (readonly, except on create)',
        ),
        'buyerContacts?': type(ContactInformationSchema)
          .array()
          .describe('Optional contact information of the buyer. (seller-readonly)'),
        'buyerPrivateData?': PrivateDataSchema.describe(
          'Private data for buyer. (hidden from seller).',
        ),
        'dbmAdvertiserIds?': type('string[]').describe(
          'IDs of DBM advertisers permission to this proposal.',
        ),
        'hasBuyerSignedOff?': type('boolean').describe(
          'When an proposal is in an accepted state, indicates whether the buyer has signed off. Once both sides have signed off on a deal, the proposal can be finalized by the seller. (seller-readonly)',
        ),
        'hasSellerSignedOff?': type('boolean').describe(
          'When an proposal is in an accepted state, indicates whether the buyer has signed off Once both sides have signed off on a deal, the proposal can be finalized by the seller. (buyer-readonly)',
        ),
        'inventorySource?': type('string').describe(
          'What exchange will provide this inventory (readonly, except on create).',
        ),
        'isRenegotiating?': type('boolean').describe(
          'True if the proposal is being renegotiated (readonly).',
        ),
        'isSetupComplete?': type('boolean').describe(
          'True, if the buyside inventory setup is complete for this proposal. (readonly, except via OrderSetupCompleted action) Deprecated in favor of deal level setup complete flag.',
        ),
        'kind?': type('string').describe(
          'Identifies what kind of resource this is. Value: the fixed string "adexchangebuyer#proposal".',
        ),
        'labels?': type(MarketplaceLabelSchema)
          .array()
          .describe('List of labels associated with the proposal. (readonly)'),
        'lastUpdaterOrCommentorRole?': type('string').describe(
          'The role of the last user that either updated the proposal or left a comment. (readonly)',
        ),
        'name?': type('string').describe('The name for the proposal (updatable)'),
        'negotiationId?': type('string').describe(
          'Optional negotiation id if this proposal is a preferred deal proposal.',
        ),
        'originatorRole?': type('string').describe(
          'Indicates whether the buyer/seller created the proposal.(readonly)',
        ),
        'privateAuctionId?': type('string').describe(
          'Optional private auction id if this proposal is a private auction proposal.',
        ),
        'proposalState?': type('string').describe('The current state of the proposal. (readonly)'),
        'revisionTimeMs?': type('string').describe(
          'The time (ms since epoch) when the proposal was last revised (readonly).',
        ),
        'seller?': SellerSchema.describe(
          'Reference to the seller on the proposal. (readonly, except on create)',
        ),
        'sellerContacts?': type(ContactInformationSchema)
          .array()
          .describe('Optional contact information of the seller (buyer-readonly).'),
      }),
    )
    .output(ProposalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
