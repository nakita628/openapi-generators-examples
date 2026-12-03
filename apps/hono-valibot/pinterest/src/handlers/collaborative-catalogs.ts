import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CollaborativeCatalogCreateSchema } from '../components'

export const collaborativeCatalogsHandler = new Hono().post(
  '/collaborative_catalogs',
  sValidator(
    'query',
    v.partial(
      v.object({ ad_account_id: v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(18)) }),
    ),
  ),
  sValidator('json', CollaborativeCatalogCreateSchema),
  (c) => { throw new Error('Not implemented') },
)
