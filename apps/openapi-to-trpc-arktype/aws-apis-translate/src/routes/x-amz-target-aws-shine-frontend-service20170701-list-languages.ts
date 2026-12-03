import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DisplayLanguageCodeSchema, ListLanguagesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListLanguagesRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListLanguages: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'DisplayLanguageCode?': type(DisplayLanguageCodeSchema).and(
          type('unknown').describe(
            'The language code for the language to use to display the language names in the response. The language code is <code>en</code> by default. ',
          ),
        ),
      }),
    )
    .output(ListLanguagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
