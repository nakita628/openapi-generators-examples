import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', type({ intermediatePath: 'string', authorizableId: 'string' })),
    validator(
      'query',
      type({
        ':operation?': 'string',
        'currentPassword?': 'string',
        'newPassword?': 'string',
        'rePassword?': 'string',
        'keyPassword?': 'string',
        'keyStorePass?': 'string',
        'alias?': 'string',
        'newAlias?': 'string',
        'removeAlias?': 'string',
      }),
    ),
    validator('form', type({ 'cert-chain?': 'File', 'keyStore?': 'File', 'pk?': 'File' })),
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', type({ intermediatePath: 'string', authorizableId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId/keystore/store.p12',
    describeRoute({
      operationId: 'getKeystore',
      responses: {
        default: {
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', type({ intermediatePath: 'string', authorizableId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
