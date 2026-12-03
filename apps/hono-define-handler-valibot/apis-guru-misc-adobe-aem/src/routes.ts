import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BundleDataPropSchema = v.partial(
  v.object({
    key: v.pipe(v.string(), v.description('Bundle data key')),
    value: v.pipe(v.string(), v.description('Bundle data value')),
  }),
)

export type BundleDataProp = v.InferOutput<typeof BundleDataPropSchema>

export const BundleDataSchema = v.partial(
  v.object({
    category: v.pipe(v.string(), v.description('Bundle category')),
    fragment: v.pipe(v.boolean(), v.description('Is bundle a fragment')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Bundle ID')),
    name: v.pipe(v.string(), v.description('Bundle name')),
    props: v.array(BundleDataPropSchema),
    state: v.pipe(v.string(), v.description('Bundle state value')),
    stateRaw: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Numeric raw bundle state value'),
    ),
    symbolicName: v.pipe(v.string(), v.description('Bundle symbolic name')),
    version: v.pipe(v.string(), v.description('Bundle version')),
  }),
)

export type BundleData = v.InferOutput<typeof BundleDataSchema>

export const BundleInfoSchema = v.partial(
  v.object({
    data: v.array(BundleDataSchema),
    s: v.array(v.pipe(v.number(), v.integer())),
    status: v.pipe(v.string(), v.description('Status description of all bundles')),
  }),
)

export type BundleInfo = v.InferOutput<typeof BundleInfoSchema>

export const InstallStatusSchema = v.partial(
  v.object({
    status: v.partial(
      v.object({ finished: v.boolean(), itemCount: v.pipe(v.number(), v.integer()) }),
    ),
  }),
)

export type InstallStatus = v.InferOutput<typeof InstallStatusSchema>

export const KeystoreChainItemsSchema = v.partial(
  v.object({
    issuer: v.pipe(v.string(), v.description('e.g. "CN=Admin"')),
    notAfter: v.pipe(v.string(), v.description('e.g. "Sun Jun 30 23:59:50 AEST 2019"')),
    notBefore: v.pipe(v.string(), v.description('e.g. "Sun Jul 01 12:00:00 AEST 2018"')),
    serialNumber: v.pipe(v.pipe(v.number(), v.integer()), v.description('18165099476682912368')),
    subject: v.pipe(v.string(), v.description('e.g. "CN=localhost"')),
  }),
)

export type KeystoreChainItems = v.InferOutput<typeof KeystoreChainItemsSchema>

export const KeystoreItemsSchema = v.partial(
  v.object({
    algorithm: v.pipe(v.string(), v.description('e.g. "RSA"')),
    alias: v.pipe(v.string(), v.description('Keystore alias name')),
    chain: v.array(KeystoreChainItemsSchema),
    entryType: v.pipe(v.string(), v.description('e.g. "privateKey"')),
    format: v.pipe(v.string(), v.description('e.g. "PKCS#8"')),
  }),
)

export type KeystoreItems = v.InferOutput<typeof KeystoreItemsSchema>

export const KeystoreInfoSchema = v.partial(
  v.object({
    aliases: v.array(KeystoreItemsSchema),
    exists: v.pipe(v.boolean(), v.description("False if truststore don't exist")),
  }),
)

export type KeystoreInfo = v.InferOutput<typeof KeystoreInfoSchema>

export const SamlConfigurationPropertyItemsBooleanSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('Property description')),
    is_set: v.pipe(v.boolean(), v.description('True if property is set')),
    name: v.pipe(v.string(), v.description('property name')),
    optional: v.pipe(v.boolean(), v.description('True if optional')),
    type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Property type, 1=String, 3=long, 11=boolean, 12=Password'),
    ),
    value: v.pipe(v.boolean(), v.description('Property value')),
  }),
)

export type SamlConfigurationPropertyItemsBoolean = v.InferOutput<
  typeof SamlConfigurationPropertyItemsBooleanSchema
>

export const SamlConfigurationPropertyItemsStringSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('Property description')),
    is_set: v.pipe(v.boolean(), v.description('True if property is set')),
    name: v.pipe(v.string(), v.description('property name')),
    optional: v.pipe(v.boolean(), v.description('True if optional')),
    type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Property type, 1=String, 3=long, 11=boolean, 12=Password'),
    ),
    value: v.pipe(v.string(), v.description('Property value')),
  }),
)

export type SamlConfigurationPropertyItemsString = v.InferOutput<
  typeof SamlConfigurationPropertyItemsStringSchema
