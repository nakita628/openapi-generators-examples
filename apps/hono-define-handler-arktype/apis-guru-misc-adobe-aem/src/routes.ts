import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BundleDataPropSchema = type({
  'key?': type('string').describe('Bundle data key'),
  'value?': type('string').describe('Bundle data value'),
})

export type BundleDataProp = typeof BundleDataPropSchema.infer

export const BundleDataSchema = type({
  'category?': type('string').describe('Bundle category'),
  'fragment?': type('boolean').describe('Is bundle a fragment'),
  'id?': type('number.integer').describe('Bundle ID'),
  'name?': type('string').describe('Bundle name'),
  'props?': type(BundleDataPropSchema).array(),
  'state?': type('string').describe('Bundle state value'),
  'stateRaw?': type('number.integer').describe('Numeric raw bundle state value'),
  'symbolicName?': type('string').describe('Bundle symbolic name'),
  'version?': type('string').describe('Bundle version'),
})

export type BundleData = typeof BundleDataSchema.infer

export const BundleInfoSchema = type({
  'data?': type(BundleDataSchema).array(),
  's?': 'number.integer[]',
  'status?': type('string').describe('Status description of all bundles'),
})

export type BundleInfo = typeof BundleInfoSchema.infer

export const InstallStatusSchema = type({
  'status?': type({ 'finished?': 'boolean', 'itemCount?': 'number.integer' }),
})

export type InstallStatus = typeof InstallStatusSchema.infer

export const KeystoreChainItemsSchema = type({
  'issuer?': type('string').describe('e.g. "CN=Admin"'),
  'notAfter?': type('string').describe('e.g. "Sun Jun 30 23:59:50 AEST 2019"'),
  'notBefore?': type('string').describe('e.g. "Sun Jul 01 12:00:00 AEST 2018"'),
  'serialNumber?': type('number.integer').describe('18165099476682912368'),
  'subject?': type('string').describe('e.g. "CN=localhost"'),
})

export type KeystoreChainItems = typeof KeystoreChainItemsSchema.infer

export const KeystoreItemsSchema = type({
  'algorithm?': type('string').describe('e.g. "RSA"'),
  'alias?': type('string').describe('Keystore alias name'),
  'chain?': type(KeystoreChainItemsSchema).array(),
  'entryType?': type('string').describe('e.g. "privateKey"'),
  'format?': type('string').describe('e.g. "PKCS#8"'),
})

export type KeystoreItems = typeof KeystoreItemsSchema.infer

export const KeystoreInfoSchema = type({
  'aliases?': type(KeystoreItemsSchema).array(),
  'exists?': type('boolean').describe("False if truststore don't exist"),
})

export type KeystoreInfo = typeof KeystoreInfoSchema.infer

export const SamlConfigurationPropertyItemsBooleanSchema = type({
  'description?': type('string').describe('Property description'),
  'is_set?': type('boolean').describe('True if property is set'),
  'name?': type('string').describe('property name'),
  'optional?': type('boolean').describe('True if optional'),
  'type?': type('number.integer').describe(
    'Property type, 1=String, 3=long, 11=boolean, 12=Password',
  ),
  'value?': type('boolean').describe('Property value'),
})

export type SamlConfigurationPropertyItemsBoolean =
  typeof SamlConfigurationPropertyItemsBooleanSchema.infer

export const SamlConfigurationPropertyItemsStringSchema = type({
  'description?': type('string').describe('Property description'),
  'is_set?': type('boolean').describe('True if property is set'),
  'name?': type('string').describe('property name'),
  'optional?': type('boolean').describe('True if optional'),
  'type?': type('number.integer').describe(
    'Property type, 1=String, 3=long, 11=boolean, 12=Password',
  ),
  'value?': type('string').describe('Property value'),
})

export type SamlConfigurationPropertyItemsString =
  typeof SamlConfigurationPropertyItemsStringSchema.infer

export const SamlConfigurationPropertyItemsLongSchema = type({
  'description?': type('string').describe('Property description'),
  'is_set?': type('boolean').describe('True if property is set'),
  'name?': type('string').describe('property name'),
  'optional?': type('boolean').describe('True if optional'),
  'type?': type('number.integer').describe(
    'Property type, 1=String, 3=long, 11=boolean, 12=Password',
  ),
  'value?': type('number.integer').describe('Property value'),
})

export type SamlConfigurationPropertyItemsLong =
  typeof SamlConfigurationPropertyItemsLongSchema.infer

