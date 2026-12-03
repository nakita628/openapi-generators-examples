import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BundleDataPropSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle data key' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'Bundle data value' })),
})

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
})

export type BundleData = Schema.Schema.Type<typeof BundleDataSchema>

export const BundleInfoSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(BundleDataSchema)),
  s: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status description of all bundles' }),
  ),
})

export type BundleInfo = Schema.Schema.Type<typeof BundleInfoSchema>

export const InstallStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Struct({
      finished: Schema.optionalKey(Schema.Boolean),
      itemCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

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
})

export type KeystoreChainItems = Schema.Schema.Type<typeof KeystoreChainItemsSchema>

export const KeystoreItemsSchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.String.annotate({ description: 'e.g. "RSA"' })),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'Keystore alias name' })),
  chain: Schema.optionalKey(Schema.Array(KeystoreChainItemsSchema)),
  entryType: Schema.optionalKey(Schema.String.annotate({ description: 'e.g. "privateKey"' })),
  format: Schema.optionalKey(Schema.String.annotate({ description: 'e.g. "PKCS#8"' })),
})

export type KeystoreItems = Schema.Schema.Type<typeof KeystoreItemsSchema>

export const KeystoreInfoSchema = Schema.Struct({
  aliases: Schema.optionalKey(Schema.Array(KeystoreItemsSchema)),
  exists: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "False if truststore don't exist" }),
  ),
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type TruststoreItems = Schema.Schema.Type<typeof TruststoreItemsSchema>

export const TruststoreInfoSchema = Schema.Struct({
  aliases: Schema.optionalKey(Schema.Array(TruststoreItemsSchema)),
  exists: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "False if truststore don't exist" }),
  ),
})

export type TruststoreInfo = Schema.Schema.Type<typeof TruststoreInfoSchema>

export const AemAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const postCqactionsHtmlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ authorizableId: Schema.String, changelog: Schema.String }),
  ),
})

export const postAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigHandler =
  defineHandler({
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        keyStorePassword: Schema.optionalKey(Schema.String),
        'keyStorePassword@TypeHint': Schema.optionalKey(Schema.String),
        'service.ranking': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'service.ranking@TypeHint': Schema.optionalKey(Schema.String),
        idpHttpRedirect: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        'idpHttpRedirect@TypeHint': Schema.optionalKey(Schema.String),
        createUser: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        'createUser@TypeHint': Schema.optionalKey(Schema.String),
        defaultRedirectUrl: Schema.optionalKey(Schema.String),
        'defaultRedirectUrl@TypeHint': Schema.optionalKey(Schema.String),
        userIDAttribute: Schema.optionalKey(Schema.String),
        'userIDAttribute@TypeHint': Schema.optionalKey(Schema.String),
        defaultGroups: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        'defaultGroups@TypeHint': Schema.optionalKey(Schema.String),
        idpCertAlias: Schema.optionalKey(Schema.String),
        'idpCertAlias@TypeHint': Schema.optionalKey(Schema.String),
        addGroupMemberships: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        'addGroupMemberships@TypeHint': Schema.optionalKey(Schema.String),
        path: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        'path@TypeHint': Schema.optionalKey(Schema.String),
        synchronizeAttributes: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        'synchronizeAttributes@TypeHint': Schema.optionalKey(Schema.String),
        clockTolerance: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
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
        handleLogout: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        'handleLogout@TypeHint': Schema.optionalKey(Schema.String),
        spPrivateKeyAlias: Schema.optionalKey(Schema.String),
        'spPrivateKeyAlias@TypeHint': Schema.optionalKey(Schema.String),
        useEncryption: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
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
  })

