import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  describeRoute({
    operationId: 'listUserBadges',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.strictObject({
                badge_types: z
                  .array(z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }))
                  .exactOptional(),
                badges: z
                  .array(
                    z.strictObject({
                      allow_title: z.boolean(),
                      badge_grouping_id: z.int(),
                      badge_type_id: z.int(),
                      description: z.string(),
                      enabled: z.boolean(),
                      grant_count: z.int(),
                      icon: z.string(),
                      id: z.int(),
                      image_url: z.string().nullable(),
                      listable: z.boolean(),
                      manually_grantable: z.boolean(),
                      multiple_grant: z.boolean(),
                      name: z.string(),
                      slug: z.string(),
                      system: z.boolean(),
                    }),
                  )
                  .exactOptional(),
                granted_bies: z
                  .array(
                    z.strictObject({
                      admin: z.boolean(),
                      avatar_template: z.string(),
                      flair_name: z.string().nullable(),
                      id: z.int(),
                      moderator: z.boolean(),
                      name: z.string(),
                      trust_level: z.int(),
                      username: z.string(),
                    }),
                  )
                  .exactOptional(),
                user_badges: z.array(
                  z.strictObject({
                    badge_id: z.int(),
                    can_favorite: z.boolean(),
                    granted_at: z.string(),
                    granted_by_id: z.int(),
                    grouping_position: z.int(),
                    id: z.int(),
                    is_favorite: z.string().nullable(),
                  }),
                ),
              }),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'List badges for a user',
    tags: ['Badges', 'Users'],
  }),
  validator('param', z.object({ username: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
