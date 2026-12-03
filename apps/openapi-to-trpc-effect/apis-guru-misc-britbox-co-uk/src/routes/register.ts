import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { AccessTokenSchema } from '../components'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ff: Schema.optionalKey(
            Schema.Array(Schema.Literals(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
          lang: Schema.optionalKey(Schema.String),
          email: Schema.String,
          firstName: Schema.optionalKey(Schema.String),
          languageCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The code of the preferred language for the primary profile.\nMust be a valid ISO language code e.g. "en-US" and must match the code of\none of the languages specified in the app config.\nSee https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes\n',
            }),
          ),
          lastName: Schema.optionalKey(Schema.String),
          marketing: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
            { description: 'Whether to receive marketing material or not. Default to true.' },
          ),
          password: Schema.String,
          pin: Schema.optionalKey(
            Schema.String.annotate({ description: 'The primary account pin.' }),
          ),
          segments: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The segments to apply to the primary profile.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AccessTokenSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
