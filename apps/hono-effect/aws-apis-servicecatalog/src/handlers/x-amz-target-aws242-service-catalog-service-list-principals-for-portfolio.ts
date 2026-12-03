import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ListPrincipalsForPortfolioInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListPrincipalsForPortfolioHandler =
  new Hono().post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PageSize: Schema.optionalKey(Schema.String),
          PageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal('AWS242ServiceCatalogService.ListPrincipalsForPortfolio'),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ListPrincipalsForPortfolioInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
