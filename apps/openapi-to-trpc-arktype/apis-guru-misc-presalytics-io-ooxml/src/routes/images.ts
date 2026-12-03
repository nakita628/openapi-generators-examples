import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChildObjectsSchema,
  OoxmlDTOSchema,
  SharedPicturesDetailsSchema,
  SharedPicturesSchema,
} from '../components'

const t = initTRPC.create()

export const ImagesRouter = t.router({
  getImagesChildObjectsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type(ChildObjectsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesDetailsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(SharedPicturesDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putImagesGetImageId: t.procedure
    .input(type({ Id: type('string.uuid').describe('The Image Id') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string.uuid', 'updated?': 'boolean' }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putImagesOpenOfficeXmlId: t.procedure
    .input(type({ id: 'string', 'openOfficeXml?': 'string | null', 'type?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesSvgId: t.procedure
    .input(type({ id: 'string.uuid', 'use_cache?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getImagesId: t.procedure
    .input(type({ id: type('string.uuid').describe('An Id of the respository DTO elemennt') }))
    .output(SharedPicturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
