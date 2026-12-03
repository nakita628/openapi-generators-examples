import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApplicationSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invitationKey: Schema.optionalKey(Schema.String),
          addonBetaInvitationKey: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          pass: Schema.optionalKey(Schema.String),
          url_next: Schema.optionalKey(Schema.String),
          terms: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          password: Schema.String,
          phone: Schema.optionalKey(Schema.String),
          zipcode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdApplications: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdGitInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
