import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          keyStorePassword: Type.Optional(Type.String()),
          'keyStorePassword@TypeHint': Type.Optional(Type.String()),
          'service.ranking': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'service.ranking@TypeHint': Type.Optional(Type.String()),
          idpHttpRedirect: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'idpHttpRedirect@TypeHint': Type.Optional(Type.String()),
          createUser: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'createUser@TypeHint': Type.Optional(Type.String()),
          defaultRedirectUrl: Type.Optional(Type.String()),
          'defaultRedirectUrl@TypeHint': Type.Optional(Type.String()),
          userIDAttribute: Type.Optional(Type.String()),
          'userIDAttribute@TypeHint': Type.Optional(Type.String()),
          defaultGroups: Type.Optional(Type.Array(Type.String())),
          'defaultGroups@TypeHint': Type.Optional(Type.String()),
          idpCertAlias: Type.Optional(Type.String()),
          'idpCertAlias@TypeHint': Type.Optional(Type.String()),
          addGroupMemberships: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'addGroupMemberships@TypeHint': Type.Optional(Type.String()),
          path: Type.Optional(Type.Array(Type.String())),
          'path@TypeHint': Type.Optional(Type.String()),
          synchronizeAttributes: Type.Optional(Type.Array(Type.String())),
          'synchronizeAttributes@TypeHint': Type.Optional(Type.String()),
          clockTolerance: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'clockTolerance@TypeHint': Type.Optional(Type.String()),
          groupMembershipAttribute: Type.Optional(Type.String()),
          'groupMembershipAttribute@TypeHint': Type.Optional(Type.String()),
          idpUrl: Type.Optional(Type.String()),
          'idpUrl@TypeHint': Type.Optional(Type.String()),
          logoutUrl: Type.Optional(Type.String()),
          'logoutUrl@TypeHint': Type.Optional(Type.String()),
          serviceProviderEntityId: Type.Optional(Type.String()),
          'serviceProviderEntityId@TypeHint': Type.Optional(Type.String()),
          assertionConsumerServiceURL: Type.Optional(Type.String()),
          'assertionConsumerServiceURL@TypeHint': Type.Optional(Type.String()),
          handleLogout: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'handleLogout@TypeHint': Type.Optional(Type.String()),
          spPrivateKeyAlias: Type.Optional(Type.String()),
          'spPrivateKeyAlias@TypeHint': Type.Optional(Type.String()),
          useEncryption: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'useEncryption@TypeHint': Type.Optional(Type.String()),
          nameIdFormat: Type.Optional(Type.String()),
          'nameIdFormat@TypeHint': Type.Optional(Type.String()),
          digestMethod: Type.Optional(Type.String()),
          'digestMethod@TypeHint': Type.Optional(Type.String()),
          signatureMethod: Type.Optional(Type.String()),
          'signatureMethod@TypeHint': Type.Optional(Type.String()),
          userIntermediatePath: Type.Optional(Type.String()),
          'userIntermediatePath@TypeHint': Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'pwdreset.authorizables': Type.Optional(Type.Array(Type.String())),
          'pwdreset.authorizables@TypeHint': Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'bundles.ignored': Type.Optional(Type.Array(Type.String())),
          'bundles.ignored@TypeHint': Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'org.apache.felix.https.nio': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'org.apache.felix.https.nio@TypeHint': Type.Optional(Type.String()),
          'org.apache.felix.https.keystore': Type.Optional(Type.String()),
          'org.apache.felix.https.keystore@TypeHint': Type.Optional(Type.String()),
          'org.apache.felix.https.keystore.password': Type.Optional(Type.String()),
          'org.apache.felix.https.keystore.password@TypeHint': Type.Optional(Type.String()),
          'org.apache.felix.https.keystore.key': Type.Optional(Type.String()),
          'org.apache.felix.https.keystore.key@TypeHint': Type.Optional(Type.String()),
          'org.apache.felix.https.keystore.key.password': Type.Optional(Type.String()),
          'org.apache.felix.https.keystore.key.password@TypeHint': Type.Optional(Type.String()),
          'org.apache.felix.https.truststore': Type.Optional(Type.String()),
          'org.apache.felix.https.truststore@TypeHint': Type.Optional(Type.String()),
          'org.apache.felix.https.truststore.password': Type.Optional(Type.String()),
          'org.apache.felix.https.truststore.password@TypeHint': Type.Optional(Type.String()),
          'org.apache.felix.https.clientcertificate': Type.Optional(Type.String()),
          'org.apache.felix.https.clientcertificate@TypeHint': Type.Optional(Type.String()),
          'org.apache.felix.https.enable': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'org.apache.felix.https.enable@TypeHint': Type.Optional(Type.String()),
          'org.osgi.service.http.port.secure': Type.Optional(Type.String()),
          'org.osgi.service.http.port.secure@TypeHint': Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'proxy.host': Type.Optional(Type.String()),
          'proxy.host@TypeHint': Type.Optional(Type.String()),
          'proxy.port': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          'proxy.port@TypeHint': Type.Optional(Type.String()),
          'proxy.exceptions': Type.Optional(Type.Array(Type.String())),
          'proxy.exceptions@TypeHint': Type.Optional(Type.String()),
          'proxy.enabled': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'proxy.enabled@TypeHint': Type.Optional(Type.String()),
          'proxy.user': Type.Optional(Type.String()),
          'proxy.user@TypeHint': Type.Optional(Type.String()),
          'proxy.password': Type.Optional(Type.String()),
          'proxy.password@TypeHint': Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          alias: Type.Optional(Type.String()),
          'alias@TypeHint': Type.Optional(Type.String()),
          'dav.create-absolute-uri': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'dav.create-absolute-uri@TypeHint': Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'allow.empty': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'allow.empty@TypeHint': Type.Optional(Type.String()),
          'allow.hosts': Type.Optional(Type.String()),
          'allow.hosts@TypeHint': Type.Optional(Type.String()),
          'allow.hosts.regexp': Type.Optional(Type.String()),
          'allow.hosts.regexp@TypeHint': Type.Optional(Type.String()),
          'filter.methods': Type.Optional(Type.String()),
          'filter.methods@TypeHint': Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'json.maximumresults': Type.Optional(Type.String()),
          'json.maximumresults@TypeHint': Type.Optional(Type.String()),
          'enable.html': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'enable.html@TypeHint': Type.Optional(Type.String()),
          'enable.txt': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'enable.txt@TypeHint': Type.Optional(Type.String()),
          'enable.xml': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          'enable.xml@TypeHint': Type.Optional(Type.String()),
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
    validator('param', toStandardSchemaV1(Type.Object({ configNodeName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
