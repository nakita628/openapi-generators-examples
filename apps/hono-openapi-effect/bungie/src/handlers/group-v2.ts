import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  GroupsV2ClanBannerSchema,
  GroupsV2GroupQuerySchema,
  GroupsV2GroupNameSearchRequestSchema,
  GroupsV2GroupEditActionSchema,
  GroupsV2GroupOptionsEditActionSchema,
  GroupsV2GroupOptionalConversationAddRequestSchema,
  GroupsV2GroupOptionalConversationEditRequestSchema,
  GroupsV2GroupBanRequestSchema,
  GroupsV2GroupApplicationRequestSchema,
  GroupsV2GroupApplicationListRequestSchema,
  Int64Response,
  DictionaryOfint32AndstringResponse,
  ListOfGroupThemeResponse,
  BooleanResponse,
  ListOfGroupV2CardResponse,
  GroupsV2GroupSearchResponseResponse,
  GroupsV2GroupResponseResponse,
  CEListOfGroupOptionalConversationResponse,
  Int32Response,
  SearchResultOfGroupMemberResponse,
  GroupsV2GroupMemberLeaveResultResponse,
  SearchResultOfGroupBanResponse,
  SearchResultOfGroupEditHistoryResponse,
  SearchResultOfGroupMemberApplicationResponse,
  ListOfEntityActionResultResponse,
  GroupsV2GetGroupsForMemberResponseResponse,
  GroupsV2GroupMembershipSearchResponseResponse,
  GroupsV2GroupPotentialMembershipSearchResponseResponse,
  GroupsV2GroupApplicationResponseResponse,
} from '../components'

