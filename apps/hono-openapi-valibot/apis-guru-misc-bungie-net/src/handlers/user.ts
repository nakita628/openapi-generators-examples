import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConfigUserThemeSchema,
  UserGeneralUserSchema,
  UserHardLinkedUserMembershipSchema,
  UserModelsGetCredentialTypesForAccountResponseSchema,
  UserUserMembershipDataSchema,
  UserUserSearchResponseSchema,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/User/GetAvailableThemes/',
    describeRoute({
      deprecated: false,
      description: 'Returns a list of all available user themes.',
      operationId: 'User.GetAvailableThemes',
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
                    Response: v.array(ConfigUserThemeSchema),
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
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetBungieNetUserById/:id/',
    describeRoute({
      deprecated: false,
      description: 'Loads a bungienet user by membership id.',
      operationId: 'User.GetBungieNetUserById',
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
                    Response: UserGeneralUserSchema,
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
      tags: ['User'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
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
    '/User/GetCredentialTypesForTargetAccount/:membershipId/',
    describeRoute({
      deprecated: false,
      description: 'Returns a list of credential types attached to the requested account',
      operationId: 'User.GetCredentialTypesForTargetAccount',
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
                    Response: v.array(UserModelsGetCredentialTypesForAccountResponseSchema),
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
      tags: ['User'],
    }),
    validator(
      'param',
      v.object({
        membershipId: v.pipe(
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
    '/User/GetMembershipFromHardLinkedCredential/:crType/:credential/',
    describeRoute({
      deprecated: false,
      description:
        'Gets any hard linked membership given a credential. Only works for credentials that are public (just SteamID64 right now). Cross Save aware.',
      operationId: 'User.GetMembershipFromHardLinkedCredential',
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
                    Response: UserHardLinkedUserMembershipSchema,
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
      tags: ['User'],
    }),
    validator(
      'param',
      v.object({
        credential: v.string(),
        crType: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetMembershipsById/:membershipId/:membershipType/',
    describeRoute({
      deprecated: false,
      description:
        'Returns a list of accounts associated with the supplied membership ID and membership type. This will include all linked accounts (even when hidden) if supplied credentials permit it.',
      operationId: 'User.GetMembershipDataById',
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
                    Response: UserUserMembershipDataSchema,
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
      tags: ['User'],
    }),
    validator(
      'param',
      v.object({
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
    '/User/GetMembershipsForCurrentUser/',
    describeRoute({
      deprecated: false,
      description:
        'Returns a list of accounts associated with signed in user. This is useful for OAuth implementations that do not give you access to the token response.',
      operationId: 'User.GetMembershipDataForCurrentUser',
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
                    Response: UserUserMembershipDataSchema,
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
      security: [{ oauth2: ['ReadBasicUserProfile'] }],
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/User/GetSanitizedPlatformDisplayNames/:membershipId/',
    describeRoute({
      deprecated: false,
      description:
        'Gets a list of all display names linked to this membership id but sanitized (profanity filtered). Obeys all visibility rules of calling user and is heavily cached.',
      operationId: 'User.GetSanitizedPlatformDisplayNames',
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
      tags: ['User'],
    }),
    validator(
      'param',
      v.object({
        membershipId: v.pipe(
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
    '/User/Search/GlobalName/:page/',
    describeRoute({
      deprecated: false,
      description:
        'Given the prefix of a global display name, returns all users who share that name.',
      operationId: 'User.SearchByGlobalNamePost',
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
                    Response: UserUserSearchResponseSchema,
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
      tags: ['User'],
    }),
    validator(
      'param',
      v.object({
        page: v.pipe(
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
    '/User/Search/Prefix/:displayNamePrefix/:page/',
    describeRoute({
      deprecated: false,
      description:
        '[OBSOLETE] Do not use this to search users, use SearchByGlobalNamePost instead.',
      operationId: 'User.SearchByGlobalNamePrefix',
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
                    Response: UserUserSearchResponseSchema,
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
      tags: ['User'],
    }),
    validator(
      'param',
      v.object({
        displayNamePrefix: v.string(),
        page: v.pipe(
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
