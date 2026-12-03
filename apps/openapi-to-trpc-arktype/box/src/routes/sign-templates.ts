import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SignTemplateSchema, SignTemplatesSchema } from '../components'

const t = initTRPC.create()

export const signTemplatesRouter = t.router({
  getSignTemplates: t.procedure
    .input(
      type({
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(SignTemplatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSignTemplatesTemplateId: t.procedure
    .input(type({ template_id: 'string' }))
    .output(SignTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
