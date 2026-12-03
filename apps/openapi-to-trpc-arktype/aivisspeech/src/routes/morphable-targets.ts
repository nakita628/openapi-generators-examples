import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MorphableTargetInfoSchema } from '../components'

const t = initTRPC.create()

export const morphableTargetsRouter = t.router({
  postMorphableTargets: t.procedure
    .input(
      type({
        'core_version?': type('string').describe(
          'AivisSpeech Engine ではサポートされていないパラメータです (常に無視されます) 。',
        ),
        body: 'number.integer[]',
      }),
    )
    .output(type(type({ '[string]': MorphableTargetInfoSchema })).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
