import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const coursesHandler = new Hono()
  .get('/courses', (c) => { throw new Error('Not implemented') })
  .get('/courses/:contentId', sValidator('param', z.object({ contentId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/courses/:contentId/activations',
    sValidator('param', z.object({ contentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/category',
    sValidator('param', z.object({ contentId: z.string() })),
    sValidator('json', z.strictObject({ category: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/level',
    sValidator('param', z.object({ contentId: z.string() })),
    sValidator('json', z.strictObject({ level: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/tags',
    sValidator('param', z.object({ contentId: z.string() })),
    sValidator('json', z.strictObject({ tags: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/topic',
    sValidator('param', z.object({ contentId: z.string() })),
    sValidator('json', z.strictObject({ topic: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/permissions',
    sValidator('param', z.object({ contentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/courses/:rootContentId/permissions/:userEmail',
    sValidator('param', z.object({ rootContentId: z.string(), userEmail: z.string() })),
    sValidator(
      'json',
      z.object({
        isBuilder: z.boolean().default(true).exactOptional(),
        isReviewer: z.boolean().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
