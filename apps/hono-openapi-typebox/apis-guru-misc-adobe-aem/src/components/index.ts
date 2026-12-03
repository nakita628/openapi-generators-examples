import { Type, type Static } from 'typebox'

export const BundleDataPropSchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Bundle data key' })),
    value: Type.Optional(Type.String({ description: 'Bundle data value' })),
  },
  { ref: 'BundleDataProp' },
)

export type BundleDataProp = Static<typeof BundleDataPropSchema>

export const BundleDataSchema = Type.Object(
  {
    category: Type.Optional(Type.String({ description: 'Bundle category' })),
    fragment: Type.Optional(Type.Boolean({ description: 'Is bundle a fragment' })),
    id: Type.Optional(Type.Integer({ description: 'Bundle ID' })),
    name: Type.Optional(Type.String({ description: 'Bundle name' })),
    props: Type.Optional(Type.Array(BundleDataPropSchema)),
    state: Type.Optional(Type.String({ description: 'Bundle state value' })),
    stateRaw: Type.Optional(Type.Integer({ description: 'Numeric raw bundle state value' })),
    symbolicName: Type.Optional(Type.String({ description: 'Bundle symbolic name' })),
    version: Type.Optional(Type.String({ description: 'Bundle version' })),
  },
  { ref: 'BundleData' },
)

export type BundleData = Static<typeof BundleDataSchema>

export const BundleInfoSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(BundleDataSchema)),
    s: Type.Optional(Type.Array(Type.Integer())),
    status: Type.Optional(Type.String({ description: 'Status description of all bundles' })),
  },
  { ref: 'BundleInfo' },
)

export type BundleInfo = Static<typeof BundleInfoSchema>

export const InstallStatusSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Object({
        finished: Type.Optional(Type.Boolean()),
        itemCount: Type.Optional(Type.Integer()),
      }),
    ),
  },
  { ref: 'InstallStatus' },
)

export type InstallStatus = Static<typeof InstallStatusSchema>

export const KeystoreChainItemsSchema = Type.Object(
  {
    issuer: Type.Optional(Type.String({ description: 'e.g. "CN=Admin"' })),
    notAfter: Type.Optional(Type.String({ description: 'e.g. "Sun Jun 30 23:59:50 AEST 2019"' })),
    notBefore: Type.Optional(Type.String({ description: 'e.g. "Sun Jul 01 12:00:00 AEST 2018"' })),
    serialNumber: Type.Optional(Type.Integer({ description: '18165099476682912368' })),
    subject: Type.Optional(Type.String({ description: 'e.g. "CN=localhost"' })),
  },
  { ref: 'KeystoreChainItems' },
)

export type KeystoreChainItems = Static<typeof KeystoreChainItemsSchema>

export const KeystoreItemsSchema = Type.Object(
  {
    algorithm: Type.Optional(Type.String({ description: 'e.g. "RSA"' })),
    alias: Type.Optional(Type.String({ description: 'Keystore alias name' })),
    chain: Type.Optional(Type.Array(KeystoreChainItemsSchema)),
    entryType: Type.Optional(Type.String({ description: 'e.g. "privateKey"' })),
    format: Type.Optional(Type.String({ description: 'e.g. "PKCS#8"' })),
  },
  { ref: 'KeystoreItems' },
)

export type KeystoreItems = Static<typeof KeystoreItemsSchema>

export const KeystoreInfoSchema = Type.Object(
  {
    aliases: Type.Optional(Type.Array(KeystoreItemsSchema)),
    exists: Type.Optional(Type.Boolean({ description: "False if truststore don't exist" })),
  },
  { ref: 'KeystoreInfo' },
)

export type KeystoreInfo = Static<typeof KeystoreInfoSchema>

export const SamlConfigurationPropertyItemsBooleanSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Property description' })),
    is_set: Type.Optional(Type.Boolean({ description: 'True if property is set' })),
    name: Type.Optional(Type.String({ description: 'property name' })),
    optional: Type.Optional(Type.Boolean({ description: 'True if optional' })),
    type: Type.Optional(
      Type.Integer({ description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password' }),
    ),
    value: Type.Optional(Type.Boolean({ description: 'Property value' })),
  },
  { ref: 'SamlConfigurationPropertyItemsBoolean' },
)

export type SamlConfigurationPropertyItemsBoolean = Static<
  typeof SamlConfigurationPropertyItemsBooleanSchema
>

export const SamlConfigurationPropertyItemsStringSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Property description' })),
    is_set: Type.Optional(Type.Boolean({ description: 'True if property is set' })),
    name: Type.Optional(Type.String({ description: 'property name' })),
    optional: Type.Optional(Type.Boolean({ description: 'True if optional' })),
    type: Type.Optional(
      Type.Integer({ description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password' }),
    ),
    value: Type.Optional(Type.String({ description: 'Property value' })),
  },
  { ref: 'SamlConfigurationPropertyItemsString' },
)

export type SamlConfigurationPropertyItemsString = Static<
  typeof SamlConfigurationPropertyItemsStringSchema
