import { Elysia, t } from 'elysia'
import { Destiny2Model } from './model'

export const destiny2 = new Elysia()
  .post('/Destiny2/Actions/Items/EquipItem', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        'Equip an item. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline.',
      operationId: 'Destiny2.EquipItem',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .post('/Destiny2/Actions/Items/EquipItems', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        'Equip a list of items by itemInstanceIds. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline. Any items not found on your character will be ignored.',
      operationId: 'Destiny2.EquipItems',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .post('/Destiny2/Actions/Items/InsertSocketPlug', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2', 'Preview'],
      description:
        "Insert a plug into a socketed item. I know how it sounds, but I assure you it's much more G-rated than you might be guessing. We haven't decided yet whether this will be able to insert plugs that have side effects, but if we do it will require special scope permission for an application attempting to do so. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline. Request must include proof of permission for 'InsertPlugs' from the account owner.",
      operationId: 'Destiny2.InsertSocketPlug',
      security: [{ oauth2: ['AdvancedWriteActions'] }],
    },
  })
  .post('/Destiny2/Actions/Items/InsertSocketPlugFree', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2', 'Preview'],
      description:
        "Insert a 'free' plug into an item's socket. This does not require 'Advanced Write Action' authorization and is available to 3rd-party apps, but will only work on 'free and reversible' socket actions (Perks, Armor Mods, Shaders, Ornaments, etc.). You must have a valid Destiny Account, and the character must either be in a social space, in orbit, or offline.",
      operationId: 'Destiny2.InsertSocketPlugFree',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .post('/Destiny2/Actions/Items/PullFromPostmaster', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        "Extract an item from the Postmaster, with whatever implications that may entail. You must have a valid Destiny account. You must also pass BOTH a reference AND an instance ID if it's an instanced item.",
      operationId: 'Destiny2.PullFromPostmaster',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .post('/Destiny2/Actions/Items/SetLockState', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        'Set the Lock State for an instanced item. You must have a valid Destiny Account.',
      operationId: 'Destiny2.SetItemLockState',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .post('/Destiny2/Actions/Items/SetTrackedState', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        "Set the Tracking State for an instanced item, if that item is a Quest or Bounty. You must have a valid Destiny Account. Yeah, it's an item.",
      operationId: 'Destiny2.SetQuestTrackedState',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .post('/Destiny2/Actions/Items/TransferItem', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        "Transfer an item to/from your vault. You must have a valid Destiny account. You must also pass BOTH a reference AND an instance ID if it's an instanced item. itshappening.gif",
      operationId: 'Destiny2.TransferItem',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .post('/Destiny2/Actions/Loadouts/ClearLoadout', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Clear the identifiers and items of a loadout.',
      operationId: 'Destiny2.ClearLoadout',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .post('/Destiny2/Actions/Loadouts/EquipLoadout', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        'Equip a loadout. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline.',
      operationId: 'Destiny2.EquipLoadout',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .post('/Destiny2/Actions/Loadouts/SnapshotLoadout', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Snapshot a loadout with the currently equipped items.',
      operationId: 'Destiny2.SnapshotLoadout',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .post('/Destiny2/Actions/Loadouts/UpdateLoadoutIdentifiers', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Update the color, icon, and name of a loadout.',
      operationId: 'Destiny2.UpdateLoadoutIdentifiers',
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    },
  })
  .get('/Destiny2/Armory/Search/:type/:searchTerm', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2SearchDestinyEntitiesParams,
    query: Destiny2Model.Destiny2SearchDestinyEntitiesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Gets a page list of Destiny items.',
      operationId: 'Destiny2.SearchDestinyEntities',
    },
  })
  .post('/Destiny2/Awa/AwaProvideAuthorizationResult', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        'Provide the result of the user interaction. Called by the Bungie Destiny App to approve or reject a request.',
      operationId: 'Destiny2.AwaProvideAuthorizationResult',
    },
  })
  .get('/Destiny2/Awa/GetActionToken/:correlationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2AwaGetActionTokenParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Returns the action token if user approves the request.',
      operationId: 'Destiny2.AwaGetActionToken',
      security: [{ oauth2: ['AdvancedWriteActions'] }],
    },
  })
  .post('/Destiny2/Awa/Initialize', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Initialize a request to perform an advanced write action.',
      operationId: 'Destiny2.AwaInitializeRequest',
      security: [{ oauth2: ['AdvancedWriteActions'] }],
    },
  })
  .get('/Destiny2/Clan/ClanBannerDictionary', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Returns the dictionary of values for the Clan Banner',
      operationId: 'Destiny2.GetClanBannerSource',
    },
  })
  .get('/Destiny2/Clan/:groupId/WeeklyRewardState', ({ params }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2GetClanWeeklyRewardStateParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        'Returns information on the weekly clan rewards and if the clan has earned them or not. Note that this will always report rewards as not redeemed.',
      operationId: 'Destiny2.GetClanWeeklyRewardState',
    },
  })
  .get('/Destiny2/Manifest', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Returns the current version of the manifest as a json object.',
      operationId: 'Destiny2.GetDestinyManifest',
    },
  })
  .get('/Destiny2/Manifest/:entityType/:hashIdentifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2GetDestinyEntityDefinitionParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        "Returns the static definition of an entity of the given Type and hash identifier. Examine the API Documentation for the Type Names of entities that have their own definitions. Note that the return type will always *inherit from* DestinyDefinition, but the specific type returned will be the requested entity type if it can be found. Please don't use this as a chatty alternative to the Manifest database if you require large sets of data, but for simple and one-off accesses this should be handy.",
      operationId: 'Destiny2.GetDestinyEntityDefinition',
    },
  })
  .get('/Destiny2/Milestones', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Gets public information about currently available Milestones.',
      operationId: 'Destiny2.GetPublicMilestones',
    },
  })
  .get('/Destiny2/Milestones/:milestoneHash/Content', ({ params }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2GetPublicMilestoneContentParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        'Gets custom localized content for the milestone of the given hash, if it exists.',
      operationId: 'Destiny2.GetPublicMilestoneContent',
    },
  })
  .post('/Destiny2/SearchDestinyPlayerByBungieName/:membershipType', ({ params }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2SearchDestinyPlayerByBungieNameParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        'Returns a list of Destiny memberships given a global Bungie Display Name. This method will hide overridden memberships due to cross save.',
      operationId: 'Destiny2.SearchDestinyPlayerByBungieName',
    },
  })
  .get('/Destiny2/Stats/AggregateClanStats/:groupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2GetClanAggregateStatsParams,
    query: Destiny2Model.Destiny2GetClanAggregateStatsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2', 'Preview'],
      description:
        'Gets aggregated stats for a clan using the same categories as the clan leaderboards. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.',
      operationId: 'Destiny2.GetClanAggregateStats',
    },
  })
  .get('/Destiny2/Stats/Definition', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Gets historical stats definitions.',
      operationId: 'Destiny2.GetHistoricalStatsDefinition',
    },
  })
  .get('/Destiny2/Stats/Leaderboards/Clans/:groupId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2GetClanLeaderboardsParams,
    query: Destiny2Model.Destiny2GetClanLeaderboardsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2', 'Preview'],
      description:
        "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.",
      operationId: 'Destiny2.GetClanLeaderboards',
    },
  })
  .get(
    '/Destiny2/Stats/Leaderboards/:membershipType/:destinyMembershipId/:characterId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetLeaderboardsForCharacterParams,
      query: Destiny2Model.Destiny2GetLeaderboardsForCharacterQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2', 'Preview'],
        description:
          "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.",
        operationId: 'Destiny2.GetLeaderboardsForCharacter',
      },
    },
  )
  .get('/Destiny2/Stats/PostGameCarnageReport/:activityId', ({ params }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2GetPostGameCarnageReportParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Gets the available post game carnage report for the activity ID.',
      operationId: 'Destiny2.GetPostGameCarnageReport',
    },
  })
  .post('/Destiny2/Stats/PostGameCarnageReport/:activityId/Report', ({ params }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2ReportOffensivePostGameCarnageReportPlayerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        'Report a player that you met in an activity that was engaging in ToS-violating activities. Both you and the offending player must have played in the activityId passed in. Please use this judiciously and only when you have strong suspicions of violation, pretty please.',
      operationId: 'Destiny2.ReportOffensivePostGameCarnageReportPlayer',
      security: [{ oauth2: ['BnetWrite'] }],
    },
  })
  .get('/Destiny2/Vendors', ({ query }) => { throw new Error('Not implemented') }, {
    query: Destiny2Model.Destiny2GetPublicVendorsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2', 'Preview'],
      description:
        "Get items available from vendors where the vendors have items for sale that are common for everyone. If any portion of the Vendor's available inventory is character or account specific, we will be unable to return their data from this endpoint due to the way that available inventory is computed. As I am often guilty of saying: 'It's a long story...'",
      operationId: 'Destiny2.GetPublicVendors',
    },
  })
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetHistoricalStatsParams,
      query: Destiny2Model.Destiny2GetHistoricalStatsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2'],
        description: 'Gets historical stats for indicated character.',
        operationId: 'Destiny2.GetHistoricalStats',
      },
    },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/Activities',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetActivityHistoryParams,
      query: Destiny2Model.Destiny2GetActivityHistoryQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2'],
        description: 'Gets activity history stats for indicated character.',
        operationId: 'Destiny2.GetActivityHistory',
      },
    },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/AggregateActivityStats',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetDestinyAggregateActivityStatsParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2'],
        description:
          'Gets all activities the character has participated in together with aggregate statistics for those activities.',
        operationId: 'Destiny2.GetDestinyAggregateActivityStats',
      },
    },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/UniqueWeapons',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetUniqueWeaponHistoryParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2'],
        description: 'Gets details about unique weapon usage, including all exotic weapons.',
        operationId: 'Destiny2.GetUniqueWeaponHistory',
      },
    },
  )
  .get('/Destiny2/:membershipType/Account/:destinyMembershipId/Stats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2GetHistoricalStatsForAccountParams,
    query: Destiny2Model.Destiny2GetHistoricalStatsForAccountQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description:
        'Gets aggregate historical stats organized around each character for a given account.',
      operationId: 'Destiny2.GetHistoricalStatsForAccount',
    },
  })
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Stats/Leaderboards',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetLeaderboardsParams,
      query: Destiny2Model.Destiny2GetLeaderboardsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2', 'Preview'],
        description:
          "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint has not yet been implemented. It is being returned for a preview of future functionality, and for public comment/suggestion/preparation.",
        operationId: 'Destiny2.GetLeaderboards',
      },
    },
  )
  .get('/Destiny2/:membershipType/Profile/:destinyMembershipId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: Destiny2Model.Destiny2GetProfileParams,
    query: Destiny2Model.Destiny2GetProfileQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Destiny2'],
      description: 'Returns Destiny Profile information for the supplied membership.',
      operationId: 'Destiny2.GetProfile',
    },
  })
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetCharacterParams,
      query: Destiny2Model.Destiny2GetCharacterQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2'],
        description: 'Returns character information for the supplied character.',
        operationId: 'Destiny2.GetCharacter',
      },
    },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Collectibles/:collectiblePresentationNodeHash',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetCollectibleNodeDetailsParams,
      query: Destiny2Model.Destiny2GetCollectibleNodeDetailsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2'],
        description:
          'Given a Presentation Node that has Collectibles as direct descendants, this will return item details about those descendants in the context of the requesting character.',
        operationId: 'Destiny2.GetCollectibleNodeDetails',
      },
    },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Vendors',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetVendorsParams,
      query: Destiny2Model.Destiny2GetVendorsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2'],
        description:
          'Get currently available vendors from the list of vendors that can possibly have rotating inventory. Note that this does not include things like preview vendors and vendors-as-kiosks, neither of whom have rotating/dynamic inventories. Use their definitions as-is for those.',
        operationId: 'Destiny2.GetVendors',
      },
    },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Vendors/:vendorHash',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetVendorParams,
      query: Destiny2Model.Destiny2GetVendorQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2'],
        description: 'Get the details of a specific Vendor.',
        operationId: 'Destiny2.GetVendor',
      },
    },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Item/:itemInstanceId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetItemParams,
      query: Destiny2Model.Destiny2GetItemQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2'],
        description:
          'Retrieve the details of an instanced Destiny Item. An instanced Destiny item is one with an ItemInstanceId. Non-instanced items, such as materials, have no useful instance-specific details and thus are not queryable here.',
        operationId: 'Destiny2.GetItem',
      },
    },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/LinkedProfiles',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: Destiny2Model.Destiny2GetLinkedProfilesParams,
      query: Destiny2Model.Destiny2GetLinkedProfilesQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Destiny2'],
        description:
          'Returns a summary information about all profiles linked to the requesting membership type/membership ID that have valid Destiny information. The passed-in Membership Type/Membership ID may be a Bungie.Net membership or a Destiny membership. It only returns the minimal amount of data to begin making more substantive requests, but will hopefully serve as a useful alternative to UserServices for people who just care about Destiny data. Note that it will only return linked accounts whose linkages you are allowed to view.',
        operationId: 'Destiny2.GetLinkedProfiles',
      },
    },
  )