>

export const SamlConfigurationPropertyItemsLongSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('Property description')),
    is_set: v.pipe(v.boolean(), v.description('True if property is set')),
    name: v.pipe(v.string(), v.description('property name')),
    optional: v.pipe(v.boolean(), v.description('True if optional')),
    type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Property type, 1=String, 3=long, 11=boolean, 12=Password'),
    ),
    value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Property value')),
  }),
)

export type SamlConfigurationPropertyItemsLong = v.InferOutput<
  typeof SamlConfigurationPropertyItemsLongSchema
>

export const SamlConfigurationPropertyItemsArraySchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.description('Property description')),
    is_set: v.pipe(v.boolean(), v.description('True if property is set')),
    name: v.pipe(v.string(), v.description('property name')),
    optional: v.pipe(v.boolean(), v.description('True if optional')),
    type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Property type, 1=String, 3=long, 11=boolean, 12=Password'),
    ),
    values: v.pipe(v.array(v.string()), v.description('Property value')),
  }),
)

export type SamlConfigurationPropertyItemsArray = v.InferOutput<
  typeof SamlConfigurationPropertyItemsArraySchema
>

export const SamlConfigurationPropertiesSchema = v.partial(
  v.object({
    addGroupMemberships: v.pipe(
      SamlConfigurationPropertyItemsBooleanSchema,
      v.description(
        'Whether or not a user should be automatically added to CRX groups after successful authentication.',
      ),
    ),
    assertionConsumerServiceURL: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description(
        'The (optional) AssertionConsumerServiceURL attribute of an Authn request specifies the location to which a  message MUST be sent to the requester.',
      ),
    ),
    clockTolerance: v.pipe(
      SamlConfigurationPropertyItemsLongSchema,
      v.description(
        'Time tolerance in seconds to compensate clock skew between IDP and SP when validating Assertions.',
      ),
    ),
    createUser: v.pipe(
      SamlConfigurationPropertyItemsBooleanSchema,
      v.description('Whether or not to autocreate nonexisting users in the repository.'),
    ),
    defaultGroups: v.pipe(
      SamlConfigurationPropertyItemsArraySchema,
      v.description(
        'A list of default CRX groups users are added to after successful authentication.',
      ),
    ),
    defaultRedirectUrl: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description('The default location to redirect to after successful authentication.'),
    ),
    digestMethod: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description('The digest algorithm to use when signing a SAML message.'),
    ),
    groupMembershipAttribute: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description(
        'The name of the attribute containing a list of CRX groups this user should be added to.',
      ),
    ),
    handleLogout: v.pipe(
      SamlConfigurationPropertyItemsBooleanSchema,
      v.description(
        'Whether or not logout (dropCredentials) requests will be processed by this handler.',
      ),
    ),
    idpCertAlias: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description(
        "The alias of the IdP's certificate in the global truststore. If this property is empty the authentication handler is disabled.",
      ),
    ),
    idpHttpRedirect: v.pipe(
      SamlConfigurationPropertyItemsBooleanSchema,
      v.description(
        'Use an HTTP Redirect to the IDP URL instead of sending an AuthnRequest-message to request credentials. Use this for IDP initiated authentication.',
      ),
    ),
    idpUrl: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description(
        'URL of the IDP where the SAML Authentication Request should be sent to. If this property is empty the authentication handler is disabled. (idpUrl)',
      ),
    ),
    keyStorePassword: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description("The password of the key-store of the 'authentication-service' system user."),
    ),
    logoutUrl: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description(
        "URL of the IDP where the SAML Logout Request should be sent to. If this property is empty the authentication handler won't handle logouts.",
      ),
    ),
    nameIdFormat: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description(
        'The value of the NameIDPolicy format parameter to send in the AuthnRequest message.',
      ),
    ),
    path: v.pipe(
      SamlConfigurationPropertyItemsArraySchema,
      v.description(
        'Repository path for which this authentication handler should be used by Sling. If this is empty, the authentication handler will be disabled.',
      ),
    ),
    'service.ranking': v.pipe(
      SamlConfigurationPropertyItemsLongSchema,
      v.description(
        'OSGi Framework Service Ranking value to indicate the order in which to call this service. This is an int value where higher values designate higher precedence. Default value is 0.',
      ),
    ),
    serviceProviderEntityId: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description(
        'ID which uniquely identifies this service provider with the identity provider. If this property is empty the authentication handler is disabled.',
      ),
    ),
    signatureMethod: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description('The signature algorithm to use when signing a SAML message.'),
    ),
    spPrivateKeyAlias: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description(
        "The alias of the SP's private key in the key-store of the 'authentication-service' system user. If this property is empty the handler will not be able to sign or decrypt messages.",
      ),
    ),
    synchronizeAttributes: v.pipe(
      SamlConfigurationPropertyItemsArraySchema,
      v.description(
        'A list of attribute mappings (in the format \\attributename=path/relative/to/user/node\\) which should be stored in the repository on user-synchronization.',
      ),
    ),
    useEncryption: v.pipe(
      SamlConfigurationPropertyItemsBooleanSchema,
      v.description(
        "Whether or not this authentication handler expects encrypted SAML assertions. If this is enabled the SP's private key must be provided in the key-store of the 'authentication-service' system user (see SP Private Key Alias above).",
      ),
    ),
    userIDAttribute: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description(
        'The name of the attribute containing the user ID used to authenticate and create the user in the CRX repository. Leave empty to use the Subject:NameId.',
      ),
    ),
    userIntermediatePath: v.pipe(
      SamlConfigurationPropertyItemsStringSchema,
      v.description('User intermediate path to store created users.'),
    ),
  }),
)

