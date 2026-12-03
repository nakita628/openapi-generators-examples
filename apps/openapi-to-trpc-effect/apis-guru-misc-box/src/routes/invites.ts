import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InviteSchema } from '../components'

const t = initTRPC.create()

export const invitesRouter = t.router({
  postInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          actionable_by: Schema.StructWithRest(
            Schema.Struct({
              login: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The login of the invited user',
                  jsonSchemaExamples: ['john@example.com'],
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => ['id'].every((key) => key in input)))
            .annotate({ description: 'The user to invite' }),
          enterprise: Schema.Struct({
            id: Schema.String.annotate({
              description: 'The ID of the enterprise',
              jsonSchemaExamples: ['1232234'],
            }),
          }).annotate({ description: 'The enterprise to invite the user to' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InviteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInvitesInviteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invite_id: Schema.String,
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InviteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
