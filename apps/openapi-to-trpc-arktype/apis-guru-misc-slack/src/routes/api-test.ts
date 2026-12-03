import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const apiTestRouter = t.router({
  getApiTest: t.procedure
    .input(type({ 'error?': 'string', 'foo?': 'string' }))
    .output(
      type({ ok: DefsOkTrueSchema })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) => ['ok'].includes(key) || type({}).allows(value),
          ),
        )
        .describe('Schema for successful response api.test method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
