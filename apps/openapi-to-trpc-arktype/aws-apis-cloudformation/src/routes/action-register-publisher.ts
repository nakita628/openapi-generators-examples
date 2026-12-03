import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionRegisterPublisherRouter = t.router({
  getActionRegisterPublisher: t.procedure
    .input(
      type({
        'AcceptTermsAndConditions?': 'boolean',
        'ConnectionArn?': type('string')
          .and(/arn:aws(-[\w]+)*:.+:.+:[0-9]{12}:.+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        Action: "'RegisterPublisher'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterPublisher: t.procedure
    .input(type({ Action: "'RegisterPublisher'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
