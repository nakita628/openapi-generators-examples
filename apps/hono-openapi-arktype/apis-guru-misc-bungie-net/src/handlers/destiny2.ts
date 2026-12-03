import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConfigClanBannerClanBannerSourceSchema,
  DestinyAdvancedAwaAuthorizationResultSchema,
  DestinyAdvancedAwaInitializeResponseSchema,
  DestinyConfigDestinyManifestSchema,
  DestinyDefinitionsDestinyDefinitionSchema,
  DestinyDefinitionsDestinyEntitySearchResultSchema,
  DestinyDestinyEquipItemResultsSchema,
  DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema,
  DestinyHistoricalStatsDestinyActivityHistoryResultsSchema,
  DestinyHistoricalStatsDestinyAggregateActivityResultsSchema,
  DestinyHistoricalStatsDestinyClanAggregateStatSchema,
  DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema,
  DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema,
  DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema,
  DestinyHistoricalStatsDestinyLeaderboardSchema,
  DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema,
  DestinyMilestonesDestinyMilestoneSchema,
  DestinyMilestonesDestinyMilestoneContentSchema,
  DestinyMilestonesDestinyPublicMilestoneSchema,
  DestinyResponsesDestinyCharacterResponseSchema,
  DestinyResponsesDestinyCollectibleNodeDetailResponseSchema,
  DestinyResponsesDestinyItemChangeResponseSchema,
  DestinyResponsesDestinyItemResponseSchema,
  DestinyResponsesDestinyLinkedProfilesResponseSchema,
  DestinyResponsesDestinyProfileResponseSchema,
  DestinyResponsesDestinyPublicVendorsResponseSchema,
  DestinyResponsesDestinyVendorResponseSchema,
  DestinyResponsesDestinyVendorsResponseSchema,
  UserUserInfoCardSchema,
} from '../components'

