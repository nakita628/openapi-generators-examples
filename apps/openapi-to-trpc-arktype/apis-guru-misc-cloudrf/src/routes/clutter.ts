import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FeatureSchema } from '../components'

const t = initTRPC.create()

export const clutterRouter = t.router({
  postClutterAdd: t.procedure
    .input(type({ 'features?': type(FeatureSchema).array(), 'name?': 'string', 'type?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
