import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TruststoreInfoSchema } from '../components'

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

export const libsHandler = new Hono()
  .get(
    '/libs/granite/core/content/login.html',
    describeRoute({
      operationId: 'getLoginPage',
      responses: {
        default: {
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      security: [],
      tags: ['cq'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/authorizables',
    describeRoute({
      operationId: 'postAuthorizables',
      responses: {
        default: {
          content: { 'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          authorizableId: Type.String(),
          intermediatePath: Type.String(),
          createUser: Type.Optional(Type.String()),
          createGroup: Type.Optional(Type.String()),
          'rep:password': Type.Optional(Type.String()),
          'profile/givenName': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/sslSetup.html',
    describeRoute({
      operationId: 'sslSetup',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['granite'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          keystorePassword: Type.String(),
          keystorePasswordConfirm: Type.String(),
          truststorePassword: Type.String(),
          truststorePasswordConfirm: Type.String(),
          httpsHostname: Type.String(),
          httpsPort: Type.String(),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          certificateFile: Type.Optional(Type.String()),
          privatekeyFile: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/truststore',
    describeRoute({
      operationId: 'postTruststore',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ':operation': Type.Optional(Type.String()),
          newPassword: Type.Optional(Type.String()),
          rePassword: Type.Optional(Type.String()),
          keyStoreType: Type.Optional(Type.String()),
          removeAlias: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(Type.Object({ certificate: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/libs/granite/security/truststore.json',
    describeRoute({
      operationId: 'getTruststoreInfo',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TruststoreInfoSchema)) },
          },
          description: 'Retrieved AEM Truststore info',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/replication/treeactivation.html',
    describeRoute({
      operationId: 'postTreeActivation',
      responses: { default: { description: 'Default response' } },
      tags: ['sling'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ignoredeactivated: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          onlymodified: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          path: Type.String(),
          cmd: Type.Optional(Type.String({ default: 'activate' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