export const SamlConfigurationPropertyItemsArraySchema = type({
  'description?': type('string').describe('Property description'),
  'is_set?': type('boolean').describe('True if property is set'),
  'name?': type('string').describe('property name'),
  'optional?': type('boolean').describe('True if optional'),
  'type?': type('number.integer').describe(
    'Property type, 1=String, 3=long, 11=boolean, 12=Password',
  ),
  'values?': type('string[]').describe('Property value'),
})

export type SamlConfigurationPropertyItemsArray =
  typeof SamlConfigurationPropertyItemsArraySchema.infer

export const SamlConfigurationPropertiesSchema = type({
  'addGroupMemberships?': SamlConfigurationPropertyItemsBooleanSchema.describe(
    'Whether or not a user should be automatically added to CRX groups after successful authentication.',
  ),
  'assertionConsumerServiceURL?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The (optional) AssertionConsumerServiceURL attribute of an Authn request specifies the location to which a  message MUST be sent to the requester.',
  ),
  'clockTolerance?': SamlConfigurationPropertyItemsLongSchema.describe(
    'Time tolerance in seconds to compensate clock skew between IDP and SP when validating Assertions.',
  ),
  'createUser?': SamlConfigurationPropertyItemsBooleanSchema.describe(
    'Whether or not to autocreate nonexisting users in the repository.',
  ),
  'defaultGroups?': SamlConfigurationPropertyItemsArraySchema.describe(
    'A list of default CRX groups users are added to after successful authentication.',
  ),
  'defaultRedirectUrl?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The default location to redirect to after successful authentication.',
  ),
  'digestMethod?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The digest algorithm to use when signing a SAML message.',
  ),
  'groupMembershipAttribute?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The name of the attribute containing a list of CRX groups this user should be added to.',
  ),
  'handleLogout?': SamlConfigurationPropertyItemsBooleanSchema.describe(
    'Whether or not logout (dropCredentials) requests will be processed by this handler.',
  ),
  'idpCertAlias?': SamlConfigurationPropertyItemsStringSchema.describe(
    "The alias of the IdP's certificate in the global truststore. If this property is empty the authentication handler is disabled.",
  ),
  'idpHttpRedirect?': SamlConfigurationPropertyItemsBooleanSchema.describe(
    'Use an HTTP Redirect to the IDP URL instead of sending an AuthnRequest-message to request credentials. Use this for IDP initiated authentication.',
  ),
  'idpUrl?': SamlConfigurationPropertyItemsStringSchema.describe(
    'URL of the IDP where the SAML Authentication Request should be sent to. If this property is empty the authentication handler is disabled. (idpUrl)',
  ),
  'keyStorePassword?': SamlConfigurationPropertyItemsStringSchema.describe(
    "The password of the key-store of the 'authentication-service' system user.",
  ),
  'logoutUrl?': SamlConfigurationPropertyItemsStringSchema.describe(
    "URL of the IDP where the SAML Logout Request should be sent to. If this property is empty the authentication handler won't handle logouts.",
  ),
  'nameIdFormat?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The value of the NameIDPolicy format parameter to send in the AuthnRequest message.',
  ),
  'path?': SamlConfigurationPropertyItemsArraySchema.describe(
    'Repository path for which this authentication handler should be used by Sling. If this is empty, the authentication handler will be disabled.',
  ),
  'service.ranking?': SamlConfigurationPropertyItemsLongSchema.describe(
    'OSGi Framework Service Ranking value to indicate the order in which to call this service. This is an int value where higher values designate higher precedence. Default value is 0.',
  ),
  'serviceProviderEntityId?': SamlConfigurationPropertyItemsStringSchema.describe(
    'ID which uniquely identifies this service provider with the identity provider. If this property is empty the authentication handler is disabled.',
  ),
  'signatureMethod?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The signature algorithm to use when signing a SAML message.',
  ),
  'spPrivateKeyAlias?': SamlConfigurationPropertyItemsStringSchema.describe(
    "The alias of the SP's private key in the key-store of the 'authentication-service' system user. If this property is empty the handler will not be able to sign or decrypt messages.",
  ),
  'synchronizeAttributes?': SamlConfigurationPropertyItemsArraySchema.describe(
    'A list of attribute mappings (in the format \\attributename=path/relative/to/user/node\\) which should be stored in the repository on user-synchronization.',
  ),
  'useEncryption?': SamlConfigurationPropertyItemsBooleanSchema.describe(
    "Whether or not this authentication handler expects encrypted SAML assertions. If this is enabled the SP's private key must be provided in the key-store of the 'authentication-service' system user (see SP Private Key Alias above).",
  ),
  'userIDAttribute?': SamlConfigurationPropertyItemsStringSchema.describe(
    'The name of the attribute containing the user ID used to authenticate and create the user in the CRX repository. Leave empty to use the Subject:NameId.',
  ),
  'userIntermediatePath?': SamlConfigurationPropertyItemsStringSchema.describe(
    'User intermediate path to store created users.',
  ),
})

