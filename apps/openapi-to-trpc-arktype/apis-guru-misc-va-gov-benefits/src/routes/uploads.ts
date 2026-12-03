import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocumentUploadPathSchema,
  DocumentUploadStatusGuidListSchema,
  DocumentUploadStatusReportSchema,
  DocumentUploadStatusSchema,
} from '../components'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  postUploads: t.procedure.output(type({ data: DocumentUploadPathSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUploadsReport: t.procedure
    .input(DocumentUploadStatusGuidListSchema)
    .output(type({ data: DocumentUploadStatusReportSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsValidateDocument: t.procedure
    .output(
      type({
        'data?': type({
          'attributes?': type({ 'status?': 'string' }),
          'type?': type('string').describe('schema type'),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ data: DocumentUploadStatusSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUploadsIdDownload: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
