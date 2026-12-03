import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v3Router = t.router({
  postV3GenerateUploadUrl: t.procedure
    .input(
      type({
        sessionId: 'string',
        blockId: 'string',
        fileName: 'string',
        'fileType?': 'string',
        'fileSize?': 'number',
      }),
    )
    .output(
      type({
        presignedUrl: 'string',
        formData: type({ '[string]': 'string' }),
        'fileType?': 'string',
        'maxFileSize?': 'number',
        fileUrl: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
