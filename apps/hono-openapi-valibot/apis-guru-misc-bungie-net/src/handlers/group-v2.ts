import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConfigGroupThemeSchema,
  EntitiesEntityActionResultSchema,
  GroupsV2GetGroupsForMemberResponseSchema,
  GroupsV2GroupApplicationResponseSchema,
  GroupsV2GroupMemberLeaveResultSchema,
  GroupsV2GroupMembershipSearchResponseSchema,
  GroupsV2GroupOptionalConversationSchema,
  GroupsV2GroupPotentialMembershipSearchResponseSchema,
  GroupsV2GroupResponseSchema,
  GroupsV2GroupSearchResponseSchema,
  GroupsV2GroupV2CardSchema,
  SearchResultOfGroupBanSchema,
  SearchResultOfGroupMemberSchema,
  SearchResultOfGroupMemberApplicationSchema,
} from '../components'

export const groupV2Handler = new Hono()
  .get(
    '/GroupV2/GetAvailableAvatars/',
    describeRoute({
      deprecated: false,
      description: 'Returns a list of all available group avatars for the signed-in user.',
      operationId: 'GroupV2.GetAvailableAvatars',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.record(v.string(), v.string()),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/GetAvailableThemes/',
    describeRoute({
      deprecated: false,
      description: 'Returns a list of all available group themes.',
      operationId: 'GroupV2.GetAvailableThemes',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.array(ConfigGroupThemeSchema),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/GetUserClanInviteSetting/:mType/',
    describeRoute({
      deprecated: false,
      description:
        "Gets the state of the user's clan invite preferences for a particular membership type - true if they wish to be invited to clans, false otherwise.",
      operationId: 'GroupV2.GetUserClanInviteSetting',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.boolean(),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadUserData'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        mType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/Name/:groupName/:groupType/',
    describeRoute({
      deprecated: false,
      description: 'Get information about a specific group with the given name and type.',
      operationId: 'GroupV2.GetGroupByName',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: GroupsV2GroupResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupName: v.string(),
        groupType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/NameV2/',
    describeRoute({
      deprecated: false,
      description:
        'Get information about a specific group with the given name and type. The POST version.',
      operationId: 'GroupV2.GetGroupByNameV2',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: GroupsV2GroupResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/Recommended/:groupType/:createDateRange/',
    describeRoute({
      deprecated: false,
      description:
        'Gets groups recommended for you based on the groups to whom those you follow belong.',
      operationId: 'GroupV2.GetRecommendedGroups',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.array(GroupsV2GroupV2CardSchema),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['ReadGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        createDateRange: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        groupType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/Recover/:membershipType/:membershipId/:groupType/',
    describeRoute({
      deprecated: false,
      description:
        'Allows a founder to manually recover a group they can see in game but not on bungie.net',
      operationId: 'GroupV2.RecoverGroupForFounder',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: GroupsV2GroupMembershipSearchResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/Search/',
    describeRoute({
      deprecated: false,
      description: 'Search for Groups.',
      operationId: 'GroupV2.GroupSearch',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: GroupsV2GroupSearchResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/User/Potential/:membershipType/:membershipId/:filter/:groupType/',
    describeRoute({
      deprecated: false,
      description:
        'Get information about the groups that a given member has applied to or been invited to.',
      operationId: 'GroupV2.GetPotentialGroupsForMember',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: GroupsV2GroupPotentialMembershipSearchResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        filter: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        groupType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/User/:membershipType/:membershipId/:filter/:groupType/',
    describeRoute({
      deprecated: false,
      description: 'Get information about the groups that a given member has joined.',
      operationId: 'GroupV2.GetGroupsForMember',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: GroupsV2GetGroupsForMemberResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        filter: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        groupType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/',
    describeRoute({
      deprecated: false,
      description: 'Get information about a specific group of the given ID.',
      operationId: 'GroupV2.GetGroup',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: GroupsV2GroupResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Admin/AbdicateFoundership/:membershipType/:founderIdNew/',
    describeRoute({
      deprecated: false,
      description:
        'An administrative method to allow the founder of a group or clan to give up their position to another admin permanently.',
      operationId: 'GroupV2.AbdicateFoundership',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.boolean(),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        founderIdNew: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/AdminsAndFounder/',
    describeRoute({
      deprecated: false,
      description: 'Get the list of members in a given group who are of admin level or higher.',
      operationId: 'GroupV2.GetAdminsAndFounderOfGroup',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: SearchResultOfGroupMemberSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        currentpage: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/Banned/',
    describeRoute({
      deprecated: false,
      description:
        'Get the list of banned members in a given group. Only accessible to group Admins and above. Not applicable to all groups. Check group features.',
      operationId: 'GroupV2.GetBannedMembersOfGroup',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: SearchResultOfGroupBanSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        currentpage: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Edit/',
    describeRoute({
      deprecated: false,
      description:
        'Edit an existing group. You must have suitable permissions in the group to perform this operation. This latest revision will only edit the fields you pass in - pass null for properties you want to leave unaltered.',
      operationId: 'GroupV2.EditGroup',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/EditClanBanner/',
    describeRoute({
      deprecated: false,
      description:
        "Edit an existing group's clan banner. You must have suitable permissions in the group to perform this operation. All fields are required.",
      operationId: 'GroupV2.EditClanBanner',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/EditFounderOptions/',
    describeRoute({
      deprecated: false,
      description:
        'Edit group options only available to a founder. You must have suitable permissions in the group to perform this operation.',
      operationId: 'GroupV2.EditFounderOptions',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/Members/',
    describeRoute({
      deprecated: false,
      description: 'Get the list of members in a given group.',
      operationId: 'GroupV2.GetMembersOfGroup',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: SearchResultOfGroupMemberSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        currentpage: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        memberType: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        nameSearch: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/Approve/:membershipType/:membershipId/',
    describeRoute({
      deprecated: false,
      description:
        'Approve the given membershipId to join the group/clan as long as they have applied.',
      operationId: 'GroupV2.ApprovePending',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.boolean(),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/ApproveAll/',
    describeRoute({
      deprecated: false,
      description: 'Approve all of the pending users for the given group.',
      operationId: 'GroupV2.ApproveAllPending',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.array(EntitiesEntityActionResultSchema),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/ApproveList/',
    describeRoute({
      deprecated: false,
      description: 'Approve all of the pending users for the given group.',
      operationId: 'GroupV2.ApprovePendingForList',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.array(EntitiesEntityActionResultSchema),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/DenyAll/',
    describeRoute({
      deprecated: false,
      description: 'Deny all of the pending users for the given group.',
      operationId: 'GroupV2.DenyAllPending',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.array(EntitiesEntityActionResultSchema),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/DenyList/',
    describeRoute({
      deprecated: false,
      description: 'Deny all of the pending users for the given group that match the passed-in .',
      operationId: 'GroupV2.DenyPendingForList',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.array(EntitiesEntityActionResultSchema),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInvite/:membershipType/:membershipId/',
    describeRoute({
      deprecated: false,
      description: 'Invite a user to join this group.',
      operationId: 'GroupV2.IndividualGroupInvite',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: GroupsV2GroupApplicationResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/IndividualInviteCancel/:membershipType/:membershipId/',
    describeRoute({
      deprecated: false,
      description: 'Cancels a pending invitation to join a group.',
      operationId: 'GroupV2.IndividualGroupInviteCancel',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: GroupsV2GroupApplicationResponseSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/Members/InvitedIndividuals/',
    describeRoute({
      deprecated: false,
      description: 'Get the list of users who have been invited into the group.',
      operationId: 'GroupV2.GetInvitedIndividuals',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: SearchResultOfGroupMemberApplicationSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        currentpage: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/Members/Pending/',
    describeRoute({
      deprecated: false,
      description:
        'Get the list of users who are awaiting a decision on their application to join a given group. Modified to include application info.',
      operationId: 'GroupV2.GetPendingMemberships',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: SearchResultOfGroupMemberApplicationSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        currentpage: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Ban/',
    describeRoute({
      deprecated: false,
      description:
        'Bans the requested member from the requested group for the specified period of time.',
      operationId: 'GroupV2.BanMember',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Kick/',
    describeRoute({
      deprecated: false,
      description:
        'Kick a member from the given group, forcing them to reapply if they wish to re-join the group. You must have suitable permissions in the group to perform this operation.',
      operationId: 'GroupV2.KickMember',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: GroupsV2GroupMemberLeaveResultSchema,
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/SetMembershipType/:memberType/',
    describeRoute({
      deprecated: false,
      description:
        'Edit the membership type of a given member. You must have suitable permissions in the group to perform this operation.',
      operationId: 'GroupV2.EditGroupMembership',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        memberType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/Members/:membershipType/:membershipId/Unban/',
    describeRoute({
      deprecated: false,
      description: 'Unbans the requested member, allowing them to re-apply for membership.',
      operationId: 'GroupV2.UnbanMember',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        membershipType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/GroupV2/:groupId/OptionalConversations/',
    describeRoute({
      deprecated: false,
      description: 'Gets a list of available optional conversation channels and their settings.',
      operationId: 'GroupV2.GetGroupOptionalConversations',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.array(GroupsV2GroupOptionalConversationSchema),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/OptionalConversations/Add/',
    describeRoute({
      deprecated: false,
      description:
        'Add a new optional conversation/chat channel. Requires admin permissions to the group.',
      operationId: 'GroupV2.AddOptionalConversation',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/GroupV2/:groupId/OptionalConversations/Edit/:conversationId/',
    describeRoute({
      deprecated: false,
      description:
        'Edit the settings of an optional conversation/chat channel. Requires admin permissions to the group.',
      operationId: 'GroupV2.EditOptionalConversation',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                v.partial(
                  v.object({
                    DetailedErrorTrace: v.string(),
                    ErrorCode: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    ErrorStatus: v.string(),
                    Message: v.string(),
                    MessageData: v.record(v.string(), v.string()),
                    Response: v.pipe(
                      v.union([
                        v.bigint(),
                        v.pipe(v.number(), v.integer()),
                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                      ]),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                    ThrottleSeconds: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      security: [{ oauth2: ['AdminGroups'] }],
      tags: ['GroupV2'],
    }),
    validator(
      'param',
      v.object({
        conversationId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        groupId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
