import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ForecastPerformanceRequestSchema, PortfolioRequestSchema } from '../components'

export const portfolioHandler = new Hono()
  .post(
    '/portfolio',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PortfolioRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/abc',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PortfolioRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/file-to-portfolio',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('form', Schema.toStandardSchemaV1(Schema.Struct({ File: Schema.instanceOf(File) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/forecast-performance-rewind',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ForecastPerformanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portfolio/xyz',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PortfolioRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
