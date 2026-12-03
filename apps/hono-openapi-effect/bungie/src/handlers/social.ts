import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  BooleanResponse,
  SocialFriendsBungieFriendListResponseResponse,
  SocialFriendsBungieFriendRequestListResponseResponse,
  SocialFriendsPlatformFriendResponseResponse,
} from '../components'

export const socialHandler = new Hono()
  .get(
    '/Social/Friends/',
    describeRoute({
      tags: ['Social'],
      description: 'Returns your Bungie Friend list',
      operationId: 'Social.GetFriendList',
      responses: { '200': SocialFriendsBungieFriendListResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadUserData'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Social/Friends/Requests/',
    describeRoute({
      tags: ['Social'],
      description: 'Returns your friend request queue.',
      operationId: 'Social.GetFriendRequestList',
      responses: { '200': SocialFriendsBungieFriendRequestListResponseResponse },
      deprecated: false,
      security: [{ oauth2: ['ReadUserData'] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Add/:membershipId/',
    describeRoute({
      tags: ['Social'],
      description:
        "Requests a friend relationship with the target user. Any of the target user's linked membership ids are valid inputs.",
      operationId: 'Social.IssueFriendRequest',
      responses: { '200': BooleanResponse },
      deprecated: false,
      security: [{ oauth2: ['BnetWrite'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Accept/:membershipId/',
    describeRoute({
      tags: ['Social'],
      description:
        'Accepts a friend relationship with the target user. The user must be on your incoming friend request list, though no error will occur if they are not.',
      operationId: 'Social.AcceptFriendRequest',
      responses: { '200': BooleanResponse },
      deprecated: false,
      security: [{ oauth2: ['BnetWrite'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Decline/:membershipId/',
    describeRoute({
      tags: ['Social'],
      description:
        'Declines a friend relationship with the target user. The user must be on your incoming friend request list, though no error will occur if they are not.',
      operationId: 'Social.DeclineFriendRequest',
      responses: { '200': BooleanResponse },
      deprecated: false,
      security: [{ oauth2: ['BnetWrite'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Remove/:membershipId/',
    describeRoute({
      tags: ['Social'],
      description:
        'Remove a friend relationship with the target user. The user must be on your friend list, though no error will occur if they are not.',
      operationId: 'Social.RemoveFriend',
      responses: { '200': BooleanResponse },
      deprecated: false,
      security: [{ oauth2: ['BnetWrite'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Remove/:membershipId/',
    describeRoute({
      tags: ['Social'],
      description:
        'Remove a friend relationship with the target user. The user must be on your outgoing request friend list, though no error will occur if they are not.',
      operationId: 'Social.RemoveFriendRequest',
      responses: { '200': BooleanResponse },
      deprecated: false,
      security: [{ oauth2: ['BnetWrite'] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Social/PlatformFriends/:friendPlatform/:page/',
    describeRoute({
      tags: ['Social'],
      description:
        'Gets the platform friend of the requested type, with additional information if they have Bungie accounts. Must have a recent login session with said platform.',
      operationId: 'Social.GetPlatformFriendList',
      responses: { '200': SocialFriendsPlatformFriendResponseResponse },
      deprecated: false,
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          friendPlatform: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          page: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
