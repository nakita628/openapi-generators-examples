import { Elysia } from 'elysia'
import {
  BadRequestResponseSchema,
  ForbiddenResponseSchema,
  InternalServerErrorResponseSchema,
  NotFoundResponseSchema,
  UnauthorizedResponseSchema,
  WidgetMetadataResponseSchema,
} from '../../components/schemas'
import { WidgetMetadataUrlPathPlaceholderModel } from './model'

export const widgetMetadataUrlPathPlaceholder = new Elysia()
  .model({
    BadRequestResponse: BadRequestResponseSchema,
    ForbiddenResponse: ForbiddenResponseSchema,
    InternalServerErrorResponse: InternalServerErrorResponseSchema,
    NotFoundResponse: NotFoundResponseSchema,
    UnauthorizedResponse: UnauthorizedResponseSchema,
    WidgetMetadataResponse: WidgetMetadataResponseSchema,
  })
  .get('/widget_metadata_url_path_placeholder', ({ query }) => { throw new Error('Not implemented') }, {
    query: WidgetMetadataUrlPathPlaceholderModel.getWidgetMetadataQuery,
    response: {
      200: 'WidgetMetadataResponse',
      400: 'BadRequestResponse',
      401: 'UnauthorizedResponse',
      403: 'ForbiddenResponse',
      404: 'NotFoundResponse',
      418: 'UnauthorizedResponse',
      500: 'InternalServerErrorResponse',
    },
    detail: {
      tags: ['Widgets'],
      summary: 'Get widget metadata',
      description:
        '_Note: The path is a placeholder. The actual path is determined by the configuration of the app component._\n\nGet the metadata from the app server to render a widget. <br> <br> <a href="https://d3ki9tyy5l5ruj.cloudfront.net/obj/92841480867031372af8983f2906d26fbff6a2cc/ac-widget-metadata.png">\n  <img src="https://d3ki9tyy5l5ruj.cloudfront.net/obj/92841480867031372af8983f2906d26fbff6a2cc/ac-widget-metadata.png" alt="App components widget metadata request flow"/>\n</a>',
      operationId: 'getWidgetMetadata',
    },
  })