export const postAppsSystemConfigComShinesolutionsAemPasswordresetActivatorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'pwdreset.authorizables': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'pwdreset.authorizables@TypeHint': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckHandler =
  defineHandler({
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        'bundles.ignored': Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        'bundles.ignored@TypeHint': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const postAppsSystemConfigOrgApacheFelixHttpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'org.apache.felix.https.nio': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'org.apache.felix.https.nio@TypeHint': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.keystore': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.keystore@TypeHint': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.keystore.password': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.keystore.password@TypeHint': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.keystore.key': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.keystore.key@TypeHint': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.keystore.key.password': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.keystore.key.password@TypeHint': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.truststore': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.truststore@TypeHint': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.truststore.password': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.truststore.password@TypeHint': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.clientcertificate': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.clientcertificate@TypeHint': Schema.optionalKey(Schema.String),
      'org.apache.felix.https.enable': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'org.apache.felix.https.enable@TypeHint': Schema.optionalKey(Schema.String),
      'org.osgi.service.http.port.secure': Schema.optionalKey(Schema.String),
      'org.osgi.service.http.port.secure@TypeHint': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'proxy.host': Schema.optionalKey(Schema.String),
      'proxy.host@TypeHint': Schema.optionalKey(Schema.String),
      'proxy.port': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'proxy.port@TypeHint': Schema.optionalKey(Schema.String),
      'proxy.exceptions': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'proxy.exceptions@TypeHint': Schema.optionalKey(Schema.String),
      'proxy.enabled': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'proxy.enabled@TypeHint': Schema.optionalKey(Schema.String),
      'proxy.user': Schema.optionalKey(Schema.String),
      'proxy.user@TypeHint': Schema.optionalKey(Schema.String),
      'proxy.password': Schema.optionalKey(Schema.String),
      'proxy.password@TypeHint': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletHandler =
  defineHandler({
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alias: Schema.optionalKey(Schema.String),
        'alias@TypeHint': Schema.optionalKey(Schema.String),
        'dav.create-absolute-uri': Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        'dav.create-absolute-uri@TypeHint': Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const postAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'allow.empty': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'allow.empty@TypeHint': Schema.optionalKey(Schema.String),
      'allow.hosts': Schema.optionalKey(Schema.String),
      'allow.hosts@TypeHint': Schema.optionalKey(Schema.String),
      'allow.hosts.regexp': Schema.optionalKey(Schema.String),
      'allow.hosts.regexp@TypeHint': Schema.optionalKey(Schema.String),
      'filter.methods': Schema.optionalKey(Schema.String),
      'filter.methods@TypeHint': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'json.maximumresults': Schema.optionalKey(Schema.String),
      'json.maximumresults@TypeHint': Schema.optionalKey(Schema.String),
      'enable.html': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'enable.html@TypeHint': Schema.optionalKey(Schema.String),
      'enable.txt': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'enable.txt@TypeHint': Schema.optionalKey(Schema.String),
      'enable.xml': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'enable.xml@TypeHint': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAppsSystemConfigConfigNodeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ configNodeName: Schema.String })),
})

export const getBinQuerybuilderJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      'p.limit': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      '1_property': Schema.String,
      '1_property.value': Schema.String,
    }),
  ),
})

export const postBinQuerybuilderJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      'p.limit': Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      '1_property': Schema.String,
      '1_property.value': Schema.String,
    }),
  ),
})

export const postCrxExplorerUiSetpasswordJspHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ old: Schema.String, plain: Schema.String, verify: Schema.String }),
  ),
})

export const getCrxPackmgrInstallstatusJspHandler = defineHandler({
  response: Schema.toStandardSchemaV1(InstallStatusSchema),
})

export const postCrxPackmgrServiceJspHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ cmd: Schema.String })),
})

export const postCrxPackmgrServiceJsonPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cmd: Schema.String,
      groupName: Schema.optionalKey(Schema.String),
      packageName: Schema.optionalKey(Schema.String),
      packageVersion: Schema.optionalKey(Schema.String),
      _charset_: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      recursive: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ package: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
})

export const getCrxPackmgrServiceScriptHtmlHandler = defineHandler({})

export const postCrxPackmgrUpdateJspHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      groupName: Schema.String,
      packageName: Schema.String,
      version: Schema.String,
      path: Schema.String,
      filter: Schema.optionalKey(Schema.String),
      _charset_: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCrxServerCrxDefaultJcrRoot1JsonHandler = defineHandler({})

export const getEtcPackagesGroupNameVersionZipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ group: Schema.String, name: Schema.String, version: Schema.String }),
  ),
})

export const getEtcPackagesGroupNameVersionZipJcrContentVltDefinitionFilterTidy2JsonHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ group: Schema.String, name: Schema.String, version: Schema.String }),
    ),
  })

