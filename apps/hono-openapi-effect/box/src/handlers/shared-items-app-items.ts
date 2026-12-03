import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AppItemSchema, ClientErrorSchema } from '../components'

export const sharedItemsAppItemsHandler = new Hono().get(
  '/shared_items#app_items',
  describeRoute({
    operationId: 'get_shared_items#app_items',
    summary: 'Find app item for shared link',
    description:
      'Returns the app item represented by a shared link.\n\nThe link can originate from the current enterprise or another.',
    responses: {
      '200': {
        description:
          'Returns a full app item resource if the shared link is valid and\nthe user has access to it.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AppItemSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Shared links (App Items)'],
  }),
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ boxapi: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
