import { t, type UnwrapSchema } from 'elysia'

export const Destiny2Model = {
  Destiny2SearchDestinyEntitiesParams: t.Object({ searchTerm: t.String(), type: t.String() }),
  Destiny2SearchDestinyEntitiesQuery: t.Object({
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Destiny2AwaGetActionTokenParams: t.Object({ correlationId: t.String() }),
  Destiny2GetClanWeeklyRewardStateParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Destiny2GetDestinyEntityDefinitionParams: t.Object({
    entityType: t.String(),
    hashIdentifier: t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  }),
  Destiny2GetPublicMilestoneContentParams: t.Object({
    milestoneHash: t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  }),
  Destiny2SearchDestinyPlayerByBungieNameParams: t.Object({
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetClanAggregateStatsParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Destiny2GetClanAggregateStatsQuery: t.Object({ modes: t.Optional(t.String()) }),
  Destiny2GetClanLeaderboardsParams: t.Object({
    groupId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Destiny2GetClanLeaderboardsQuery: t.Object({
    maxtop: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    modes: t.Optional(t.String()),
    statid: t.Optional(t.String()),
  }),
  Destiny2GetLeaderboardsForCharacterParams: t.Object({
    characterId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetLeaderboardsForCharacterQuery: t.Object({
    maxtop: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    modes: t.Optional(t.String()),
    statid: t.Optional(t.String()),
  }),
  Destiny2GetPostGameCarnageReportParams: t.Object({
    activityId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Destiny2ReportOffensivePostGameCarnageReportPlayerParams: t.Object({
    activityId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  Destiny2GetPublicVendorsQuery: t.Object({
    components: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
        }),
      ),
    ),
  }),
  Destiny2GetHistoricalStatsParams: t.Object({
    characterId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetHistoricalStatsQuery: t.Object({
    dayend: t.Optional(t.Date()),
    daystart: t.Optional(t.Date()),
    groups: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
        }),
      ),
    ),
    modes: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
        }),
      ),
    ),
    periodType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  Destiny2GetActivityHistoryParams: t.Object({
    characterId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetActivityHistoryQuery: t.Object({
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    mode: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Destiny2GetDestinyAggregateActivityStatsParams: t.Object({
    characterId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetUniqueWeaponHistoryParams: t.Object({
    characterId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetHistoricalStatsForAccountParams: t.Object({
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetHistoricalStatsForAccountQuery: t.Object({
    groups: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
        }),
      ),
    ),
  }),
  Destiny2GetLeaderboardsParams: t.Object({
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetLeaderboardsQuery: t.Object({
    maxtop: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    modes: t.Optional(t.String()),
    statid: t.Optional(t.String()),
  }),
  Destiny2GetProfileParams: t.Object({
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetProfileQuery: t.Object({
    components: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
        }),
      ),
    ),
  }),
  Destiny2GetCharacterParams: t.Object({
    characterId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetCharacterQuery: t.Object({
    components: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
        }),
      ),
    ),
  }),
  Destiny2GetCollectibleNodeDetailsParams: t.Object({
    characterId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    collectiblePresentationNodeHash: t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetCollectibleNodeDetailsQuery: t.Object({
    components: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
        }),
      ),
    ),
  }),
  Destiny2GetVendorsParams: t.Object({
    characterId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetVendorsQuery: t.Object({
    components: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
        }),
      ),
    ),
    filter: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  Destiny2GetVendorParams: t.Object({
    characterId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    vendorHash: t.Integer({ format: 'uint32', maximum: 9007199254740991 }),
  }),
  Destiny2GetVendorQuery: t.Object({
    components: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
        }),
      ),
    ),
  }),
  Destiny2GetItemParams: t.Object({
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    itemInstanceId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetItemQuery: t.Object({
    components: t.Optional(
      t.Array(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
        }),
      ),
    ),
  }),
  Destiny2GetLinkedProfilesParams: t.Object({
    destinyMembershipId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    membershipType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  Destiny2GetLinkedProfilesQuery: t.Object({ getAllMemberships: t.Optional(t.Boolean()) }),
} as const

export type Destiny2Model = {
  [k in keyof typeof Destiny2Model]: UnwrapSchema<(typeof Destiny2Model)[k]>
}