export const getEtcReplicationAgentsRunmode1JsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String })),
})

export const getEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String, name: Schema.String })),
})

export const postEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String, name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'jcr:content/cq:distribute': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/cq:distribute@TypeHint': Schema.optionalKey(Schema.String),
      'jcr:content/cq:name': Schema.optionalKey(Schema.String),
      'jcr:content/cq:template': Schema.optionalKey(Schema.String),
      'jcr:content/enabled': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/jcr:description': Schema.optionalKey(Schema.String),
      'jcr:content/jcr:lastModified': Schema.optionalKey(Schema.String),
      'jcr:content/jcr:lastModifiedBy': Schema.optionalKey(Schema.String),
      'jcr:content/jcr:mixinTypes': Schema.optionalKey(Schema.String),
      'jcr:content/jcr:title': Schema.optionalKey(Schema.String),
      'jcr:content/logLevel': Schema.optionalKey(Schema.String),
      'jcr:content/noStatusUpdate': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/noVersioning': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/protocolConnectTimeout': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'jcr:content/protocolHTTPConnectionClosed': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/protocolHTTPExpired': Schema.optionalKey(Schema.String),
      'jcr:content/protocolHTTPHeaders': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'jcr:content/protocolHTTPHeaders@TypeHint': Schema.optionalKey(Schema.String),
      'jcr:content/protocolHTTPMethod': Schema.optionalKey(Schema.String),
      'jcr:content/protocolHTTPSRelaxed': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/protocolInterface': Schema.optionalKey(Schema.String),
      'jcr:content/protocolSocketTimeout': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'jcr:content/protocolVersion': Schema.optionalKey(Schema.String),
      'jcr:content/proxyNTLMDomain': Schema.optionalKey(Schema.String),
      'jcr:content/proxyNTLMHost': Schema.optionalKey(Schema.String),
      'jcr:content/proxyHost': Schema.optionalKey(Schema.String),
      'jcr:content/proxyPassword': Schema.optionalKey(Schema.String),
      'jcr:content/proxyPort': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'jcr:content/proxyUser': Schema.optionalKey(Schema.String),
      'jcr:content/queueBatchMaxSize': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'jcr:content/queueBatchMode': Schema.optionalKey(Schema.String),
      'jcr:content/queueBatchWaitTime': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      'jcr:content/retryDelay': Schema.optionalKey(Schema.String),
      'jcr:content/reverseReplication': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/serializationType': Schema.optionalKey(Schema.String),
      'jcr:content/sling:resourceType': Schema.optionalKey(Schema.String),
      'jcr:content/ssl': Schema.optionalKey(Schema.String),
      'jcr:content/transportNTLMDomain': Schema.optionalKey(Schema.String),
      'jcr:content/transportNTLMHost': Schema.optionalKey(Schema.String),
      'jcr:content/transportPassword': Schema.optionalKey(Schema.String),
      'jcr:content/transportUri': Schema.optionalKey(Schema.String),
      'jcr:content/transportUser': Schema.optionalKey(Schema.String),
      'jcr:content/triggerDistribute': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/triggerModified': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/triggerOnOffTime': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/triggerReceive': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/triggerSpecific': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'jcr:content/userId': Schema.optionalKey(Schema.String),
      'jcr:primaryType': Schema.optionalKey(Schema.String),
      ':operation': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteEtcReplicationAgentsRunmodeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ runmode: Schema.String, name: Schema.String })),
})

export const postEtcTruststoreHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ 'truststore.p12': Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
})

export const getEtcTruststoreTruststoreP12Handler = defineHandler({})

export const getLibsGraniteCoreContentLoginHtmlHandler = defineHandler({})

export const postLibsGraniteSecurityPostAuthorizablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorizableId: Schema.String,
      intermediatePath: Schema.String,
      createUser: Schema.optionalKey(Schema.String),
      createGroup: Schema.optionalKey(Schema.String),
      'rep:password': Schema.optionalKey(Schema.String),
      'profile/givenName': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postLibsGraniteSecurityPostSslSetupHtmlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      keystorePassword: Schema.String,
      keystorePasswordConfirm: Schema.String,
      truststorePassword: Schema.String,
      truststorePasswordConfirm: Schema.String,
      httpsHostname: Schema.String,
      httpsPort: Schema.String,
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      certificateFile: Schema.optionalKey(Schema.instanceOf(File)),
      privatekeyFile: Schema.optionalKey(Schema.instanceOf(File)),
    }),
  ),
})

export const postLibsGraniteSecurityPostTruststoreHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ':operation': Schema.optionalKey(Schema.String),
      newPassword: Schema.optionalKey(Schema.String),
      rePassword: Schema.optionalKey(Schema.String),
      keyStoreType: Schema.optionalKey(Schema.String),
      removeAlias: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ certificate: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
})

export const getLibsGraniteSecurityTruststoreJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TruststoreInfoSchema),
})

export const postLibsReplicationTreeactivationHtmlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ignoredeactivated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      onlymodified: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      path: Schema.String,
      cmd: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('activate'))),
    }),
  ),
})

export const postSystemConsoleBundlesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String })),
})

export const getSystemConsoleBundlesNameJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(BundleInfoSchema),
})

export const getSystemConsoleConfigMgrHandler = defineHandler({})

export const postSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerHandler =
  defineHandler({
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        post: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        apply: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        delete: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        action: Schema.optionalKey(Schema.String),
        $location: Schema.optionalKey(Schema.String),
        path: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        'service.ranking': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        idpUrl: Schema.optionalKey(Schema.String),
        idpCertAlias: Schema.optionalKey(Schema.String),
        idpHttpRedirect: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        serviceProviderEntityId: Schema.optionalKey(Schema.String),
        assertionConsumerServiceURL: Schema.optionalKey(Schema.String),
        spPrivateKeyAlias: Schema.optionalKey(Schema.String),
        keyStorePassword: Schema.optionalKey(Schema.String),
        defaultRedirectUrl: Schema.optionalKey(Schema.String),
        userIDAttribute: Schema.optionalKey(Schema.String),
        useEncryption: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        createUser: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        addGroupMemberships: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        groupMembershipAttribute: Schema.optionalKey(Schema.String),
        defaultGroups: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        nameIdFormat: Schema.optionalKey(Schema.String),
        synchronizeAttributes: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
        handleLogout: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        logoutUrl: Schema.optionalKey(Schema.String),
        clockTolerance: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        digestMethod: Schema.optionalKey(Schema.String),
        signatureMethod: Schema.optionalKey(Schema.String),
        userIntermediatePath: Schema.optionalKey(Schema.String),
        propertylist: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        ),
      }),
    ),
  })

export const postSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ action: Schema.String })),
})

export const getSystemConsoleStatusProductinfoJsonHandler = defineHandler({})

export const getSystemHealthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tags: Schema.optionalKey(Schema.String),
      combineTagsOr: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postIntermediatePathAuthorizableIdKsHtmlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ':operation': Schema.optionalKey(Schema.String),
      currentPassword: Schema.optionalKey(Schema.String),
      newPassword: Schema.optionalKey(Schema.String),
      rePassword: Schema.optionalKey(Schema.String),
      keyPassword: Schema.optionalKey(Schema.String),
      keyStorePass: Schema.optionalKey(Schema.String),
      alias: Schema.optionalKey(Schema.String),
      newAlias: Schema.optionalKey(Schema.String),
      removeAlias: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      'cert-chain': Schema.optionalKey(Schema.instanceOf(File)),
      keyStore: Schema.optionalKey(Schema.instanceOf(File)),
      pk: Schema.optionalKey(Schema.instanceOf(File)),
    }),
  ),
})

export const getIntermediatePathAuthorizableIdKsJsonHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
  ),
})

export const getIntermediatePathAuthorizableIdKeystoreStoreP12Handler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
  ),
})

export const postPathIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ 'jcr:primaryType': Schema.String, ':name': Schema.String }),
  ),
})

export const getPathNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
})

export const postPathNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ':operation': Schema.optionalKey(Schema.String),
      deleteAuthorizable: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
})

export const deletePathNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
})

export const postPathNameRwHtmlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ addMembers: Schema.optionalKey(Schema.String) }),
  ),
})
