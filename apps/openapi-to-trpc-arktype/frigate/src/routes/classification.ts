import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GenerateObjectExamplesBodySchema,
  GenerateStateExamplesBodySchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const classificationRouter = t.router({
  getClassificationNameDataset: t.procedure
    .input(type({ name: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationAttributes: t.procedure
    .input(type({ 'object_type?': 'string', 'group_by_model?': 'boolean' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassificationNameTrain: t.procedure
    .input(type({ name: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameTrain: t.procedure
    .input(type({ name: 'string' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategoryDelete: t.procedure
    .input(type({ name: 'string', category: 'string', body: 'unknown' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategoryReclassify: t.procedure
    .input(type({ name: 'string', category: 'string', body: 'unknown' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassificationNameDatasetOldCategoryRename: t.procedure
    .input(type({ name: 'string', old_category: 'string', body: 'unknown' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategorize: t.procedure
    .input(type({ name: 'string', body: 'unknown' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameDatasetCategoryCreate: t.procedure
    .input(type({ name: 'string', category: 'string' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationNameTrainDelete: t.procedure
    .input(type({ name: 'string', body: 'unknown' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationGenerateExamplesState: t.procedure
    .input(GenerateStateExamplesBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassificationGenerateExamplesObject: t.procedure
    .input(GenerateObjectExamplesBodySchema)
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassificationName: t.procedure
    .input(type({ name: 'string' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
