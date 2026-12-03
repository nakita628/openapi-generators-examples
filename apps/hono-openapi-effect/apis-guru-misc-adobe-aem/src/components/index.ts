import { Schema } from 'effect'

export const BundleDataPropSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle data key' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle data value' })),
}).annotate({ identifier: 'BundleDataProp' })

export type BundleDataProp = Schema.Schema.Type<typeof BundleDataPropSchema>

export const BundleDataSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle category' })),
  fragment: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is bundle a fragment' })),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Bundle ID' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle name' })),
  props: Schema.optionalKey(Schema.Array(BundleDataPropSchema)),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle state value' })),
  stateRaw: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric raw bundle state value' }),
  ),
  symbolicName: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle symbolic name' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle version' })),
}).annotate({ identifier: 'BundleData' })

export type BundleData = Schema.Schema.Type<typeof BundleDataSchema>

export const BundleInfoSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(BundleDataSchema)),
  s: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status description of all bundles' }),
  ),
}).annotate({ identifier: 'BundleInfo' })

export type BundleInfo = Schema.Schema.Type<typeof BundleInfoSchema>

export const InstallStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Struct({
      finished: Schema.optionalKey(Schema.Boolean),
      itemCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
}).annotate({ identifier: 'InstallStatus' })

export type InstallStatus = Schema.Schema.Type<typeof InstallStatusSchema>

export const KeystoreChainItemsSchema = Schema.Struct({
  issuer: Schema.optionalKey(Schema.String.annotate({ description: 'e.g. "CN=Admin"' })),
  notAfter: Schema.optionalKey(
    Schema.String.annotate({ description: 'e.g. "Sun Jun 30 23:59:50 AEST 2019"' }),
  ),
  notBefore: Schema.optionalKey(
    Schema.String.annotate({ description: 'e.g. "Sun Jul 01 12:00:00 AEST 2018"' }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '18165099476682912368' }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'e.g. "CN=localhost"' })),
}).annotate({ identifier: 'KeystoreChainItems' })

export type KeystoreChainItems = Schema.Schema.Type<typeof KeystoreChainItemsSchema>

export const KeystoreItemsSchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.String.annotate({ description: 'e.g. "RSA"' })),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'Keystore alias name' })),
  chain: Schema.optionalKey(Schema.Array(KeystoreChainItemsSchema)),
  entryType: Schema.optionalKey(Schema.String.annotate({ description: 'e.g. "privateKey"' })),
  format: Schema.optionalKey(Schema.String.annotate({ description: 'e.g. "PKCS#8"' })),
}).annotate({ identifier: 'KeystoreItems' })

export type KeystoreItems = Schema.Schema.Type<typeof KeystoreItemsSchema>

export const KeystoreInfoSchema = Schema.Struct({
  aliases: Schema.optionalKey(Schema.Array(KeystoreItemsSchema)),
  exists: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "False if truststore don't exist" }),
  ),
}).annotate({ identifier: 'KeystoreInfo' })

export type KeystoreInfo = Schema.Schema.Type<typeof KeystoreInfoSchema>

export const SamlConfigurationPropertyItemsBooleanSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Property description' })),
  is_set: Schema.optionalKey(Schema.Boolean.annotate({ description: 'True if property is set' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'property name' })),
  optional: Schema.optionalKey(Schema.Boolean.annotate({ description: 'True if optional' })),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password',
    }),
  ),
  value: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Property value' })),
}).annotate({ identifier: 'SamlConfigurationPropertyItemsBoolean' })

export type SamlConfigurationPropertyItemsBoolean = Schema.Schema.Type<
  typeof SamlConfigurationPropertyItemsBooleanSchema
>

export const SamlConfigurationPropertyItemsStringSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Property description' })),
  is_set: Schema.optionalKey(Schema.Boolean.annotate({ description: 'True if property is set' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'property name' })),
  optional: Schema.optionalKey(Schema.Boolean.annotate({ description: 'True if optional' })),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password',
    }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Property value' })),
}).annotate({ identifier: 'SamlConfigurationPropertyItemsString' })

