import { Elysia } from 'elysia'
import {
  IgnoresIgnoreResponseSchema,
  SocialFriendsBungieFriendSchema,
  SocialFriendsBungieFriendListResponseSchema,
  SocialFriendsBungieFriendRequestListResponseSchema,
  SocialFriendsPlatformFriendSchema,
  SocialFriendsPlatformFriendResponseSchema,
  UserGeneralUserSchema,
  UserUserToUserContextSchema,
} from '../../components/schemas'
import { SocialModel } from './model'

export const social = new Elysia()
  .model({
    IgnoresIgnoreResponse: IgnoresIgnoreResponseSchema,
    SocialFriendsBungieFriend: SocialFriendsBungieFriendSchema,
    SocialFriendsBungieFriendListResponse: SocialFriendsBungieFriendListResponseSchema,
    SocialFriendsBungieFriendRequestListResponse:
      SocialFriendsBungieFriendRequestListResponseSchema,
    SocialFriendsPlatformFriend: SocialFriendsPlatformFriendSchema,
    SocialFriendsPlatformFriendResponse: SocialFriendsPlatformFriendResponseSchema,
    UserGeneralUser: UserGeneralUserSchema,
    UserUserToUserContext: UserUserToUserContextSchema,
  })
  .get('/Social/Friends', () => { throw new Error('Not implemented') }, {
    response: { 200: SocialModel.SocialGetFriendListResponse200 },
    detail: {
      tags: ['Social'],
      description: 'Returns your Bungie Friend list',
      operationId: 'Social.GetFriendList',
      security: [{ oauth2: ['ReadUserData'] }],
    },
  })
  .get('/Social/Friends/Requests', () => { throw new Error('Not implemented') }, {
    response: { 200: SocialModel.SocialGetFriendRequestListResponse200 },
    detail: {
      tags: ['Social'],
      description: 'Returns your friend request queue.',
      operationId: 'Social.GetFriendRequestList',
      security: [{ oauth2: ['ReadUserData'] }],
    },
  })
  .post('/Social/Friends/Add/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SocialModel.SocialIssueFriendRequestParams,
    response: { 200: SocialModel.SocialIssueFriendRequestResponse200 },
    detail: {
      tags: ['Social'],
      description:
        "Requests a friend relationship with the target user. Any of the target user's linked membership ids are valid inputs.",
      operationId: 'Social.IssueFriendRequest',
      security: [{ oauth2: ['BnetWrite'] }],
    },
  })
  .post('/Social/Friends/Requests/Accept/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SocialModel.SocialAcceptFriendRequestParams,
    response: { 200: SocialModel.SocialAcceptFriendRequestResponse200 },
    detail: {
      tags: ['Social'],
      description:
        'Accepts a friend relationship with the target user. The user must be on your incoming friend request list, though no error will occur if they are not.',
      operationId: 'Social.AcceptFriendRequest',
      security: [{ oauth2: ['BnetWrite'] }],
    },
  })
  .post('/Social/Friends/Requests/Decline/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SocialModel.SocialDeclineFriendRequestParams,
    response: { 200: SocialModel.SocialDeclineFriendRequestResponse200 },
    detail: {
      tags: ['Social'],
      description:
        'Declines a friend relationship with the target user. The user must be on your incoming friend request list, though no error will occur if they are not.',
      operationId: 'Social.DeclineFriendRequest',
      security: [{ oauth2: ['BnetWrite'] }],
    },
  })
  .post('/Social/Friends/Remove/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SocialModel.SocialRemoveFriendParams,
    response: { 200: SocialModel.SocialRemoveFriendResponse200 },
    detail: {
      tags: ['Social'],
      description:
        'Remove a friend relationship with the target user. The user must be on your friend list, though no error will occur if they are not.',
      operationId: 'Social.RemoveFriend',
      security: [{ oauth2: ['BnetWrite'] }],
    },
  })
  .post('/Social/Friends/Requests/Remove/:membershipId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SocialModel.SocialRemoveFriendRequestParams,
    response: { 200: SocialModel.SocialRemoveFriendRequestResponse200 },
    detail: {
      tags: ['Social'],
      description:
        'Remove a friend relationship with the target user. The user must be on your outgoing request friend list, though no error will occur if they are not.',
      operationId: 'Social.RemoveFriendRequest',
      security: [{ oauth2: ['BnetWrite'] }],
    },
  })
  .get('/Social/PlatformFriends/:friendPlatform/:page', ({ params }) => { throw new Error('Not implemented') }, {
    params: SocialModel.SocialGetPlatformFriendListParams,
    response: { 200: SocialModel.SocialGetPlatformFriendListResponse200 },
    detail: {
      tags: ['Social'],
      description:
        'Gets the platform friend of the requested type, with additional information if they have Bungie accounts. Must have a recent login session with said platform.',
      operationId: 'Social.GetPlatformFriendList',
    },
  })
