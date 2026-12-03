import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ZipDownloadRequestSchema, ZipDownloadSchema, ZipDownloadStatusSchema } from '../components'

const t = initTRPC.create()

export const zipDownloadsRouter = t.router({
  postZipDownloads: t.procedure
    .input(ZipDownloadRequestSchema)
    .output(ZipDownloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZipDownloadsZipDownloadIdContent: t.procedure
    .input(type({ zip_download_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZipDownloadsZipDownloadIdStatus: t.procedure
    .input(type({ zip_download_id: 'string' }))
    .output(ZipDownloadStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
