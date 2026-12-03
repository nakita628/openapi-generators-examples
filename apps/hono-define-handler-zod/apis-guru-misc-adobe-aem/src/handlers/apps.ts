import { Hono } from 'hono'
import {
  postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigHandler,
  postAppsSystemConfigComShinesolutionsAemPasswordresetActivatorHandler,
  postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckHandler,
  postAppsSystemConfigOrgApacheFelixHttpHandler,
  postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigHandler,
  postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletHandler,
  postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterHandler,
  postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletHandler,
  postAppsSystemConfigConfigNodeNameHandler,
} from '../routes'

export const appsHandler = new Hono()
  .post(
    '/apps/system/config/com.adobe.granite.auth.saml.SamlAuthenticationHandler.config',
    postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/system/config/com.shinesolutions.aem.passwordreset.Activator',
    postAppsSystemConfigComShinesolutionsAemPasswordresetActivatorHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/system/config/com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck',
    postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/system/config/org.apache.felix.http',
    postAppsSystemConfigOrgApacheFelixHttpHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/system/config/org.apache.http.proxyconfigurator.config',
    postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/system/config/org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet',
    postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/system/config/org.apache.sling.security.impl.ReferrerFilter',
    postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/system/config/org.apache.sling.servlets.get.DefaultGetServlet',
    postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/system/config/:configNodeName',
    postAppsSystemConfigConfigNodeNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
