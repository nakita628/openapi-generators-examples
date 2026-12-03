import { Elysia } from 'elysia'
import {
  DestinyDefinitionsAnimationsDestinyAnimationReferenceSchema,
  DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockSchema,
  DestinyDefinitionsCollectiblesDestinyCollectibleDefinitionSchema,
  DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockSchema,
  DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema,
  DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema,
  DestinyDefinitionsDestinyEquippingBlockDefinitionSchema,
  DestinyDefinitionsDestinyGearArtArrangementReferenceSchema,
  DestinyDefinitionsDestinyInventoryItemDefinitionSchema,
  DestinyDefinitionsDestinyInventoryItemStatDefinitionSchema,
  DestinyDefinitionsDestinyItemActionBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemActionRequiredItemDefinitionSchema,
  DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionSchema,
  DestinyDefinitionsDestinyItemCraftingBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemGearsetBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionSchema,
  DestinyDefinitionsDestinyItemInventoryBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema,
  DestinyDefinitionsDestinyItemMetricBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemObjectiveBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemPerkEntryDefinitionSchema,
  DestinyDefinitionsDestinyItemPreviewBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemQualityBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemSackBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemSetBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemSetBlockEntryDefinitionSchema,
  DestinyDefinitionsDestinyItemSocketBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemSocketCategoryDefinitionSchema,
  DestinyDefinitionsDestinyItemSocketEntryDefinitionSchema,
  DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionSchema,
  DestinyDefinitionsDestinyItemSourceBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemStatBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemSummaryBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemTalentGridBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemTooltipNotificationSchema,
  DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemValueBlockDefinitionSchema,
  DestinyDefinitionsDestinyItemVendorSourceReferenceSchema,
  DestinyDefinitionsDestinyItemVersionDefinitionSchema,
  DestinyDefinitionsDestinyObjectiveDisplayPropertiesSchema,
  DestinyDefinitionsDestinyProgressionRewardDefinitionSchema,
  DestinyDefinitionsItemsDestinyDerivedItemCategoryDefinitionSchema,
  DestinyDefinitionsItemsDestinyDerivedItemDefinitionSchema,
  DestinyDefinitionsItemsDestinyEnergyCapacityEntrySchema,
  DestinyDefinitionsItemsDestinyEnergyCostEntrySchema,
  DestinyDefinitionsItemsDestinyItemPlugDefinitionSchema,
  DestinyDefinitionsItemsDestinyParentItemOverrideSchema,
  DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema,
  DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema,
  DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema,
  DestinyDefinitionsRecordsDestinyRecordCompletionBlockSchema,
  DestinyDefinitionsRecordsDestinyRecordDefinitionSchema,
  DestinyDefinitionsRecordsDestinyRecordExpirationBlockSchema,
  DestinyDefinitionsRecordsDestinyRecordIntervalBlockSchema,
  DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveSchema,
  DestinyDefinitionsRecordsDestinyRecordIntervalRewardsSchema,
  DestinyDefinitionsRecordsDestinyRecordTitleBlockSchema,
  DestinyDefinitionsRecordsSchemaRecordStateBlockSchema,
  DestinyDefinitionsSourcesDestinyItemSourceDefinitionSchema,
  DestinyDestinyItemQuantitySchema,
  DestinyDyeReferenceSchema,
  DestinyMiscDestinyColorSchema,
  LinksHyperlinkReferenceSchema,
  TokensBungieRewardDisplaySchema,
  TokensCollectibleDefinitionsSchema,
  TokensPartnerOfferClaimRequestSchema,
  TokensPartnerOfferHistoryResponseSchema,
  TokensPartnerOfferSkuHistoryResponseSchema,
  TokensPartnerRewardHistoryResponseSchema,
  TokensRewardAvailabilityModelSchema,
  TokensRewardDisplayPropertiesSchema,
  TokensTwitchDropHistoryResponseSchema,
  TokensUserRewardAvailabilityModelSchema,
} from '../../components/schemas'
import { TokensModel } from './model'

