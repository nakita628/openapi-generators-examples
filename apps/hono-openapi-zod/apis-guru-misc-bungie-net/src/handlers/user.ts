import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.array(ConfigUserThemeSchema).exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: UserGeneralUserSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z
                    .array(UserModelsGetCredentialTypesForAccountResponseSchema)
                    .exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    validator('param', z.object({ membershipId: z.coerce.bigint().pipe(z.int64()) })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: UserHardLinkedUserMembershipSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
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
      z.object({
        credential: z.string(),
        crType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: UserUserMembershipDataSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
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
      z.object({
        membershipId: z.coerce.bigint().pipe(z.int64()),
        membershipType: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: UserUserMembershipDataSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: z.record(z.string(), z.string()).exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['User'],
    }),
    validator('param', z.object({ membershipId: z.coerce.bigint().pipe(z.int64()) })),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: UserUserSearchResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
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
      z.object({
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
                z.object({
                  DetailedErrorTrace: z.string().exactOptional(),
                  ErrorCode: z.int32().exactOptional(),
                  ErrorStatus: z.string().exactOptional(),
                  Message: z.string().exactOptional(),
                  MessageData: z.record(z.string(), z.string()).exactOptional(),
                  Response: UserUserSearchResponseSchema.exactOptional(),
                  ThrottleSeconds: z.int32().exactOptional(),
                }),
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
      z.object({
        displayNamePrefix: z.string(),
        page: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
