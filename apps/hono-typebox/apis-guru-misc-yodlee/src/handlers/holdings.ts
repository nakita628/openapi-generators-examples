import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const holdingsHandler = new Hono()
  .get(
    '/holdings',
    tbValidator(
      'query',
      Type.Object({
        accountId: Type.Optional(Type.String()),
        'assetClassification.classificationType': Type.Optional(Type.String()),
        classificationValue: Type.Optional(Type.String()),
        include: Type.Optional(Type.String()),
        providerAccountId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/holdings/assetClassificationList', (c) => { throw new Error('Not implemented') })
  .get('/holdings/holdingTypeList', (c) => { throw new Error('Not implemented') })
  .get(
    '/holdings/securities',
    tbValidator('query', Type.Object({ holdingId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