export type SamlConfigurationProperties = v.InferOutput<typeof SamlConfigurationPropertiesSchema>

export const SamlConfigurationInfoSchema = v.partial(
  v.object({
    bundle_location: v.pipe(v.string(), v.description('needed for configuration binding')),
    description: v.pipe(v.string(), v.description('Title')),
    pid: v.pipe(v.string(), v.description('Persistent Identity (PID)')),
    properties: SamlConfigurationPropertiesSchema,
    service_location: v.pipe(v.string(), v.description('needed for configuraiton binding')),
    title: v.pipe(v.string(), v.description('Title')),
  }),
)

export type SamlConfigurationInfo = v.InferOutput<typeof SamlConfigurationInfoSchema>

export const TruststoreItemsSchema = v.partial(
  v.object({
    alias: v.pipe(v.string(), v.description('Truststore alias name')),
    entryType: v.string(),
    issuer: v.pipe(v.string(), v.description('e.g. "CN=Admin"')),
    notAfter: v.pipe(v.string(), v.description('e.g. "Sun Jun 30 23:59:50 AEST 2019"')),
    notBefore: v.pipe(v.string(), v.description('e.g. "Sun Jul 01 12:00:00 AEST 2018"')),
    serialNumber: v.pipe(v.pipe(v.number(), v.integer()), v.description('18165099476682912368')),
    subject: v.pipe(v.string(), v.description('e.g. "CN=localhost"')),
  }),
)

export type TruststoreItems = v.InferOutput<typeof TruststoreItemsSchema>

export const TruststoreInfoSchema = v.partial(
  v.object({
    aliases: v.array(TruststoreItemsSchema),
    exists: v.pipe(v.boolean(), v.description("False if truststore don't exist")),
  }),
)

export type TruststoreInfo = v.InferOutput<typeof TruststoreInfoSchema>

export const AemAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const postCqactionsHtmlHandler = defineHandler({
  query: v.object({ authorizableId: v.string(), changelog: v.string() }),
})

