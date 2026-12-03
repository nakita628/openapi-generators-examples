import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const appsHandler = new Hono()
  .post(
    '/apps/system/config/com.adobe.granite.auth.saml.SamlAuthenticationHandler.config',
    describeRoute({
      operationId: 'postConfigAdobeGraniteSamlAuthenticationHandler',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          keyStorePassword: v.string(),
          'keyStorePassword@TypeHint': v.string(),
          'service.ranking': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'service.ranking@TypeHint': v.string(),
          idpHttpRedirect: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'idpHttpRedirect@TypeHint': v.string(),
          createUser: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'createUser@TypeHint': v.string(),
          defaultRedirectUrl: v.string(),
          'defaultRedirectUrl@TypeHint': v.string(),
          userIDAttribute: v.string(),
          'userIDAttribute@TypeHint': v.string(),
          defaultGroups: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'defaultGroups@TypeHint': v.string(),
          idpCertAlias: v.string(),
          'idpCertAlias@TypeHint': v.string(),
          addGroupMemberships: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'addGroupMemberships@TypeHint': v.string(),
          path: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'path@TypeHint': v.string(),
          synchronizeAttributes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'synchronizeAttributes@TypeHint': v.string(),
          clockTolerance: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'clockTolerance@TypeHint': v.string(),
          groupMembershipAttribute: v.string(),
          'groupMembershipAttribute@TypeHint': v.string(),
          idpUrl: v.string(),
          'idpUrl@TypeHint': v.string(),
          logoutUrl: v.string(),
          'logoutUrl@TypeHint': v.string(),
          serviceProviderEntityId: v.string(),
          'serviceProviderEntityId@TypeHint': v.string(),
          assertionConsumerServiceURL: v.string(),
          'assertionConsumerServiceURL@TypeHint': v.string(),
          handleLogout: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'handleLogout@TypeHint': v.string(),
          spPrivateKeyAlias: v.string(),
          'spPrivateKeyAlias@TypeHint': v.string(),
          useEncryption: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'useEncryption@TypeHint': v.string(),
          nameIdFormat: v.string(),
          'nameIdFormat@TypeHint': v.string(),
          digestMethod: v.string(),
          'digestMethod@TypeHint': v.string(),
          signatureMethod: v.string(),
          'signatureMethod@TypeHint': v.string(),
          userIntermediatePath: v.string(),
          'userIntermediatePath@TypeHint': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/com.shinesolutions.aem.passwordreset.Activator',
    describeRoute({
      operationId: 'postConfigAemPasswordReset',
      responses: { default: { description: 'Default response' } },
      tags: ['custom'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'pwdreset.authorizables': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'pwdreset.authorizables@TypeHint': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck',
    describeRoute({
      operationId: 'postConfigAemHealthCheckServlet',
      responses: { default: { description: 'Default response' } },
      tags: ['custom'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'bundles.ignored': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'bundles.ignored@TypeHint': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/org.apache.felix.http',
    describeRoute({
      operationId: 'postConfigApacheFelixJettyBasedHttpService',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'org.apache.felix.https.nio': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'org.apache.felix.https.nio@TypeHint': v.string(),
          'org.apache.felix.https.keystore': v.string(),
          'org.apache.felix.https.keystore@TypeHint': v.string(),
          'org.apache.felix.https.keystore.password': v.string(),
          'org.apache.felix.https.keystore.password@TypeHint': v.string(),
          'org.apache.felix.https.keystore.key': v.string(),
          'org.apache.felix.https.keystore.key@TypeHint': v.string(),
          'org.apache.felix.https.keystore.key.password': v.string(),
          'org.apache.felix.https.keystore.key.password@TypeHint': v.string(),
          'org.apache.felix.https.truststore': v.string(),
          'org.apache.felix.https.truststore@TypeHint': v.string(),
          'org.apache.felix.https.truststore.password': v.string(),
          'org.apache.felix.https.truststore.password@TypeHint': v.string(),
          'org.apache.felix.https.clientcertificate': v.string(),
          'org.apache.felix.https.clientcertificate@TypeHint': v.string(),
          'org.apache.felix.https.enable': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'org.apache.felix.https.enable@TypeHint': v.string(),
          'org.osgi.service.http.port.secure': v.string(),
          'org.osgi.service.http.port.secure@TypeHint': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/org.apache.http.proxyconfigurator.config',
    describeRoute({
      operationId: 'postConfigApacheHttpComponentsProxyConfiguration',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'proxy.host': v.string(),
          'proxy.host@TypeHint': v.string(),
          'proxy.port': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'proxy.port@TypeHint': v.string(),
          'proxy.exceptions': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          'proxy.exceptions@TypeHint': v.string(),
          'proxy.enabled': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'proxy.enabled@TypeHint': v.string(),
          'proxy.user': v.string(),
          'proxy.user@TypeHint': v.string(),
          'proxy.password': v.string(),
          'proxy.password@TypeHint': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet',
    describeRoute({
      operationId: 'postConfigApacheSlingDavExServlet',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          alias: v.string(),
          'alias@TypeHint': v.string(),
          'dav.create-absolute-uri': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'dav.create-absolute-uri@TypeHint': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/org.apache.sling.security.impl.ReferrerFilter',
    describeRoute({
      operationId: 'postConfigApacheSlingReferrerFilter',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'allow.empty': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'allow.empty@TypeHint': v.string(),
          'allow.hosts': v.string(),
          'allow.hosts@TypeHint': v.string(),
          'allow.hosts.regexp': v.string(),
          'allow.hosts.regexp@TypeHint': v.string(),
          'filter.methods': v.string(),
          'filter.methods@TypeHint': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/org.apache.sling.servlets.get.DefaultGetServlet',
    describeRoute({
      operationId: 'postConfigApacheSlingGetServlet',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'json.maximumresults': v.string(),
          'json.maximumresults@TypeHint': v.string(),
          'enable.html': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'enable.html@TypeHint': v.string(),
          'enable.txt': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'enable.txt@TypeHint': v.string(),
          'enable.xml': v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'enable.xml@TypeHint': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/:configNodeName',
    describeRoute({
      operationId: 'postConfigProperty',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', v.object({ configNodeName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
