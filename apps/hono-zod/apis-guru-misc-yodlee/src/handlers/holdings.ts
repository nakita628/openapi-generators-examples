import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const holdingsHandler = new Hono()
  .get(
    '/holdings',
    sValidator(
      'query',
      z.object({
        accountId: z.string().exactOptional(),
        'assetClassification.classificationType': z.string().exactOptional(),
        classificationValue: z.string().exactOptional(),
        include: z.string().exactOptional(),
        providerAccountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/holdings/assetClassificationList', (c) => { throw new Error('Not implemented') })
  .get('/holdings/holdingTypeList', (c) => { throw new Error('Not implemented') })
  .get(
    '/holdings/securities',
    sValidator('query', z.object({ holdingId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
