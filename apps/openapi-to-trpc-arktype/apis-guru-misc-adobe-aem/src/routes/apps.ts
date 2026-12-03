import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const appsRouter = t.router({
  postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig: t.procedure
    .input(
      type({
        'keyStorePassword?': 'string',
        'keyStorePassword@TypeHint?': 'string',
        'service.ranking?': 'number.integer',
        'service.ranking@TypeHint?': 'string',
        'idpHttpRedirect?': 'boolean',
        'idpHttpRedirect@TypeHint?': 'string',
        'createUser?': 'boolean',
        'createUser@TypeHint?': 'string',
        'defaultRedirectUrl?': 'string',
        'defaultRedirectUrl@TypeHint?': 'string',
        'userIDAttribute?': 'string',
        'userIDAttribute@TypeHint?': 'string',
        'defaultGroups?': 'string[]',
        'defaultGroups@TypeHint?': 'string',
        'idpCertAlias?': 'string',
        'idpCertAlias@TypeHint?': 'string',
        'addGroupMemberships?': 'boolean',
        'addGroupMemberships@TypeHint?': 'string',
        'path?': 'string[]',
        'path@TypeHint?': 'string',
        'synchronizeAttributes?': 'string[]',
        'synchronizeAttributes@TypeHint?': 'string',
        'clockTolerance?': 'number.integer',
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
        'handleLogout?': 'boolean',
        'handleLogout@TypeHint?': 'string',
        'spPrivateKeyAlias?': 'string',
        'spPrivateKeyAlias@TypeHint?': 'string',
        'useEncryption?': 'boolean',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigComShinesolutionsAemPasswordresetActivator: t.procedure
    .input(
      type({ 'pwdreset.authorizables?': 'string[]', 'pwdreset.authorizables@TypeHint?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheck: t.procedure
    .input(type({ 'bundles.ignored?': 'string[]', 'bundles.ignored@TypeHint?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheFelixHttp: t.procedure
    .input(
      type({
        'org.apache.felix.https.nio?': 'boolean',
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
        'org.apache.felix.https.enable?': 'boolean',
        'org.apache.felix.https.enable@TypeHint?': 'string',
        'org.osgi.service.http.port.secure?': 'string',
        'org.osgi.service.http.port.secure@TypeHint?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfig: t.procedure
    .input(
      type({
        'proxy.host?': 'string',
        'proxy.host@TypeHint?': 'string',
        'proxy.port?': 'number.integer',
        'proxy.port@TypeHint?': 'string',
        'proxy.exceptions?': 'string[]',
        'proxy.exceptions@TypeHint?': 'string',
        'proxy.enabled?': 'boolean',
        'proxy.enabled@TypeHint?': 'string',
        'proxy.user?': 'string',
        'proxy.user@TypeHint?': 'string',
        'proxy.password?': 'string',
        'proxy.password@TypeHint?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServlet: t.procedure
    .input(
      type({
        'alias?': 'string',
        'alias@TypeHint?': 'string',
        'dav.create-absolute-uri?': 'boolean',
        'dav.create-absolute-uri@TypeHint?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilter: t.procedure
    .input(
      type({
        'allow.empty?': 'boolean',
        'allow.empty@TypeHint?': 'string',
        'allow.hosts?': 'string',
        'allow.hosts@TypeHint?': 'string',
        'allow.hosts.regexp?': 'string',
        'allow.hosts.regexp@TypeHint?': 'string',
        'filter.methods?': 'string',
        'filter.methods@TypeHint?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServlet: t.procedure
    .input(
      type({
        'json.maximumresults?': 'string',
        'json.maximumresults@TypeHint?': 'string',
        'enable.html?': 'boolean',
        'enable.html@TypeHint?': 'string',
        'enable.txt?': 'boolean',
        'enable.txt@TypeHint?': 'string',
        'enable.xml?': 'boolean',
        'enable.xml@TypeHint?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigConfigNodeName: t.procedure
    .input(type({ configNodeName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
