import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const environmentalImpactHandler = new Hono()
  .post(
    '/environmental-impact/estimate',
    tbValidator(
      'json',
      Type.Object({ sku: Type.String(), metadata: Type.Optional(Type.Object({})) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environmental-impact/report',
    tbValidator(
      'query',
      Type.Object({ from: Type.Optional(Type.String()), to: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