export const postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigHandler =
  defineHandler({
    query: v.partial(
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
  })

export const postAppsSystemConfigComShinesolutionsAemPasswordresetActivatorHandler = defineHandler({
  query: v.partial(
    v.object({
      'pwdreset.authorizables': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'pwdreset.authorizables@TypeHint': v.string(),
    }),
  ),
})

export const postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckHandler =
  defineHandler({
    query: v.partial(
      v.object({
        'bundles.ignored': v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'bundles.ignored@TypeHint': v.string(),
      }),
    ),
  })

export const postAppsSystemConfigOrgApacheFelixHttpHandler = defineHandler({
  query: v.partial(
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
})

export const postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigHandler = defineHandler({
  query: v.partial(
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
})

export const postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletHandler =
  defineHandler({
    query: v.partial(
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
  })

export const postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterHandler = defineHandler({
  query: v.partial(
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
})

export const postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletHandler = defineHandler({
  query: v.partial(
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
})

export const postAppsSystemConfigConfigNodeNameHandler = defineHandler({
  param: v.object({ configNodeName: v.string() }),
})

export const getBinQuerybuilderJsonHandler = defineHandler({
  query: v.object({
    path: v.string(),
    'p.limit': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '1_property': v.string(),
    '1_property.value': v.string(),
  }),
})

export const postBinQuerybuilderJsonHandler = defineHandler({
  query: v.object({
    path: v.string(),
    'p.limit': v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    '1_property': v.string(),
    '1_property.value': v.string(),
  }),
})

export const postCrxExplorerUiSetpasswordJspHandler = defineHandler({
  query: v.object({ old: v.string(), plain: v.string(), verify: v.string() }),
})

export const getCrxPackmgrInstallstatusJspHandler = defineHandler({ response: InstallStatusSchema })

export const postCrxPackmgrServiceJspHandler = defineHandler({
  query: v.object({ cmd: v.string() }),
})

export const postCrxPackmgrServiceJsonPathHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.object({
    cmd: v.string(),
    groupName: v.optional(v.string()),
    packageName: v.optional(v.string()),
    packageVersion: v.optional(v.string()),
    _charset_: v.optional(v.string()),
    force: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    recursive: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  form: v.partial(v.object({ package: v.file() })),
})

export const getCrxPackmgrServiceScriptHtmlHandler = defineHandler({})

export const postCrxPackmgrUpdateJspHandler = defineHandler({
  query: v.object({
    groupName: v.string(),
    packageName: v.string(),
    version: v.string(),
    path: v.string(),
    filter: v.optional(v.string()),
    _charset_: v.optional(v.string()),
  }),
})

export const getCrxServerCrxDefaultJcrRoot1JsonHandler = defineHandler({})

export const getEtcPackagesGroupNameVersionZipHandler = defineHandler({
  param: v.object({ group: v.string(), name: v.string(), version: v.string() }),
})

export const getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2JsonHandler =
  defineHandler({ param: v.object({ group: v.string(), name: v.string(), version: v.string() }) })

export const getEtcReplicationAgentsRunmode1JsonHandler = defineHandler({
  param: v.object({ runmode: v.string() }),
})

export const getEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: v.object({ runmode: v.string(), name: v.string() }),
})

export const postEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: v.object({ runmode: v.string(), name: v.string() }),
  query: v.partial(
    v.object({
      'jcr:content/cq:distribute': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/cq:distribute@TypeHint': v.string(),
      'jcr:content/cq:name': v.string(),
      'jcr:content/cq:template': v.string(),
      'jcr:content/enabled': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/jcr:description': v.string(),
      'jcr:content/jcr:lastModified': v.string(),
      'jcr:content/jcr:lastModifiedBy': v.string(),
      'jcr:content/jcr:mixinTypes': v.string(),
      'jcr:content/jcr:title': v.string(),
      'jcr:content/logLevel': v.string(),
      'jcr:content/noStatusUpdate': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/noVersioning': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/protocolConnectTimeout': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'jcr:content/protocolHTTPConnectionClosed': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/protocolHTTPExpired': v.string(),
      'jcr:content/protocolHTTPHeaders': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'jcr:content/protocolHTTPHeaders@TypeHint': v.string(),
      'jcr:content/protocolHTTPMethod': v.string(),
      'jcr:content/protocolHTTPSRelaxed': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/protocolInterface': v.string(),
      'jcr:content/protocolSocketTimeout': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'jcr:content/protocolVersion': v.string(),
      'jcr:content/proxyNTLMDomain': v.string(),
      'jcr:content/proxyNTLMHost': v.string(),
      'jcr:content/proxyHost': v.string(),
      'jcr:content/proxyPassword': v.string(),
      'jcr:content/proxyPort': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'jcr:content/proxyUser': v.string(),
      'jcr:content/queueBatchMaxSize': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'jcr:content/queueBatchMode': v.string(),
      'jcr:content/queueBatchWaitTime': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      'jcr:content/retryDelay': v.string(),
      'jcr:content/reverseReplication': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/serializationType': v.string(),
      'jcr:content/sling:resourceType': v.string(),
      'jcr:content/ssl': v.string(),
      'jcr:content/transportNTLMDomain': v.string(),
      'jcr:content/transportNTLMHost': v.string(),
      'jcr:content/transportPassword': v.string(),
      'jcr:content/transportUri': v.string(),
      'jcr:content/transportUser': v.string(),
      'jcr:content/triggerDistribute': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/triggerModified': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/triggerOnOffTime': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/triggerReceive': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/triggerSpecific': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'jcr:content/userId': v.string(),
      'jcr:primaryType': v.string(),
      ':operation': v.string(),
    }),
  ),
})

export const deleteEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: v.object({ runmode: v.string(), name: v.string() }),
})

