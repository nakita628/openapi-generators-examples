import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ShortenLinkRouter = t.router({
  postShortenLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.String.annotate({ description: 'String variable or text value' }),
        }).annotate({
          jsonSchemaExamples: [
            { source: 'http://www.somewebsite.com/path1/path2?query1=value&query2=value' },
          ],
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
