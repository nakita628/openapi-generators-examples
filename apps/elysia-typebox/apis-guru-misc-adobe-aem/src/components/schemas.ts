import { t } from 'elysia'

export const BundleDataPropSchema = t.Object({
  key: t.Optional(t.String({ description: 'Bundle data key' })),
  value: t.Optional(t.String({ description: 'Bundle data value' })),
})

export const BundleDataSchema = t.Object({
  category: t.Optional(t.String({ description: 'Bundle category' })),
  fragment: t.Optional(t.Boolean({ description: 'Is bundle a fragment' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Bundle ID' })),
  name: t.Optional(t.String({ description: 'Bundle name' })),
  props: t.Optional(t.Array(BundleDataPropSchema)),
  state: t.Optional(t.String({ description: 'Bundle state value' })),
  stateRaw: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Numeric raw bundle state value' }),
  ),
  symbolicName: t.Optional(t.String({ description: 'Bundle symbolic name' })),
  version: t.Optional(t.String({ description: 'Bundle version' })),
})

export const BundleInfoSchema = t.Object({
  data: t.Optional(t.Array(BundleDataSchema)),
  s: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  status: t.Optional(t.String({ description: 'Status description of all bundles' })),
})

export const InstallStatusSchema = t.Object({
  status: t.Optional(
    t.Object({
      finished: t.Optional(t.Boolean()),
      itemCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
})

export const KeystoreChainItemsSchema = t.Object({
  issuer: t.Optional(t.String({ description: 'e.g. "CN=Admin"' })),
  notAfter: t.Optional(t.String({ description: 'e.g. "Sun Jun 30 23:59:50 AEST 2019"' })),
  notBefore: t.Optional(t.String({ description: 'e.g. "Sun Jul 01 12:00:00 AEST 2018"' })),
  serialNumber: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: '18165099476682912368' }),
  ),
  subject: t.Optional(t.String({ description: 'e.g. "CN=localhost"' })),
})

export const KeystoreItemsSchema = t.Object({
  algorithm: t.Optional(t.String({ description: 'e.g. "RSA"' })),
  alias: t.Optional(t.String({ description: 'Keystore alias name' })),
  chain: t.Optional(t.Array(KeystoreChainItemsSchema)),
  entryType: t.Optional(t.String({ description: 'e.g. "privateKey"' })),
  format: t.Optional(t.String({ description: 'e.g. "PKCS#8"' })),
})

export const KeystoreInfoSchema = t.Object({
  aliases: t.Optional(t.Array(KeystoreItemsSchema)),
  exists: t.Optional(t.Boolean({ description: "False if truststore don't exist" })),
})

export const SamlConfigurationPropertyItemsBooleanSchema = t.Object({
  description: t.Optional(t.String({ description: 'Property description' })),
  is_set: t.Optional(t.Boolean({ description: 'True if property is set' })),
  name: t.Optional(t.String({ description: 'property name' })),
  optional: t.Optional(t.Boolean({ description: 'True if optional' })),
  type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password',
    }),
  ),
  value: t.Optional(t.Boolean({ description: 'Property value' })),
})

export const SamlConfigurationPropertyItemsStringSchema = t.Object({
  description: t.Optional(t.String({ description: 'Property description' })),
  is_set: t.Optional(t.Boolean({ description: 'True if property is set' })),
  name: t.Optional(t.String({ description: 'property name' })),
  optional: t.Optional(t.Boolean({ description: 'True if optional' })),
  type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password',
    }),
  ),
  value: t.Optional(t.String({ description: 'Property value' })),
})

export const SamlConfigurationPropertyItemsLongSchema = t.Object({
  description: t.Optional(t.String({ description: 'Property description' })),
  is_set: t.Optional(t.Boolean({ description: 'True if property is set' })),
  name: t.Optional(t.String({ description: 'property name' })),
  optional: t.Optional(t.Boolean({ description: 'True if optional' })),
  type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password',
    }),
  ),
  value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Property value' })),
})

export const SamlConfigurationPropertyItemsArraySchema = t.Object({
  description: t.Optional(t.String({ description: 'Property description' })),
  is_set: t.Optional(t.Boolean({ description: 'True if property is set' })),
  name: t.Optional(t.String({ description: 'property name' })),
  optional: t.Optional(t.Boolean({ description: 'True if optional' })),
  type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Property type, 1=String, 3=long, 11=boolean, 12=Password',
    }),
  ),
  values: t.Optional(t.Array(t.String(), { description: 'Property value' })),
})

export const SamlConfigurationPropertiesSchema = t.Object({
  addGroupMemberships: t.Optional(SamlConfigurationPropertyItemsBooleanSchema),
  assertionConsumerServiceURL: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  clockTolerance: t.Optional(SamlConfigurationPropertyItemsLongSchema),
  createUser: t.Optional(SamlConfigurationPropertyItemsBooleanSchema),
  defaultGroups: t.Optional(SamlConfigurationPropertyItemsArraySchema),
  defaultRedirectUrl: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  digestMethod: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  groupMembershipAttribute: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  handleLogout: t.Optional(SamlConfigurationPropertyItemsBooleanSchema),
  idpCertAlias: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  idpHttpRedirect: t.Optional(SamlConfigurationPropertyItemsBooleanSchema),
  idpUrl: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  keyStorePassword: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  logoutUrl: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  nameIdFormat: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  path: t.Optional(SamlConfigurationPropertyItemsArraySchema),
  'service.ranking': t.Optional(SamlConfigurationPropertyItemsLongSchema),
  serviceProviderEntityId: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  signatureMethod: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  spPrivateKeyAlias: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  synchronizeAttributes: t.Optional(SamlConfigurationPropertyItemsArraySchema),
  useEncryption: t.Optional(SamlConfigurationPropertyItemsBooleanSchema),
  userIDAttribute: t.Optional(SamlConfigurationPropertyItemsStringSchema),
  userIntermediatePath: t.Optional(SamlConfigurationPropertyItemsStringSchema),
})

export const SamlConfigurationInfoSchema = t.Object({
  bundle_location: t.Optional(t.String({ description: 'needed for configuration binding' })),
  description: t.Optional(t.String({ description: 'Title' })),
  pid: t.Optional(t.String({ description: 'Persistent Identity (PID)' })),
  properties: t.Optional(SamlConfigurationPropertiesSchema),
  service_location: t.Optional(t.String({ description: 'needed for configuraiton binding' })),
  title: t.Optional(t.String({ description: 'Title' })),
})

export const TruststoreItemsSchema = t.Object({
  alias: t.Optional(t.String({ description: 'Truststore alias name' })),
  entryType: t.Optional(t.String()),
  issuer: t.Optional(t.String({ description: 'e.g. "CN=Admin"' })),
  notAfter: t.Optional(t.String({ description: 'e.g. "Sun Jun 30 23:59:50 AEST 2019"' })),
  notBefore: t.Optional(t.String({ description: 'e.g. "Sun Jul 01 12:00:00 AEST 2018"' })),
  serialNumber: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: '18165099476682912368' }),
  ),
  subject: t.Optional(t.String({ description: 'e.g. "CN=localhost"' })),
})

export const TruststoreInfoSchema = t.Object({
  aliases: t.Optional(t.Array(TruststoreItemsSchema)),
  exists: t.Optional(t.Boolean({ description: "False if truststore don't exist" })),
})
