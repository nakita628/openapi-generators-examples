import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ClientErrorSchema, FileFullSchema } from '../components'

export const sharedItemsHandler = new Hono().get(
  '/shared_items',
  describeRoute({
    operationId: 'get_shared_items',
    summary: 'Find file for shared link',
    description:
      'Returns the file represented by a shared link.\n\nA shared file can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared file when only given a shared link.\n\nThe `shared_link_permission_options` array field can be returned\nby requesting it in the `fields` query parameter.',
    responses: {
      '200': {
        description:
          'Returns a full file resource if the shared link is valid and\nthe user has access to it.',
        content: { 'application/json': { schema: resolver(FileFullSchema) } },
      },
      '304': {
        description:
          'Returns an empty response when the `If-None-Match` header matches\nthe current `etag` value of the file. This indicates that the file\nhas not changed since it was last requested.',
      },
      default: {
        description: 'An unexpected client error.',
        content: { 'application/json': { schema: resolver(ClientErrorSchema) } },
      },
    },
    tags: ['Shared links (Files)'],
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
