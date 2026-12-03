import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BundleInfoSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  postSystemConsoleBundlesName: t.procedure
    .input(type({ name: 'string', action: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleBundlesNameJson: t.procedure
    .input(type({ name: 'string' }))
    .output(BundleInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleConfigMgr: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandler: t.procedure
    .input(
      type({
        'post?': 'boolean',
        'apply?': 'boolean',
        'delete?': 'boolean',
        'action?': 'string',
        '$location?': 'string',
        'path?': 'string[]',
        'service.ranking?': 'number.integer',
        'idpUrl?': 'string',
        'idpCertAlias?': 'string',
        'idpHttpRedirect?': 'boolean',
        'serviceProviderEntityId?': 'string',
        'assertionConsumerServiceURL?': 'string',
        'spPrivateKeyAlias?': 'string',
        'keyStorePassword?': 'string',
        'defaultRedirectUrl?': 'string',
        'userIDAttribute?': 'string',
        'useEncryption?': 'boolean',
        'createUser?': 'boolean',
        'addGroupMemberships?': 'boolean',
        'groupMembershipAttribute?': 'string',
        'defaultGroups?': 'string[]',
        'nameIdFormat?': 'string',
        'synchronizeAttributes?': 'string[]',
        'handleLogout?': 'boolean',
        'logoutUrl?': 'string',
        'clockTolerance?': 'number.integer',
        'digestMethod?': 'string',
        'signatureMethod?': 'string',
        'userIntermediatePath?': 'string',
        'propertylist?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction: t.procedure
    .input(type({ action: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConsoleStatusProductinfoJson: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemHealth: t.procedure
    .input(type({ 'tags?': 'string', 'combineTagsOr?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
