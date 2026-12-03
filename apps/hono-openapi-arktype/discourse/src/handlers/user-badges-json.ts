import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const userBadgesJsonHandler = new Hono().post(
  '/user_badges.json',
  describeRoute({
    summary: 'Grant a badge to a user',
    tags: ['Badges', 'Users'],
    operationId: 'grantUserBadge',
    responses: { '200': { description: 'badge granted' } },
  }),
  validator('json', type('unknown | unknown')),
  (c) => { throw new Error('Not implemented') },
)
