import { Hono } from 'hono'
import { postUserAvatarUsernameRefreshGravatarJsonHandler } from '../routes'

export const userAvatarHandler = new Hono().post(
  '/user_avatar/:username/refresh_gravatar.json',
  postUserAvatarUsernameRefreshGravatarJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
