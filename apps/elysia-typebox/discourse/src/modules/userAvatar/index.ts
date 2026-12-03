import { Elysia } from 'elysia'
import { UserAvatarModel } from './model'

export const userAvatar = new Elysia().post(
  '/user_avatar/:username/refresh_gravatar.json',
  ({ params }) => { throw new Error('Not implemented') },
  {
    params: UserAvatarModel.refreshGravatarParams,
    response: { 200: UserAvatarModel.refreshGravatarResponse200 },
    detail: {
      tags: ['Users', 'Admin'],
      summary: 'Refresh gravatar',
      operationId: 'refreshGravatar',
    },
  },
)
