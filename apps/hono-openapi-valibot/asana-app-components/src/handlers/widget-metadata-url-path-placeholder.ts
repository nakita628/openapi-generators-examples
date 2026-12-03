import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  WidgetMetadataResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  InternalServerErrorResponse,
} from '../components'

export const widgetMetadataUrlPathPlaceholderHandler = new Hono().get(
  '/widget_metadata_url_path_placeholder',
  describeRoute({
    summary: 'Get widget metadata',
    description:
      '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGet the metadata from the app server to render a widget. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/92841480867031372af8983f2906d26fbff6a2cc/ac-widget-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/92841480867031372af8983f2906d26fbff6a2cc/ac-widget-metadata.png" alt="App components widget metadata request flow"/>\n</a>',
    tags: ['Widgets'],
    operationId: 'getWidgetMetadata',
    responses: {
      '200': {
        description: 'Successfully retrieved the metadata for a single widget.',
        content: { 'application/json': { schema: resolver(WidgetMetadataResponseSchema) } },
      },
      '400': BadRequestResponse,
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '404': NotFoundResponse,
      '418': UnauthorizedResponse,
      '500': InternalServerErrorResponse,
    },
  }),
  validator(
    'query',
    v.object({
      resource_url: v.string(),
      workspace: v.string(),
      task: v.string(),
      user: v.string(),
      attachment: v.string(),
      expires_at: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
