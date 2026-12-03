import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.strictObject({
                logo_url: z.string(),
                logo_small_url: z.string(),
                apple_touch_icon_url: z.string(),
                favicon_url: z.string(),
                title: z.string(),
                description: z.string(),
                header_primary_color: z.string(),
                header_background_color: z.string(),
                login_required: z.boolean(),
                locale: z.string(),
                include_in_discourse_discover: z.boolean(),
                mobile_logo_url: z.string(),
              }),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
