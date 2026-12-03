import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountSchema,
  PaginatedRepositoryPermissionsSchema,
  PaginatedWorkspaceMembershipsSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUser: t.procedure.output(Schema.toStandardSchemaV1(AccountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserEmailsEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserPermissionsRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedRepositoryPermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserPermissionsWorkspaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedWorkspaceMembershipsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
