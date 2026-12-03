import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagIdSchema, CursorSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    sValidator(
      'query',
      z.object({
        nameContains: z.string().exactOptional(),
        sort: z.enum(['name', 'usage', 'relevance']).default('usage').exactOptional(),
        attachedBy: z.enum(['ai', 'human', 'none']).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tags', sValidator('json', z.object({ name: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/tags/:tagId', sValidator('param', z.object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/tags/:tagId', sValidator('param', z.object({ tagId: TagIdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/tags/:tagId',
    sValidator('param', z.object({ tagId: TagIdSchema })),
    sValidator('json', z.object({ name: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId/bookmarks',
    sValidator('param', z.object({ tagId: TagIdSchema })),
    sValidator(
      'query',
      z.object({
        sortOrder: z
          .enum(['asc', 'desc'])
          .default('desc')
          .meta({ description: "Sort order by creation date. Defaults to 'desc'." })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Maximum number of items to return per page.' })
          .exactOptional(),
        cursor: CursorSchema.exactOptional(),
        includeContent: z
          .stringbool()
          .default(false)
          .meta({
            description:
              "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
