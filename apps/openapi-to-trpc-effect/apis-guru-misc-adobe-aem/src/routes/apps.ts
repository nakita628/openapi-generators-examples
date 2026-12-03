import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const appsRouter = t.router({
  postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyStorePassword: Schema.optionalKey(Schema.String),
          'keyStorePassword@TypeHint': Schema.optionalKey(Schema.String),
          'service.ranking': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'service.ranking@TypeHint': Schema.optionalKey(Schema.String),
          idpHttpRedirect: Schema.optionalKey(Schema.Boolean),
          'idpHttpRedirect@TypeHint': Schema.optionalKey(Schema.String),
          createUser: Schema.optionalKey(Schema.Boolean),
          'createUser@TypeHint': Schema.optionalKey(Schema.String),
          defaultRedirectUrl: Schema.optionalKey(Schema.String),
          'defaultRedirectUrl@TypeHint': Schema.optionalKey(Schema.String),
          userIDAttribute: Schema.optionalKey(Schema.String),
          'userIDAttribute@TypeHint': Schema.optionalKey(Schema.String),
          defaultGroups: Schema.optionalKey(Schema.Array(Schema.String)),
          'defaultGroups@TypeHint': Schema.optionalKey(Schema.String),
          idpCertAlias: Schema.optionalKey(Schema.String),
          'idpCertAlias@TypeHint': Schema.optionalKey(Schema.String),
          addGroupMemberships: Schema.optionalKey(Schema.Boolean),
          'addGroupMemberships@TypeHint': Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.Array(Schema.String)),
          'path@TypeHint': Schema.optionalKey(Schema.String),
          synchronizeAttributes: Schema.optionalKey(Schema.Array(Schema.String)),
          'synchronizeAttributes@TypeHint': Schema.optionalKey(Schema.String),
          clockTolerance: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'clockTolerance@TypeHint': Schema.optionalKey(Schema.String),
          groupMembershipAttribute: Schema.optionalKey(Schema.String),
          'groupMembershipAttribute@TypeHint': Schema.optionalKey(Schema.String),
          idpUrl: Schema.optionalKey(Schema.String),
          'idpUrl@TypeHint': Schema.optionalKey(Schema.String),
          logoutUrl: Schema.optionalKey(Schema.String),
          'logoutUrl@TypeHint': Schema.optionalKey(Schema.String),
          serviceProviderEntityId: Schema.optionalKey(Schema.String),
          'serviceProviderEntityId@TypeHint': Schema.optionalKey(Schema.String),
          assertionConsumerServiceURL: Schema.optionalKey(Schema.String),
          'assertionConsumerServiceURL@TypeHint': Schema.optionalKey(Schema.String),
          handleLogout: Schema.optionalKey(Schema.Boolean),
          'handleLogout@TypeHint': Schema.optionalKey(Schema.String),
          spPrivateKeyAlias: Schema.optionalKey(Schema.String),
          'spPrivateKeyAlias@TypeHint': Schema.optionalKey(Schema.String),
          useEncryption: Schema.optionalKey(Schema.Boolean),
          'useEncryption@TypeHint': Schema.optionalKey(Schema.String),
          nameIdFormat: Schema.optionalKey(Schema.String),
          'nameIdFormat@TypeHint': Schema.optionalKey(Schema.String),
          digestMethod: Schema.optionalKey(Schema.String),
          'digestMethod@TypeHint': Schema.optionalKey(Schema.String),
          signatureMethod: Schema.optionalKey(Schema.String),
          'signatureMethod@TypeHint': Schema.optionalKey(Schema.String),
          userIntermediatePath: Schema.optionalKey(Schema.String),
          'userIntermediatePath@TypeHint': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigComShinesolutionsAemPasswordresetActivator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'pwdreset.authorizables': Schema.optionalKey(Schema.Array(Schema.String)),
          'pwdreset.authorizables@TypeHint': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bundles.ignored': Schema.optionalKey(Schema.Array(Schema.String)),
          'bundles.ignored@TypeHint': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheFelixHttp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org.apache.felix.https.nio': Schema.optionalKey(Schema.Boolean),
          'org.apache.felix.https.nio@TypeHint': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.keystore': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.keystore@TypeHint': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.keystore.password': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.keystore.password@TypeHint': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.keystore.key': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.keystore.key@TypeHint': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.keystore.key.password': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.keystore.key.password@TypeHint': Schema.optionalKey(
            Schema.String,
          ),
          'org.apache.felix.https.truststore': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.truststore@TypeHint': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.truststore.password': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.truststore.password@TypeHint': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.clientcertificate': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.clientcertificate@TypeHint': Schema.optionalKey(Schema.String),
          'org.apache.felix.https.enable': Schema.optionalKey(Schema.Boolean),
          'org.apache.felix.https.enable@TypeHint': Schema.optionalKey(Schema.String),
          'org.osgi.service.http.port.secure': Schema.optionalKey(Schema.String),
          'org.osgi.service.http.port.secure@TypeHint': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'proxy.host': Schema.optionalKey(Schema.String),
          'proxy.host@TypeHint': Schema.optionalKey(Schema.String),
          'proxy.port': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          'proxy.port@TypeHint': Schema.optionalKey(Schema.String),
          'proxy.exceptions': Schema.optionalKey(Schema.Array(Schema.String)),
          'proxy.exceptions@TypeHint': Schema.optionalKey(Schema.String),
          'proxy.enabled': Schema.optionalKey(Schema.Boolean),
          'proxy.enabled@TypeHint': Schema.optionalKey(Schema.String),
          'proxy.user': Schema.optionalKey(Schema.String),
          'proxy.user@TypeHint': Schema.optionalKey(Schema.String),
          'proxy.password': Schema.optionalKey(Schema.String),
          'proxy.password@TypeHint': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServlet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alias: Schema.optionalKey(Schema.String),
          'alias@TypeHint': Schema.optionalKey(Schema.String),
          'dav.create-absolute-uri': Schema.optionalKey(Schema.Boolean),
          'dav.create-absolute-uri@TypeHint': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'allow.empty': Schema.optionalKey(Schema.Boolean),
          'allow.empty@TypeHint': Schema.optionalKey(Schema.String),
          'allow.hosts': Schema.optionalKey(Schema.String),
          'allow.hosts@TypeHint': Schema.optionalKey(Schema.String),
          'allow.hosts.regexp': Schema.optionalKey(Schema.String),
          'allow.hosts.regexp@TypeHint': Schema.optionalKey(Schema.String),
          'filter.methods': Schema.optionalKey(Schema.String),
          'filter.methods@TypeHint': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServlet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'json.maximumresults': Schema.optionalKey(Schema.String),
          'json.maximumresults@TypeHint': Schema.optionalKey(Schema.String),
          'enable.html': Schema.optionalKey(Schema.Boolean),
          'enable.html@TypeHint': Schema.optionalKey(Schema.String),
          'enable.txt': Schema.optionalKey(Schema.Boolean),
          'enable.txt@TypeHint': Schema.optionalKey(Schema.String),
          'enable.xml': Schema.optionalKey(Schema.Boolean),
          'enable.xml@TypeHint': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsSystemConfigConfigNodeName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ configNodeName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
