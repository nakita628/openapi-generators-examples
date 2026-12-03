import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ClientErrorSchema, FolderSchema } from '../components'

export const sharedItemsFoldersHandler = new Hono().get(
  '/shared_items#folders',
  describeRoute({
    description:
      'Return the folder represented by a shared link.\n\nA shared folder can be represented by a shared link,\nwhich can originate within the current enterprise or within another.\n\nThis endpoint allows an application to retrieve information about a\nshared folder when only given a shared link.',
    operationId: 'get_shared_items#folders',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FolderSchema) } },
        description:
          'Returns a full folder resource if the shared link is valid and\nthe user has access to it.',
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
    summary: 'Find folder for shared link',
    tags: ['Shared links (Folders)'],
  }),
  validator(
    'query',
    z.object({
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({ 'if-none-match': z.string().exactOptional(), boxapi: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