>

export const SamlConfigurationPropertyItemsLongSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Property description' })),
    is_set: Type.Optional(Type.Boolean({ description: 'True if property is set' })),
    name: Type.Optional(Type.String({ description: 'property name' })),
    optional: Type.Optional(Type.Boolean({ description: 'True if optional' })),
    type: Type.Optional(
      Type.Integer({ description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password' }),
    ),
    value: Type.Optional(Type.Integer({ description: 'Property value' })),
  },
  { ref: 'SamlConfigurationPropertyItemsLong' },
)

export type SamlConfigurationPropertyItemsLong = Static<
  typeof SamlConfigurationPropertyItemsLongSchema
>

export const SamlConfigurationPropertyItemsArraySchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'Property description' })),
    is_set: Type.Optional(Type.Boolean({ description: 'True if property is set' })),
    name: Type.Optional(Type.String({ description: 'property name' })),
    optional: Type.Optional(Type.Boolean({ description: 'True if optional' })),
    type: Type.Optional(
      Type.Integer({ description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password' }),
    ),
    values: Type.Optional(Type.Array(Type.String(), { description: 'Property value' })),
  },
  { ref: 'SamlConfigurationPropertyItemsArray' },
)

export type SamlConfigurationPropertyItemsArray = Static<
  typeof SamlConfigurationPropertyItemsArraySchema
>

export const SamlConfigurationPropertiesSchema = Type.Object(
  {
    addGroupMemberships: Type.Optional(SamlConfigurationPropertyItemsBooleanSchema),
    assertionConsumerServiceURL: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    clockTolerance: Type.Optional(SamlConfigurationPropertyItemsLongSchema),
    createUser: Type.Optional(SamlConfigurationPropertyItemsBooleanSchema),
    defaultGroups: Type.Optional(SamlConfigurationPropertyItemsArraySchema),
    defaultRedirectUrl: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    digestMethod: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    groupMembershipAttribute: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    handleLogout: Type.Optional(SamlConfigurationPropertyItemsBooleanSchema),
    idpCertAlias: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    idpHttpRedirect: Type.Optional(SamlConfigurationPropertyItemsBooleanSchema),
    idpUrl: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    keyStorePassword: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    logoutUrl: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    nameIdFormat: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    path: Type.Optional(SamlConfigurationPropertyItemsArraySchema),
    'service.ranking': Type.Optional(SamlConfigurationPropertyItemsLongSchema),
    serviceProviderEntityId: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    signatureMethod: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    spPrivateKeyAlias: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    synchronizeAttributes: Type.Optional(SamlConfigurationPropertyItemsArraySchema),
    useEncryption: Type.Optional(SamlConfigurationPropertyItemsBooleanSchema),
    userIDAttribute: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
    userIntermediatePath: Type.Optional(SamlConfigurationPropertyItemsStringSchema),
  },
  { ref: 'SamlConfigurationProperties' },
)

export type SamlConfigurationProperties = Static<typeof SamlConfigurationPropertiesSchema>

export const SamlConfigurationInfoSchema = Type.Object(
  {
    bundle_location: Type.Optional(
      Type.String({ description: 'needed for configuration binding' }),
    ),
    description: Type.Optional(Type.String({ description: 'Title' })),
    pid: Type.Optional(Type.String({ description: 'Persistent Identity (PID)' })),
    properties: Type.Optional(SamlConfigurationPropertiesSchema),
    service_location: Type.Optional(
      Type.String({ description: 'needed for configuraiton binding' }),
    ),
    title: Type.Optional(Type.String({ description: 'Title' })),
  },
  { ref: 'SamlConfigurationInfo' },
)

export type SamlConfigurationInfo = Static<typeof SamlConfigurationInfoSchema>

export const TruststoreItemsSchema = Type.Object(
  {
    alias: Type.Optional(Type.String({ description: 'Truststore alias name' })),
    entryType: Type.Optional(Type.String()),
    issuer: Type.Optional(Type.String({ description: 'e.g. "CN=Admin"' })),
    notAfter: Type.Optional(Type.String({ description: 'e.g. "Sun Jun 30 23:59:50 AEST 2019"' })),
    notBefore: Type.Optional(Type.String({ description: 'e.g. "Sun Jul 01 12:00:00 AEST 2018"' })),
    serialNumber: Type.Optional(Type.Integer({ description: '18165099476682912368' })),
    subject: Type.Optional(Type.String({ description: 'e.g. "CN=localhost"' })),
  },
  { ref: 'TruststoreItems' },
)

export type TruststoreItems = Static<typeof TruststoreItemsSchema>

export const TruststoreInfoSchema = Type.Object(
  {
    aliases: Type.Optional(Type.Array(TruststoreItemsSchema)),
    exists: Type.Optional(Type.Boolean({ description: "False if truststore don't exist" })),
  },
  { ref: 'TruststoreInfo' },
)

export type TruststoreInfo = Static<typeof TruststoreInfoSchema>

export const AemAuthSecurityScheme = { scheme: 'basic', type: 'http' }
