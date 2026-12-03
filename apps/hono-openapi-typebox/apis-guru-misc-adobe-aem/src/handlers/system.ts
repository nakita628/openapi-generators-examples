import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BundleInfoSchema, SamlConfigurationInfoSchema } from '../components'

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

export const systemHandler = new Hono()
  .post(
    '/system/console/bundles/:name',
    describeRoute({
      operationId: 'postBundle',
      responses: { default: { description: 'Default response' } },
      tags: ['console'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ action: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/console/bundles/:name.json',
    describeRoute({
      operationId: 'getBundleInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BundleInfoSchema)) },
          },
          description: 'Retrieved bundle info',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['console'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/console/configMgr',
    describeRoute({
      operationId: 'getConfigMgr',
      responses: {
        '200': {
          content: { 'text/xml': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'OK',
        },
        '5XX': { description: 'Unexpected error.' },
      },
      tags: ['console'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/console/configMgr/com.adobe.granite.auth.saml.SamlAuthenticationHandler',
    describeRoute({
      operationId: 'postSamlConfiguration',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(SamlConfigurationInfoSchema)) },
          },
          description: 'Retrieved AEM SAML Configuration',
        },
        '302': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
        default: {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['console'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          post: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          apply: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          delete: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          action: Type.Optional(Type.String()),
          $location: Type.Optional(Type.String()),
          path: Type.Optional(Type.Array(Type.String())),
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
          idpUrl: Type.Optional(Type.String()),
          idpCertAlias: Type.Optional(Type.String()),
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
          serviceProviderEntityId: Type.Optional(Type.String()),
          assertionConsumerServiceURL: Type.Optional(Type.String()),
          spPrivateKeyAlias: Type.Optional(Type.String()),
          keyStorePassword: Type.Optional(Type.String()),
          defaultRedirectUrl: Type.Optional(Type.String()),
          userIDAttribute: Type.Optional(Type.String()),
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
          groupMembershipAttribute: Type.Optional(Type.String()),
          defaultGroups: Type.Optional(Type.Array(Type.String())),
          nameIdFormat: Type.Optional(Type.String()),
          synchronizeAttributes: Type.Optional(Type.Array(Type.String())),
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
          logoutUrl: Type.Optional(Type.String()),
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
          digestMethod: Type.Optional(Type.String()),
          signatureMethod: Type.Optional(Type.String()),
          userIntermediatePath: Type.Optional(Type.String()),
          propertylist: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/system/console/jmx/com.adobe.granite:type=Repository/op/:action',
    describeRoute({
      operationId: 'postJmxRepository',
      responses: { default: { description: 'Default response' } },
      tags: ['console'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ action: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/console/status-productinfo.json',
    describeRoute({
      operationId: 'getAemProductInfo',
      responses: {
        default: {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
          description: 'Default response',
        },
      },
      tags: ['console'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/health',
    describeRoute({
      operationId: 'getAemHealthCheck',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['custom'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tags: Type.Optional(Type.String()),
          combineTagsOr: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
