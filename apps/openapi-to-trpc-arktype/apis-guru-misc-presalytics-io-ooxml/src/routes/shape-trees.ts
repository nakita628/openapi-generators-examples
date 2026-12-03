import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SlideShapeTreesDetailsSchema,
  SlideShapeTreesSchema,
} from '../components'

const t = initTRPC.create()

export const ShapeTreesRouter = t.router({
  getShapeTreesChildObjectsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(ChildObjectsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShapeTreesDetailsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SlideShapeTreesDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShapeTreesOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string.uuid', 'updated?': 'boolean' }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShapeTreesOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string', 'openOfficeXml?': 'string | null', 'type?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShapeTreesSvgId: t.procedure
    .input(type({ id: 'string.uuid', 'use_cache?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShapeTreesId: t.procedure
    .input(type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }))
    .output(SlideShapeTreesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
