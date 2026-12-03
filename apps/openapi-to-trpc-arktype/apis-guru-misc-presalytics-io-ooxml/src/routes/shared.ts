import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SharedColorTransformationAttributesSchema,
  SharedColorTransformationsSchema,
  SharedColorTypesSchema,
  SharedDashTypesSchema,
  SharedEffectAttributesSchema,
  SharedEffectTypesSchema,
  SharedEffectsSchema,
  SharedFillMapSchema,
  SharedFillTypesSchema,
  SharedGradientFillsSchema,
  SharedGradientStopsSchema,
  SharedImageFillsSchema,
  SharedLineEndSizesSchema,
  SharedLineEndTypesSchema,
  SharedLinesSchema,
  SharedParagraphSchema,
  SharedSolidFillsSchema,
  SharedTextContainerSchema,
  SharedTextSchema,
} from '../components'

const t = initTRPC.create()

export const SharedRouter = t.router({
  getSharedColorTransformationAttributesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedColorTransformationAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedColorTransformationsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedColorTransformationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedColorTypes: t.procedure.output(type(SharedColorTypesSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedColorTypesTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SharedColorTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedColorTypesId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(SharedColorTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedDashTypes: t.procedure.output(type(SharedDashTypesSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedDashTypesTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SharedDashTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedDashTypesId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(SharedDashTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectAttributesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedEffectAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectTypes: t.procedure.output(type(SharedEffectTypesSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedEffectTypesTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SharedEffectTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectTypesId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(SharedEffectTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedEffectsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedEffectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedFillMapId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedFillMapSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedFillTypes: t.procedure.output(type(SharedFillTypesSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedFillTypesTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SharedFillTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedFillTypesId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(SharedFillTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedGradientFillsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedGradientFillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedGradientStopsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedGradientStopsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedImageFillsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedImageFillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndSizes: t.procedure.output(type(SharedLineEndSizesSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedLineEndSizesTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SharedLineEndSizesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndSizesId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(SharedLineEndSizesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndTypes: t.procedure.output(type(SharedLineEndTypesSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSharedLineEndTypesTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SharedLineEndTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLineEndTypesId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(SharedLineEndTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedLinesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedLinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedParagraphId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedParagraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedSolidFillsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedSolidFillsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedTextId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedTextSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSharedTextContainerId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedTextContainerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
