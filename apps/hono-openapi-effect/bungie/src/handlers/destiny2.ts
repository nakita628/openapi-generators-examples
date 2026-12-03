import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
  Int32Response,
  DestinyConfigDestinyManifestResponse,
  DestinyDefinitionsDestinyDefinitionResponse,
  IEnumerableOfUserInfoCardResponse,
  DestinyResponsesDestinyLinkedProfilesResponseResponse,
  DestinyResponsesDestinyProfileResponseResponse,
  DestinyResponsesDestinyCharacterResponseResponse,
  DestinyMilestonesDestinyMilestoneResponse,
  ConfigClanBannerClanBannerSourceResponse,
  DestinyResponsesDestinyItemResponseResponse,
  DestinyResponsesDestinyVendorsResponseResponse,
  DestinyResponsesDestinyVendorResponseResponse,
  DestinyResponsesDestinyPublicVendorsResponseResponse,
  DestinyResponsesDestinyCollectibleNodeDetailResponseResponse,
  DestinyDestinyEquipItemResultsResponse,
  DestinyResponsesDestinyItemChangeResponseResponse,
  DestinyHistoricalStatsDestinyPostGameCarnageReportDataResponse,
  ReadOnlyDictionaryOfstringAndDestinyHistoricalStatsDefinitionResponse,
  DestinyHistoricalStatsDestinyLeaderboardResultsResponse,
  ListOfDestinyClanAggregateStatResponse,
  DestinyDefinitionsDestinyEntitySearchResultResponse,
  DestinyHistoricalStatsDestinyHistoricalStatsResultsResponse,
  DestinyHistoricalStatsDestinyHistoricalStatsAccountResultResponse,
  DestinyHistoricalStatsDestinyActivityHistoryResultsResponse,
  DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataResponse,
  DestinyHistoricalStatsDestinyAggregateActivityResultsResponse,
  DestinyMilestonesDestinyMilestoneContentResponse,
  DictionaryOfuint32AndDestinyPublicMilestoneResponse,
  DestinyAdvancedAwaInitializeResponseResponse,
  DestinyAdvancedAwaAuthorizationResultResponse,
} from '../components'

