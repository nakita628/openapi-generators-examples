import { Elysia, t } from 'elysia'
import { UserBadgesJsonModel } from './model'

export const userBadgesJson = new Elysia().post('/user_badges.json', ({ body }) => { throw new Error('Not implemented') }, {
  body: UserBadgesJsonModel.grantUserBadgeBody,
  response: { 200: t.Void() },
  detail: {
    tags: ['Badges', 'Users'],
    summary: 'Grant a badge to a user',
    operationId: 'grantUserBadge',
  },
})