export type SamlConfigurationProperties = typeof SamlConfigurationPropertiesSchema.infer

export const SamlConfigurationInfoSchema = type({
  'bundle_location?': type('string').describe('needed for configuration binding'),
  'description?': type('string').describe('Title'),
  'pid?': type('string').describe('Persistent Identity (PID)'),
  'properties?': SamlConfigurationPropertiesSchema,
  'service_location?': type('string').describe('needed for configuraiton binding'),
  'title?': type('string').describe('Title'),
})

export type SamlConfigurationInfo = typeof SamlConfigurationInfoSchema.infer

export const TruststoreItemsSchema = type({
  'alias?': type('string').describe('Truststore alias name'),
  'entryType?': 'string',
  'issuer?': type('string').describe('e.g. "CN=Admin"'),
  'notAfter?': type('string').describe('e.g. "Sun Jun 30 23:59:50 AEST 2019"'),
  'notBefore?': type('string').describe('e.g. "Sun Jul 01 12:00:00 AEST 2018"'),
  'serialNumber?': type('number.integer').describe('18165099476682912368'),
  'subject?': type('string').describe('e.g. "CN=localhost"'),
})

export type TruststoreItems = typeof TruststoreItemsSchema.infer

export const TruststoreInfoSchema = type({
  'aliases?': type(TruststoreItemsSchema).array(),
  'exists?': type('boolean').describe("False if truststore don't exist"),
})

export type TruststoreInfo = typeof TruststoreInfoSchema.infer

export const AemAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const postCqactionsHtmlHandler = defineHandler({
  query: { '~standard': type({ authorizableId: 'string', changelog: 'string' })['~standard'] },
})

export const postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigHandler =
  defineHandler({
    query: {
      '~standard': type({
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
      })['~standard'],
    },
  })

export const postAppsSystemConfigComShinesolutionsAemPasswordresetActivatorHandler = defineHandler({
  query: {
    '~standard': type({
      'pwdreset.authorizables?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pwdreset.authorizables@TypeHint?': 'string',
    })['~standard'],
  },
})

export const postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckHandler =
  defineHandler({
    query: {
      '~standard': type({
        'bundles.ignored?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'bundles.ignored@TypeHint?': 'string',
      })['~standard'],
    },
  })

export const postAppsSystemConfigOrgApacheFelixHttpHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletHandler =
  defineHandler({
    query: {
      '~standard': type({
        'alias?': 'string',
        'alias@TypeHint?': 'string',
        'dav.create-absolute-uri?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'dav.create-absolute-uri@TypeHint?': 'string',
      })['~standard'],
    },
  })

export const postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletHandler = defineHandler({
  query: {
    '~standard': type({
      'json.maximumresults?': 'string',
      'json.maximumresults@TypeHint?': 'string',
      'enable.html?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enable.html@TypeHint?': 'string',
      'enable.txt?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enable.txt@TypeHint?': 'string',
      'enable.xml?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'enable.xml@TypeHint?': 'string',
    })['~standard'],
  },
})

export const postAppsSystemConfigConfigNodeNameHandler = defineHandler({
  param: { '~standard': type({ configNodeName: 'string' })['~standard'] },
})

export const getBinQuerybuilderJsonHandler = defineHandler({
  query: {
    '~standard': type({
      path: 'string',
      'p.limit': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      '1_property': 'string',
      '1_property.value': 'string',
    })['~standard'],
  },
})

export const postBinQuerybuilderJsonHandler = defineHandler({
  query: {
    '~standard': type({
      path: 'string',
      'p.limit': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      '1_property': 'string',
      '1_property.value': 'string',
    })['~standard'],
  },
})

export const postCrxExplorerUiSetpasswordJspHandler = defineHandler({
  query: { '~standard': type({ old: 'string', plain: 'string', verify: 'string' })['~standard'] },
})

