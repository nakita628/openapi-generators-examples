import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DiscordMessageRequestSchema } from '../components'

const t = initTRPC.create()

export const discordRouter = t.router({
  getDiscord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.String,
          message: Schema.optionalKey(Schema.String),
          base64_message: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDiscord: t.procedure
    .input(Schema.toStandardSchemaV1(DiscordMessageRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