export type SamlConfigurationPropertyItemsString = Schema.Schema.Type<
  typeof SamlConfigurationPropertyItemsStringSchema
>

export const SamlConfigurationPropertyItemsLongSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Property description' })),
  is_set: Schema.optionalKey(Schema.Boolean.annotate({ description: 'True if property is set' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'property name' })),
  optional: Schema.optionalKey(Schema.Boolean.annotate({ description: 'True if optional' })),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Property value' }),
  ),
}).annotate({ identifier: 'SamlConfigurationPropertyItemsLong' })

export type SamlConfigurationPropertyItemsLong = Schema.Schema.Type<
  typeof SamlConfigurationPropertyItemsLongSchema
>

export const SamlConfigurationPropertyItemsArraySchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Property description' })),
  is_set: Schema.optionalKey(Schema.Boolean.annotate({ description: 'True if property is set' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'property name' })),
  optional: Schema.optionalKey(Schema.Boolean.annotate({ description: 'True if optional' })),
  type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password',
    }),
  ),
  values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Property value' }),
  ),
}).annotate({ identifier: 'SamlConfigurationPropertyItemsArray' })

export type SamlConfigurationPropertyItemsArray = Schema.Schema.Type<
  typeof SamlConfigurationPropertyItemsArraySchema
>

export const SamlConfigurationPropertiesSchema = Schema.Struct({
  addGroupMemberships: Schema.optionalKey(
    SamlConfigurationPropertyItemsBooleanSchema.annotate({
      description:
        'Whether or not a user should be automatically added to CRX groups after successful authentication.',
    }),
  ),
  assertionConsumerServiceURL: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description:
        'The (optional) AssertionConsumerServiceURL attribute of an Authn request specifies the location to which a  message MUST be sent to the requester.',
    }),
  ),
  clockTolerance: Schema.optionalKey(
    SamlConfigurationPropertyItemsLongSchema.annotate({
      description:
        'Time tolerance in seconds to compensate clock skew between IDP and SP when validating Assertions.',
    }),
  ),
  createUser: Schema.optionalKey(
    SamlConfigurationPropertyItemsBooleanSchema.annotate({
      description: 'Whether or not to autocreate nonexisting users in the repository.',
    }),
  ),
  defaultGroups: Schema.optionalKey(
    SamlConfigurationPropertyItemsArraySchema.annotate({
      description:
        'A list of default CRX groups users are added to after successful authentication.',
    }),
  ),
  defaultRedirectUrl: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description: 'The default location to redirect to after successful authentication.',
    }),
  ),
  digestMethod: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description: 'The digest algorithm to use when signing a SAML message.',
    }),
  ),
  groupMembershipAttribute: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description:
        'The name of the attribute containing a list of CRX groups this user should be added to.',
    }),
  ),
  handleLogout: Schema.optionalKey(
    SamlConfigurationPropertyItemsBooleanSchema.annotate({
      description:
        'Whether or not logout (dropCredentials) requests will be processed by this handler.',
    }),
  ),
  idpCertAlias: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description:
        "The alias of the IdP's certificate in the global truststore. If this property is empty the authentication handler is disabled.",
    }),
  ),
  idpHttpRedirect: Schema.optionalKey(
    SamlConfigurationPropertyItemsBooleanSchema.annotate({
      description:
        'Use an HTTP Redirect to the IDP URL instead of sending an AuthnRequest-message to request credentials. Use this for IDP initiated authentication.',
    }),
  ),
  idpUrl: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description:
        'URL of the IDP where the SAML Authentication Request should be sent to. If this property is empty the authentication handler is disabled. (idpUrl)',
    }),
  ),
  keyStorePassword: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description: "The password of the key-store of the 'authentication-service' system user.",
    }),
  ),
  logoutUrl: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description:
        "URL of the IDP where the SAML Logout Request should be sent to. If this property is empty the authentication handler won't handle logouts.",
    }),
  ),
  nameIdFormat: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description:
        'The value of the NameIDPolicy format parameter to send in the AuthnRequest message.',
    }),
  ),
  path: Schema.optionalKey(
    SamlConfigurationPropertyItemsArraySchema.annotate({
      description:
        'Repository path for which this authentication handler should be used by Sling. If this is empty, the authentication handler will be disabled.',
    }),
  ),
  'service.ranking': Schema.optionalKey(
    SamlConfigurationPropertyItemsLongSchema.annotate({
      description:
        'OSGi Framework Service Ranking value to indicate the order in which to call this service. This is an int value where higher values designate higher precedence. Default value is 0.',
    }),
  ),
  serviceProviderEntityId: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description:
        'ID which uniquely identifies this service provider with the identity provider. If this property is empty the authentication handler is disabled.',
    }),
  ),
  signatureMethod: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description: 'The signature algorithm to use when signing a SAML message.',
    }),
  ),
  spPrivateKeyAlias: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description:
        "The alias of the SP's private key in the key-store of the 'authentication-service' system user. If this property is empty the handler will not be able to sign or decrypt messages.",
    }),
  ),
  synchronizeAttributes: Schema.optionalKey(
    SamlConfigurationPropertyItemsArraySchema.annotate({
      description:
        'A list of attribute mappings (in the format \\attributename=path/relative/to/user/node\\) which should be stored in the repository on user-synchronization.',
    }),
  ),
  useEncryption: Schema.optionalKey(
    SamlConfigurationPropertyItemsBooleanSchema.annotate({
      description:
        "Whether or not this authentication handler expects encrypted SAML assertions. If this is enabled the SP's private key must be provided in the key-store of the 'authentication-service' system user (see SP Private Key Alias above).",
    }),
  ),
  userIDAttribute: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description:
        'The name of the attribute containing the user ID used to authenticate and create the user in the CRX repository. Leave empty to use the Subject:NameId.',
    }),
  ),
  userIntermediatePath: Schema.optionalKey(
    SamlConfigurationPropertyItemsStringSchema.annotate({
      description: 'User intermediate path to store created users.',
    }),
  ),
}).annotate({ identifier: 'SamlConfigurationProperties' })

