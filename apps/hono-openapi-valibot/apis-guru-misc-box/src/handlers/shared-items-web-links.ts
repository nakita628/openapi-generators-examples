import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, WebLinkSchema } from '../components'

export const sharedItemsWebLinksHandler = new Hono().get(
  '/shared_items#web_links',
  describeRoute({
    description:
      'Returns the web link represented by a shared link.\n\nA shared web link can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared web link when only given a shared link.',
    operationId: 'get_shared_items#web_links',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(WebLinkSchema) } },
        description:
          'Returns a full file resource if the shared link is valid and\nthe user has access to it.',
      },
      '304': {
        description:
          'Returns an empty response when the `If-None-Match` header matches\nthe current `etag` value of the folder. This indicates that the folder\nhas not changed since it was last requested.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
        description: 'An unexpected client error.',
      },
    },
    summary: 'Find web link for shared link',
    tags: ['Shared links (Web Links)'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
  ),
  validator('header', v.object({ 'if-none-match': v.optional(v.string()), boxapi: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
