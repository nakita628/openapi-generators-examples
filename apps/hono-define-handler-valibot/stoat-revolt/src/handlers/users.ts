import { Hono } from 'hono'
import {
  getUsersMeHandler,
  getUsersTargetHandler,
  patchUsersTargetHandler,
  getUsersTargetFlagsHandler,
  patchUsersMeUsernameHandler,
  getUsersTargetDefaultAvatarHandler,
  getUsersTargetProfileHandler,
  getUsersDmsHandler,
  getUsersTargetDmHandler,
  getUsersTargetMutualHandler,
  putUsersTargetFriendHandler,
  deleteUsersTargetFriendHandler,
  putUsersTargetBlockHandler,
  deleteUsersTargetBlockHandler,
  postUsersFriendHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/@me',
    getUsersMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:target',
    getUsersTargetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/:target',
    patchUsersTargetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:target/flags',
    getUsersTargetFlagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/users/@me/username',
    patchUsersMeUsernameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:target/default_avatar',
    getUsersTargetDefaultAvatarHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:target/profile',
    getUsersTargetProfileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/dms',
    getUsersDmsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:target/dm',
    getUsersTargetDmHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:target/mutual',
    getUsersTargetMutualHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:target/friend',
    putUsersTargetFriendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:target/friend',
    deleteUsersTargetFriendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:target/block',
    putUsersTargetBlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:target/block',
    deleteUsersTargetBlockHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/friend',
    postUsersFriendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
