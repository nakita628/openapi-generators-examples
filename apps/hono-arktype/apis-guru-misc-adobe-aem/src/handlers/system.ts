import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const systemHandler = new Hono()
  .post(
    '/system/console/bundles/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('query', type({ action: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/console/bundles/:name.json',
    sValidator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/console/configMgr', (c) => { throw new Error('Not implemented') })
  .post(
    '/system/console/configMgr/com.adobe.granite.auth.saml.SamlAuthenticationHandler',
    sValidator(
      'query',
      type({
        'post?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'apply?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'action?': 'string',
        '$location?': 'string',
        'path?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'service.ranking?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'idpUrl?': 'string',
        'idpCertAlias?': 'string',
        'idpHttpRedirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'serviceProviderEntityId?': 'string',
        'assertionConsumerServiceURL?': 'string',
        'spPrivateKeyAlias?': 'string',
        'keyStorePassword?': 'string',
        'defaultRedirectUrl?': 'string',
        'userIDAttribute?': 'string',
        'useEncryption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createUser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addGroupMemberships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'groupMembershipAttribute?': 'string',
        'defaultGroups?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'nameIdFormat?': 'string',
        'synchronizeAttributes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'handleLogout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'logoutUrl?': 'string',
        'clockTolerance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'digestMethod?': 'string',
        'signatureMethod?': 'string',
        'userIntermediatePath?': 'string',
        'propertylist?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/console/jmx/com.adobe.granite:type=Repository/op/:action',
    sValidator('param', type({ action: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/console/status-productinfo.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/health',
    sValidator(
      'query',
      type({
        'tags?': 'string',
        'combineTagsOr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
