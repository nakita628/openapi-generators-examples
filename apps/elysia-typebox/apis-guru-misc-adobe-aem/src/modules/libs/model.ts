import { t, type UnwrapSchema } from 'elysia'

export const LibsModel = {
  postAuthorizablesQuery: t.Object({
    authorizableId: t.String(),
    intermediatePath: t.String(),
    createUser: t.Optional(t.String()),
    createGroup: t.Optional(t.String()),
    'rep:password': t.Optional(t.String()),
    'profile/givenName': t.Optional(t.String()),
  }),
  sslSetupQuery: t.Object({
    keystorePassword: t.String(),
    keystorePasswordConfirm: t.String(),
    truststorePassword: t.String(),
    truststorePasswordConfirm: t.String(),
    httpsHostname: t.String(),
    httpsPort: t.String(),
  }),
  sslSetupBody: t.Form({
    certificateFile: t.Optional(t.File()),
    privatekeyFile: t.Optional(t.File()),
  }),
  postTruststoreQuery: t.Object({
    ':operation': t.Optional(t.String()),
    newPassword: t.Optional(t.String()),
    rePassword: t.Optional(t.String()),
    keyStoreType: t.Optional(t.String()),
    removeAlias: t.Optional(t.String()),
  }),
  postTruststoreBody: t.Form({ certificate: t.Optional(t.File()) }),
  getTruststoreInfoResponsedefault: t.String(),
  postTreeActivationQuery: t.Object({
    ignoredeactivated: t.Boolean(),
    onlymodified: t.Boolean(),
    path: t.String(),
    cmd: t.String({ default: 'activate' }),
  }),
} as const

export type LibsModel = { [k in keyof typeof LibsModel]: UnwrapSchema<(typeof LibsModel)[k]> }
