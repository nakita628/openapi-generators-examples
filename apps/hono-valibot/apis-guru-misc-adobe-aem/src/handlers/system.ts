import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const systemHandler = new Hono()
  .post(
    '/system/console/bundles/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator('query', v.object({ action: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/console/bundles/:name.json',
    sValidator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/console/configMgr', (c) => { throw new Error('Not implemented') })
  .post(
    '/system/console/configMgr/com.adobe.granite.auth.saml.SamlAuthenticationHandler',
    sValidator(
      'query',
      v.partial(
        v.object({
          post: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          apply: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          delete: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          action: v.string(),
          $location: v.string(),
          path: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'service.ranking': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          idpUrl: v.string(),
          idpCertAlias: v.string(),
          idpHttpRedirect: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          serviceProviderEntityId: v.string(),
          assertionConsumerServiceURL: v.string(),
          spPrivateKeyAlias: v.string(),
          keyStorePassword: v.string(),
          defaultRedirectUrl: v.string(),
          userIDAttribute: v.string(),
          useEncryption: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          createUser: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          addGroupMemberships: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          groupMembershipAttribute: v.string(),
          defaultGroups: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          nameIdFormat: v.string(),
          synchronizeAttributes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          handleLogout: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          logoutUrl: v.string(),
          clockTolerance: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          digestMethod: v.string(),
          signatureMethod: v.string(),
          userIntermediatePath: v.string(),
          propertylist: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/console/jmx/com.adobe.granite:type=Repository/op/:action',
    sValidator('param', v.object({ action: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/system/console/status-productinfo.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/system/health',
    sValidator(
      'query',
      v.partial(
        v.object({
          tags: v.string(),
          combineTagsOr: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
