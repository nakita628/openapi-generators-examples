import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SalesTaxBaseSchema } from '../components'

export const salesTaxHandler = new Hono()
  .get(
    '/sales_tax',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ country_code: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ countryCode: Schema.String, jurisdictionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ countryCode: Schema.String, jurisdictionId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        SalesTaxBaseSchema.annotate({
          description: 'A container that describes the how the sales tax is calculated.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sales_tax/:countryCode/:jurisdictionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ countryCode: Schema.String, jurisdictionId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
