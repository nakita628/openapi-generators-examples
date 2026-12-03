import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.strictObject({
                badges: z
                  .array(
                    z.strictObject({
                      id: z.int(),
                      name: z.string(),
                      description: z.string(),
                      grant_count: z.int(),
                      allow_title: z.boolean(),
                      multiple_grant: z.boolean(),
                      icon: z.string(),
                      image_url: z.string().nullable(),
                      listable: z.boolean(),
                      enabled: z.boolean(),
                      badge_grouping_id: z.int(),
                      system: z.boolean(),
                      slug: z.string(),
                      manually_grantable: z.boolean(),
                      badge_type_id: z.int(),
                    }),
                  )
                  .exactOptional(),
                badge_types: z
                  .array(z.strictObject({ id: z.int(), name: z.string(), sort_order: z.int() }))
                  .exactOptional(),
                granted_bies: z
                  .array(
                    z.strictObject({
                      id: z.int(),
                      username: z.string(),
                      name: z.string(),
                      avatar_template: z.string(),
                      flair_name: z.string().nullable(),
                      admin: z.boolean(),
                      moderator: z.boolean(),
                      trust_level: z.int(),
                    }),
                  )
                  .exactOptional(),
                user_badges: z.array(
                  z.strictObject({
                    id: z.int(),
                    granted_at: z.string(),
                    grouping_position: z.int(),
                    is_favorite: z.string().nullable(),
                    can_favorite: z.boolean(),
                    badge_id: z.int(),
                    granted_by_id: z.int(),
                  }),
                ),
              }),
            ),
          },
        },
      },
    },
  }),
  validator('param', z.object({ username: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
