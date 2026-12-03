import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const articleHandler = new Hono()
  .get(
    '/article/:article_id',
    tbValidator('param', Type.Object({ article_id: Type.String({ examples: ['f06086080568'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/content',
    tbValidator('param', Type.Object({ article_id: Type.String({ examples: ['562c5821b5f0'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/fans',
    tbValidator('param', Type.Object({ article_id: Type.String({ examples: ['67fa62fc1971'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/markdown',
    tbValidator('param', Type.Object({ article_id: Type.String({ examples: ['67fa62fc1971'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/related',
    tbValidator('param', Type.Object({ article_id: Type.String({ examples: ['67fa62fc1971'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/article/:article_id/responses',
    tbValidator('param', Type.Object({ article_id: Type.String({ examples: ['67fa62fc1971'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
