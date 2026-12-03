import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({
        keyStorePassword: z.string().exactOptional(),
        'keyStorePassword@TypeHint': z.string().exactOptional(),
        'service.ranking': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'service.ranking@TypeHint': z.string().exactOptional(),
        idpHttpRedirect: z.stringbool().exactOptional(),
        'idpHttpRedirect@TypeHint': z.string().exactOptional(),
        createUser: z.stringbool().exactOptional(),
        'createUser@TypeHint': z.string().exactOptional(),
        defaultRedirectUrl: z.string().exactOptional(),
        'defaultRedirectUrl@TypeHint': z.string().exactOptional(),
        userIDAttribute: z.string().exactOptional(),
        'userIDAttribute@TypeHint': z.string().exactOptional(),
        defaultGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'defaultGroups@TypeHint': z.string().exactOptional(),
        idpCertAlias: z.string().exactOptional(),
        'idpCertAlias@TypeHint': z.string().exactOptional(),
        addGroupMemberships: z.stringbool().exactOptional(),
        'addGroupMemberships@TypeHint': z.string().exactOptional(),
        path: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'path@TypeHint': z.string().exactOptional(),
        synchronizeAttributes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'synchronizeAttributes@TypeHint': z.string().exactOptional(),
        clockTolerance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'clockTolerance@TypeHint': z.string().exactOptional(),
        groupMembershipAttribute: z.string().exactOptional(),
        'groupMembershipAttribute@TypeHint': z.string().exactOptional(),
        idpUrl: z.string().exactOptional(),
        'idpUrl@TypeHint': z.string().exactOptional(),
        logoutUrl: z.string().exactOptional(),
        'logoutUrl@TypeHint': z.string().exactOptional(),
        serviceProviderEntityId: z.string().exactOptional(),
        'serviceProviderEntityId@TypeHint': z.string().exactOptional(),
        assertionConsumerServiceURL: z.string().exactOptional(),
        'assertionConsumerServiceURL@TypeHint': z.string().exactOptional(),
        handleLogout: z.stringbool().exactOptional(),
        'handleLogout@TypeHint': z.string().exactOptional(),
        spPrivateKeyAlias: z.string().exactOptional(),
        'spPrivateKeyAlias@TypeHint': z.string().exactOptional(),
        useEncryption: z.stringbool().exactOptional(),
        'useEncryption@TypeHint': z.string().exactOptional(),
        nameIdFormat: z.string().exactOptional(),
        'nameIdFormat@TypeHint': z.string().exactOptional(),
        digestMethod: z.string().exactOptional(),
        'digestMethod@TypeHint': z.string().exactOptional(),
        signatureMethod: z.string().exactOptional(),
        'signatureMethod@TypeHint': z.string().exactOptional(),
        userIntermediatePath: z.string().exactOptional(),
        'userIntermediatePath@TypeHint': z.string().exactOptional(),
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
      z.object({
        'pwdreset.authorizables': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'pwdreset.authorizables@TypeHint': z.string().exactOptional(),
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
      z.object({
        'bundles.ignored': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'bundles.ignored@TypeHint': z.string().exactOptional(),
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
      z.object({
        'org.apache.felix.https.nio': z.stringbool().exactOptional(),
        'org.apache.felix.https.nio@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.keystore': z.string().exactOptional(),
        'org.apache.felix.https.keystore@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.keystore.password': z.string().exactOptional(),
        'org.apache.felix.https.keystore.password@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.keystore.key': z.string().exactOptional(),
        'org.apache.felix.https.keystore.key@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.keystore.key.password': z.string().exactOptional(),
        'org.apache.felix.https.keystore.key.password@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.truststore': z.string().exactOptional(),
        'org.apache.felix.https.truststore@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.truststore.password': z.string().exactOptional(),
        'org.apache.felix.https.truststore.password@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.clientcertificate': z.string().exactOptional(),
        'org.apache.felix.https.clientcertificate@TypeHint': z.string().exactOptional(),
        'org.apache.felix.https.enable': z.stringbool().exactOptional(),
        'org.apache.felix.https.enable@TypeHint': z.string().exactOptional(),
        'org.osgi.service.http.port.secure': z.string().exactOptional(),
        'org.osgi.service.http.port.secure@TypeHint': z.string().exactOptional(),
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
      z.object({
        'proxy.host': z.string().exactOptional(),
        'proxy.host@TypeHint': z.string().exactOptional(),
        'proxy.port': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'proxy.port@TypeHint': z.string().exactOptional(),
        'proxy.exceptions': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'proxy.exceptions@TypeHint': z.string().exactOptional(),
        'proxy.enabled': z.stringbool().exactOptional(),
        'proxy.enabled@TypeHint': z.string().exactOptional(),
        'proxy.user': z.string().exactOptional(),
        'proxy.user@TypeHint': z.string().exactOptional(),
        'proxy.password': z.string().exactOptional(),
        'proxy.password@TypeHint': z.string().exactOptional(),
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
      z.object({
        alias: z.string().exactOptional(),
        'alias@TypeHint': z.string().exactOptional(),
        'dav.create-absolute-uri': z.stringbool().exactOptional(),
        'dav.create-absolute-uri@TypeHint': z.string().exactOptional(),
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
      z.object({
        'allow.empty': z.stringbool().exactOptional(),
        'allow.empty@TypeHint': z.string().exactOptional(),
        'allow.hosts': z.string().exactOptional(),
        'allow.hosts@TypeHint': z.string().exactOptional(),
        'allow.hosts.regexp': z.string().exactOptional(),
        'allow.hosts.regexp@TypeHint': z.string().exactOptional(),
        'filter.methods': z.string().exactOptional(),
        'filter.methods@TypeHint': z.string().exactOptional(),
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
      z.object({
        'json.maximumresults': z.string().exactOptional(),
        'json.maximumresults@TypeHint': z.string().exactOptional(),
        'enable.html': z.stringbool().exactOptional(),
        'enable.html@TypeHint': z.string().exactOptional(),
        'enable.txt': z.stringbool().exactOptional(),
        'enable.txt@TypeHint': z.string().exactOptional(),
        'enable.xml': z.stringbool().exactOptional(),
        'enable.xml@TypeHint': z.string().exactOptional(),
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
    validator('param', z.object({ configNodeName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
