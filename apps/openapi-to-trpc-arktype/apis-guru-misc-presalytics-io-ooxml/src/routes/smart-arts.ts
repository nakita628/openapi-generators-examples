import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SlideSmartArtsDetailsSchema,
  SlideSmartArtsSchema,
} from '../components'

const t = initTRPC.create()

export const SmartArtsRouter = t.router({
  getSmartArtsChildObjectsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(ChildObjectsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmartArtsDetailsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SlideSmartArtsDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmartArtsOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string.uuid', 'updated?': 'boolean' }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmartArtsOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string', 'openOfficeXml?': 'string | null', 'type?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmartArtsSvgId: t.procedure
    .input(type({ id: 'string.uuid', 'use_cache?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmartArtsId: t.procedure
    .input(type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }))
    .output(SlideSmartArtsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
