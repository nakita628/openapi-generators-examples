import { Hono } from 'hono'
import {
  getSocialFriendsIndexHandler,
  getSocialFriendsRequestsIndexHandler,
  postSocialFriendsAddMembershipIdIndexHandler,
  postSocialFriendsRequestsAcceptMembershipIdIndexHandler,
  postSocialFriendsRequestsDeclineMembershipIdIndexHandler,
  postSocialFriendsRemoveMembershipIdIndexHandler,
  postSocialFriendsRequestsRemoveMembershipIdIndexHandler,
  getSocialPlatformFriendsFriendPlatformPageIndexHandler,
} from '../routes'

export const socialHandler = new Hono()
  .get(
    '/Social/Friends/',
    getSocialFriendsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Social/Friends/Requests/',
    getSocialFriendsRequestsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Social/Friends/Add/:membershipId/',
    postSocialFriendsAddMembershipIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Social/Friends/Requests/Accept/:membershipId/',
    postSocialFriendsRequestsAcceptMembershipIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Social/Friends/Requests/Decline/:membershipId/',
    postSocialFriendsRequestsDeclineMembershipIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Social/Friends/Remove/:membershipId/',
    postSocialFriendsRemoveMembershipIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Social/Friends/Requests/Remove/:membershipId/',
    postSocialFriendsRequestsRemoveMembershipIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Social/PlatformFriends/:friendPlatform/:page/',
    getSocialPlatformFriendsFriendPlatformPageIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
