import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CongressionalRecordSchema } from '../components'

const t = initTRPC.create()

export const congressionalRecordRouter = t.router({
  getCongressionalRecord: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'y?': 'number.integer',
        'm?': 'number.integer',
        'd?': 'number.integer',
      }),
    )
    .output(CongressionalRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
