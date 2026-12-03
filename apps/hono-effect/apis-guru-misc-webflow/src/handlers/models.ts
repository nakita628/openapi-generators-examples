import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  EmptySchema,
  PatchDataBundleIdSchema,
  PatchModelIdSchema,
  PatchTrainingIdSchema,
  PostDataBundlesSchema,
  PostModelsSchema,
  PostTrainingsSchema,
} from '../components'

export const modelsHandler = new Hono()
  .get(
    '/models',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostModelsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/models', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchModelIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/dataBundles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/dataBundles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostDataBundlesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataBundleId: Schema.String, modelId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataBundleId: Schema.String, modelId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/dataBundles/:dataBundleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dataBundleId: Schema.String, modelId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchDataBundleIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/models/:modelId/trainings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/models/:modelId/trainings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostTrainingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ modelId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/models/:modelId/trainings/:trainingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ modelId: Schema.String, trainingId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/models/:modelId/trainings/:trainingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ modelId: Schema.String, trainingId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchTrainingIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
