import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', z.object({ intermediatePath: z.string(), authorizableId: z.string() })),
    validator(
      'query',
      z.object({
        ':operation': z.string().exactOptional(),
        currentPassword: z.string().exactOptional(),
        newPassword: z.string().exactOptional(),
        rePassword: z.string().exactOptional(),
        keyPassword: z.string().exactOptional(),
        keyStorePass: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        newAlias: z.string().exactOptional(),
        removeAlias: z.string().exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        'cert-chain': z.file().exactOptional(),
        keyStore: z.file().exactOptional(),
        pk: z.file().exactOptional(),
      }),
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
          content: { 'text/plain': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', z.object({ intermediatePath: z.string(), authorizableId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:intermediatePath/:authorizableId/keystore/store.p12',
    describeRoute({
      operationId: 'getKeystore',
      responses: {
        default: {
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator('param', z.object({ intermediatePath: z.string(), authorizableId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
