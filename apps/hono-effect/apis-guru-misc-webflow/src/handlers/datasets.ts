import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema, PatchDatasetIdSchema, PostDatasetsSchema } from '../components'

export const datasetsHandler = new Hono()
  .get(
    '/datasets',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/datasets',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostDatasetsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/datasets', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/datasets/:datasetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/datasets/:datasetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/datasets/:datasetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/datasets/:datasetId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ datasetId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchDatasetIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
