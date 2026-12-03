import * as z from 'zod'

export const BundleDataPropSchema = z
  .object({
    key: z.string().meta({ description: 'Bundle data key' }).exactOptional(),
    value: z.string().meta({ description: 'Bundle data value' }).exactOptional(),
  })
  .meta({ ref: 'BundleDataProp' })

export type BundleDataProp = z.infer<typeof BundleDataPropSchema>

export const BundleDataSchema = z
  .object({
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
  .meta({ ref: 'BundleData' })

export type BundleData = z.infer<typeof BundleDataSchema>

export const BundleInfoSchema = z
  .object({
    data: z.array(BundleDataSchema).exactOptional(),
    s: z.array(z.int()).exactOptional(),
    status: z.string().meta({ description: 'Status description of all bundles' }).exactOptional(),
  })
  .meta({ ref: 'BundleInfo' })

export type BundleInfo = z.infer<typeof BundleInfoSchema>

export const InstallStatusSchema = z
  .object({
    status: z
      .object({ finished: z.boolean().exactOptional(), itemCount: z.int().exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'InstallStatus' })

export type InstallStatus = z.infer<typeof InstallStatusSchema>

export const KeystoreChainItemsSchema = z
  .object({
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
  .meta({ ref: 'KeystoreChainItems' })

export type KeystoreChainItems = z.infer<typeof KeystoreChainItemsSchema>

export const KeystoreItemsSchema = z
  .object({
    algorithm: z.string().meta({ description: 'e.g. "RSA"' }).exactOptional(),
    alias: z.string().meta({ description: 'Keystore alias name' }).exactOptional(),
    chain: z.array(KeystoreChainItemsSchema).exactOptional(),
    entryType: z.string().meta({ description: 'e.g. "privateKey"' }).exactOptional(),
    format: z.string().meta({ description: 'e.g. "PKCS#8"' }).exactOptional(),
  })
  .meta({ ref: 'KeystoreItems' })

export type KeystoreItems = z.infer<typeof KeystoreItemsSchema>

export const KeystoreInfoSchema = z
  .object({
    aliases: z.array(KeystoreItemsSchema).exactOptional(),
    exists: z.boolean().meta({ description: "False if truststore don't exist" }).exactOptional(),
  })
  .meta({ ref: 'KeystoreInfo' })

export type KeystoreInfo = z.infer<typeof KeystoreInfoSchema>

export const SamlConfigurationPropertyItemsBooleanSchema = z
  .object({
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
  .meta({ ref: 'SamlConfigurationPropertyItemsBoolean' })

export type SamlConfigurationPropertyItemsBoolean = z.infer<
  typeof SamlConfigurationPropertyItemsBooleanSchema
>

export const SamlConfigurationPropertyItemsStringSchema = z
  .object({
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
  .meta({ ref: 'SamlConfigurationPropertyItemsString' })

export type SamlConfigurationPropertyItemsString = z.infer<
  typeof SamlConfigurationPropertyItemsStringSchema
>

export const SamlConfigurationPropertyItemsLongSchema = z
  .object({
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
  .meta({ ref: 'SamlConfigurationPropertyItemsLong' })

export type SamlConfigurationPropertyItemsLong = z.infer<
  typeof SamlConfigurationPropertyItemsLongSchema
>

export const SamlConfigurationPropertyItemsArraySchema = z
  .object({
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
  .meta({ ref: 'SamlConfigurationPropertyItemsArray' })

export type SamlConfigurationPropertyItemsArray = z.infer<
  typeof SamlConfigurationPropertyItemsArraySchema
>

export const SamlConfigurationPropertiesSchema = z
  .object({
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
      description:
        'A list of default CRX groups users are added to after successful authentication.',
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
  .meta({ ref: 'SamlConfigurationProperties' })

export type SamlConfigurationProperties = z.infer<typeof SamlConfigurationPropertiesSchema>

export const SamlConfigurationInfoSchema = z
  .object({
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
  .meta({ ref: 'SamlConfigurationInfo' })

export type SamlConfigurationInfo = z.infer<typeof SamlConfigurationInfoSchema>

export const TruststoreItemsSchema = z
  .object({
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
  .meta({ ref: 'TruststoreItems' })

export type TruststoreItems = z.infer<typeof TruststoreItemsSchema>

export const TruststoreInfoSchema = z
  .object({
    aliases: z.array(TruststoreItemsSchema).exactOptional(),
    exists: z.boolean().meta({ description: "False if truststore don't exist" }).exactOptional(),
  })
  .meta({ ref: 'TruststoreInfo' })

export type TruststoreInfo = z.infer<typeof TruststoreInfoSchema>

export const AemAuthSecurityScheme = { scheme: 'basic', type: 'http' }
