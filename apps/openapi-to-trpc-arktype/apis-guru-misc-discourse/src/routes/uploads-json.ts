import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const uploadsJsonRouter = t.router({
  postUploadsJson: t.procedure
    .output(
      type({
        'dominant_color?': 'string | null',
        extension: 'string',
        filesize: 'number.integer',
        height: 'number.integer',
        human_filesize: 'string',
        id: 'number.integer',
        original_filename: 'string',
        retain_hours: 'string | null',
        short_path: 'string',
        short_url: 'string',
        thumbnail_height: 'number.integer',
        thumbnail_width: 'number.integer',
        url: 'string',
        width: 'number.integer',
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
