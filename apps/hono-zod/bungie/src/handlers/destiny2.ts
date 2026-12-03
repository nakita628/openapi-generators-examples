import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  UserExactSearchRequestSchema,
  DestinyRequestsActionsDestinyItemActionRequestSchema,
  DestinyRequestsDestinyItemTransferRequestSchema,
  DestinyRequestsActionsDestinyPostmasterTransferRequestSchema,
  DestinyRequestsActionsDestinyItemSetActionRequestSchema,
  DestinyRequestsActionsDestinyLoadoutActionRequestSchema,
  DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema,
  DestinyRequestsActionsDestinyItemStateRequestSchema,
  DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema,
  DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema,
  DestinyReportingRequestsDestinyReportOffensePgcrRequestSchema,
  DestinyAdvancedAwaPermissionRequestedSchema,
  DestinyAdvancedAwaUserResponseSchema,
} from '../components'

export const destiny2Handler = new Hono()
  .get('/Destiny2/Manifest/', (c) => { throw new Error('Not implemented') })
  .get(
    '/Destiny2/Manifest/:entityType/:hashIdentifier/',
    sValidator(
      'param',
      z.object({
        entityType: z.string(),
        hashIdentifier: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.uint32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/SearchDestinyPlayerByBungieName/:membershipType/',
    sValidator(
      'param',
      z.object({
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator('json', UserExactSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:membershipId/LinkedProfiles/',
    sValidator(
      'param',
      z.object({
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator('query', z.object({ getAllMemberships: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/',
    sValidator(
      'param',
      z.object({
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        components: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/',
    sValidator(
      'param',
      z.object({
        characterId: z.coerce.bigint().pipe(z.int64()),
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        components: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Clan/:groupId/WeeklyRewardState/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Destiny2/Clan/ClanBannerDictionary/', (c) => { throw new Error('Not implemented') })
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Item/:itemInstanceId/',
    sValidator(
      'param',
      z.object({
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        itemInstanceId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        components: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Vendors/',
    sValidator(
      'param',
      z.object({
        characterId: z.coerce.bigint().pipe(z.int64()),
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        components: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                }),
            ),
          )
          .exactOptional(),
        filter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Indicates the type of filter to apply to Vendor results.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Vendors/:vendorHash/',
    sValidator(
      'param',
      z.object({
        characterId: z.coerce.bigint().pipe(z.int64()),
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
        vendorHash: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.uint32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        components: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Vendors/',
    sValidator(
      'query',
      z.object({
        components: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Collectibles/:collectiblePresentationNodeHash/',
    sValidator(
      'param',
      z.object({
        characterId: z.coerce.bigint().pipe(z.int64()),
        collectiblePresentationNodeHash: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.uint32(),
        ),
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        components: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/TransferItem/',
    sValidator('json', DestinyRequestsDestinyItemTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/PullFromPostmaster/',
    sValidator('json', DestinyRequestsActionsDestinyPostmasterTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/EquipItem/',
    sValidator('json', DestinyRequestsActionsDestinyItemActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/EquipItems/',
    sValidator('json', DestinyRequestsActionsDestinyItemSetActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/EquipLoadout/',
    sValidator('json', DestinyRequestsActionsDestinyLoadoutActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/SnapshotLoadout/',
    sValidator('json', DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/UpdateLoadoutIdentifiers/',
    sValidator('json', DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/ClearLoadout/',
    sValidator('json', DestinyRequestsActionsDestinyLoadoutActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/SetLockState/',
    sValidator('json', DestinyRequestsActionsDestinyItemStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/SetTrackedState/',
    sValidator('json', DestinyRequestsActionsDestinyItemStateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/InsertSocketPlug/',
    sValidator('json', DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/InsertSocketPlugFree/',
    sValidator('json', DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/PostGameCarnageReport/:activityId/',
    sValidator('param', z.object({ activityId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Stats/PostGameCarnageReport/:activityId/Report/',
    sValidator('param', z.object({ activityId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', DestinyReportingRequestsDestinyReportOffensePgcrRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Destiny2/Stats/Definition/', (c) => { throw new Error('Not implemented') })
  .get(
    '/Destiny2/Stats/Leaderboards/Clans/:groupId/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        maxtop: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        modes: z.string().exactOptional(),
        statid: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/AggregateClanStats/:groupId/',
    sValidator('param', z.object({ groupId: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('query', z.object({ modes: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Stats/Leaderboards/',
    sValidator(
      'param',
      z.object({
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxtop: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        modes: z.string().exactOptional(),
        statid: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/Leaderboards/:membershipType/:destinyMembershipId/:characterId/',
    sValidator(
      'param',
      z.object({
        characterId: z.coerce.bigint().pipe(z.int64()),
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        maxtop: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        modes: z.string().exactOptional(),
        statid: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Armory/Search/:type/:searchTerm/',
    sValidator('param', z.object({ searchTerm: z.string(), type: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/',
    sValidator(
      'param',
      z.object({
        characterId: z.coerce.bigint().pipe(z.int64()),
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        dayend: z.iso.datetime({ offset: true }).exactOptional(),
        daystart: z.iso.datetime({ offset: true }).exactOptional(),
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
                }),
            ),
          )
          .exactOptional(),
        modes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
                }),
            ),
          )
          .exactOptional(),
        periodType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Stats/',
    sValidator(
      'param',
      z.object({
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        groups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
                }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/Activities/',
    sValidator(
      'param',
      z.object({
        characterId: z.coerce.bigint().pipe(z.int64()),
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        mode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
          })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/UniqueWeapons/',
    sValidator(
      'param',
      z.object({
        characterId: z.coerce.bigint().pipe(z.int64()),
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/AggregateActivityStats/',
    sValidator(
      'param',
      z.object({
        characterId: z.coerce.bigint().pipe(z.int64()),
        destinyMembershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Milestones/:milestoneHash/Content/',
    sValidator(
      'param',
      z.object({
        milestoneHash: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.uint32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Destiny2/Milestones/', (c) => { throw new Error('Not implemented') })
  .post(
    '/Destiny2/Awa/Initialize/',
    sValidator('json', DestinyAdvancedAwaPermissionRequestedSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Awa/AwaProvideAuthorizationResult/',
    sValidator('json', DestinyAdvancedAwaUserResponseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Awa/GetActionToken/:correlationId/',
    sValidator('param', z.object({ correlationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
