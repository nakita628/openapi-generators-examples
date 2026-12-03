import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const userBadgesJsonHandler = new Hono().post(
  '/user_badges.json',
  describeRoute({
    summary: 'Grant a badge to a user',
    tags: ['Badges', 'Users'],
    operationId: 'grantUserBadge',
    responses: { '200': { description: 'badge granted' } },
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown]))),
  (c) => { throw new Error('Not implemented') },
)
