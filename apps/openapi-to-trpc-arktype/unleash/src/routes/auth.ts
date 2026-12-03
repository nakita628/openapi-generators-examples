import { initTRPC, TRPCError } from '@trpc/server'
import {
  ChangePasswordSchemaSchema,
  EmailSchemaSchema,
  LoginSchemaSchema,
  TokenUserSchemaSchema,
  UserSchemaSchema,
  ValidatePasswordSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthSimpleLogin: t.procedure
    .input(LoginSchemaSchema)
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthResetValidate: t.procedure.output(TokenUserSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthResetPassword: t.procedure.input(ChangePasswordSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthResetValidatePassword: t.procedure.input(ValidatePasswordSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthResetPasswordEmail: t.procedure.input(EmailSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
