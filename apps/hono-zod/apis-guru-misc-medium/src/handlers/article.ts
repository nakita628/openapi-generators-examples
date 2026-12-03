import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const articleHandler = new Hono()
  .get(
    '/article/:article_id',
    sValidator('param', z.object({ article_id: z.string().meta({ examples: ['f06086080568'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/content',
    sValidator('param', z.object({ article_id: z.string().meta({ examples: ['562c5821b5f0'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/fans',
    sValidator('param', z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/markdown',
    sValidator('param', z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/related',
    sValidator('param', z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/responses',
    sValidator('param', z.object({ article_id: z.string().meta({ examples: ['67fa62fc1971'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