export const groupV2Handler = new Hono()
  .get(
    '/GroupV2/GetAvailableAvatars/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Returns a list of all available group avatars for the signed-in user.',
      operationId: 'GroupV2.GetAvailableAvatars',
      responses: { '200': DictionaryOfint32AndstringResponse },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/GetAvailableThemes/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Returns a list of all available group themes.',
      operationId: 'GroupV2.GetAvailableThemes',
      responses: { '200': ListOfGroupThemeResponse },
      deprecated: false,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/GetUserClanInviteSetting/:mType/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        "Gets the state of the user's clan invite preferences for a particular membership type - true if they wish to be invited to clans, false otherwise.",
      operationId: 'GroupV2.GetUserClanInviteSetting',
      responses: { '200': BooleanResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadUserData'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/GroupV2/Recommended/:groupType/:createDateRange/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Gets groups recommended for you based on the groups to whom those you follow belong.',
      operationId: 'GroupV2.GetRecommendedGroups',
      responses: { '200': ListOfGroupV2CardResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadGroups'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createDateRange: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          groupType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/Search/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Search for Groups.',
      operationId: 'GroupV2.GroupSearch',
      responses: { '200': GroupsV2GroupSearchResponseResponse },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupQuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Get information about a specific group of the given ID.',
      operationId: 'GroupV2.GetGroup',
      responses: { '200': GroupsV2GroupResponseResponse },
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
    '/GroupV2/Name/:groupName/:groupType/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Get information about a specific group with the given name and type.',
      operationId: 'GroupV2.GetGroupByName',
      responses: { '200': GroupsV2GroupResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupName: Schema.String,
          groupType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/NameV2/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Get information about a specific group with the given name and type. The POST version.',
      operationId: 'GroupV2.GetGroupByNameV2',
      responses: { '200': GroupsV2GroupResponseResponse },
      deprecated: false,
    }),
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupNameSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/OptionalConversations/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Gets a list of available optional conversation channels and their settings.',
      operationId: 'GroupV2.GetGroupOptionalConversations',
      responses: { '200': CEListOfGroupOptionalConversationResponse },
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
  .post(
    '/GroupV2/:groupId/Edit/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Edit an existing group. You must have suitable permissions in the group to perform this operation. This latest revision will only edit the fields you pass in - pass null for properties you want to leave unaltered.',
      operationId: 'GroupV2.EditGroup',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupEditActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/EditClanBanner/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        "Edit an existing group's clan banner. You must have suitable permissions in the group to perform this operation. All fields are required.",
      operationId: 'GroupV2.EditClanBanner',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2ClanBannerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/EditFounderOptions/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Edit group options only available to a founder. You must have suitable permissions in the group to perform this operation.',
      operationId: 'GroupV2.EditFounderOptions',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupOptionsEditActionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/OptionalConversations/Add/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Add a new optional conversation/chat channel. Requires admin permissions to the group.',
      operationId: 'GroupV2.AddOptionalConversation',
      responses: { '200': Int64Response },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupOptionalConversationAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/OptionalConversations/Edit/:conversationId/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Edit the settings of an optional conversation/chat channel. Requires admin permissions to the group.',
      operationId: 'GroupV2.EditOptionalConversation',
      responses: { '200': Int64Response },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversationId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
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
      'json',
      Schema.toStandardSchemaV1(GroupsV2GroupOptionalConversationEditRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/Members/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Get the list of members in a given group.',
      operationId: 'GroupV2.GetMembersOfGroup',
      responses: { '200': SearchResultOfGroupMemberResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentpage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          memberType: Schema.optionalKey(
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
                  'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
              }),
          ),
          nameSearch: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/AdminsAndFounder/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Get the list of members in a given group who are of admin level or higher.',
      operationId: 'GroupV2.GetAdminsAndFounderOfGroup',
      responses: { '200': SearchResultOfGroupMemberResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentpage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/SetMembershipType/:memberType/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Edit the membership type of a given member. You must have suitable permissions in the group to perform this operation.',
      operationId: 'GroupV2.EditGroupMembership',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
          memberType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                'The member levels used by all V2 Groups API. Individual group types use their own mappings in their native storage (general uses BnetDbGroupMemberType and D2 clans use ClanMemberLevel), but they are all translated to this in the runtime api. These runtime values should NEVER be stored anywhere, so the values can be changed as necessary.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Kick/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Kick a member from the given group, forcing them to reapply if they wish to re-join the group. You must have suitable permissions in the group to perform this operation.',
      operationId: 'GroupV2.KickMember',
      responses: { '200': GroupsV2GroupMemberLeaveResultResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Ban/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Bans the requested member from the requested group for the specified period of time.',
      operationId: 'GroupV2.BanMember',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupBanRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Unban/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Unbans the requested member, allowing them to re-apply for membership.',
      operationId: 'GroupV2.UnbanMember',
      responses: { '200': Int32Response },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/Banned/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Get the list of banned members in a given group. Only accessible to group Admins and above. Not applicable to all groups. Check group features.',
      operationId: 'GroupV2.GetBannedMembersOfGroup',
      responses: { '200': SearchResultOfGroupBanResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentpage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/GroupV2/:groupId/EditHistory/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Get the list of edits made to a given group. Only accessible to group Admins and above.',
      operationId: 'GroupV2.GetGroupEditHistory',
      responses: { '200': SearchResultOfGroupEditHistoryResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentpage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/GroupV2/:groupId/Admin/AbdicateFoundership/:membershipType/:founderIdNew/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'An administrative method to allow the founder of a group or clan to give up their position to another admin permanently.',
      operationId: 'GroupV2.AbdicateFoundership',
      responses: { '200': BooleanResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          founderIdNew: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          groupId: Schema.BigIntFromString.check(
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
    '/GroupV2/:groupId/Members/Pending/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Get the list of users who are awaiting a decision on their application to join a given group. Modified to include application info.',
      operationId: 'GroupV2.GetPendingMemberships',
      responses: { '200': SearchResultOfGroupMemberApplicationResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentpage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    '/GroupV2/:groupId/Members/InvitedIndividuals/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Get the list of users who have been invited into the group.',
      operationId: 'GroupV2.GetInvitedIndividuals',
      responses: { '200': SearchResultOfGroupMemberApplicationResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currentpage: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  .post(
    '/GroupV2/:groupId/Members/ApproveAll/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Approve all of the pending users for the given group.',
      operationId: 'GroupV2.ApproveAllPending',
      responses: { '200': ListOfEntityActionResultResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/DenyAll/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Deny all of the pending users for the given group.',
      operationId: 'GroupV2.DenyAllPending',
      responses: { '200': ListOfEntityActionResultResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/ApproveList/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Approve all of the pending users for the given group.',
      operationId: 'GroupV2.ApprovePendingForList',
      responses: { '200': ListOfEntityActionResultResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupApplicationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/Approve/:membershipType/:membershipId/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Approve the given membershipId to join the group/clan as long as they have applied.',
      operationId: 'GroupV2.ApprovePending',
      responses: { '200': BooleanResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/DenyList/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Deny all of the pending users for the given group that match the passed-in .',
      operationId: 'GroupV2.DenyPendingForList',
      responses: { '200': ListOfEntityActionResultResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupApplicationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/User/:membershipType/:membershipId/:filter/:groupType/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Get information about the groups that a given member has joined.',
      operationId: 'GroupV2.GetGroupsForMember',
      responses: { '200': GroupsV2GetGroupsForMemberResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          groupType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/Recover/:membershipType/:membershipId/:groupType/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Allows a founder to manually recover a group they can see in game but not on bungie.net',
      operationId: 'GroupV2.RecoverGroupForFounder',
      responses: { '200': GroupsV2GroupMembershipSearchResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/User/Potential/:membershipType/:membershipId/:filter/:groupType/',
    describeRoute({
      tags: ['GroupV2'],
      description:
        'Get information about the groups that a given member has applied to or been invited to.',
      operationId: 'GroupV2.GetPotentialGroupsForMember',
      responses: { '200': GroupsV2GroupPotentialMembershipSearchResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          groupType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInvite/:membershipType/:membershipId/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Invite a user to join this group.',
      operationId: 'GroupV2.IndividualGroupInvite',
      responses: { '200': GroupsV2GroupApplicationResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    validator('json', Schema.toStandardSchemaV1(GroupsV2GroupApplicationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInviteCancel/:membershipType/:membershipId/',
    describeRoute({
      tags: ['GroupV2'],
      description: 'Cancels a pending invitation to join a group.',
      operationId: 'GroupV2.IndividualGroupInviteCancel',
      responses: { '200': GroupsV2GroupApplicationResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['AdminGroups'] }],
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
    (c) => { throw new Error('Not implemented') },
  )
