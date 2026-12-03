import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { KeystoreInfoSchema } from '../components'

export const intermediatePathHandler = new Hono()
  .post(
    '/:intermediatePath/:authorizableId.ks.html',
    describeRoute({
      operationId: 'postAuthorizableKeystore',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(KeystoreInfoSchema) } },
          description: 'Retrieved Authorizable Keystore info',
        },
        default: {
          content: { 'text/plain': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', v.object({ intermediatePath: v.string(), authorizableId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          ':operation': v.string(),
          currentPassword: v.string(),
          newPassword: v.string(),
          rePassword: v.string(),
          keyPassword: v.string(),
          keyStorePass: v.string(),
          alias: v.string(),
          newAlias: v.string(),
          removeAlias: v.string(),
        }),
      ),
    ),
    validator(
      'form',
      v.partial(v.object({ 'cert-chain': v.file(), keyStore: v.file(), pk: v.file() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId.ks.json',
    describeRoute({
      operationId: 'getAuthorizableKeystore',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(KeystoreInfoSchema) } },
          description: 'Retrieved Authorizable Keystore info',
        },
        default: {
          content: { 'text/plain': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', v.object({ intermediatePath: v.string(), authorizableId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId/keystore/store.p12',
    describeRoute({
      operationId: 'getKeystore',
      responses: {
        default: {
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', v.object({ intermediatePath: v.string(), authorizableId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
