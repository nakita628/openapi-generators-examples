import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const libsHandler = new Hono()
  .get('/libs/granite/core/content/login.html', (c) => { throw new Error('Not implemented') })
  .post(
    '/libs/granite/security/post/authorizables',
    sValidator(
      'query',
      z.object({
        authorizableId: z.string(),
        intermediatePath: z.string(),
        createUser: z.string().exactOptional(),
        createGroup: z.string().exactOptional(),
        'rep:password': z.string().exactOptional(),
        'profile/givenName': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/sslSetup.html',
    sValidator(
      'query',
      z.object({
        keystorePassword: z.string(),
        keystorePasswordConfirm: z.string(),
        truststorePassword: z.string(),
        truststorePasswordConfirm: z.string(),
        httpsHostname: z.string(),
        httpsPort: z.string(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        certificateFile: z.file().exactOptional(),
        privatekeyFile: z.file().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/truststore',
    sValidator(
      'query',
      z.object({
        ':operation': z.string().exactOptional(),
        newPassword: z.string().exactOptional(),
        rePassword: z.string().exactOptional(),
        keyStoreType: z.string().exactOptional(),
        removeAlias: z.string().exactOptional(),
      }),
    ),
    sValidator('form', z.object({ certificate: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/libs/granite/security/truststore.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/libs/replication/treeactivation.html',
    sValidator(
      'query',
      z.object({
        ignoredeactivated: z.stringbool(),
        onlymodified: z.stringbool(),
        path: z.string(),
        cmd: z.string().default('activate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