export const postEtcTruststoreHandler = defineHandler({
  form: v.partial(v.object({ 'truststore.p12': v.file() })),
})

export const getEtcTruststoreTruststoreP12Handler = defineHandler({})

export const getLibsGraniteCoreContentLoginHtmlHandler = defineHandler({})

export const postLibsGraniteSecurityPostAuthorizablesHandler = defineHandler({
  query: v.object({
    authorizableId: v.string(),
    intermediatePath: v.string(),
    createUser: v.optional(v.string()),
    createGroup: v.optional(v.string()),
    'rep:password': v.optional(v.string()),
    'profile/givenName': v.optional(v.string()),
  }),
})

export const postLibsGraniteSecurityPostSslSetupHtmlHandler = defineHandler({
  query: v.object({
    keystorePassword: v.string(),
    keystorePasswordConfirm: v.string(),
    truststorePassword: v.string(),
    truststorePasswordConfirm: v.string(),
    httpsHostname: v.string(),
    httpsPort: v.string(),
  }),
  form: v.partial(v.object({ certificateFile: v.file(), privatekeyFile: v.file() })),
})

export const postLibsGraniteSecurityPostTruststoreHandler = defineHandler({
  query: v.partial(
    v.object({
      ':operation': v.string(),
      newPassword: v.string(),
      rePassword: v.string(),
      keyStoreType: v.string(),
      removeAlias: v.string(),
    }),
  ),
  form: v.partial(v.object({ certificate: v.file() })),
})

export const getLibsGraniteSecurityTruststoreJsonHandler = defineHandler({
  response: TruststoreInfoSchema,
})

export const postLibsReplicationTreeactivationHtmlHandler = defineHandler({
  query: v.object({
    ignoredeactivated: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    onlymodified: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    path: v.string(),
    cmd: v.optional(v.string(), 'activate'),
  }),
})

export const postSystemConsoleBundlesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.object({ action: v.string() }),
})

export const getSystemConsoleBundlesNameJsonHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: BundleInfoSchema,
})

export const getSystemConsoleConfigMgrHandler = defineHandler({})

export const postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerHandler =
  defineHandler({
    query: v.partial(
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
  })

export const postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionHandler = defineHandler({
  param: v.object({ action: v.string() }),
})

export const getSystemConsoleStatusProductinfoJsonHandler = defineHandler({})

export const getSystemHealthHandler = defineHandler({
  query: v.partial(
    v.object({
      tags: v.string(),
      combineTagsOr: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postIntermediatePathAuthorizableIdKsHtmlHandler = defineHandler({
  param: v.object({ intermediatePath: v.string(), authorizableId: v.string() }),
  query: v.partial(
    v.object({
      ':operation': v.string(),
      currentPassword: v.string(),
      newPassword: v.string(),
      rePassword: v.string(),
      keyPassword: v.string(),
      keyStorePass: v.string(),
      alias: v.string(),
      newAlias: v.string(),
      removeAlias: v.string(),
    }),
  ),
  form: v.partial(v.object({ 'cert-chain': v.file(), keyStore: v.file(), pk: v.file() })),
})

export const getIntermediatePathAuthorizableIdKsJsonHandler = defineHandler({
  param: v.object({ intermediatePath: v.string(), authorizableId: v.string() }),
})

export const getIntermediatePathAuthorizableIdKeystoreStoreP12Handler = defineHandler({
  param: v.object({ intermediatePath: v.string(), authorizableId: v.string() }),
})

export const postPathIndexHandler = defineHandler({
  param: v.object({ path: v.string() }),
  query: v.object({ 'jcr:primaryType': v.string(), ':name': v.string() }),
})

export const getPathNameHandler = defineHandler({
  param: v.object({ path: v.string(), name: v.string() }),
})

export const postPathNameHandler = defineHandler({
  param: v.object({ path: v.string(), name: v.string() }),
  query: v.partial(v.object({ ':operation': v.string(), deleteAuthorizable: v.string() })),
  form: v.partial(v.object({ file: v.file() })),
})

export const deletePathNameHandler = defineHandler({
  param: v.object({ path: v.string(), name: v.string() }),
})

export const postPathNameRwHtmlHandler = defineHandler({
  param: v.object({ path: v.string(), name: v.string() }),
  query: v.partial(v.object({ addMembers: v.string() })),
})
