import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImageAnalysisSchema } from '../components'

const t = initTRPC.create()

export const analyzeRouter = t.router({
  postAnalyze: t.procedure
    .input(
      type({
        'visualFeatures?': type(
          "'ImageType' | 'Faces' | 'Adult' | 'Categories' | 'Color' | 'Tags' | 'Description' | 'Objects' | 'Brands'",
        ).array(),
        'details?': type("'Celebrities' | 'Landmarks'").array(),
        'language?': "'en' | 'es' | 'ja' | 'pt' | 'zh'",
        'descriptionExclude?': type("'Celebrities' | 'Landmarks'").array(),
        url: type('string').describe('Publicly reachable URL of an image.'),
      }),
    )
    .output(ImageAnalysisSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
