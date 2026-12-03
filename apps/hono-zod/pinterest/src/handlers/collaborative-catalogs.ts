import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CollaborativeCatalogCreateSchema } from '../components'

export const collaborativeCatalogsHandler = new Hono().post(
  '/collaborative_catalogs',
  sValidator(
    'query',
    z.object({ ad_account_id: z.string().regex(/^\d+$/).max(18).exactOptional() }),
  ),
  sValidator('json', CollaborativeCatalogCreateSchema),
  (c) => { throw new Error('Not implemented') },
)
