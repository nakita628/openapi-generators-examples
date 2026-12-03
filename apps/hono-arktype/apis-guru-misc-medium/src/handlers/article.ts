import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const articleHandler = new Hono()
  .get('/article/:article_id', sValidator('param', type({ article_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/article/:article_id/content',
    sValidator('param', type({ article_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/article/:article_id/fans', sValidator('param', type({ article_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/article/:article_id/markdown',
    sValidator('param', type({ article_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/related',
    sValidator('param', type({ article_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/responses',
    sValidator('param', type({ article_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
