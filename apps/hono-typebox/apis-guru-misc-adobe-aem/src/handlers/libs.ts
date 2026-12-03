import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const libsHandler = new Hono()
  .get('/libs/granite/core/content/login.html', (c) => { throw new Error('Not implemented') })
  .post(
    '/libs/granite/security/post/authorizables',
    tbValidator(
      'query',
      Type.Object({
        authorizableId: Type.String(),
        intermediatePath: Type.String(),
        createUser: Type.Optional(Type.String()),
        createGroup: Type.Optional(Type.String()),
        'rep:password': Type.Optional(Type.String()),
        'profile/givenName': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/sslSetup.html',
    tbValidator(
      'query',
      Type.Object({
        keystorePassword: Type.String(),
        keystorePasswordConfirm: Type.String(),
        truststorePassword: Type.String(),
        truststorePasswordConfirm: Type.String(),
        httpsHostname: Type.String(),
        httpsPort: Type.String(),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        certificateFile: Type.Optional(Type.String()),
        privatekeyFile: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/truststore',
    tbValidator(
      'query',
      Type.Object({
        ':operation': Type.Optional(Type.String()),
        newPassword: Type.Optional(Type.String()),
        rePassword: Type.Optional(Type.String()),
        keyStoreType: Type.Optional(Type.String()),
        removeAlias: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('form', Type.Object({ certificate: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/libs/granite/security/truststore.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/libs/replication/treeactivation.html',
    tbValidator(
      'query',
      Type.Object({
        ignoredeactivated: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        onlymodified: Codec(
          Type.String({
            pattern:
              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
          }),
        )
          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
          .Encode((value) => (value ? 'true' : 'false')),
        path: Type.String(),
        cmd: Type.Optional(Type.String({ default: 'activate' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
