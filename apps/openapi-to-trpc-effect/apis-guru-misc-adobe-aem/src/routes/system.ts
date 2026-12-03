import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BundleInfoSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  postSystemConsoleBundlesName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, action: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleBundlesNameJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .output(Schema.toStandardSchemaV1(BundleInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleConfigMgr: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandler: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          post: Schema.optionalKey(Schema.Boolean),
          apply: Schema.optionalKey(Schema.Boolean),
          delete: Schema.optionalKey(Schema.Boolean),
          action: Schema.optionalKey(Schema.String),
          $location: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.Array(Schema.String)),
          'service.ranking': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          idpUrl: Schema.optionalKey(Schema.String),
          idpCertAlias: Schema.optionalKey(Schema.String),
          idpHttpRedirect: Schema.optionalKey(Schema.Boolean),
          serviceProviderEntityId: Schema.optionalKey(Schema.String),
          assertionConsumerServiceURL: Schema.optionalKey(Schema.String),
          spPrivateKeyAlias: Schema.optionalKey(Schema.String),
          keyStorePassword: Schema.optionalKey(Schema.String),
          defaultRedirectUrl: Schema.optionalKey(Schema.String),
          userIDAttribute: Schema.optionalKey(Schema.String),
          useEncryption: Schema.optionalKey(Schema.Boolean),
          createUser: Schema.optionalKey(Schema.Boolean),
          addGroupMemberships: Schema.optionalKey(Schema.Boolean),
          groupMembershipAttribute: Schema.optionalKey(Schema.String),
          defaultGroups: Schema.optionalKey(Schema.Array(Schema.String)),
          nameIdFormat: Schema.optionalKey(Schema.String),
          synchronizeAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
          handleLogout: Schema.optionalKey(Schema.Boolean),
          logoutUrl: Schema.optionalKey(Schema.String),
          clockTolerance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          digestMethod: Schema.optionalKey(Schema.String),
          signatureMethod: Schema.optionalKey(Schema.String),
          userIntermediatePath: Schema.optionalKey(Schema.String),
          propertylist: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleStatusProductinfoJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemHealth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(Schema.String),
          combineTagsOr: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
