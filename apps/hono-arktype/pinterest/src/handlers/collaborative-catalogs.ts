import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CollaborativeCatalogCreateSchema } from '../components'

export const collaborativeCatalogsHandler = new Hono().post(
  '/collaborative_catalogs',
  sValidator(
    'query',
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  ),
  sValidator('json', CollaborativeCatalogCreateSchema),
  (c) => { throw new Error('Not implemented') },
)
