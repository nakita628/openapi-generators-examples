import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateUserResponseSchema, UserRecordSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  postUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
              jsonSchemaExamples: [true],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The email address of the user record you want to create',
              jsonSchemaExamples: ['user@example.com'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the user record you want to create',
              jsonSchemaExamples: ['Jane Doe'],
            }),
          ),
          read_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Not used in this version of the API. For future use.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateUserResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
