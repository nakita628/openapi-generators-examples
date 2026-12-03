import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionUpdateAccountPasswordPolicyRouter = t.router({
  getActionUpdateAccountPasswordPolicy: t.procedure
    .input(
      type({
        'MinimumPasswordLength?': 'number.integer >= 6 & number.integer <= 128',
        'RequireSymbols?': 'boolean',
        'RequireNumbers?': 'boolean',
        'RequireUppercaseCharacters?': 'boolean',
        'RequireLowercaseCharacters?': 'boolean',
        'AllowUsersToChangePassword?': 'boolean',
        'MaxPasswordAge?': 'number.integer >= 1 & number.integer <= 1095',
        'PasswordReusePrevention?': 'number.integer >= 1 & number.integer <= 24',
        'HardExpiry?': 'boolean',
        Action: "'UpdateAccountPasswordPolicy'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAccountPasswordPolicy: t.procedure
    .input(type({ Action: "'UpdateAccountPasswordPolicy'", Version: "'2010-05-08'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
