import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DataBundleSchema,
  DataBundlesSchema,
  EmptySchema,
  ModelSchema,
  ModelsSchema,
  PostModelsSchema,
  TrainingSchema,
  TrainingsSchema,
} from '../components'

const t = initTRPC.create()

export const modelsRouter = t.router({
  getModels: t.procedure
    .input(type({ 'owner?': 'string', 'nextToken?': 'string', 'maxResults?': 'string' }))
    .output(ModelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModels: t.procedure
    .input(PostModelsSchema)
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModels: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelId: t.procedure
    .input(type({ modelId: 'string' }))
    .output(ModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModelId: t.procedure
    .input(type({ modelId: 'string' }))
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelId: t.procedure
    .input(type({ modelId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelId: t.procedure
    .input(
      type({
        modelId: 'string',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'fieldConfig?': type({
          '[string]': type(
            type({
              'description?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
              ).or('null'),
              'enum?': type(
                type(
                  type('string')
                    .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                    ),
                ).array(),
              )
                .and(type('1 <= unknown[] <= 500'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              'maxLength?': 'number.integer >= 1 & number.integer <= 512',
              type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
            }),
          ).or(
            type({
              fields: type({
                '[string]': type({
                  'description?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  ).or('null'),
                  'enum?': type(
                    type(
                      type('string')
                        .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                        ),
                    ).array(),
                  )
                    .and(type('1 <= unknown[] <= 500'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  'maxLength?': 'number.integer >= 1 & number.integer <= 512',
                  type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
                }),
              }),
              type: "'lines'",
            }),
          ),
        }),
        'height?': 'number.integer >= 97 & number.integer <= 1921',
        'metadata?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'postprocessConfig?': type(type({ strategy: "'BEST_FIRST'", '+': 'reject' })).or(
          type({
            parameters: type({
              'collapse?': 'boolean',
              n: 'number.integer >= 1 & number.integer <= 3',
            }),
            strategy: "'BEST_N_PAGES'",
            '+': 'reject',
          }),
        ),
        'preprocessConfig?': type({
          autoRotate: 'boolean',
          imageQuality: "'LOW' | 'HIGH'",
          maxPages: 'number.integer >= 1 & number.integer <= 3',
          '+': 'reject',
        }),
        'trainingId?': type(type('string').and(/^las:model-training:[a-f0-9]{32}$/)).or('null'),
        'width?': 'number.integer >= 97 & number.integer <= 1921',
      }),
    )
    .output(ModelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelIdDataBundles: t.procedure
    .input(
      type({
        modelId: 'string',
        'status?': 'string',
        'nextToken?': 'string',
        'maxResults?': 'string',
      }),
    )
    .output(DataBundlesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsModelIdDataBundles: t.procedure
    .input(
      type({
        modelId: 'string',
        'datasetIds?': type(type(type('string').and(/^las:dataset:[a-f0-9]{32}$/)).array()).and(
          type('unknown[] >= 1'),
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(DataBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdDataBundles: t.procedure
    .input(type({ modelId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(type({ dataBundleId: 'string', modelId: 'string' }))
    .output(DataBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(type({ dataBundleId: 'string', modelId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelIdDataBundlesDataBundleId: t.procedure
    .input(
      type({
        dataBundleId: 'string',
        modelId: 'string',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(DataBundleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getModelsModelIdTrainings: t.procedure
    .input(
      type({
        modelId: 'string',
        'status?': 'string',
        'nextToken?': 'string',
        'maxResults?': 'string',
      }),
    )
    .output(TrainingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postModelsModelIdTrainings: t.procedure
    .input(
      type({
        modelId: 'string',
        'dataBundleIds?': type(
          type(type('string').and(/^las:model-data-bundle:[a-f0-9]{32}$/)).array(),
        ).and(type('unknown[] >= 1')),
        'dataScientistAssistance?': 'boolean',
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'instanceType?': "'small-gpu' | 'medium-gpu' | 'large-gpu' | null",
        'metadata?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'warmStartConfig?': type({
          trainingId: type('string').and(/^las:model-training:[a-f0-9]{32}$/),
          '+': 'reject',
        }),
      }),
    )
    .output(TrainingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdTrainings: t.procedure
    .input(type({ modelId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsModelsModelIdTrainingsTrainingId: t.procedure
    .input(type({ modelId: 'string', trainingId: 'string', body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchModelsModelIdTrainingsTrainingId: t.procedure
    .input(
      type({
        modelId: 'string',
        trainingId: 'string',
        'deploymentEnvironmentId?': type(
          type('string').and(
            /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
          ),
        ).or('null'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'metadata?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'status?': "'cancelled'",
      }),
    )
    .output(TrainingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
