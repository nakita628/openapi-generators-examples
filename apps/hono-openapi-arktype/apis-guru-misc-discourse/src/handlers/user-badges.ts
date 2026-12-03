import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const userBadgesHandler = new Hono().get(
  '/user-badges/:username.json',
  describeRoute({
    operationId: 'listUserBadges',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'badge_types?': type(
                  type({
                    id: 'number.integer',
                    name: 'string',
                    sort_order: 'number.integer',
                    '+': 'reject',
                  }),
                ).array(),
                'badges?': type(
                  type({
                    allow_title: 'boolean',
                    badge_grouping_id: 'number.integer',
                    badge_type_id: 'number.integer',
                    description: 'string',
                    enabled: 'boolean',
                    grant_count: 'number.integer',
                    icon: 'string',
                    id: 'number.integer',
                    image_url: 'string | null',
                    listable: 'boolean',
                    manually_grantable: 'boolean',
                    multiple_grant: 'boolean',
                    name: 'string',
                    slug: 'string',
                    system: 'boolean',
                    '+': 'reject',
                  }),
                ).array(),
                'granted_bies?': type(
                  type({
                    admin: 'boolean',
                    avatar_template: 'string',
                    flair_name: 'string | null',
                    id: 'number.integer',
                    moderator: 'boolean',
                    name: 'string',
                    trust_level: 'number.integer',
                    username: 'string',
                    '+': 'reject',
                  }),
                ).array(),
                user_badges: type(
                  type({
                    badge_id: 'number.integer',
                    can_favorite: 'boolean',
                    granted_at: 'string',
                    granted_by_id: 'number.integer',
                    grouping_position: 'number.integer',
                    id: 'number.integer',
                    is_favorite: 'string | null',
                    '+': 'reject',
                  }),
                ).array(),
                '+': 'reject',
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
  validator('param', type({ username: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
