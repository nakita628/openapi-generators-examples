import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TruststoreInfoSchema } from '../components'

const t = initTRPC.create()

export const libsRouter = t.router({
  getLibsGraniteCoreContentLoginHtml: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibsGraniteSecurityPostAuthorizables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorizableId: Schema.String,
          intermediatePath: Schema.String,
          createUser: Schema.optionalKey(Schema.String),
          createGroup: Schema.optionalKey(Schema.String),
          'rep:password': Schema.optionalKey(Schema.String),
          'profile/givenName': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibsGraniteSecurityPostSslSetupHtml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keystorePassword: Schema.String,
          keystorePasswordConfirm: Schema.String,
          truststorePassword: Schema.String,
          truststorePasswordConfirm: Schema.String,
          httpsHostname: Schema.String,
          httpsPort: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibsGraniteSecurityPostTruststore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ':operation': Schema.optionalKey(Schema.String),
          newPassword: Schema.optionalKey(Schema.String),
          rePassword: Schema.optionalKey(Schema.String),
          keyStoreType: Schema.optionalKey(Schema.String),
          removeAlias: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibsGraniteSecurityTruststoreJson: t.procedure
    .output(Schema.toStandardSchemaV1(TruststoreInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibsReplicationTreeactivationHtml: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignoredeactivated: Schema.Boolean,
          onlymodified: Schema.Boolean,
          path: Schema.String,
          cmd: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('activate'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