export type SamlConfigurationProperties = Schema.Schema.Type<
  typeof SamlConfigurationPropertiesSchema
>

export const SamlConfigurationInfoSchema = Schema.Struct({
  bundle_location: Schema.optionalKey(
    Schema.String.annotate({ description: 'needed for configuration binding' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
  pid: Schema.optionalKey(Schema.String.annotate({ description: 'Persistent Identity (PID)' })),
  properties: Schema.optionalKey(SamlConfigurationPropertiesSchema),
  service_location: Schema.optionalKey(
    Schema.String.annotate({ description: 'needed for configuraiton binding' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
}).annotate({ identifier: 'SamlConfigurationInfo' })

export type SamlConfigurationInfo = Schema.Schema.Type<typeof SamlConfigurationInfoSchema>

export const TruststoreItemsSchema = Schema.Struct({
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'Truststore alias name' })),
  entryType: Schema.optionalKey(Schema.String),
  issuer: Schema.optionalKey(Schema.String.annotate({ description: 'e.g. "CN=Admin"' })),
  notAfter: Schema.optionalKey(
    Schema.String.annotate({ description: 'e.g. "Sun Jun 30 23:59:50 AEST 2019"' }),
  ),
  notBefore: Schema.optionalKey(
    Schema.String.annotate({ description: 'e.g. "Sun Jul 01 12:00:00 AEST 2018"' }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: '18165099476682912368' }),
  ),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'e.g. "CN=localhost"' })),
}).annotate({ identifier: 'TruststoreItems' })

export type TruststoreItems = Schema.Schema.Type<typeof TruststoreItemsSchema>

export const TruststoreInfoSchema = Schema.Struct({
  aliases: Schema.optionalKey(Schema.Array(TruststoreItemsSchema)),
  exists: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "False if truststore don't exist" }),
  ),
}).annotate({ identifier: 'TruststoreInfo' })

export type TruststoreInfo = Schema.Schema.Type<typeof TruststoreInfoSchema>

export const AemAuthSecurityScheme = { scheme: 'basic', type: 'http' }
