import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ScrapeResponseSchema } from '../components'

const t = initTRPC.create()

export const parseRouter = t.router({
  postParse: t.procedure.output(ScrapeResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getParseFormats: t.procedure
    .output(
      type({
        'success?': 'boolean',
        'data?': type({
          'formats?': type(
            type({
              'format?': type('string').describe(
                'Short name of the format, the canonical extension without the dot.',
              ),
              'kind?': type("'document' | 'image'").describe(
                "Whether the format is parsed as a document or OCR'd as an image.",
              ),
              'extensions?': type('string[]').describe(
                'File extensions accepted for this format, canonical first.',
              ),
              'mimeTypes?': type('string[]').describe('MIME types accepted for this format.'),
              'available?': type('boolean').describe(
                'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
              ),
            }),
          ).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