export const tokens = new Elysia()
  .model({
    DestinyDefinitionsAnimationsDestinyAnimationReference:
      DestinyDefinitionsAnimationsDestinyAnimationReferenceSchema,
    DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlock:
      DestinyDefinitionsCollectiblesDestinyCollectibleAcquisitionBlockSchema,
    DestinyDefinitionsCollectiblesDestinyCollectibleDefinition:
      DestinyDefinitionsCollectiblesDestinyCollectibleDefinitionSchema,
    DestinyDefinitionsCollectiblesDestinyCollectibleStateBlock:
      DestinyDefinitionsCollectiblesDestinyCollectibleStateBlockSchema,
    DestinyDefinitionsCommonDestinyDisplayPropertiesDefinition:
      DestinyDefinitionsCommonDestinyDisplayPropertiesDefinitionSchema,
    DestinyDefinitionsCommonDestinyIconSequenceDefinition:
      DestinyDefinitionsCommonDestinyIconSequenceDefinitionSchema,
    DestinyDefinitionsDestinyEquippingBlockDefinition:
      DestinyDefinitionsDestinyEquippingBlockDefinitionSchema,
    DestinyDefinitionsDestinyGearArtArrangementReference:
      DestinyDefinitionsDestinyGearArtArrangementReferenceSchema,
    DestinyDefinitionsDestinyInventoryItemDefinition:
      DestinyDefinitionsDestinyInventoryItemDefinitionSchema,
    DestinyDefinitionsDestinyInventoryItemStatDefinition:
      DestinyDefinitionsDestinyInventoryItemStatDefinitionSchema,
    DestinyDefinitionsDestinyItemActionBlockDefinition:
      DestinyDefinitionsDestinyItemActionBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemActionRequiredItemDefinition:
      DestinyDefinitionsDestinyItemActionRequiredItemDefinitionSchema,
    DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinition:
      DestinyDefinitionsDestinyItemCraftingBlockBonusPlugDefinitionSchema,
    DestinyDefinitionsDestinyItemCraftingBlockDefinition:
      DestinyDefinitionsDestinyItemCraftingBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemGearsetBlockDefinition:
      DestinyDefinitionsDestinyItemGearsetBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinition:
      DestinyDefinitionsDestinyItemIntrinsicSocketEntryDefinitionSchema,
    DestinyDefinitionsDestinyItemInventoryBlockDefinition:
      DestinyDefinitionsDestinyItemInventoryBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemInvestmentStatDefinition:
      DestinyDefinitionsDestinyItemInvestmentStatDefinitionSchema,
    DestinyDefinitionsDestinyItemMetricBlockDefinition:
      DestinyDefinitionsDestinyItemMetricBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemObjectiveBlockDefinition:
      DestinyDefinitionsDestinyItemObjectiveBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemPerkEntryDefinition:
      DestinyDefinitionsDestinyItemPerkEntryDefinitionSchema,
    DestinyDefinitionsDestinyItemPreviewBlockDefinition:
      DestinyDefinitionsDestinyItemPreviewBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemQualityBlockDefinition:
      DestinyDefinitionsDestinyItemQualityBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemSackBlockDefinition:
      DestinyDefinitionsDestinyItemSackBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemSetBlockDefinition:
      DestinyDefinitionsDestinyItemSetBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemSetBlockEntryDefinition:
      DestinyDefinitionsDestinyItemSetBlockEntryDefinitionSchema,
    DestinyDefinitionsDestinyItemSocketBlockDefinition:
      DestinyDefinitionsDestinyItemSocketBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemSocketCategoryDefinition:
      DestinyDefinitionsDestinyItemSocketCategoryDefinitionSchema,
    DestinyDefinitionsDestinyItemSocketEntryDefinition:
      DestinyDefinitionsDestinyItemSocketEntryDefinitionSchema,
    DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinition:
      DestinyDefinitionsDestinyItemSocketEntryPlugItemDefinitionSchema,
    DestinyDefinitionsDestinyItemSourceBlockDefinition:
      DestinyDefinitionsDestinyItemSourceBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemStatBlockDefinition:
      DestinyDefinitionsDestinyItemStatBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemSummaryBlockDefinition:
      DestinyDefinitionsDestinyItemSummaryBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemTalentGridBlockDefinition:
      DestinyDefinitionsDestinyItemTalentGridBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemTooltipNotification:
      DestinyDefinitionsDestinyItemTooltipNotificationSchema,
    DestinyDefinitionsDestinyItemTranslationBlockDefinition:
      DestinyDefinitionsDestinyItemTranslationBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemValueBlockDefinition:
      DestinyDefinitionsDestinyItemValueBlockDefinitionSchema,
    DestinyDefinitionsDestinyItemVendorSourceReference:
      DestinyDefinitionsDestinyItemVendorSourceReferenceSchema,
    DestinyDefinitionsDestinyItemVersionDefinition:
      DestinyDefinitionsDestinyItemVersionDefinitionSchema,
    DestinyDefinitionsDestinyObjectiveDisplayProperties:
      DestinyDefinitionsDestinyObjectiveDisplayPropertiesSchema,
    DestinyDefinitionsDestinyProgressionRewardDefinition:
      DestinyDefinitionsDestinyProgressionRewardDefinitionSchema,
    DestinyDefinitionsItemsDestinyDerivedItemCategoryDefinition:
      DestinyDefinitionsItemsDestinyDerivedItemCategoryDefinitionSchema,
    DestinyDefinitionsItemsDestinyDerivedItemDefinition:
      DestinyDefinitionsItemsDestinyDerivedItemDefinitionSchema,
    DestinyDefinitionsItemsDestinyEnergyCapacityEntry:
      DestinyDefinitionsItemsDestinyEnergyCapacityEntrySchema,
    DestinyDefinitionsItemsDestinyEnergyCostEntry:
      DestinyDefinitionsItemsDestinyEnergyCostEntrySchema,
    DestinyDefinitionsItemsDestinyItemPlugDefinition:
      DestinyDefinitionsItemsDestinyItemPlugDefinitionSchema,
    DestinyDefinitionsItemsDestinyParentItemOverride:
      DestinyDefinitionsItemsDestinyParentItemOverrideSchema,
    DestinyDefinitionsItemsDestinyPlugRuleDefinition:
      DestinyDefinitionsItemsDestinyPlugRuleDefinitionSchema,
    DestinyDefinitionsPresentationDestinyPresentationChildBlock:
      DestinyDefinitionsPresentationDestinyPresentationChildBlockSchema,
    DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlock:
      DestinyDefinitionsPresentationDestinyPresentationNodeRequirementsBlockSchema,
    DestinyDefinitionsRecordsDestinyRecordCompletionBlock:
      DestinyDefinitionsRecordsDestinyRecordCompletionBlockSchema,
    DestinyDefinitionsRecordsDestinyRecordDefinition:
      DestinyDefinitionsRecordsDestinyRecordDefinitionSchema,
    DestinyDefinitionsRecordsDestinyRecordExpirationBlock:
      DestinyDefinitionsRecordsDestinyRecordExpirationBlockSchema,
    DestinyDefinitionsRecordsDestinyRecordIntervalBlock:
      DestinyDefinitionsRecordsDestinyRecordIntervalBlockSchema,
    DestinyDefinitionsRecordsDestinyRecordIntervalObjective:
      DestinyDefinitionsRecordsDestinyRecordIntervalObjectiveSchema,
    DestinyDefinitionsRecordsDestinyRecordIntervalRewards:
      DestinyDefinitionsRecordsDestinyRecordIntervalRewardsSchema,
    DestinyDefinitionsRecordsDestinyRecordTitleBlock:
      DestinyDefinitionsRecordsDestinyRecordTitleBlockSchema,
    DestinyDefinitionsRecordsSchemaRecordStateBlock:
      DestinyDefinitionsRecordsSchemaRecordStateBlockSchema,
    DestinyDefinitionsSourcesDestinyItemSourceDefinition:
      DestinyDefinitionsSourcesDestinyItemSourceDefinitionSchema,
    DestinyDestinyItemQuantity: DestinyDestinyItemQuantitySchema,
    DestinyDyeReference: DestinyDyeReferenceSchema,
    DestinyMiscDestinyColor: DestinyMiscDestinyColorSchema,
    LinksHyperlinkReference: LinksHyperlinkReferenceSchema,
    TokensBungieRewardDisplay: TokensBungieRewardDisplaySchema,
    TokensCollectibleDefinitions: TokensCollectibleDefinitionsSchema,
    TokensPartnerOfferClaimRequest: TokensPartnerOfferClaimRequestSchema,
    TokensPartnerOfferHistoryResponse: TokensPartnerOfferHistoryResponseSchema,
    TokensPartnerOfferSkuHistoryResponse: TokensPartnerOfferSkuHistoryResponseSchema,
    TokensPartnerRewardHistoryResponse: TokensPartnerRewardHistoryResponseSchema,
    TokensRewardAvailabilityModel: TokensRewardAvailabilityModelSchema,
    TokensRewardDisplayProperties: TokensRewardDisplayPropertiesSchema,
    TokensTwitchDropHistoryResponse: TokensTwitchDropHistoryResponseSchema,
    TokensUserRewardAvailabilityModel: TokensUserRewardAvailabilityModelSchema,
  })
  .post('/Tokens/Partner/ForceDropsRepair', () => { throw new Error('Not implemented') }, {
    response: { 200: TokensModel.TokensForceDropsRepairResponse200 },
    detail: {
      tags: ['Tokens'],
      description:
        'Twitch Drops self-repair function - scans twitch for drops not marked as fulfilled and resyncs them.',
      operationId: 'Tokens.ForceDropsRepair',
      security: [{ oauth2: ['PartnerOfferGrant'] }],
    },
  })
  .post('/Tokens/Partner/ClaimOffer', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokensPartnerOfferClaimRequest',
    response: { 200: TokensModel.TokensClaimPartnerOfferResponse200 },
    detail: {
      tags: ['Tokens'],
      description: 'Claim a partner offer as the authenticated user.',
      operationId: 'Tokens.ClaimPartnerOffer',
      security: [{ oauth2: ['PartnerOfferGrant'] }],
    },
  })
  .post(
    '/Tokens/Partner/ApplyMissingOffers/:partnerApplicationId/:targetBnetMembershipId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: TokensModel.TokensApplyMissingPartnerOffersWithoutClaimParams,
      response: { 200: TokensModel.TokensApplyMissingPartnerOffersWithoutClaimResponse200 },
      detail: {
        tags: ['Tokens'],
        description:
          'Apply a partner offer to the targeted user. This endpoint does not claim a new offer, but any already claimed offers will be applied to the game if not already.',
        operationId: 'Tokens.ApplyMissingPartnerOffersWithoutClaim',
        security: [{ oauth2: ['PartnerOfferGrant'] }],
      },
    },
  )
  .get(
    '/Tokens/Partner/History/:targetBnetMembershipId/:targetBnetMembershipId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: TokensModel.TokensGetPartnerOfferSkuHistoryParams,
      response: { 200: TokensModel.TokensGetPartnerOfferSkuHistoryResponse200 },
      detail: {
        tags: ['Tokens'],
        description:
          'Returns the partner sku and offer history of the targeted user. Elevated permissions are required to see users that are not yourself.',
        operationId: 'Tokens.GetPartnerOfferSkuHistory',
        security: [{ oauth2: ['PartnerOfferGrant'] }],
      },
    },
  )
  .get(
    '/Tokens/Partner/History/:targetBnetMembershipId/Application/:partnerApplicationId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: TokensModel.TokensGetPartnerRewardHistoryParams,
      response: { 200: TokensModel.TokensGetPartnerRewardHistoryResponse200 },
      detail: {
        tags: ['Tokens'],
        description:
          'Returns the partner rewards history of the targeted user, both partner offers and Twitch drops.',
        operationId: 'Tokens.GetPartnerRewardHistory',
        security: [{ oauth2: ['PartnerOfferGrant'] }],
      },
    },
  )
  .get('/Tokens/Rewards/GetRewardsForUser/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: TokensModel.TokensGetBungieRewardsForUserParams,
    response: { 200: TokensModel.TokensGetBungieRewardsForUserResponse200 },
    detail: {
      tags: ['Tokens'],
      description: 'Returns the bungie rewards for the targeted user.',
      operationId: 'Tokens.GetBungieRewardsForUser',
      security: [{ oauth2: ['ReadAndApplyTokens'] }],
    },
  })
  .get(
    '/Tokens/Rewards/GetRewardsForPlatformUser/:membershipId/:membershipType',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: TokensModel.TokensGetBungieRewardsForPlatformUserParams,
      response: { 200: TokensModel.TokensGetBungieRewardsForPlatformUserResponse200 },
      detail: {
        tags: ['Tokens'],
        description:
          'Returns the bungie rewards for the targeted user when a platform membership Id and Type are used.',
        operationId: 'Tokens.GetBungieRewardsForPlatformUser',
        security: [{ oauth2: ['ReadAndApplyTokens'] }],
      },
    },
  )
  .get('/Tokens/Rewards/BungieRewards', () => { throw new Error('Not implemented') }, {
    response: { 200: TokensModel.TokensGetBungieRewardsListResponse200 },
    detail: {
      tags: ['Tokens'],
      description: 'Returns a list of the current bungie rewards',
      operationId: 'Tokens.GetBungieRewardsList',
    },
  })
