import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const holdingsHandler = new Hono()
  .get(
    '/holdings',
    sValidator(
      'query',
      v.partial(
        v.object({
          accountId: v.string(),
          'assetClassification.classificationType': v.string(),
          classificationValue: v.string(),
          include: v.string(),
          providerAccountId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/holdings/assetClassificationList', (c) => { throw new Error('Not implemented') })
  .get('/holdings/holdingTypeList', (c) => { throw new Error('Not implemented') })
  .get(
    '/holdings/securities',
    sValidator('query', v.partial(v.object({ holdingId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
