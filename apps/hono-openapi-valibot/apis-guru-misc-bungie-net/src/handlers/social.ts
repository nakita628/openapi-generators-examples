import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SocialFriendsBungieFriendListResponseSchema,
  SocialFriendsBungieFriendRequestListResponseSchema,
  SocialFriendsPlatformFriendResponseSchema,
} from '../components'

export const socialHandler = new Hono()
  .get(
    '/Social/Friends/',
    describeRoute({
      deprecated: false,
      description: 'Returns your Bungie Friend list',
      operationId: 'Social.GetFriendList',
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
                    Response: SocialFriendsBungieFriendListResponseSchema,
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
      tags: ['Social'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Add/:membershipId/',
    describeRoute({
      deprecated: false,
      description:
        "Requests a friend relationship with the target user. Any of the target user's linked membership ids are valid inputs.",
      operationId: 'Social.IssueFriendRequest',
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
      security: [{ oauth2: ['BnetWrite'] }],
      tags: ['Social'],
    }),
    validator('param', v.object({ membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Remove/:membershipId/',
    describeRoute({
      deprecated: false,
      description:
        'Remove a friend relationship with the target user. The user must be on your friend list, though no error will occur if they are not.',
      operationId: 'Social.RemoveFriend',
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
      security: [{ oauth2: ['BnetWrite'] }],
      tags: ['Social'],
    }),
    validator('param', v.object({ membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Social/Friends/Requests/',
    describeRoute({
      deprecated: false,
      description: 'Returns your friend request queue.',
      operationId: 'Social.GetFriendRequestList',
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
                    Response: SocialFriendsBungieFriendRequestListResponseSchema,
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
      tags: ['Social'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Accept/:membershipId/',
    describeRoute({
      deprecated: false,
      description:
        'Accepts a friend relationship with the target user. The user must be on your incoming friend request list, though no error will occur if they are not.',
      operationId: 'Social.AcceptFriendRequest',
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
      security: [{ oauth2: ['BnetWrite'] }],
      tags: ['Social'],
    }),
    validator('param', v.object({ membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Decline/:membershipId/',
    describeRoute({
      deprecated: false,
      description:
        'Declines a friend relationship with the target user. The user must be on your incoming friend request list, though no error will occur if they are not.',
      operationId: 'Social.DeclineFriendRequest',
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
      security: [{ oauth2: ['BnetWrite'] }],
      tags: ['Social'],
    }),
    validator('param', v.object({ membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Remove/:membershipId/',
    describeRoute({
      deprecated: false,
      description:
        'Remove a friend relationship with the target user. The user must be on your outgoing request friend list, though no error will occur if they are not.',
      operationId: 'Social.RemoveFriendRequest',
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
      security: [{ oauth2: ['BnetWrite'] }],
      tags: ['Social'],
    }),
    validator('param', v.object({ membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Social/PlatformFriends/:friendPlatform/:page/',
    describeRoute({
      deprecated: false,
      description:
        'Gets the platform friend of the requested type, with additional information if they have Bungie accounts. Must have a recent login session with said platform.',
      operationId: 'Social.GetPlatformFriendList',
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
                    Response: SocialFriendsPlatformFriendResponseSchema,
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
      tags: ['Social'],
    }),
    validator(
      'param',
      v.object({
        friendPlatform: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
