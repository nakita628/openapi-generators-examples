import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const uploadsJsonRouter = t.router({
  postUploadsJson: t.procedure
    .output(
      type({
        id: 'number.integer',
        url: 'string',
        original_filename: 'string',
        filesize: 'number.integer',
        width: 'number.integer',
        height: 'number.integer',
        thumbnail_width: 'number.integer',
        thumbnail_height: 'number.integer',
        extension: 'string',
        short_url: 'string',
        short_path: 'string',
        retain_hours: 'string | null',
        human_filesize: 'string',
        'dominant_color?': 'string | null',
        'thumbnail?': type(
          type({
            'id?': 'number.integer',
            'upload_id?': 'number.integer',
            'url?': 'string',
            'extension?': 'string',
            'width?': 'number.integer',
            'height?': 'number.integer',
            'filesize?': 'number.integer',
            '+': 'reject',
          }),
        ).or('null'),
        'optimized_video?': type(
          type({
            'id?': 'number.integer',
            'upload_id?': 'number.integer',
            'url?': 'string',
            'extension?': 'string',
            'filesize?': 'number.integer',
            'sha1?': 'string',
            'original_filename?': 'string',
            '+': 'reject',
          }),
        ).or('null'),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
