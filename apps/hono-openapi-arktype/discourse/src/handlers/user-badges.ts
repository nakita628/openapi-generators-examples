import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'badges?': type(
                  type({
                    id: 'number.integer',
                    name: 'string',
                    description: 'string',
                    grant_count: 'number.integer',
                    allow_title: 'boolean',
                    multiple_grant: 'boolean',
                    icon: 'string',
                    image_url: 'string | null',
                    listable: 'boolean',
                    enabled: 'boolean',
                    badge_grouping_id: 'number.integer',
                    system: 'boolean',
                    slug: 'string',
                    manually_grantable: 'boolean',
                    badge_type_id: 'number.integer',
                    '+': 'reject',
                  }),
                ).array(),
                'badge_types?': type(
                  type({
                    id: 'number.integer',
                    name: 'string',
                    sort_order: 'number.integer',
                    '+': 'reject',
                  }),
                ).array(),
                'granted_bies?': type(
                  type({
                    id: 'number.integer',
                    username: 'string',
                    name: 'string',
                    avatar_template: 'string',
                    flair_name: 'string | null',
                    admin: 'boolean',
                    moderator: 'boolean',
                    trust_level: 'number.integer',
                    '+': 'reject',
                  }),
                ).array(),
                user_badges: type(
                  type({
                    id: 'number.integer',
                    granted_at: 'string',
                    grouping_position: 'number.integer',
                    is_favorite: 'string | null',
                    can_favorite: 'boolean',
                    badge_id: 'number.integer',
                    granted_by_id: 'number.integer',
                    '+': 'reject',
                  }),
                ).array(),
                '+': 'reject',
              }),
            ),
          },
        },
      },
    },
  }),
  validator('param', type({ username: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
