import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CollaborativeCatalogCreateSchema } from '../components'

export const collaborativeCatalogsHandler = new Hono().post(
  '/collaborative_catalogs',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        ad_account_id: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^\d+$/),
            Schema.makeFilter((input) => [...input].length <= 18, {
              expected: 'a string of at most 18 characters',
            }),
          ),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(CollaborativeCatalogCreateSchema)),
  (c) => { throw new Error('Not implemented') },
)
