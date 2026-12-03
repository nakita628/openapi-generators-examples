import { Elysia, t } from 'elysia'
import { AppsModel } from './model'

export const apps = new Elysia()
  .post(
    '/apps/system/config/com.adobe.granite.auth.saml.SamlAuthenticationHandler.config',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: AppsModel.postConfigAdobeGraniteSamlAuthenticationHandlerQuery,
      response: { default: t.Void() },
      detail: { tags: ['sling'], operationId: 'postConfigAdobeGraniteSamlAuthenticationHandler' },
    },
  )
  .post('/apps/system/config/com.shinesolutions.aem.passwordreset.Activator', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.postConfigAemPasswordResetQuery,
    response: { default: t.Void() },
    detail: { tags: ['custom'], operationId: 'postConfigAemPasswordReset' },
  })
  .post(
    '/apps/system/config/com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: AppsModel.postConfigAemHealthCheckServletQuery,
      response: { default: t.Void() },
      detail: { tags: ['custom'], operationId: 'postConfigAemHealthCheckServlet' },
    },
  )
  .post('/apps/system/config/org.apache.felix.http', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.postConfigApacheFelixJettyBasedHttpServiceQuery,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postConfigApacheFelixJettyBasedHttpService' },
  })
  .post('/apps/system/config/org.apache.http.proxyconfigurator.config', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.postConfigApacheHttpComponentsProxyConfigurationQuery,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postConfigApacheHttpComponentsProxyConfiguration' },
  })
  .post(
    '/apps/system/config/org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: AppsModel.postConfigApacheSlingDavExServletQuery,
      response: { default: t.Void() },
      detail: { tags: ['sling'], operationId: 'postConfigApacheSlingDavExServlet' },
    },
  )
  .post('/apps/system/config/org.apache.sling.security.impl.ReferrerFilter', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.postConfigApacheSlingReferrerFilterQuery,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postConfigApacheSlingReferrerFilter' },
  })
  .post('/apps/system/config/org.apache.sling.servlets.get.DefaultGetServlet', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.postConfigApacheSlingGetServletQuery,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postConfigApacheSlingGetServlet' },
  })
  .post('/apps/system/config/:configNodeName', ({ params }) => { throw new Error('Not implemented') }, {
    params: AppsModel.postConfigPropertyParams,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postConfigProperty' },
  })
