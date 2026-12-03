import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OptionConfigurationSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyOptionGroupRouter = t.router({
  getActionModifyOptionGroup: t.procedure
    .input(
      type({
        OptionGroupName: 'string',
        'OptionsToInclude?': type(type(OptionConfigurationSchema).and('unknown')).array(),
        'OptionsToRemove?': type(StringSchema).array(),
        'ApplyImmediately?': 'boolean',
        Action: "'ModifyOptionGroup'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyOptionGroup: t.procedure
    .input(type({ Action: "'ModifyOptionGroup'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
