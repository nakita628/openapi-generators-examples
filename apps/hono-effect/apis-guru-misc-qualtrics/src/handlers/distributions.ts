import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateDistributionLinksSchema } from '../components'

export const distributionsHandler = new Hono()
  .get(
    '/distributions',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ surveyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/distributions',
    sValidator('json', Schema.toStandardSchemaV1(CreateDistributionLinksSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/distributions/:DistributionId/links',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ DistributionId: Schema.String })),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ surveyId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
