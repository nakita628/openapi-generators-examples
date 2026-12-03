import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const indexerHandler = new Hono()
  .delete(
    '/indexer/delete/:idx_name',
    tbValidator(
      'param',
      Type.Object({
        idx_name: Type.Union([Type.Literal('JobIndex'), Type.Literal('ServiceLogIndex')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/indexer/storage', (c) => { throw new Error('Not implemented') })
  .get('/indexer/status', (c) => { throw new Error('Not implemented') })
