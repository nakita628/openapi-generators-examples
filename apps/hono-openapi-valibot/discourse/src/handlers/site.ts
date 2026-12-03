import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.strictObject({
                logo_url: v.string(),
                logo_small_url: v.string(),
                apple_touch_icon_url: v.string(),
                favicon_url: v.string(),
                title: v.string(),
                description: v.string(),
                header_primary_color: v.string(),
                header_background_color: v.string(),
                login_required: v.boolean(),
                locale: v.string(),
                include_in_discourse_discover: v.boolean(),
                mobile_logo_url: v.string(),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
