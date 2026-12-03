import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const uploadsConvertConvertRouter = t.router({
  postUploadsConvertConvert: t.procedure
    .input(
      type(
        type({
          content: type('string').describe('Your file contents encoded in `base64`.'),
          convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
        }),
      ).or(
        type({
          convert: type('string').describe('Conversion type: `fax`, `mms`, `csv` or `post`'),
          file: type('string').describe('Your file.'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
