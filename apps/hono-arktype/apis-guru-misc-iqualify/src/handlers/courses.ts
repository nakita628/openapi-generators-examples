import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const coursesHandler = new Hono()
  .get('/courses', (c) => { throw new Error('Not implemented') })
  .get('/courses/:contentId', sValidator('param', type({ contentId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/courses/:contentId/activations',
    sValidator('param', type({ contentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/category',
    sValidator('param', type({ contentId: 'string' })),
    sValidator('json', type({ 'category?': 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/level',
    sValidator('param', type({ contentId: 'string' })),
    sValidator('json', type({ 'level?': 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/tags',
    sValidator('param', type({ contentId: 'string' })),
    sValidator('json', type({ 'tags?': 'string[]', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/topic',
    sValidator('param', type({ contentId: 'string' })),
    sValidator('json', type({ 'topic?': 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/permissions',
    sValidator('param', type({ contentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/courses/:rootContentId/permissions/:userEmail',
    sValidator('param', type({ rootContentId: 'string', userEmail: 'string' })),
    sValidator('json', type({ 'isBuilder?': 'boolean', 'isReviewer?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
