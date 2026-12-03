import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FaceRecognitionResponseSchema,
  FacesResponseSchema,
  GenericResponseSchema,
} from '../components'

const t = initTRPC.create()

export const facesRouter = t.router({
  getFaces: t.procedure.output(FacesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFacesReprocess: t.procedure
    .input(type('unknown'))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesTrainNameClassify: t.procedure
    .input(type({ name: 'string', body: 'unknown' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameCreate: t.procedure
    .input(type({ name: 'string' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameRegister: t.procedure
    .input(type({ name: 'string' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesRecognize: t.procedure.output(FaceRecognitionResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFacesNameReclassify: t.procedure
    .input(type({ name: 'string', body: 'unknown' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFacesNameDelete: t.procedure
    .input(
      type({
        name: 'string',
        ids: type('string[]').describe('List of image filenames to delete from the face folder'),
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFacesOldNameRename: t.procedure
    .input(type({ old_name: 'string', new_name: type('string').describe('New name for the face') }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
