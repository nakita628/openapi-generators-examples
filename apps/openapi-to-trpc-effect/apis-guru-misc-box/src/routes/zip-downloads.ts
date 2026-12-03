import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ZipDownloadRequestSchema, ZipDownloadSchema, ZipDownloadStatusSchema } from '../components'

const t = initTRPC.create()

export const zipDownloadsRouter = t.router({
  postZipDownloads: t.procedure
    .input(Schema.toStandardSchemaV1(ZipDownloadRequestSchema))
    .output(Schema.toStandardSchemaV1(ZipDownloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZipDownloadsZipDownloadIdContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ zip_download_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getZipDownloadsZipDownloadIdStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ zip_download_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ZipDownloadStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
