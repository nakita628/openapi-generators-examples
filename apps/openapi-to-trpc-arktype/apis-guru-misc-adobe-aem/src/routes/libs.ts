import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TruststoreInfoSchema } from '../components'

const t = initTRPC.create()

export const libsRouter = t.router({
  getLibsGraniteCoreContentLoginHtml: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibsGraniteSecurityPostAuthorizables: t.procedure
    .input(
      type({
        authorizableId: 'string',
        intermediatePath: 'string',
        'createUser?': 'string',
        'createGroup?': 'string',
        'rep:password?': 'string',
        'profile/givenName?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibsGraniteSecurityPostSslSetupHtml: t.procedure
    .input(
      type({
        keystorePassword: 'string',
        keystorePasswordConfirm: 'string',
        truststorePassword: 'string',
        truststorePasswordConfirm: 'string',
        httpsHostname: 'string',
        httpsPort: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLibsGraniteSecurityPostTruststore: t.procedure
    .input(
      type({
        ':operation?': 'string',
        'newPassword?': 'string',
        'rePassword?': 'string',
        'keyStoreType?': 'string',
        'removeAlias?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLibsGraniteSecurityTruststoreJson: t.procedure.output(TruststoreInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLibsReplicationTreeactivationHtml: t.procedure
    .input(
      type({
        ignoredeactivated: 'boolean',
        onlymodified: 'boolean',
        path: 'string',
        cmd: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
