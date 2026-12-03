import { Hono } from 'hono'
import {
  getDestiny2ManifestIndexHandler,
  getDestiny2ManifestEntityTypeHashIdentifierIndexHandler,
  postDestiny2SearchDestinyPlayerByBungieNameMembershipTypeIndexHandler,
  getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexHandler,
  getDestiny2MembershipTypeProfileDestinyMembershipIdIndexHandler,
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexHandler,
  getDestiny2ClanGroupIdWeeklyRewardStateIndexHandler,
  getDestiny2ClanClanBannerDictionaryIndexHandler,
  getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexHandler,
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexHandler,
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexHandler,
  getDestiny2VendorsIndexHandler,
  getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexHandler,
  postDestiny2ActionsItemsTransferItemIndexHandler,
  postDestiny2ActionsItemsPullFromPostmasterIndexHandler,
  postDestiny2ActionsItemsEquipItemIndexHandler,
  postDestiny2ActionsItemsEquipItemsIndexHandler,
  postDestiny2ActionsLoadoutsEquipLoadoutIndexHandler,
  postDestiny2ActionsLoadoutsSnapshotLoadoutIndexHandler,
  postDestiny2ActionsLoadoutsUpdateLoadoutIdentifiersIndexHandler,
  postDestiny2ActionsLoadoutsClearLoadoutIndexHandler,
  postDestiny2ActionsItemsSetLockStateIndexHandler,
  postDestiny2ActionsItemsSetTrackedStateIndexHandler,
  postDestiny2ActionsItemsInsertSocketPlugIndexHandler,
  postDestiny2ActionsItemsInsertSocketPlugFreeIndexHandler,
  getDestiny2StatsPostGameCarnageReportActivityIdIndexHandler,
  postDestiny2StatsPostGameCarnageReportActivityIdReportIndexHandler,
  getDestiny2StatsDefinitionIndexHandler,
  getDestiny2StatsLeaderboardsClansGroupIdIndexHandler,
  getDestiny2StatsAggregateClanStatsGroupIdIndexHandler,
  getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexHandler,
  getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexHandler,
  getDestiny2ArmorySearchTypeSearchTermIndexHandler,
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexHandler,
  getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexHandler,
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexHandler,
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexHandler,
  getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexHandler,
  getDestiny2MilestonesMilestoneHashContentIndexHandler,
  getDestiny2MilestonesIndexHandler,
  postDestiny2AwaInitializeIndexHandler,
  postDestiny2AwaAwaProvideAuthorizationResultIndexHandler,
  getDestiny2AwaGetActionTokenCorrelationIdIndexHandler,
} from '../routes'

export const destiny2Handler = new Hono()
  .get(
    '/Destiny2/Manifest/',
    getDestiny2ManifestIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/Manifest/:entityType/:hashIdentifier/',
    getDestiny2ManifestEntityTypeHashIdentifierIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/SearchDestinyPlayerByBungieName/:membershipType/',
    postDestiny2SearchDestinyPlayerByBungieNameMembershipTypeIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/:membershipType/Profile/:membershipId/LinkedProfiles/',
    getDestiny2MembershipTypeProfileMembershipIdLinkedProfilesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/',
    getDestiny2MembershipTypeProfileDestinyMembershipIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/',
    getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/Clan/:groupId/WeeklyRewardState/',
    getDestiny2ClanGroupIdWeeklyRewardStateIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/Clan/ClanBannerDictionary/',
    getDestiny2ClanClanBannerDictionaryIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Item/:itemInstanceId/',
    getDestiny2MembershipTypeProfileDestinyMembershipIdItemItemInstanceIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Vendors/',
    getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Vendors/:vendorHash/',
    getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdVendorsVendorHashIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/Vendors/',
    getDestiny2VendorsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Collectibles/:collectiblePresentationNodeHash/',
    getDestiny2MembershipTypeProfileDestinyMembershipIdCharacterCharacterIdCollectiblesCollectiblePresentationNodeHashIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/Destiny2/Actions/Items/TransferItem/',
    postDestiny2ActionsItemsTransferItemIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Items/PullFromPostmaster/',
    postDestiny2ActionsItemsPullFromPostmasterIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Items/EquipItem/',
    postDestiny2ActionsItemsEquipItemIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Items/EquipItems/',
    postDestiny2ActionsItemsEquipItemsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Loadouts/EquipLoadout/',
    postDestiny2ActionsLoadoutsEquipLoadoutIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Loadouts/SnapshotLoadout/',
    postDestiny2ActionsLoadoutsSnapshotLoadoutIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Loadouts/UpdateLoadoutIdentifiers/',
    postDestiny2ActionsLoadoutsUpdateLoadoutIdentifiersIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Loadouts/ClearLoadout/',
    postDestiny2ActionsLoadoutsClearLoadoutIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Items/SetLockState/',
    postDestiny2ActionsItemsSetLockStateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Items/SetTrackedState/',
    postDestiny2ActionsItemsSetTrackedStateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Items/InsertSocketPlug/',
    postDestiny2ActionsItemsInsertSocketPlugIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Actions/Items/InsertSocketPlugFree/',
    postDestiny2ActionsItemsInsertSocketPlugFreeIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/Stats/PostGameCarnageReport/:activityId/',
    getDestiny2StatsPostGameCarnageReportActivityIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Stats/PostGameCarnageReport/:activityId/Report/',
    postDestiny2StatsPostGameCarnageReportActivityIdReportIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/Stats/Definition/',
    getDestiny2StatsDefinitionIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/Stats/Leaderboards/Clans/:groupId/',
    getDestiny2StatsLeaderboardsClansGroupIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/Stats/AggregateClanStats/:groupId/',
    getDestiny2StatsAggregateClanStatsGroupIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Stats/Leaderboards/',
    getDestiny2MembershipTypeAccountDestinyMembershipIdStatsLeaderboardsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/Stats/Leaderboards/:membershipType/:destinyMembershipId/:characterId/',
    getDestiny2StatsLeaderboardsMembershipTypeDestinyMembershipIdCharacterIdIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/Armory/Search/:type/:searchTerm/',
    getDestiny2ArmorySearchTypeSearchTermIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/',
    getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Stats/',
    getDestiny2MembershipTypeAccountDestinyMembershipIdStatsIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/Activities/',
    getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsActivitiesIndexHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/UniqueWeapons/',
    getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsUniqueWeaponsIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/AggregateActivityStats/',
    getDestiny2MembershipTypeAccountDestinyMembershipIdCharacterCharacterIdStatsAggregateActivityStatsIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/Destiny2/Milestones/:milestoneHash/Content/',
    getDestiny2MilestonesMilestoneHashContentIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/Milestones/',
    getDestiny2MilestonesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Awa/Initialize/',
    postDestiny2AwaInitializeIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Destiny2/Awa/AwaProvideAuthorizationResult/',
    postDestiny2AwaAwaProvideAuthorizationResultIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Destiny2/Awa/GetActionToken/:correlationId/',
    getDestiny2AwaGetActionTokenCorrelationIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