export const getCrxPackmgrInstallstatusJspHandler = defineHandler({
  response: { '~standard': InstallStatusSchema['~standard'] },
})

export const postCrxPackmgrServiceJspHandler = defineHandler({
  query: { '~standard': type({ cmd: 'string' })['~standard'] },
})

export const postCrxPackmgrServiceJsonPathHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: {
    '~standard': type({
      cmd: 'string',
      'groupName?': 'string',
      'packageName?': 'string',
      'packageVersion?': 'string',
      '_charset_?': 'string',
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: { '~standard': type({ 'package?': 'File' })['~standard'] },
})

export const getCrxPackmgrServiceScriptHtmlHandler = defineHandler({})

export const postCrxPackmgrUpdateJspHandler = defineHandler({
  query: {
    '~standard': type({
      groupName: 'string',
      packageName: 'string',
      version: 'string',
      path: 'string',
      'filter?': 'string',
      '_charset_?': 'string',
    })['~standard'],
  },
})

export const getCrxServerCrxDefaultJcrRoot1JsonHandler = defineHandler({})

export const getEtcPackagesGroupNameVersionZipHandler = defineHandler({
  param: { '~standard': type({ group: 'string', name: 'string', version: 'string' })['~standard'] },
})

export const getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2JsonHandler =
  defineHandler({
    param: {
      '~standard': type({ group: 'string', name: 'string', version: 'string' })['~standard'],
    },
  })

export const getEtcReplicationAgentsRunmode1JsonHandler = defineHandler({
  param: { '~standard': type({ runmode: 'string' })['~standard'] },
})

export const getEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: { '~standard': type({ runmode: 'string', name: 'string' })['~standard'] },
})

export const postEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: { '~standard': type({ runmode: 'string', name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'jcr:content/cq:distribute?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/cq:distribute@TypeHint?': 'string',
      'jcr:content/cq:name?': 'string',
      'jcr:content/cq:template?': 'string',
      'jcr:content/enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'jcr:content/jcr:description?': 'string',
      'jcr:content/jcr:lastModified?': 'string',
      'jcr:content/jcr:lastModifiedBy?': 'string',
      'jcr:content/jcr:mixinTypes?': 'string',
      'jcr:content/jcr:title?': 'string',
      'jcr:content/logLevel?': 'string',
      'jcr:content/noStatusUpdate?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/noVersioning?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/protocolConnectTimeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'jcr:content/protocolHTTPConnectionClosed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/protocolHTTPExpired?': 'string',
      'jcr:content/protocolHTTPHeaders?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'jcr:content/protocolHTTPHeaders@TypeHint?': 'string',
      'jcr:content/protocolHTTPMethod?': 'string',
      'jcr:content/protocolHTTPSRelaxed?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/protocolInterface?': 'string',
      'jcr:content/protocolSocketTimeout?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'jcr:content/protocolVersion?': 'string',
      'jcr:content/proxyNTLMDomain?': 'string',
      'jcr:content/proxyNTLMHost?': 'string',
      'jcr:content/proxyHost?': 'string',
      'jcr:content/proxyPassword?': 'string',
      'jcr:content/proxyPort?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'jcr:content/proxyUser?': 'string',
      'jcr:content/queueBatchMaxSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'jcr:content/queueBatchMode?': 'string',
      'jcr:content/queueBatchWaitTime?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'jcr:content/retryDelay?': 'string',
      'jcr:content/reverseReplication?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/serializationType?': 'string',
      'jcr:content/sling:resourceType?': 'string',
      'jcr:content/ssl?': 'string',
      'jcr:content/transportNTLMDomain?': 'string',
      'jcr:content/transportNTLMHost?': 'string',
      'jcr:content/transportPassword?': 'string',
      'jcr:content/transportUri?': 'string',
      'jcr:content/transportUser?': 'string',
      'jcr:content/triggerDistribute?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/triggerModified?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/triggerOnOffTime?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/triggerReceive?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/triggerSpecific?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'jcr:content/userId?': 'string',
      'jcr:primaryType?': 'string',
      ':operation?': 'string',
    })['~standard'],
  },
})

export const deleteEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: { '~standard': type({ runmode: 'string', name: 'string' })['~standard'] },
})

export const postEtcTruststoreHandler = defineHandler({
  form: { '~standard': type({ 'truststore.p12?': 'File' })['~standard'] },
})

export const getEtcTruststoreTruststoreP12Handler = defineHandler({})