export const destiny2Handler = new Hono()
  .post(
    '/Destiny2/Actions/Items/EquipItem/',
    describeRoute({
      deprecated: false,
      description:
        'Equip an item. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline.',
      operationId: 'Destiny2.EquipItem',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/EquipItems/',
    describeRoute({
      deprecated: false,
      description:
        'Equip a list of items by itemInstanceIds. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline. Any items not found on your character will be ignored.',
      operationId: 'Destiny2.EquipItems',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyDestinyEquipItemResultsSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'The results of a bulk Equipping operation performed through the Destiny API.',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/InsertSocketPlug/',
    describeRoute({
      deprecated: false,
      description:
        "Insert a plug into a socketed item. I know how it sounds, but I assure you it's much more G-rated than you might be guessing. We haven't decided yet whether this will be able to insert plugs that have side effects, but if we do it will require special scope permission for an application attempting to do so. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline. Request must include proof of permission for 'InsertPlugs' from the account owner.",
      operationId: 'Destiny2.InsertSocketPlug',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyResponsesDestinyItemChangeResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdvancedWriteActions'] }],
      tags: ['Destiny2', 'Preview'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/InsertSocketPlugFree/',
    describeRoute({
      deprecated: false,
      description:
        "Insert a 'free' plug into an item's socket. This does not require 'Advanced Write Action' authorization and is available to 3rd-party apps, but will only work on 'free and reversible' socket actions (Perks, Armor Mods, Shaders, Ornaments, etc.). You must have a valid Destiny Account, and the character must either be in a social space, in orbit, or offline.",
      operationId: 'Destiny2.InsertSocketPlugFree',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyResponsesDestinyItemChangeResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2', 'Preview'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/PullFromPostmaster/',
    describeRoute({
      deprecated: false,
      description:
        "Extract an item from the Postmaster, with whatever implications that may entail. You must have a valid Destiny account. You must also pass BOTH a reference AND an instance ID if it's an instanced item.",
      operationId: 'Destiny2.PullFromPostmaster',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/SetLockState/',
    describeRoute({
      deprecated: false,
      description:
        'Set the Lock State for an instanced item. You must have a valid Destiny Account.',
      operationId: 'Destiny2.SetItemLockState',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/SetTrackedState/',
    describeRoute({
      deprecated: false,
      description:
        "Set the Tracking State for an instanced item, if that item is a Quest or Bounty. You must have a valid Destiny Account. Yeah, it's an item.",
      operationId: 'Destiny2.SetQuestTrackedState',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/TransferItem/',
    describeRoute({
      deprecated: false,
      description:
        "Transfer an item to/from your vault. You must have a valid Destiny account. You must also pass BOTH a reference AND an instance ID if it's an instanced item. itshappening.gif",
      operationId: 'Destiny2.TransferItem',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/ClearLoadout/',
    describeRoute({
      deprecated: false,
      description: 'Clear the identifiers and items of a loadout.',
      operationId: 'Destiny2.ClearLoadout',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/EquipLoadout/',
    describeRoute({
      deprecated: false,
      description:
        'Equip a loadout. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline.',
      operationId: 'Destiny2.EquipLoadout',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/SnapshotLoadout/',
    describeRoute({
      deprecated: false,
      description: 'Snapshot a loadout with the currently equipped items.',
      operationId: 'Destiny2.SnapshotLoadout',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/UpdateLoadoutIdentifiers/',
    describeRoute({
      deprecated: false,
      description: 'Update the color, icon, and name of a loadout.',
      operationId: 'Destiny2.UpdateLoadoutIdentifiers',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Armory/Search/:type/:searchTerm/',
    describeRoute({
      deprecated: false,
      description: 'Gets a page list of Destiny items.',
      operationId: 'Destiny2.SearchDestinyEntities',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyDefinitionsDestinyEntitySearchResultSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            "The results of a search for Destiny content. This will be improved on over time, I've been doing some experimenting to see what might be useful.",
        },
      },
      tags: ['Destiny2'],
    }),
    validator('param', type({ searchTerm: 'string', type: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Awa/AwaProvideAuthorizationResult/',
    describeRoute({
      deprecated: false,
      description:
        'Provide the result of the user interaction. Called by the Bungie Destiny App to approve or reject a request.',
      operationId: 'Destiny2.AwaProvideAuthorizationResult',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Awa/GetActionToken/:correlationId/',
    describeRoute({
      deprecated: false,
      description: 'Returns the action token if user approves the request.',
      operationId: 'Destiny2.AwaGetActionToken',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyAdvancedAwaAuthorizationResultSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdvancedWriteActions'] }],
      tags: ['Destiny2'],
    }),
    validator('param', type({ correlationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Awa/Initialize/',
    describeRoute({
      deprecated: false,
      description: 'Initialize a request to perform an advanced write action.',
      operationId: 'Destiny2.AwaInitializeRequest',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyAdvancedAwaInitializeResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdvancedWriteActions'] }],
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Clan/ClanBannerDictionary/',
    describeRoute({
      deprecated: false,
      description: 'Returns the dictionary of values for the Clan Banner',
      operationId: 'Destiny2.GetClanBannerSource',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': ConfigClanBannerClanBannerSourceSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Clan/:groupId/WeeklyRewardState/',
    describeRoute({
      deprecated: false,
      description:
        'Returns information on the weekly clan rewards and if the clan has earned them or not. Note that this will always report rewards as not redeemed.',
      operationId: 'Destiny2.GetClanWeeklyRewardState',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyMilestonesDestinyMilestoneSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Represents a runtime instance of a user\'s milestone status. Live Milestone data should be combined with DestinyMilestoneDefinition data to show the user a picture of what is available for them to do in the game, and their status in regards to said "things to do." Consider it a big, wonky to-do list, or Advisors 3.0 for those who remember the Destiny 1 API.',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Manifest/',
    describeRoute({
      deprecated: false,
      description: 'Returns the current version of the manifest as a json object.',
      operationId: 'Destiny2.GetDestinyManifest',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyConfigDestinyManifestSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'DestinyManifest is the external-facing contract for just the properties needed by those calling the Destiny Platform.',
        },
      },
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Manifest/:entityType/:hashIdentifier/',
    describeRoute({
      deprecated: false,
      description:
        "Returns the static definition of an entity of the given Type and hash identifier. Examine the API Documentation for the Type Names of entities that have their own definitions. Note that the return type will always *inherit from* DestinyDefinition, but the specific type returned will be the requested entity type if it can be found. Please don't use this as a chatty alternative to the Manifest database if you require large sets of data, but for simple and one-off accesses this should be handy.",
      operationId: 'Destiny2.GetDestinyEntityDefinition',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyDefinitionsDestinyDefinitionSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description: 'Provides common properties for destiny definitions.',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        entityType: 'string',
        hashIdentifier: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4294967295'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Milestones/',
    describeRoute({
      deprecated: false,
      description: 'Gets public information about currently available Milestones.',
      operationId: 'Destiny2.GetPublicMilestones',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type({ '[string]': DestinyMilestonesDestinyPublicMilestoneSchema }),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Milestones/:milestoneHash/Content/',
    describeRoute({
      deprecated: false,
      description:
        'Gets custom localized content for the milestone of the given hash, if it exists.',
      operationId: 'Destiny2.GetPublicMilestoneContent',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyMilestonesDestinyMilestoneContentSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Represents localized, extended content related to Milestones. This is intentionally returned by a separate endpoint and not with Character-level Milestone data because we do not put localized data into standard Destiny responses, both for brevity of response and for caching purposes. If you really need this data, hit the Milestone Content endpoint.',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        milestoneHash: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4294967295'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/SearchDestinyPlayerByBungieName/:membershipType/',
    describeRoute({
      deprecated: false,
      description:
        'Returns a list of Destiny memberships given a global Bungie Display Name. This method will hide overridden memberships due to cross save.',
      operationId: 'Destiny2.SearchDestinyPlayerByBungieName',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type(UserUserInfoCardSchema).array(),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/AggregateClanStats/:groupId/',
    describeRoute({
      deprecated: false,
      description:
        'Gets aggregated stats for a clan using the same categories as the clan leaderboards. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.',
      operationId: 'Destiny2.GetClanAggregateStats',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type(DestinyHistoricalStatsDestinyClanAggregateStatSchema).array(),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2', 'Preview'],
    }),
    validator(
      'param',
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ 'modes?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/Definition/',
    describeRoute({
      deprecated: false,
      description: 'Gets historical stats definitions.',
      operationId: 'Destiny2.GetHistoricalStatsDefinition',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type({
                    '[string]':
                      DestinyHistoricalStatsDefinitionsDestinyHistoricalStatsDefinitionSchema,
                  }),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/Leaderboards/Clans/:groupId/',
    describeRoute({
      deprecated: false,
      description:
        "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.",
      operationId: 'Destiny2.GetClanLeaderboards',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type({
                    '[string]': type({
                      '[string]': DestinyHistoricalStatsDestinyLeaderboardSchema,
                    }),
                  }),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2', 'Preview'],
    }),
    validator(
      'param',
      type({
        groupId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'maxtop?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'modes?': 'string',
        'statid?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/Leaderboards/:membershipType/:destinyMembershipId/:characterId/',
    describeRoute({
      deprecated: false,
      description:
        "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.",
      operationId: 'Destiny2.GetLeaderboardsForCharacter',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type({
                    '[string]': type({
                      '[string]': DestinyHistoricalStatsDestinyLeaderboardSchema,
                    }),
                  }),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2', 'Preview'],
    }),
    validator(
      'param',
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'maxtop?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'modes?': 'string',
        'statid?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/PostGameCarnageReport/:activityId/',
    describeRoute({
      deprecated: false,
      description: 'Gets the available post game carnage report for the activity ID.',
      operationId: 'Destiny2.GetPostGameCarnageReport',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyHistoricalStatsDestinyPostGameCarnageReportDataSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        activityId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Stats/PostGameCarnageReport/:activityId/Report/',
    describeRoute({
      deprecated: false,
      description:
        'Report a player that you met in an activity that was engaging in ToS-violating activities. Both you and the offending player must have played in the activityId passed in. Please use this judiciously and only when you have strong suspicions of violation, pretty please.',
      operationId: 'Destiny2.ReportOffensivePostGameCarnageReportPlayer',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['BnetWrite'] }],
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        activityId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Vendors/',
    describeRoute({
      deprecated: false,
      description:
        "Get items available from vendors where the vendors have items for sale that are common for everyone. If any portion of the Vendor's available inventory is character or account specific, we will be unable to return their data from this endpoint due to the way that available inventory is computed. As I am often guilty of saying: 'It's a long story...'",
      operationId: 'Destiny2.GetPublicVendors',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyResponsesDestinyPublicVendorsResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            "A response containing all valid components for the public Vendors endpoint.\r\n It is a decisively smaller subset of data compared to what we can get when we know the specific user making the request.\r\n If you want any of the other data - item details, whether or not you can buy it, etc... you'll have to call in the context of a character. I know, sad but true.",
        },
      },
      tags: ['Destiny2', 'Preview'],
    }),
    validator(
      'query',
      type({
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/',
    describeRoute({
      deprecated: false,
      description: 'Gets historical stats for indicated character.',
      operationId: 'Destiny2.GetHistoricalStats',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type({
                    '[string]': DestinyHistoricalStatsDestinyHistoricalStatsByPeriodSchema,
                  }),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'dayend?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'daystart?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'groups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
              ),
          ).array(),
        ),
        'modes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
              ),
          ).array(),
        ),
        'periodType?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/Activities/',
    describeRoute({
      deprecated: false,
      description: 'Gets activity history stats for indicated character.',
      operationId: 'Destiny2.GetActivityHistory',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyHistoricalStatsDestinyActivityHistoryResultsSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'mode?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/AggregateActivityStats/',
    describeRoute({
      deprecated: false,
      description:
        'Gets all activities the character has participated in together with aggregate statistics for those activities.',
      operationId: 'Destiny2.GetDestinyAggregateActivityStats',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyHistoricalStatsDestinyAggregateActivityResultsSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/UniqueWeapons/',
    describeRoute({
      deprecated: false,
      description: 'Gets details about unique weapon usage, including all exotic weapons.',
      operationId: 'Destiny2.GetUniqueWeaponHistory',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Stats/',
    describeRoute({
      deprecated: false,
      description:
        'Gets aggregate historical stats organized around each character for a given account.',
      operationId: 'Destiny2.GetHistoricalStatsForAccount',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyHistoricalStatsDestinyHistoricalStatsAccountResultSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'groups?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Stats/Leaderboards/',
    describeRoute({
      deprecated: false,
      description:
        "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint has not yet been implemented. It is being returned for a preview of future functionality, and for public comment/suggestion/preparation.",
      operationId: 'Destiny2.GetLeaderboards',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': type({
                    '[string]': type({
                      '[string]': DestinyHistoricalStatsDestinyLeaderboardSchema,
                    }),
                  }),
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Destiny2', 'Preview'],
    }),
    validator(
      'param',
      type({
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'maxtop?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'modes?': 'string',
        'statid?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/',
    describeRoute({
      deprecated: false,
      description: 'Returns Destiny Profile information for the supplied membership.',
      operationId: 'Destiny2.GetProfile',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyResponsesDestinyProfileResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'The response for GetDestinyProfile, with components for character and item-level data.',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/',
    describeRoute({
      deprecated: false,
      description: 'Returns character information for the supplied character.',
      operationId: 'Destiny2.GetCharacter',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyResponsesDestinyCharacterResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'The response contract for GetDestinyCharacter, with components that can be returned for character and item-level data.',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Collectibles/:collectiblePresentationNodeHash/',
    describeRoute({
      deprecated: false,
      description:
        'Given a Presentation Node that has Collectibles as direct descendants, this will return item details about those descendants in the context of the requesting character.',
      operationId: 'Destiny2.GetCollectibleNodeDetails',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyResponsesDestinyCollectibleNodeDetailResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'Returns the detailed information about a Collectible Presentation Node and any Collectibles that are direct descendants.',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        collectiblePresentationNodeHash: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4294967295'),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Vendors/',
    describeRoute({
      deprecated: false,
      description:
        'Get currently available vendors from the list of vendors that can possibly have rotating inventory. Note that this does not include things like preview vendors and vendors-as-kiosks, neither of whom have rotating/dynamic inventories. Use their definitions as-is for those.',
      operationId: 'Destiny2.GetVendors',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyResponsesDestinyVendorsResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description: 'A response containing all of the components for all requested vendors.',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
        'filter?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Vendors/:vendorHash/',
    describeRoute({
      deprecated: false,
      description: 'Get the details of a specific Vendor.',
      operationId: 'Destiny2.GetVendor',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyResponsesDestinyVendorResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description: 'A response containing all of the components for a vendor.',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        characterId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        vendorHash: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 4294967295'),
      }),
    ),
    validator(
      'query',
      type({
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Item/:itemInstanceId/',
    describeRoute({
      deprecated: false,
      description:
        'Retrieve the details of an instanced Destiny Item. An instanced Destiny item is one with an ItemInstanceId. Non-instanced items, such as materials, have no useful instance-specific details and thus are not queryable here.',
      operationId: 'Destiny2.GetItem',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyResponsesDestinyItemResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'The response object for retrieving an individual instanced item. None of these components are relevant for an item that doesn\'t have an "itemInstanceId": for those, get your information from the DestinyInventoryDefinition.',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        destinyMembershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        itemInstanceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'components?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647')
              .describe(
                'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
              ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:membershipId/LinkedProfiles/',
    describeRoute({
      deprecated: false,
      description:
        'Returns a summary information about all profiles linked to the requesting membership type/membership ID that have valid Destiny information. The passed-in Membership Type/Membership ID may be a Bungie.Net membership or a Destiny membership. It only returns the minimal amount of data to begin making more substantive requests, but will hopefully serve as a useful alternative to UserServices for people who just care about Destiny data. Note that it will only return linked accounts whose linkages you are allowed to view.',
      operationId: 'Destiny2.GetLinkedProfiles',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                type({
                  'DetailedErrorTrace?': 'string',
                  'ErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  'ErrorStatus?': 'string',
                  'Message?': 'string',
                  'MessageData?': type({ '[string]': 'string' }),
                  'Response?': DestinyResponsesDestinyLinkedProfilesResponseSchema,
                  'ThrottleSeconds?':
                    'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              ),
            },
          },
          description:
            'I know what you seek. You seek linked accounts. Found them, you have.\r\nThis contract returns a minimal amount of data about Destiny Accounts that are linked through your Bungie.Net account. We will not return accounts in this response whose',
        },
      },
      tags: ['Destiny2'],
    }),
    validator(
      'param',
      type({
        membershipId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        membershipType: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'getAllMemberships?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
