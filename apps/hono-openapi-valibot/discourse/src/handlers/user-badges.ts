import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  describeRoute({
    summary: 'List badges for a user',
    tags: ['Badges', 'Users'],
    operationId: 'listUserBadges',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              v.strictObject({
                badges: v.optional(
                  v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      description: v.string(),
                      grant_count: v.pipe(v.number(), v.integer()),
                      allow_title: v.boolean(),
                      multiple_grant: v.boolean(),
                      icon: v.string(),
                      image_url: v.nullable(v.string()),
                      listable: v.boolean(),
                      enabled: v.boolean(),
                      badge_grouping_id: v.pipe(v.number(), v.integer()),
                      system: v.boolean(),
                      slug: v.string(),
                      manually_grantable: v.boolean(),
                      badge_type_id: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                ),
                badge_types: v.optional(
                  v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      name: v.string(),
                      sort_order: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                ),
                granted_bies: v.optional(
                  v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      username: v.string(),
                      name: v.string(),
                      avatar_template: v.string(),
                      flair_name: v.nullable(v.string()),
                      admin: v.boolean(),
                      moderator: v.boolean(),
                      trust_level: v.pipe(v.number(), v.integer()),
                    }),
                  ),
                ),
                user_badges: v.array(
                  v.strictObject({
                    id: v.pipe(v.number(), v.integer()),
                    granted_at: v.string(),
                    grouping_position: v.pipe(v.number(), v.integer()),
                    is_favorite: v.nullable(v.string()),
                    can_favorite: v.boolean(),
                    badge_id: v.pipe(v.number(), v.integer()),
                    granted_by_id: v.pipe(v.number(), v.integer()),
                  }),
                ),
              }),
            ),
          },
        },
      },
    },
  }),
  validator('param', v.object({ username: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
