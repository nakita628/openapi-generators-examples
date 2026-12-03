import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { KeystoreInfoSchema } from '../components'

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

export const intermediatePathHandler = new Hono()
  .post(
    '/:intermediatePath/:authorizableId.ks.html',
    describeRoute({
      operationId: 'postAuthorizableKeystore',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(KeystoreInfoSchema)) } },
          description: 'Retrieved Authorizable Keystore info',
        },
        default: {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ intermediatePath: Type.String(), authorizableId: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ':operation': Type.Optional(Type.String()),
          currentPassword: Type.Optional(Type.String()),
          newPassword: Type.Optional(Type.String()),
          rePassword: Type.Optional(Type.String()),
          keyPassword: Type.Optional(Type.String()),
          keyStorePass: Type.Optional(Type.String()),
          alias: Type.Optional(Type.String()),
          newAlias: Type.Optional(Type.String()),
          removeAlias: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          'cert-chain': Type.Optional(Type.String()),
          keyStore: Type.Optional(Type.String()),
          pk: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId.ks.json',
    describeRoute({
      operationId: 'getAuthorizableKeystore',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(KeystoreInfoSchema)) } },
          description: 'Retrieved Authorizable Keystore info',
        },
        default: {
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ intermediatePath: Type.String(), authorizableId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId/keystore/store.p12',
    describeRoute({
      operationId: 'getKeystore',
      responses: {
        default: {
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ intermediatePath: Type.String(), authorizableId: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
