import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const coursesHandler = new Hono()
  .get('/courses', (c) => { throw new Error('Not implemented') })
  .get(
    '/courses/:contentId',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/activations',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/category',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ category: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/level',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ level: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/tags',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { tags: Type.Optional(Type.Array(Type.String())) },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/topic',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    tbValidator(
      'json',
      Type.Object({ topic: Type.Optional(Type.String()) }, { additionalProperties: false }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/permissions',
    tbValidator('param', Type.Object({ contentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/courses/:rootContentId/permissions/:userEmail',
    tbValidator('param', Type.Object({ rootContentId: Type.String(), userEmail: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        isBuilder: Type.Optional(Type.Boolean({ default: true })),
        isReviewer: Type.Optional(Type.Boolean({ default: false })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
