import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CategoryRatedAreasSchema, MetaSchema, WarningSchema } from '../components'

const t = initTRPC.create()

export const locationRouter = t.router({
  getLocationAnalyticsCategoryRatedAreas: t.procedure
    .input(type({ latitude: 'number', longitude: 'number' }))
    .output(
      type({
        'data?': type(CategoryRatedAreasSchema).array(),
        'meta?': MetaSchema,
        'warnings?': type(WarningSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
