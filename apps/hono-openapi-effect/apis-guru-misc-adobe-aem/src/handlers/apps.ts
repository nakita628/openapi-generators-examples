import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const appsHandler = new Hono()
  .post(
    '/apps/system/config/com.adobe.granite.auth.saml.SamlAuthenticationHandler.config',
    describeRoute({
      operationId: 'postConfigAdobeGraniteSamlAuthenticationHandler',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/com.shinesolutions.aem.passwordreset.Activator',
    describeRoute({
      operationId: 'postConfigAemPasswordReset',
      responses: { default: { description: 'Default response' } },
      tags: ['custom'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'pwdreset.authorizables': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'pwdreset.authorizables@TypeHint': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck',
    describeRoute({
      operationId: 'postConfigAemHealthCheckServlet',
      responses: { default: { description: 'Default response' } },
      tags: ['custom'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'bundles.ignored': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'bundles.ignored@TypeHint': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/org.apache.felix.http',
    describeRoute({
      operationId: 'postConfigApacheFelixJettyBasedHttpService',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
          'org.apache.felix.https.keystore.key.password@TypeHint': Schema.optionalKey(
            Schema.String,
          ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/org.apache.http.proxyconfigurator.config',
    describeRoute({
      operationId: 'postConfigApacheHttpComponentsProxyConfiguration',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet',
    describeRoute({
      operationId: 'postConfigApacheSlingDavExServlet',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/org.apache.sling.security.impl.ReferrerFilter',
    describeRoute({
      operationId: 'postConfigApacheSlingReferrerFilter',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/org.apache.sling.servlets.get.DefaultGetServlet',
    describeRoute({
      operationId: 'postConfigApacheSlingGetServlet',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apps/system/config/:configNodeName',
    describeRoute({
      operationId: 'postConfigProperty',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ configNodeName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
