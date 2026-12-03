import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListLanguageModelsResponseSchema, ModelNameSchema, ModelStatusSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTranscribeListLanguageModelsRouter = t.router({
  postXAmzTargetTranscribeListLanguageModels: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        'StatusEquals?': type(ModelStatusSchema).and(
          type('unknown').describe(
            "Returns only custom language models with the specified status. Language models are ordered by creation date, with the newest model first. If you don't include <code>StatusEquals</code>, all custom language models are returned.",
          ),
        ),
        'NameContains?': type(ModelNameSchema).and(
          type('unknown').describe(
            'Returns only the custom language models that contain the specified string. The search is not case sensitive.',
          ),
        ),
      }),
    )
    .output(ListLanguageModelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
