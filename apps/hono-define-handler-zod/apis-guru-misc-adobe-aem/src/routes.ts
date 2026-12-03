import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BundleDataPropSchema = z.object({
  key: z.string().meta({ description: 'Bundle data key' }).exactOptional(),
  value: z.string().meta({ description: 'Bundle data value' }).exactOptional(),
})

export type BundleDataProp = z.infer<typeof BundleDataPropSchema>

export const BundleDataSchema = z.object({
  category: z.string().meta({ description: 'Bundle category' }).exactOptional(),
  fragment: z.boolean().meta({ description: 'Is bundle a fragment' }).exactOptional(),
  id: z.int().meta({ description: 'Bundle ID' }).exactOptional(),
  name: z.string().meta({ description: 'Bundle name' }).exactOptional(),
  props: z.array(BundleDataPropSchema).exactOptional(),
  state: z.string().meta({ description: 'Bundle state value' }).exactOptional(),
  stateRaw: z.int().meta({ description: 'Numeric raw bundle state value' }).exactOptional(),
  symbolicName: z.string().meta({ description: 'Bundle symbolic name' }).exactOptional(),
  version: z.string().meta({ description: 'Bundle version' }).exactOptional(),
})

export type BundleData = z.infer<typeof BundleDataSchema>

export const BundleInfoSchema = z.object({
  data: z.array(BundleDataSchema).exactOptional(),
  s: z.array(z.int()).exactOptional(),
  status: z.string().meta({ description: 'Status description of all bundles' }).exactOptional(),
})

export type BundleInfo = z.infer<typeof BundleInfoSchema>

export const InstallStatusSchema = z.object({
  status: z
    .object({ finished: z.boolean().exactOptional(), itemCount: z.int().exactOptional() })
    .exactOptional(),
})

export type InstallStatus = z.infer<typeof InstallStatusSchema>

export const KeystoreChainItemsSchema = z.object({
  issuer: z.string().meta({ description: 'e.g. "CN=Admin"' }).exactOptional(),
  notAfter: z
    .string()
    .meta({ description: 'e.g. "Sun Jun 30 23:59:50 AEST 2019"' })
    .exactOptional(),
  notBefore: z
    .string()
    .meta({ description: 'e.g. "Sun Jul 01 12:00:00 AEST 2018"' })
    .exactOptional(),
  serialNumber: z.int().meta({ description: '18165099476682912368' }).exactOptional(),
  subject: z.string().meta({ description: 'e.g. "CN=localhost"' }).exactOptional(),
})

export type KeystoreChainItems = z.infer<typeof KeystoreChainItemsSchema>

export const KeystoreItemsSchema = z.object({
  algorithm: z.string().meta({ description: 'e.g. "RSA"' }).exactOptional(),
  alias: z.string().meta({ description: 'Keystore alias name' }).exactOptional(),
  chain: z.array(KeystoreChainItemsSchema).exactOptional(),
  entryType: z.string().meta({ description: 'e.g. "privateKey"' }).exactOptional(),
  format: z.string().meta({ description: 'e.g. "PKCS#8"' }).exactOptional(),
})

export type KeystoreItems = z.infer<typeof KeystoreItemsSchema>

export const KeystoreInfoSchema = z.object({
  aliases: z.array(KeystoreItemsSchema).exactOptional(),
  exists: z.boolean().meta({ description: "False if truststore don't exist" }).exactOptional(),
})

export type KeystoreInfo = z.infer<typeof KeystoreInfoSchema>

