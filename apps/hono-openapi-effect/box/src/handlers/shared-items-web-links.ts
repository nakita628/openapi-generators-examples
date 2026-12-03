import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ClientErrorSchema, WebLinkSchema } from '../components'

export const sharedItemsWebLinksHandler = new Hono().get(
  '/shared_items#web_links',
  describeRoute({
    operationId: 'get_shared_items#web_links',
    summary: 'Find web link for shared link',
    description:
      'Returns the web link represented by a shared link.\n\nA shared web link can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared web link when only given a shared link.',
    responses: {
      '200': {
        description:
          'Returns a full web link resource if the shared link is valid and\nthe user has access to it.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebLinkSchema)) },
        },
      },
      '304': {
        description:
          'Returns an empty response when the `If-None-Match` header matches\nthe current `etag` value of the web link. This indicates that the web link\nhas not changed since it was last requested.',
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Shared links (Web Links)'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        fields: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String), boxapi: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
