import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const siteHandler = new Hono().get(
  '/site/basic-info.json',
  describeRoute({
    summary: 'Get site basic info',
    tags: ['Site'],
    operationId: 'getSiteBasicInfo',
    description: 'Can be used to fetch basic info about a site',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              type({
                logo_url: 'string',
                logo_small_url: 'string',
                apple_touch_icon_url: 'string',
                favicon_url: 'string',
                title: 'string',
                description: 'string',
                header_primary_color: 'string',
                header_background_color: 'string',
                login_required: 'boolean',
                locale: 'string',
                include_in_discourse_discover: 'boolean',
                mobile_logo_url: 'string',
                '+': 'reject',
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
