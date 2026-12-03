import * as v from 'valibot'

export const BundleDataPropSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Bundle data key')),
      value: v.pipe(v.string(), v.description('Bundle data value')),
    }),
  ),
  v.metadata({ ref: 'BundleDataProp' }),
)

export type BundleDataProp = v.InferOutput<typeof BundleDataPropSchema>

export const BundleDataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BundleData' }),
)

export type BundleData = v.InferOutput<typeof BundleDataSchema>

export const BundleInfoSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(BundleDataSchema),
      s: v.array(v.pipe(v.number(), v.integer())),
      status: v.pipe(v.string(), v.description('Status description of all bundles')),
    }),
  ),
  v.metadata({ ref: 'BundleInfo' }),
)

export type BundleInfo = v.InferOutput<typeof BundleInfoSchema>

export const InstallStatusSchema = v.pipe(
  v.partial(
    v.object({
      status: v.partial(
        v.object({ finished: v.boolean(), itemCount: v.pipe(v.number(), v.integer()) }),
      ),
    }),
  ),
  v.metadata({ ref: 'InstallStatus' }),
)

export type InstallStatus = v.InferOutput<typeof InstallStatusSchema>

export const KeystoreChainItemsSchema = v.pipe(
  v.partial(
    v.object({
      issuer: v.pipe(v.string(), v.description('e.g. "CN=Admin"')),
      notAfter: v.pipe(v.string(), v.description('e.g. "Sun Jun 30 23:59:50 AEST 2019"')),
      notBefore: v.pipe(v.string(), v.description('e.g. "Sun Jul 01 12:00:00 AEST 2018"')),
      serialNumber: v.pipe(v.pipe(v.number(), v.integer()), v.description('18165099476682912368')),
      subject: v.pipe(v.string(), v.description('e.g. "CN=localhost"')),
    }),
  ),
  v.metadata({ ref: 'KeystoreChainItems' }),
)

export type KeystoreChainItems = v.InferOutput<typeof KeystoreChainItemsSchema>

export const KeystoreItemsSchema = v.pipe(
  v.partial(
    v.object({
      algorithm: v.pipe(v.string(), v.description('e.g. "RSA"')),
      alias: v.pipe(v.string(), v.description('Keystore alias name')),
      chain: v.array(KeystoreChainItemsSchema),
      entryType: v.pipe(v.string(), v.description('e.g. "privateKey"')),
      format: v.pipe(v.string(), v.description('e.g. "PKCS#8"')),
    }),
  ),
  v.metadata({ ref: 'KeystoreItems' }),
)

export type KeystoreItems = v.InferOutput<typeof KeystoreItemsSchema>

export const KeystoreInfoSchema = v.pipe(
  v.partial(
    v.object({
      aliases: v.array(KeystoreItemsSchema),
      exists: v.pipe(v.boolean(), v.description("False if truststore don't exist")),
    }),
  ),
  v.metadata({ ref: 'KeystoreInfo' }),
)

export type KeystoreInfo = v.InferOutput<typeof KeystoreInfoSchema>

export const SamlConfigurationPropertyItemsBooleanSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SamlConfigurationPropertyItemsBoolean' }),
)

export type SamlConfigurationPropertyItemsBoolean = v.InferOutput<
  typeof SamlConfigurationPropertyItemsBooleanSchema
>

export const SamlConfigurationPropertyItemsStringSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SamlConfigurationPropertyItemsString' }),
)

export type SamlConfigurationPropertyItemsString = v.InferOutput<
  typeof SamlConfigurationPropertyItemsStringSchema
>

export const SamlConfigurationPropertyItemsLongSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SamlConfigurationPropertyItemsLong' }),
)

export type SamlConfigurationPropertyItemsLong = v.InferOutput<
  typeof SamlConfigurationPropertyItemsLongSchema
>

export const SamlConfigurationPropertyItemsArraySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SamlConfigurationPropertyItemsArray' }),
)

export type SamlConfigurationPropertyItemsArray = v.InferOutput<
  typeof SamlConfigurationPropertyItemsArraySchema
>

export const SamlConfigurationPropertiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SamlConfigurationProperties' }),
)

export type SamlConfigurationProperties = v.InferOutput<typeof SamlConfigurationPropertiesSchema>

export const SamlConfigurationInfoSchema = v.pipe(
  v.partial(
    v.object({
      bundle_location: v.pipe(v.string(), v.description('needed for configuration binding')),
      description: v.pipe(v.string(), v.description('Title')),
      pid: v.pipe(v.string(), v.description('Persistent Identity (PID)')),
      properties: SamlConfigurationPropertiesSchema,
      service_location: v.pipe(v.string(), v.description('needed for configuraiton binding')),
      title: v.pipe(v.string(), v.description('Title')),
    }),
  ),
  v.metadata({ ref: 'SamlConfigurationInfo' }),
)

export type SamlConfigurationInfo = v.InferOutput<typeof SamlConfigurationInfoSchema>

export const TruststoreItemsSchema = v.pipe(
  v.partial(
    v.object({
      alias: v.pipe(v.string(), v.description('Truststore alias name')),
      entryType: v.string(),
      issuer: v.pipe(v.string(), v.description('e.g. "CN=Admin"')),
      notAfter: v.pipe(v.string(), v.description('e.g. "Sun Jun 30 23:59:50 AEST 2019"')),
      notBefore: v.pipe(v.string(), v.description('e.g. "Sun Jul 01 12:00:00 AEST 2018"')),
      serialNumber: v.pipe(v.pipe(v.number(), v.integer()), v.description('18165099476682912368')),
      subject: v.pipe(v.string(), v.description('e.g. "CN=localhost"')),
    }),
  ),
  v.metadata({ ref: 'TruststoreItems' }),
)

export type TruststoreItems = v.InferOutput<typeof TruststoreItemsSchema>

export const TruststoreInfoSchema = v.pipe(
  v.partial(
    v.object({
      aliases: v.array(TruststoreItemsSchema),
      exists: v.pipe(v.boolean(), v.description("False if truststore don't exist")),
    }),
  ),
  v.metadata({ ref: 'TruststoreInfo' }),
)

export type TruststoreInfo = v.InferOutput<typeof TruststoreInfoSchema>

export const AemAuthSecurityScheme = { scheme: 'basic', type: 'http' }
