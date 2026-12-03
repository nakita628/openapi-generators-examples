import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const userBadgesJsonHandler = new Hono().post(
  '/user_badges.json',
  describeRoute({
    summary: 'Grant a badge to a user',
    tags: ['Badges', 'Users'],
    operationId: 'grantUserBadge',
    responses: { '200': { description: 'badge granted' } },
  }),
  validator('json', z.union([z.any(), z.any()])),
  (c) => { throw new Error('Not implemented') },
)