export const destiny2Handler = new Hono()
  .get(
    '/Destiny2/Manifest/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Returns the current version of the manifest as a json object.',
      operationId: 'Destiny2.GetDestinyManifest',
      responses: { '200': DestinyConfigDestinyManifestResponse },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Manifest/:entityType/:hashIdentifier/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        "Returns the static definition of an entity of the given Type and hash identifier. Examine the API Documentation for the Type Names of entities that have their own definitions. Note that the return type will always *inherit from* DestinyDefinition, but the specific type returned will be the requested entity type if it can be found. Please don't use this as a chatty alternative to the Manifest database if you require large sets of data, but for simple and one-off accesses this should be handy.",
      operationId: 'Destiny2.GetDestinyEntityDefinition',
      responses: { '200': DestinyDefinitionsDestinyDefinitionResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entityType: Schema.String,
          hashIdentifier: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isUint32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/SearchDestinyPlayerByBungieName/:membershipType/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Returns a list of Destiny memberships given a global Bungie Display Name. This method will hide overridden memberships due to cross save.',
      operationId: 'Destiny2.SearchDestinyPlayerByBungieName',
      responses: { '200': IEnumerableOfUserInfoCardResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserExactSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:membershipId/LinkedProfiles/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Returns a summary information about all profiles linked to the requesting membership type/membership ID that have valid Destiny information. The passed-in Membership Type/Membership ID may be a Bungie.Net membership or a Destiny membership. It only returns the minimal amount of data to begin making more substantive requests, but will hopefully serve as a useful alternative to UserServices for people who just care about Destiny data. Note that it will only return linked accounts whose linkages you are allowed to view.',
      operationId: 'Destiny2.GetLinkedProfiles',
      responses: { '200': DestinyResponsesDestinyLinkedProfilesResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          membershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          getAllMemberships: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Returns Destiny Profile information for the supplied membership.',
      operationId: 'Destiny2.GetProfile',
      responses: { '200': DestinyResponsesDestinyProfileResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          components: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                    }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Returns character information for the supplied character.',
      operationId: 'Destiny2.GetCharacter',
      responses: { '200': DestinyResponsesDestinyCharacterResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          characterId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          components: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                    }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Clan/:groupId/WeeklyRewardState/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Returns information on the weekly clan rewards and if the clan has earned them or not. Note that this will always report rewards as not redeemed.',
      operationId: 'Destiny2.GetClanWeeklyRewardState',
      responses: { '200': DestinyMilestonesDestinyMilestoneResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Clan/ClanBannerDictionary/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Returns the dictionary of values for the Clan Banner',
      operationId: 'Destiny2.GetClanBannerSource',
      responses: { '200': ConfigClanBannerClanBannerSourceResponse },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Item/:itemInstanceId/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Retrieve the details of an instanced Destiny Item. An instanced Destiny item is one with an ItemInstanceId. Non-instanced items, such as materials, have no useful instance-specific details and thus are not queryable here.',
      operationId: 'Destiny2.GetItem',
      responses: { '200': DestinyResponsesDestinyItemResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          itemInstanceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          components: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                    }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Vendors/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Get currently available vendors from the list of vendors that can possibly have rotating inventory. Note that this does not include things like preview vendors and vendors-as-kiosks, neither of whom have rotating/dynamic inventories. Use their definitions as-is for those.',
      operationId: 'Destiny2.GetVendors',
      responses: { '200': DestinyResponsesDestinyVendorsResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          characterId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          components: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                    }),
                ),
              ),
            ),
          ),
          filter: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description: 'Indicates the type of filter to apply to Vendor results.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Vendors/:vendorHash/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Get the details of a specific Vendor.',
      operationId: 'Destiny2.GetVendor',
      responses: { '200': DestinyResponsesDestinyVendorResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          characterId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
          vendorHash: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isUint32()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          components: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                    }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Vendors/',
    describeRoute({
      tags: ['Destiny2', 'Preview'],
      description:
        "Get items available from vendors where the vendors have items for sale that are common for everyone. If any portion of the Vendor's available inventory is character or account specific, we will be unable to return their data from this endpoint due to the way that available inventory is computed. As I am often guilty of saying: 'It's a long story...'",
      operationId: 'Destiny2.GetPublicVendors',
      responses: { '200': DestinyResponsesDestinyPublicVendorsResponseResponse },
      deprecated: false,
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          components: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                    }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Profile/:destinyMembershipId/Character/:characterId/Collectibles/:collectiblePresentationNodeHash/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Given a Presentation Node that has Collectibles as direct descendants, this will return item details about those descendants in the context of the requesting character.',
      operationId: 'Destiny2.GetCollectibleNodeDetails',
      responses: { '200': DestinyResponsesDestinyCollectibleNodeDetailResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          characterId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          collectiblePresentationNodeHash: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isUint32()),
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          components: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'Represents the possible components that can be returned from Destiny "Get" calls such as GetProfile, GetCharacter, GetVendor etc...\r\nWhen making one of these requests, you will pass one or more of these components as a comma separated list in the "?components=" querystring parameter. For instance, if you want baseline Profile data, Character Data, and character progressions, you would pass "?components=Profiles,Characters,CharacterProgressions" You may use either the numerical or string values.',
                    }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/TransferItem/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        "Transfer an item to/from your vault. You must have a valid Destiny account. You must also pass BOTH a reference AND an instance ID if it's an instanced item. itshappening.gif",
      operationId: 'Destiny2.TransferItem',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinyRequestsDestinyItemTransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/PullFromPostmaster/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        "Extract an item from the Postmaster, with whatever implications that may entail. You must have a valid Destiny account. You must also pass BOTH a reference AND an instance ID if it's an instanced item.",
      operationId: 'Destiny2.PullFromPostmaster',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyPostmasterTransferRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/EquipItem/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Equip an item. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline.',
      operationId: 'Destiny2.EquipItem',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyItemActionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/EquipItems/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Equip a list of items by itemInstanceIds. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline. Any items not found on your character will be ignored.',
      operationId: 'Destiny2.EquipItems',
      responses: { '200': DestinyDestinyEquipItemResultsResponse },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyItemSetActionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/EquipLoadout/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Equip a loadout. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline.',
      operationId: 'Destiny2.EquipLoadout',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyLoadoutActionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/SnapshotLoadout/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Snapshot a loadout with the currently equipped items.',
      operationId: 'Destiny2.SnapshotLoadout',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/UpdateLoadoutIdentifiers/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Update the color, icon, and name of a loadout.',
      operationId: 'Destiny2.UpdateLoadoutIdentifiers',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyLoadoutUpdateActionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Loadouts/ClearLoadout/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Clear the identifiers and items of a loadout.',
      operationId: 'Destiny2.ClearLoadout',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyLoadoutActionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/SetLockState/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Set the Lock State for an instanced item. You must have a valid Destiny Account.',
      operationId: 'Destiny2.SetItemLockState',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyItemStateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/SetTrackedState/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        "Set the Tracking State for an instanced item, if that item is a Quest or Bounty. You must have a valid Destiny Account. Yeah, it's an item.",
      operationId: 'Destiny2.SetQuestTrackedState',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyItemStateRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/InsertSocketPlug/',
    describeRoute({
      tags: ['Destiny2', 'Preview'],
      description:
        "Insert a plug into a socketed item. I know how it sounds, but I assure you it's much more G-rated than you might be guessing. We haven't decided yet whether this will be able to insert plugs that have side effects, but if we do it will require special scope permission for an application attempting to do so. You must have a valid Destiny Account, and either be in a social space, in orbit, or offline. Request must include proof of permission for 'InsertPlugs' from the account owner.",
      operationId: 'Destiny2.InsertSocketPlug',
      responses: { '200': DestinyResponsesDestinyItemChangeResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['AdvancedWriteActions'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyInsertPlugsActionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Actions/Items/InsertSocketPlugFree/',
    describeRoute({
      tags: ['Destiny2', 'Preview'],
      description:
        "Insert a 'free' plug into an item's socket. This does not require 'Advanced Write Action' authorization and is available to 3rd-party apps, but will only work on 'free and reversible' socket actions (Perks, Armor Mods, Shaders, Ornaments, etc.). You must have a valid Destiny Account, and the character must either be in a social space, in orbit, or offline.",
      operationId: 'Destiny2.InsertSocketPlugFree',
      responses: { '200': DestinyResponsesDestinyItemChangeResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['MoveEquipDestinyItems'] }],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyRequestsActionsDestinyInsertPlugsFreeActionRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/PostGameCarnageReport/:activityId/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Gets the available post game carnage report for the activity ID.',
      operationId: 'Destiny2.GetPostGameCarnageReport',
      responses: { '200': DestinyHistoricalStatsDestinyPostGameCarnageReportDataResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Stats/PostGameCarnageReport/:activityId/Report/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Report a player that you met in an activity that was engaging in ToS-violating activities. Both you and the offending player must have played in the activityId passed in. Please use this judiciously and only when you have strong suspicions of violation, pretty please.',
      operationId: 'Destiny2.ReportOffensivePostGameCarnageReportPlayer',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['BnetWrite'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activityId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(DestinyReportingRequestsDestinyReportOffensePgcrRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/Definition/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Gets historical stats definitions.',
      operationId: 'Destiny2.GetHistoricalStatsDefinition',
      responses: { '200': ReadOnlyDictionaryOfstringAndDestinyHistoricalStatsDefinitionResponse },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/Leaderboards/Clans/:groupId/',
    describeRoute({
      tags: ['Destiny2', 'Preview'],
      description:
        "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.",
      operationId: 'Destiny2.GetClanLeaderboards',
      responses: { '200': DestinyHistoricalStatsDestinyLeaderboardResultsResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxtop: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          modes: Schema.optionalKey(Schema.String),
          statid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/AggregateClanStats/:groupId/',
    describeRoute({
      tags: ['Destiny2', 'Preview'],
      description:
        'Gets aggregated stats for a clan using the same categories as the clan leaderboards. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.',
      operationId: 'Destiny2.GetClanAggregateStats',
      responses: { '200': ListOfDestinyClanAggregateStatResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ modes: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Stats/Leaderboards/',
    describeRoute({
      tags: ['Destiny2', 'Preview'],
      description:
        "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint has not yet been implemented. It is being returned for a preview of future functionality, and for public comment/suggestion/preparation.",
      operationId: 'Destiny2.GetLeaderboards',
      responses: { '200': DestinyHistoricalStatsDestinyLeaderboardResultsResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxtop: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          modes: Schema.optionalKey(Schema.String),
          statid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Stats/Leaderboards/:membershipType/:destinyMembershipId/:characterId/',
    describeRoute({
      tags: ['Destiny2', 'Preview'],
      description:
        "Gets leaderboards with the signed in user's friends and the supplied destinyMembershipId as the focus. PREVIEW: This endpoint is still in beta, and may experience rough edges. The schema is in final form, but there may be bugs that prevent desirable operation.",
      operationId: 'Destiny2.GetLeaderboardsForCharacter',
      responses: { '200': DestinyHistoricalStatsDestinyLeaderboardResultsResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          characterId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxtop: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          modes: Schema.optionalKey(Schema.String),
          statid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Armory/Search/:type/:searchTerm/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Gets a page list of Destiny items.',
      operationId: 'Destiny2.SearchDestinyEntities',
      responses: { '200': DestinyDefinitionsDestinyEntitySearchResultResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ searchTerm: Schema.String, type: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Gets historical stats for indicated character.',
      operationId: 'Destiny2.GetHistoricalStats',
      responses: { '200': DestinyHistoricalStatsDestinyHistoricalStatsResultsResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          characterId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dayend: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          daystart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          groups: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
                    }),
                ),
              ),
            ),
          ),
          modes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
                    }),
                ),
              ),
            ),
          ),
          periodType: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Stats/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Gets aggregate historical stats organized around each character for a given account.',
      operationId: 'Destiny2.GetHistoricalStatsForAccount',
      responses: { '200': DestinyHistoricalStatsDestinyHistoricalStatsAccountResultResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groups: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        'If the enum value is > 100, it is a "special" group that cannot be queried for directly (special cases apply to when they are returned, and are not relevant in general cases)',
                    }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/Activities/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Gets activity history stats for indicated character.',
      operationId: 'Destiny2.GetActivityHistory',
      responses: { '200': DestinyHistoricalStatsDestinyActivityHistoryResultsResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          characterId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          mode: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description:
                  "For historical reasons, this list will have both D1 and D2-relevant Activity Modes in it. Please don't take this to mean that some D1-only feature is coming back!",
              }),
          ),
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/UniqueWeapons/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Gets details about unique weapon usage, including all exotic weapons.',
      operationId: 'Destiny2.GetUniqueWeaponHistory',
      responses: { '200': DestinyHistoricalStatsDestinyHistoricalWeaponStatsDataResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          characterId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/:membershipType/Account/:destinyMembershipId/Character/:characterId/Stats/AggregateActivityStats/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Gets all activities the character has participated in together with aggregate statistics for those activities.',
      operationId: 'Destiny2.GetDestinyAggregateActivityStats',
      responses: { '200': DestinyHistoricalStatsDestinyAggregateActivityResultsResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          characterId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          destinyMembershipId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          membershipType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                'The types of membership the Accounts system supports. This is the external facing enum used in place of the internal-only Bungie.SharedDefinitions.MembershipType.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Milestones/:milestoneHash/Content/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Gets custom localized content for the milestone of the given hash, if it exists.',
      operationId: 'Destiny2.GetPublicMilestoneContent',
      responses: { '200': DestinyMilestonesDestinyMilestoneContentResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          milestoneHash: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isUint32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Milestones/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Gets public information about currently available Milestones.',
      operationId: 'Destiny2.GetPublicMilestones',
      responses: { '200': DictionaryOfuint32AndDestinyPublicMilestoneResponse },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Awa/Initialize/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Initialize a request to perform an advanced write action.',
      operationId: 'Destiny2.AwaInitializeRequest',
      responses: { '200': DestinyAdvancedAwaInitializeResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['AdvancedWriteActions'] }],
    }),
    validator('json', Schema.toStandardSchemaV1(DestinyAdvancedAwaPermissionRequestedSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Destiny2/Awa/AwaProvideAuthorizationResult/',
    describeRoute({
      tags: ['Destiny2'],
      description:
        'Provide the result of the user interaction. Called by the Bungie Destiny App to approve or reject a request.',
      operationId: 'Destiny2.AwaProvideAuthorizationResult',
      responses: { '200': Int32Response },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(DestinyAdvancedAwaUserResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Destiny2/Awa/GetActionToken/:correlationId/',
    describeRoute({
      tags: ['Destiny2'],
      description: 'Returns the action token if user approves the request.',
      operationId: 'Destiny2.AwaGetActionToken',
      responses: { '200': DestinyAdvancedAwaAuthorizationResultResponse },
      deprecated: false,
      security: [{ oauth2: ['AdvancedWriteActions'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ correlationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
