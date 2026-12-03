import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApplicationSchema, KeySchema, TransactionIdSchema } from '../components'

const t = initTRPC.create()

export const githubRouter = t.router({
  getGithub: t.procedure.output(Schema.toStandardSchemaV1(TransactionIdSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubApplications: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          error: Schema.optionalKey(Schema.String),
          error_description: Schema.optionalKey(Schema.String),
          error_uri: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubEmails: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubKeys: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(KeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.optionalKey(Schema.String),
          redirectUrl: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGithubLink: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubLogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectUrl: Schema.optionalKey(Schema.String),
          fromAuthorize: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubRedeploy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getGithubSignup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          redirectUrl: Schema.optionalKey(Schema.String),
          fromAuthorize: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGithubSignup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transactionId: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          otherId: Schema.optionalKey(Schema.String),
          otherEmail: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          autoLink: Schema.optionalKey(Schema.String),
          terms: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGithubUsername: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
