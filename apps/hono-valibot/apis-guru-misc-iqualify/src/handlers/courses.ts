import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const coursesHandler = new Hono()
  .get('/courses', (c) => { throw new Error('Not implemented') })
  .get('/courses/:contentId', sValidator('param', v.object({ contentId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/courses/:contentId/activations',
    sValidator('param', v.object({ contentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/category',
    sValidator('param', v.object({ contentId: v.string() })),
    sValidator('json', v.partial(v.strictObject({ category: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/level',
    sValidator('param', v.object({ contentId: v.string() })),
    sValidator('json', v.partial(v.strictObject({ level: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/tags',
    sValidator('param', v.object({ contentId: v.string() })),
    sValidator('json', v.partial(v.strictObject({ tags: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/topic',
    sValidator('param', v.object({ contentId: v.string() })),
    sValidator('json', v.partial(v.strictObject({ topic: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/permissions',
    sValidator('param', v.object({ contentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/courses/:rootContentId/permissions/:userEmail',
    sValidator('param', v.object({ rootContentId: v.string(), userEmail: v.string() })),
    sValidator(
      'json',
      v.object({
        isBuilder: v.optional(v.boolean(), true),
        isReviewer: v.optional(v.boolean(), false),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
