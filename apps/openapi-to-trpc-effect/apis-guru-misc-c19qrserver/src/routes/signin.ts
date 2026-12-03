import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SigninResponseSchema, SigninSchema, UserRecordSchema } from '../components'

const t = initTRPC.create()

export const signinRouter = t.router({
  postSignin: t.procedure
    .input(Schema.toStandardSchemaV1(SigninSchema))
    .output(Schema.toStandardSchemaV1(SigninResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigninSigninId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signinId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SigninSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigninSigninId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signinId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          dt: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The original scan time in number of seconds since 1/1/1970 (GMT)',
              jsonSchemaExamples: [1593409124.23],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: "The person's email",
              jsonSchemaExamples: ['jqp@example.com'],
            }),
          ),
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The record id',
              jsonSchemaExamples: [125],
            }),
          ),
          name: Schema.String.annotate({
            description: "The person's name",
            jsonSchemaExamples: ['John Q. Public'],
          }),
          phone: Schema.String.annotate({
            description: "The person's phone number",
            jsonSchemaExamples: ['(111)222-3333'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigninSigninId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signinId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
