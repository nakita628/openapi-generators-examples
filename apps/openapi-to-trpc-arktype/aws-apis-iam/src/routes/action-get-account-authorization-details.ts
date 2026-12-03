import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EntityTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionGetAccountAuthorizationDetailsRouter = t.router({
  getActionGetAccountAuthorizationDetails: t.procedure
    .input(
      type({
        'Filter?': type(EntityTypeSchema).array(),
        'MaxItems?': 'number.integer >= 1 & number.integer <= 1000',
        'Marker?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
        Action: "'GetAccountAuthorizationDetails'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAccountAuthorizationDetails: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'Marker?': 'string',
        Action: "'GetAccountAuthorizationDetails'",
        Version: "'2010-05-08'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
