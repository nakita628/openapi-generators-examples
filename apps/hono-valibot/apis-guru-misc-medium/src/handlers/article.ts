import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const articleHandler = new Hono()
  .get(
    '/article/:article_id',
    sValidator(
      'param',
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['f06086080568'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/content',
    sValidator(
      'param',
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['562c5821b5f0'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/fans',
    sValidator(
      'param',
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/markdown',
    sValidator(
      'param',
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/related',
    sValidator(
      'param',
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/responses',
    sValidator(
      'param',
      v.object({ article_id: v.pipe(v.string(), v.metadata({ examples: ['67fa62fc1971'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
