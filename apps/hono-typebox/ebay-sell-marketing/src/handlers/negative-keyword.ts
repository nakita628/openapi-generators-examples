import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  CreateNegativeKeywordRequestSchema,
  UpdateNegativeKeywordRequestSchema,
} from '../components'

export const negativeKeywordHandler = new Hono()
  .get(
    '/negative_keyword',
    tbValidator(
      'query',
      Type.Object({
        ad_group_ids: Type.Optional(Type.String()),
        campaign_ids: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        negative_keyword_status: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/negative_keyword', tbValidator('json', CreateNegativeKeywordRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/negative_keyword/:negative_keyword_id',
    tbValidator('param', Type.Object({ negative_keyword_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/negative_keyword/:negative_keyword_id',
    tbValidator('param', Type.Object({ negative_keyword_id: Type.String() })),
    tbValidator('json', UpdateNegativeKeywordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