export const getLibsGraniteCoreContentLoginHtmlHandler = defineHandler({})

export const postLibsGraniteSecurityPostAuthorizablesHandler = defineHandler({
  query: {
    '~standard': type({
      authorizableId: 'string',
      intermediatePath: 'string',
      'createUser?': 'string',
      'createGroup?': 'string',
      'rep:password?': 'string',
      'profile/givenName?': 'string',
    })['~standard'],
  },
})

export const postLibsGraniteSecurityPostSslSetupHtmlHandler = defineHandler({
  query: {
    '~standard': type({
      keystorePassword: 'string',
      keystorePasswordConfirm: 'string',
      truststorePassword: 'string',
      truststorePasswordConfirm: 'string',
      httpsHostname: 'string',
      httpsPort: 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({ 'certificateFile?': 'File', 'privatekeyFile?': 'File' })['~standard'],
  },
})

export const postLibsGraniteSecurityPostTruststoreHandler = defineHandler({
  query: {
    '~standard': type({
      ':operation?': 'string',
      'newPassword?': 'string',
      'rePassword?': 'string',
      'keyStoreType?': 'string',
      'removeAlias?': 'string',
    })['~standard'],
  },
  form: { '~standard': type({ 'certificate?': 'File' })['~standard'] },
})

export const getLibsGraniteSecurityTruststoreJsonHandler = defineHandler({
  response: { '~standard': TruststoreInfoSchema['~standard'] },
})

export const postLibsReplicationTreeactivationHtmlHandler = defineHandler({
  query: {
    '~standard': type({
      ignoredeactivated: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      onlymodified: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      path: 'string',
      cmd: 'string',
    })['~standard'],
  },
})

export const postSystemConsoleBundlesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ action: 'string' })['~standard'] },
})

export const getSystemConsoleBundlesNameJsonHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': BundleInfoSchema['~standard'] },
})

export const getSystemConsoleConfigMgrHandler = defineHandler({})

export const postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerHandler =
  defineHandler({
    query: {
      '~standard': type({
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
      })['~standard'],
    },
  })

export const postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionHandler = defineHandler({
  param: { '~standard': type({ action: 'string' })['~standard'] },
})

export const getSystemConsoleStatusProductinfoJsonHandler = defineHandler({})

export const getSystemHealthHandler = defineHandler({
  query: {
    '~standard': type({
      'tags?': 'string',
      'combineTagsOr?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postIntermediatePathAuthorizableIdKsHtmlHandler = defineHandler({
  param: {
    '~standard': type({ intermediatePath: 'string', authorizableId: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      ':operation?': 'string',
      'currentPassword?': 'string',
      'newPassword?': 'string',
      'rePassword?': 'string',
      'keyPassword?': 'string',
      'keyStorePass?': 'string',
      'alias?': 'string',
      'newAlias?': 'string',
      'removeAlias?': 'string',
    })['~standard'],
  },
  form: {
    '~standard': type({ 'cert-chain?': 'File', 'keyStore?': 'File', 'pk?': 'File' })['~standard'],
  },
})

export const getIntermediatePathAuthorizableIdKsJsonHandler = defineHandler({
  param: {
    '~standard': type({ intermediatePath: 'string', authorizableId: 'string' })['~standard'],
  },
})

export const getIntermediatePathAuthorizableIdKeystoreStoreP12Handler = defineHandler({
  param: {
    '~standard': type({ intermediatePath: 'string', authorizableId: 'string' })['~standard'],
  },
})

export const postPathIndexHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
  query: { '~standard': type({ 'jcr:primaryType': 'string', ':name': 'string' })['~standard'] },
})

export const getPathNameHandler = defineHandler({
  param: { '~standard': type({ path: 'string', name: 'string' })['~standard'] },
})

export const postPathNameHandler = defineHandler({
  param: { '~standard': type({ path: 'string', name: 'string' })['~standard'] },
  query: {
    '~standard': type({ ':operation?': 'string', 'deleteAuthorizable?': 'string' })['~standard'],
  },
  form: { '~standard': type({ 'file?': 'File' })['~standard'] },
})

export const deletePathNameHandler = defineHandler({
  param: { '~standard': type({ path: 'string', name: 'string' })['~standard'] },
})

export const postPathNameRwHtmlHandler = defineHandler({
  param: { '~standard': type({ path: 'string', name: 'string' })['~standard'] },
  query: { '~standard': type({ 'addMembers?': 'string' })['~standard'] },
})
