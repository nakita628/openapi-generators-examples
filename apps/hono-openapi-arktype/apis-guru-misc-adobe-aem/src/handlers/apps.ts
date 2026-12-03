import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
      type({
        'keyStorePassword?': 'string',
        'keyStorePassword@TypeHint?': 'string',
        'service.ranking?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'service.ranking@TypeHint?': 'string',
        'idpHttpRedirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'idpHttpRedirect@TypeHint?': 'string',
        'createUser?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'createUser@TypeHint?': 'string',
        'defaultRedirectUrl?': 'string',
        'defaultRedirectUrl@TypeHint?': 'string',
        'userIDAttribute?': 'string',
        'userIDAttribute@TypeHint?': 'string',
        'defaultGroups?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'defaultGroups@TypeHint?': 'string',
        'idpCertAlias?': 'string',
        'idpCertAlias@TypeHint?': 'string',
        'addGroupMemberships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'addGroupMemberships@TypeHint?': 'string',
        'path?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'path@TypeHint?': 'string',
        'synchronizeAttributes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'synchronizeAttributes@TypeHint?': 'string',
        'clockTolerance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'clockTolerance@TypeHint?': 'string',
        'groupMembershipAttribute?': 'string',
        'groupMembershipAttribute@TypeHint?': 'string',
        'idpUrl?': 'string',
        'idpUrl@TypeHint?': 'string',
        'logoutUrl?': 'string',
        'logoutUrl@TypeHint?': 'string',
        'serviceProviderEntityId?': 'string',
        'serviceProviderEntityId@TypeHint?': 'string',
        'assertionConsumerServiceURL?': 'string',
        'assertionConsumerServiceURL@TypeHint?': 'string',
        'handleLogout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'handleLogout@TypeHint?': 'string',
        'spPrivateKeyAlias?': 'string',
        'spPrivateKeyAlias@TypeHint?': 'string',
        'useEncryption?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'useEncryption@TypeHint?': 'string',
        'nameIdFormat?': 'string',
        'nameIdFormat@TypeHint?': 'string',
        'digestMethod?': 'string',
        'digestMethod@TypeHint?': 'string',
        'signatureMethod?': 'string',
        'signatureMethod@TypeHint?': 'string',
        'userIntermediatePath?': 'string',
        'userIntermediatePath@TypeHint?': 'string',
      }),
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
      type({
        'pwdreset.authorizables?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'pwdreset.authorizables@TypeHint?': 'string',
      }),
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
      type({
        'bundles.ignored?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'bundles.ignored@TypeHint?': 'string',
      }),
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
      type({
        'org.apache.felix.https.nio?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'org.apache.felix.https.nio@TypeHint?': 'string',
        'org.apache.felix.https.keystore?': 'string',
        'org.apache.felix.https.keystore@TypeHint?': 'string',
        'org.apache.felix.https.keystore.password?': 'string',
        'org.apache.felix.https.keystore.password@TypeHint?': 'string',
        'org.apache.felix.https.keystore.key?': 'string',
        'org.apache.felix.https.keystore.key@TypeHint?': 'string',
        'org.apache.felix.https.keystore.key.password?': 'string',
        'org.apache.felix.https.keystore.key.password@TypeHint?': 'string',
        'org.apache.felix.https.truststore?': 'string',
        'org.apache.felix.https.truststore@TypeHint?': 'string',
        'org.apache.felix.https.truststore.password?': 'string',
        'org.apache.felix.https.truststore.password@TypeHint?': 'string',
        'org.apache.felix.https.clientcertificate?': 'string',
        'org.apache.felix.https.clientcertificate@TypeHint?': 'string',
        'org.apache.felix.https.enable?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'org.apache.felix.https.enable@TypeHint?': 'string',
        'org.osgi.service.http.port.secure?': 'string',
        'org.osgi.service.http.port.secure@TypeHint?': 'string',
      }),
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
      type({
        'proxy.host?': 'string',
        'proxy.host@TypeHint?': 'string',
        'proxy.port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'proxy.port@TypeHint?': 'string',
        'proxy.exceptions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'proxy.exceptions@TypeHint?': 'string',
        'proxy.enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'proxy.enabled@TypeHint?': 'string',
        'proxy.user?': 'string',
        'proxy.user@TypeHint?': 'string',
        'proxy.password?': 'string',
        'proxy.password@TypeHint?': 'string',
      }),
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
      type({
        'alias?': 'string',
        'alias@TypeHint?': 'string',
        'dav.create-absolute-uri?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'dav.create-absolute-uri@TypeHint?': 'string',
      }),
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
      type({
        'allow.empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allow.empty@TypeHint?': 'string',
        'allow.hosts?': 'string',
        'allow.hosts@TypeHint?': 'string',
        'allow.hosts.regexp?': 'string',
        'allow.hosts.regexp@TypeHint?': 'string',
        'filter.methods?': 'string',
        'filter.methods@TypeHint?': 'string',
      }),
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
      type({
        'json.maximumresults?': 'string',
        'json.maximumresults@TypeHint?': 'string',
        'enable.html?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enable.html@TypeHint?': 'string',
        'enable.txt?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enable.txt@TypeHint?': 'string',
        'enable.xml?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enable.xml@TypeHint?': 'string',
      }),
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
    validator('param', type({ configNodeName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
