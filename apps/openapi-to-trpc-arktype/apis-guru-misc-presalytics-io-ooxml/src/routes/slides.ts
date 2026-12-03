import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SlideColorMapsSchema,
  SlideGraphicTypesSchema,
  SlideGraphicsSchema,
  SlideGroupElementTypesSchema,
  SlideGroupElementsSchema,
  SlideSlideMastersSchema,
  SlideSlidesDetailsSchema,
  SlideSlidesSchema,
} from '../components'

const t = initTRPC.create()

export const SlidesRouter = t.router({
  getSlidesChildObjectsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(ChildObjectsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesColorMapsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SlideColorMapsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesDetailsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SlideSlidesDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGraphicTypes: t.procedure.output(type(SlideGraphicTypesSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSlidesGraphicTypesTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SlideGraphicTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGraphicTypesId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(SlideGraphicTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGraphicsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SlideGraphicsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGroupElementTypes: t.procedure
    .output(type(SlideGroupElementTypesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGroupElementTypesTypeIdTypeId: t.procedure
    .input(type({ type_id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(SlideGroupElementTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGroupElementTypesId: t.procedure
    .input(type({ id: type('string.uuid').describe('') }))
    .output(SlideGroupElementTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesGroupElementsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SlideGroupElementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string.uuid', 'updated?': 'boolean' }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSlidesOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string', 'openOfficeXml?': 'string | null', 'type?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesSlideMastersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SlideSlideMastersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesSvgId: t.procedure
    .input(type({ id: 'string.uuid', 'use_cache?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSlidesId: t.procedure
    .input(type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }))
    .output(SlideSlidesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
