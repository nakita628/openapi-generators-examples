import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CollaborativeCatalogCreateSchema } from '../components'

export const collaborativeCatalogsHandler = new Hono().post(
  '/collaborative_catalogs',
  tbValidator(
    'query',
    Type.Object({
      ad_account_id: Type.Optional(Type.String({ pattern: '^\\d+$', maxLength: 18 })),
    }),
  ),
  tbValidator('json', CollaborativeCatalogCreateSchema),
  (c) => { throw new Error('Not implemented') },
)