export const SamlConfigurationPropertyItemsBooleanSchema = z.object({
  description: z.string().meta({ description: 'Property description' }).exactOptional(),
  is_set: z.boolean().meta({ description: 'True if property is set' }).exactOptional(),
  name: z.string().meta({ description: 'property name' }).exactOptional(),
  optional: z.boolean().meta({ description: 'True if optional' }).exactOptional(),
  type: z
    .int()
    .meta({ description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password' })
    .exactOptional(),
  value: z.boolean().meta({ description: 'Property value' }).exactOptional(),
})

export type SamlConfigurationPropertyItemsBoolean = z.infer<
  typeof SamlConfigurationPropertyItemsBooleanSchema
>

export const SamlConfigurationPropertyItemsStringSchema = z.object({
  description: z.string().meta({ description: 'Property description' }).exactOptional(),
  is_set: z.boolean().meta({ description: 'True if property is set' }).exactOptional(),
  name: z.string().meta({ description: 'property name' }).exactOptional(),
  optional: z.boolean().meta({ description: 'True if optional' }).exactOptional(),
  type: z
    .int()
    .meta({ description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password' })
    .exactOptional(),
  value: z.string().meta({ description: 'Property value' }).exactOptional(),
})

export type SamlConfigurationPropertyItemsString = z.infer<
  typeof SamlConfigurationPropertyItemsStringSchema
>

export const SamlConfigurationPropertyItemsLongSchema = z.object({
  description: z.string().meta({ description: 'Property description' }).exactOptional(),
  is_set: z.boolean().meta({ description: 'True if property is set' }).exactOptional(),
  name: z.string().meta({ description: 'property name' }).exactOptional(),
  optional: z.boolean().meta({ description: 'True if optional' }).exactOptional(),
  type: z
    .int()
    .meta({ description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password' })
    .exactOptional(),
  value: z.int().meta({ description: 'Property value' }).exactOptional(),
})

export type SamlConfigurationPropertyItemsLong = z.infer<
  typeof SamlConfigurationPropertyItemsLongSchema
>

export const SamlConfigurationPropertyItemsArraySchema = z.object({
  description: z.string().meta({ description: 'Property description' }).exactOptional(),
  is_set: z.boolean().meta({ description: 'True if property is set' }).exactOptional(),
  name: z.string().meta({ description: 'property name' }).exactOptional(),
  optional: z.boolean().meta({ description: 'True if optional' }).exactOptional(),
  type: z
    .int()
    .meta({ description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password' })
    .exactOptional(),
  values: z.array(z.string()).meta({ description: 'Property value' }).exactOptional(),
})

export type SamlConfigurationPropertyItemsArray = z.infer<
  typeof SamlConfigurationPropertyItemsArraySchema
>

export const SamlConfigurationPropertiesSchema = z.object({
  addGroupMemberships: SamlConfigurationPropertyItemsBooleanSchema.meta({
    description:
      'Whether or not a user should be automatically added to CRX groups after successful authentication.',
  }).exactOptional(),
  assertionConsumerServiceURL: SamlConfigurationPropertyItemsStringSchema.meta({
    description:
      'The (optional) AssertionConsumerServiceURL attribute of an Authn request specifies the location to which a  message MUST be sent to the requester.',
  }).exactOptional(),
  clockTolerance: SamlConfigurationPropertyItemsLongSchema.meta({
    description:
      'Time tolerance in seconds to compensate clock skew between IDP and SP when validating Assertions.',
  }).exactOptional(),
  createUser: SamlConfigurationPropertyItemsBooleanSchema.meta({
    description: 'Whether or not to autocreate nonexisting users in the repository.',
  }).exactOptional(),
  defaultGroups: SamlConfigurationPropertyItemsArraySchema.meta({
    description: 'A list of default CRX groups users are added to after successful authentication.',
  }).exactOptional(),
  defaultRedirectUrl: SamlConfigurationPropertyItemsStringSchema.meta({
    description: 'The default location to redirect to after successful authentication.',
  }).exactOptional(),
  digestMethod: SamlConfigurationPropertyItemsStringSchema.meta({
    description: 'The digest algorithm to use when signing a SAML message.',
  }).exactOptional(),
  groupMembershipAttribute: SamlConfigurationPropertyItemsStringSchema.meta({
    description:
      'The name of the attribute containing a list of CRX groups this user should be added to.',
  }).exactOptional(),
  handleLogout: SamlConfigurationPropertyItemsBooleanSchema.meta({
    description:
      'Whether or not logout (dropCredentials) requests will be processed by this handler.',
  }).exactOptional(),
  idpCertAlias: SamlConfigurationPropertyItemsStringSchema.meta({
    description:
      "The alias of the IdP's certificate in the global truststore. If this property is empty the authentication handler is disabled.",
  }).exactOptional(),
  idpHttpRedirect: SamlConfigurationPropertyItemsBooleanSchema.meta({
    description:
      'Use an HTTP Redirect to the IDP URL instead of sending an AuthnRequest-message to request credentials. Use this for IDP initiated authentication.',
  }).exactOptional(),
  idpUrl: SamlConfigurationPropertyItemsStringSchema.meta({
    description:
      'URL of the IDP where the SAML Authentication Request should be sent to. If this property is empty the authentication handler is disabled. (idpUrl)',
  }).exactOptional(),
  keyStorePassword: SamlConfigurationPropertyItemsStringSchema.meta({
    description: "The password of the key-store of the 'authentication-service' system user.",
  }).exactOptional(),
  logoutUrl: SamlConfigurationPropertyItemsStringSchema.meta({
    description:
      "URL of the IDP where the SAML Logout Request should be sent to. If this property is empty the authentication handler won't handle logouts.",
  }).exactOptional(),
  nameIdFormat: SamlConfigurationPropertyItemsStringSchema.meta({
    description:
      'The value of the NameIDPolicy format parameter to send in the AuthnRequest message.',
  }).exactOptional(),
  path: SamlConfigurationPropertyItemsArraySchema.meta({
    description:
      'Repository path for which this authentication handler should be used by Sling. If this is empty, the authentication handler will be disabled.',
  }).exactOptional(),
  'service.ranking': SamlConfigurationPropertyItemsLongSchema.meta({
    description:
      'OSGi Framework Service Ranking value to indicate the order in which to call this service. This is an int value where higher values designate higher precedence. Default value is 0.',
  }).exactOptional(),
  serviceProviderEntityId: SamlConfigurationPropertyItemsStringSchema.meta({
    description:
      'ID which uniquely identifies this service provider with the identity provider. If this property is empty the authentication handler is disabled.',
  }).exactOptional(),
  signatureMethod: SamlConfigurationPropertyItemsStringSchema.meta({
    description: 'The signature algorithm to use when signing a SAML message.',
  }).exactOptional(),
  spPrivateKeyAlias: SamlConfigurationPropertyItemsStringSchema.meta({
    description:
      "The alias of the SP's private key in the key-store of the 'authentication-service' system user. If this property is empty the handler will not be able to sign or decrypt messages.",
  }).exactOptional(),
  synchronizeAttributes: SamlConfigurationPropertyItemsArraySchema.meta({
    description:
      'A list of attribute mappings (in the format \\attributename=path/relative/to/user/node\\) which should be stored in the repository on user-synchronization.',
  }).exactOptional(),
  useEncryption: SamlConfigurationPropertyItemsBooleanSchema.meta({
    description:
      "Whether or not this authentication handler expects encrypted SAML assertions. If this is enabled the SP's private key must be provided in the key-store of the 'authentication-service' system user (see SP Private Key Alias above).",
  }).exactOptional(),
  userIDAttribute: SamlConfigurationPropertyItemsStringSchema.meta({
    description:
      'The name of the attribute containing the user ID used to authenticate and create the user in the CRX repository. Leave empty to use the Subject:NameId.',
  }).exactOptional(),
  userIntermediatePath: SamlConfigurationPropertyItemsStringSchema.meta({
    description: 'User intermediate path to store created users.',
  }).exactOptional(),
})

export type SamlConfigurationProperties = z.infer<typeof SamlConfigurationPropertiesSchema>

export const SamlConfigurationInfoSchema = z.object({
  bundle_location: z
    .string()
    .meta({ description: 'needed for configuration binding' })
    .exactOptional(),
  description: z.string().meta({ description: 'Title' }).exactOptional(),
  pid: z.string().meta({ description: 'Persistent Identity (PID)' }).exactOptional(),
  properties: SamlConfigurationPropertiesSchema.exactOptional(),
  service_location: z
    .string()
    .meta({ description: 'needed for configuraiton binding' })
    .exactOptional(),
  title: z.string().meta({ description: 'Title' }).exactOptional(),
})

export type SamlConfigurationInfo = z.infer<typeof SamlConfigurationInfoSchema>

export const TruststoreItemsSchema = z.object({
  alias: z.string().meta({ description: 'Truststore alias name' }).exactOptional(),
  entryType: z.string().exactOptional(),
  issuer: z.string().meta({ description: 'e.g. "CN=Admin"' }).exactOptional(),
  notAfter: z
    .string()
    .meta({ description: 'e.g. "Sun Jun 30 23:59:50 AEST 2019"' })
    .exactOptional(),
  notBefore: z
    .string()
    .meta({ description: 'e.g. "Sun Jul 01 12:00:00 AEST 2018"' })
    .exactOptional(),
  serialNumber: z.int().meta({ description: '18165099476682912368' }).exactOptional(),
  subject: z.string().meta({ description: 'e.g. "CN=localhost"' }).exactOptional(),
})

export type TruststoreItems = z.infer<typeof TruststoreItemsSchema>

export const TruststoreInfoSchema = z.object({
  aliases: z.array(TruststoreItemsSchema).exactOptional(),
  exists: z.boolean().meta({ description: "False if truststore don't exist" }).exactOptional(),
})

export type TruststoreInfo = z.infer<typeof TruststoreInfoSchema>

export const AemAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const postCqactionsHtmlHandler = defineHandler({
  query: z.object({ authorizableId: z.string(), changelog: z.string() }),
})

export const postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigHandler =
  defineHandler({
    query: z.object({
      keyStorePassword: z.string().exactOptional(),
      'keyStorePassword@TypeHint': z.string().exactOptional(),
      'service.ranking': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  })

export const postAppsSystemConfigComShinesolutionsAemPasswordresetActivatorHandler = defineHandler({
  query: z.object({
    'pwdreset.authorizables': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'pwdreset.authorizables@TypeHint': z.string().exactOptional(),
  }),
})

export const postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckHandler =
  defineHandler({
    query: z.object({
      'bundles.ignored': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'bundles.ignored@TypeHint': z.string().exactOptional(),
    }),
  })

export const postAppsSystemConfigOrgApacheFelixHttpHandler = defineHandler({
  query: z.object({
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
})

export const postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigHandler = defineHandler({
  query: z.object({
    'proxy.host': z.string().exactOptional(),
    'proxy.host@TypeHint': z.string().exactOptional(),
    'proxy.port': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
})

export const postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletHandler =
  defineHandler({
    query: z.object({
      alias: z.string().exactOptional(),
      'alias@TypeHint': z.string().exactOptional(),
      'dav.create-absolute-uri': z.stringbool().exactOptional(),
      'dav.create-absolute-uri@TypeHint': z.string().exactOptional(),
    }),
  })

export const postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterHandler = defineHandler({
  query: z.object({
    'allow.empty': z.stringbool().exactOptional(),
    'allow.empty@TypeHint': z.string().exactOptional(),
    'allow.hosts': z.string().exactOptional(),
    'allow.hosts@TypeHint': z.string().exactOptional(),
    'allow.hosts.regexp': z.string().exactOptional(),
    'allow.hosts.regexp@TypeHint': z.string().exactOptional(),
    'filter.methods': z.string().exactOptional(),
    'filter.methods@TypeHint': z.string().exactOptional(),
  }),
})

export const postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletHandler = defineHandler({
  query: z.object({
    'json.maximumresults': z.string().exactOptional(),
    'json.maximumresults@TypeHint': z.string().exactOptional(),
    'enable.html': z.stringbool().exactOptional(),
    'enable.html@TypeHint': z.string().exactOptional(),
    'enable.txt': z.stringbool().exactOptional(),
    'enable.txt@TypeHint': z.string().exactOptional(),
    'enable.xml': z.stringbool().exactOptional(),
    'enable.xml@TypeHint': z.string().exactOptional(),
  }),
})

export const postAppsSystemConfigConfigNodeNameHandler = defineHandler({
  param: z.object({ configNodeName: z.string() }),
})

export const getBinQuerybuilderJsonHandler = defineHandler({
  query: z.object({
    path: z.string(),
    'p.limit': z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    '1_property': z.string(),
    '1_property.value': z.string(),
  }),
})

export const postBinQuerybuilderJsonHandler = defineHandler({
  query: z.object({
    path: z.string(),
    'p.limit': z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    '1_property': z.string(),
    '1_property.value': z.string(),
  }),
})

export const postCrxExplorerUiSetpasswordJspHandler = defineHandler({
  query: z.object({ old: z.string(), plain: z.string(), verify: z.string() }),
})

export const getCrxPackmgrInstallstatusJspHandler = defineHandler({ response: InstallStatusSchema })

export const postCrxPackmgrServiceJspHandler = defineHandler({
  query: z.object({ cmd: z.string() }),
})

export const postCrxPackmgrServiceJsonPathHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({
    cmd: z.string(),
    groupName: z.string().exactOptional(),
    packageName: z.string().exactOptional(),
    packageVersion: z.string().exactOptional(),
    _charset_: z.string().exactOptional(),
    force: z.stringbool().exactOptional(),
    recursive: z.stringbool().exactOptional(),
  }),
  form: z.object({ package: z.file().exactOptional() }),
})

export const getCrxPackmgrServiceScriptHtmlHandler = defineHandler({})

export const postCrxPackmgrUpdateJspHandler = defineHandler({
  query: z.object({
    groupName: z.string(),
    packageName: z.string(),
    version: z.string(),
    path: z.string(),
    filter: z.string().exactOptional(),
    _charset_: z.string().exactOptional(),
  }),
})

export const getCrxServerCrxDefaultJcrRoot1JsonHandler = defineHandler({})

export const getEtcPackagesGroupNameVersionZipHandler = defineHandler({
  param: z.object({ group: z.string(), name: z.string(), version: z.string() }),
})

export const getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2JsonHandler =
  defineHandler({ param: z.object({ group: z.string(), name: z.string(), version: z.string() }) })

export const getEtcReplicationAgentsRunmode1JsonHandler = defineHandler({
  param: z.object({ runmode: z.string() }),
})

export const getEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: z.object({ runmode: z.string(), name: z.string() }),
})

export const postEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: z.object({ runmode: z.string(), name: z.string() }),
  query: z.object({
    'jcr:content/cq:distribute': z.stringbool().exactOptional(),
    'jcr:content/cq:distribute@TypeHint': z.string().exactOptional(),
    'jcr:content/cq:name': z.string().exactOptional(),
    'jcr:content/cq:template': z.string().exactOptional(),
    'jcr:content/enabled': z.stringbool().exactOptional(),
    'jcr:content/jcr:description': z.string().exactOptional(),
    'jcr:content/jcr:lastModified': z.string().exactOptional(),
    'jcr:content/jcr:lastModifiedBy': z.string().exactOptional(),
    'jcr:content/jcr:mixinTypes': z.string().exactOptional(),
    'jcr:content/jcr:title': z.string().exactOptional(),
    'jcr:content/logLevel': z.string().exactOptional(),
    'jcr:content/noStatusUpdate': z.stringbool().exactOptional(),
    'jcr:content/noVersioning': z.stringbool().exactOptional(),
    'jcr:content/protocolConnectTimeout': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'jcr:content/protocolHTTPConnectionClosed': z.stringbool().exactOptional(),
    'jcr:content/protocolHTTPExpired': z.string().exactOptional(),
    'jcr:content/protocolHTTPHeaders': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'jcr:content/protocolHTTPHeaders@TypeHint': z.string().exactOptional(),
    'jcr:content/protocolHTTPMethod': z.string().exactOptional(),
    'jcr:content/protocolHTTPSRelaxed': z.stringbool().exactOptional(),
    'jcr:content/protocolInterface': z.string().exactOptional(),
    'jcr:content/protocolSocketTimeout': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'jcr:content/protocolVersion': z.string().exactOptional(),
    'jcr:content/proxyNTLMDomain': z.string().exactOptional(),
    'jcr:content/proxyNTLMHost': z.string().exactOptional(),
    'jcr:content/proxyHost': z.string().exactOptional(),
    'jcr:content/proxyPassword': z.string().exactOptional(),
    'jcr:content/proxyPort': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'jcr:content/proxyUser': z.string().exactOptional(),
    'jcr:content/queueBatchMaxSize': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'jcr:content/queueBatchMode': z.string().exactOptional(),
    'jcr:content/queueBatchWaitTime': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    'jcr:content/retryDelay': z.string().exactOptional(),
    'jcr:content/reverseReplication': z.stringbool().exactOptional(),
    'jcr:content/serializationType': z.string().exactOptional(),
    'jcr:content/sling:resourceType': z.string().exactOptional(),
    'jcr:content/ssl': z.string().exactOptional(),
    'jcr:content/transportNTLMDomain': z.string().exactOptional(),
    'jcr:content/transportNTLMHost': z.string().exactOptional(),
    'jcr:content/transportPassword': z.string().exactOptional(),
    'jcr:content/transportUri': z.string().exactOptional(),
    'jcr:content/transportUser': z.string().exactOptional(),
    'jcr:content/triggerDistribute': z.stringbool().exactOptional(),
    'jcr:content/triggerModified': z.stringbool().exactOptional(),
    'jcr:content/triggerOnOffTime': z.stringbool().exactOptional(),
    'jcr:content/triggerReceive': z.stringbool().exactOptional(),
    'jcr:content/triggerSpecific': z.stringbool().exactOptional(),
    'jcr:content/userId': z.string().exactOptional(),
    'jcr:primaryType': z.string().exactOptional(),
    ':operation': z.string().exactOptional(),
  }),
})

export const deleteEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: z.object({ runmode: z.string(), name: z.string() }),
})

export const postEtcTruststoreHandler = defineHandler({
  form: z.object({ 'truststore.p12': z.file().exactOptional() }),
})

export const getEtcTruststoreTruststoreP12Handler = defineHandler({})

export const getLibsGraniteCoreContentLoginHtmlHandler = defineHandler({})

export const postLibsGraniteSecurityPostAuthorizablesHandler = defineHandler({
  query: z.object({
    authorizableId: z.string(),
    intermediatePath: z.string(),
    createUser: z.string().exactOptional(),
    createGroup: z.string().exactOptional(),
    'rep:password': z.string().exactOptional(),
    'profile/givenName': z.string().exactOptional(),
  }),
})

export const postLibsGraniteSecurityPostSslSetupHtmlHandler = defineHandler({
  query: z.object({
    keystorePassword: z.string(),
    keystorePasswordConfirm: z.string(),
    truststorePassword: z.string(),
    truststorePasswordConfirm: z.string(),
    httpsHostname: z.string(),
    httpsPort: z.string(),
  }),
  form: z.object({
    certificateFile: z.file().exactOptional(),
    privatekeyFile: z.file().exactOptional(),
  }),
})

export const postLibsGraniteSecurityPostTruststoreHandler = defineHandler({
  query: z.object({
    ':operation': z.string().exactOptional(),
    newPassword: z.string().exactOptional(),
    rePassword: z.string().exactOptional(),
    keyStoreType: z.string().exactOptional(),
    removeAlias: z.string().exactOptional(),
  }),
  form: z.object({ certificate: z.file().exactOptional() }),
})

export const getLibsGraniteSecurityTruststoreJsonHandler = defineHandler({
  response: TruststoreInfoSchema,
})

export const postLibsReplicationTreeactivationHtmlHandler = defineHandler({
  query: z.object({
    ignoredeactivated: z.stringbool(),
    onlymodified: z.stringbool(),
    path: z.string(),
    cmd: z.string().default('activate'),
  }),
})

export const postSystemConsoleBundlesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({ action: z.string() }),
})

export const getSystemConsoleBundlesNameJsonHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: BundleInfoSchema,
})

export const getSystemConsoleConfigMgrHandler = defineHandler({})

export const postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerHandler =
  defineHandler({
    query: z.object({
      post: z.stringbool().exactOptional(),
      apply: z.stringbool().exactOptional(),
      delete: z.stringbool().exactOptional(),
      action: z.string().exactOptional(),
      $location: z.string().exactOptional(),
      path: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'service.ranking': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      idpUrl: z.string().exactOptional(),
      idpCertAlias: z.string().exactOptional(),
      idpHttpRedirect: z.stringbool().exactOptional(),
      serviceProviderEntityId: z.string().exactOptional(),
      assertionConsumerServiceURL: z.string().exactOptional(),
      spPrivateKeyAlias: z.string().exactOptional(),
      keyStorePassword: z.string().exactOptional(),
      defaultRedirectUrl: z.string().exactOptional(),
      userIDAttribute: z.string().exactOptional(),
      useEncryption: z.stringbool().exactOptional(),
      createUser: z.stringbool().exactOptional(),
      addGroupMemberships: z.stringbool().exactOptional(),
      groupMembershipAttribute: z.string().exactOptional(),
      defaultGroups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      nameIdFormat: z.string().exactOptional(),
      synchronizeAttributes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      handleLogout: z.stringbool().exactOptional(),
      logoutUrl: z.string().exactOptional(),
      clockTolerance: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      digestMethod: z.string().exactOptional(),
      signatureMethod: z.string().exactOptional(),
      userIntermediatePath: z.string().exactOptional(),
      propertylist: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  })

export const postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionHandler = defineHandler({
  param: z.object({ action: z.string() }),
})

export const getSystemConsoleStatusProductinfoJsonHandler = defineHandler({})

export const getSystemHealthHandler = defineHandler({
  query: z.object({
    tags: z.string().exactOptional(),
    combineTagsOr: z.stringbool().exactOptional(),
  }),
})

export const postIntermediatePathAuthorizableIdKsHtmlHandler = defineHandler({
  param: z.object({ intermediatePath: z.string(), authorizableId: z.string() }),
  query: z.object({
    ':operation': z.string().exactOptional(),
    currentPassword: z.string().exactOptional(),
    newPassword: z.string().exactOptional(),
    rePassword: z.string().exactOptional(),
    keyPassword: z.string().exactOptional(),
    keyStorePass: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    newAlias: z.string().exactOptional(),
    removeAlias: z.string().exactOptional(),
  }),
  form: z.object({
    'cert-chain': z.file().exactOptional(),
    keyStore: z.file().exactOptional(),
    pk: z.file().exactOptional(),
  }),
})

export const getIntermediatePathAuthorizableIdKsJsonHandler = defineHandler({
  param: z.object({ intermediatePath: z.string(), authorizableId: z.string() }),
})

export const getIntermediatePathAuthorizableIdKeystoreStoreP12Handler = defineHandler({
  param: z.object({ intermediatePath: z.string(), authorizableId: z.string() }),
})

export const postPathIndexHandler = defineHandler({
  param: z.object({ path: z.string() }),
  query: z.object({ 'jcr:primaryType': z.string(), ':name': z.string() }),
})

export const getPathNameHandler = defineHandler({
  param: z.object({ path: z.string(), name: z.string() }),
})

export const postPathNameHandler = defineHandler({
  param: z.object({ path: z.string(), name: z.string() }),
  query: z.object({
    ':operation': z.string().exactOptional(),
    deleteAuthorizable: z.string().exactOptional(),
  }),
  form: z.object({ file: z.file().exactOptional() }),
})

export const deletePathNameHandler = defineHandler({
  param: z.object({ path: z.string(), name: z.string() }),
})

export const postPathNameRwHtmlHandler = defineHandler({
  param: z.object({ path: z.string(), name: z.string() }),
  query: z.object({ addMembers: z.string().exactOptional() }),
})
