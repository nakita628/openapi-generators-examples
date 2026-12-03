import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const libsHandler = new Hono()
  .get('/libs/granite/core/content/login.html', (c) => { throw new Error('Not implemented') })
  .post(
    '/libs/granite/security/post/authorizables',
    sValidator(
      'query',
      type({
        authorizableId: 'string',
        intermediatePath: 'string',
        'createUser?': 'string',
        'createGroup?': 'string',
        'rep:password?': 'string',
        'profile/givenName?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/sslSetup.html',
    sValidator(
      'query',
      type({
        keystorePassword: 'string',
        keystorePasswordConfirm: 'string',
        truststorePassword: 'string',
        truststorePasswordConfirm: 'string',
        httpsHostname: 'string',
        httpsPort: 'string',
      }),
    ),
    sValidator('form', type({ 'certificateFile?': 'File', 'privatekeyFile?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/truststore',
    sValidator(
      'query',
      type({
        ':operation?': 'string',
        'newPassword?': 'string',
        'rePassword?': 'string',
        'keyStoreType?': 'string',
        'removeAlias?': 'string',
      }),
    ),
    sValidator('form', type({ 'certificate?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/libs/granite/security/truststore.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/libs/replication/treeactivation.html',
    sValidator(
      'query',
      type({
        ignoredeactivated: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        onlymodified: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        path: 'string',
        cmd: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
