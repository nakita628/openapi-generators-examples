import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { KeystoreInfoSchema } from '../components'

export const intermediatePathHandler = new Hono()
  .post(
    '/:intermediatePath/:authorizableId.ks.html',
    describeRoute({
      operationId: 'postAuthorizableKeystore',
      responses: {
        '200': {
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(KeystoreInfoSchema)) },
          },
          description: 'Retrieved Authorizable Keystore info',
        },
        default: {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cert-chain': Schema.optionalKey(Schema.instanceOf(File)),
          keyStore: Schema.optionalKey(Schema.instanceOf(File)),
          pk: Schema.optionalKey(Schema.instanceOf(File)),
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
          content: {
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(KeystoreInfoSchema)) },
          },
          description: 'Retrieved Authorizable Keystore info',
        },
        default: {
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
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
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ intermediatePath: Schema.String, authorizableId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
