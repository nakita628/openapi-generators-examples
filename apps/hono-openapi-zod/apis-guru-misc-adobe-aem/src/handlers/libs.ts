import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TruststoreInfoSchema } from '../components'

export const libsHandler = new Hono()
  .get(
    '/libs/granite/core/content/login.html',
    describeRoute({
      operationId: 'getLoginPage',
      responses: {
        default: {
          content: { 'text/html': { schema: resolver(z.string()) } },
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
          content: { 'text/html': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'query',
      z.object({
        authorizableId: z.string(),
        intermediatePath: z.string(),
        createUser: z.string().exactOptional(),
        createGroup: z.string().exactOptional(),
        'rep:password': z.string().exactOptional(),
        'profile/givenName': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/sslSetup.html',
    describeRoute({
      operationId: 'sslSetup',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['granite'],
    }),
    validator(
      'query',
      z.object({
        keystorePassword: z.string(),
        keystorePasswordConfirm: z.string(),
        truststorePassword: z.string(),
        truststorePasswordConfirm: z.string(),
        httpsHostname: z.string(),
        httpsPort: z.string(),
      }),
    ),
    validator(
      'form',
      z.object({
        certificateFile: z.file().exactOptional(),
        privatekeyFile: z.file().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/truststore',
    describeRoute({
      operationId: 'postTruststore',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'query',
      z.object({
        ':operation': z.string().exactOptional(),
        newPassword: z.string().exactOptional(),
        rePassword: z.string().exactOptional(),
        keyStoreType: z.string().exactOptional(),
        removeAlias: z.string().exactOptional(),
      }),
    ),
    validator('form', z.object({ certificate: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/libs/granite/security/truststore.json',
    describeRoute({
      operationId: 'getTruststoreInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TruststoreInfoSchema) } },
          description: 'Retrieved AEM Truststore info',
        },
        default: {
          content: { 'application/json': { schema: resolver(z.string()) } },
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
      z.object({
        ignoredeactivated: z.stringbool(),
        onlymodified: z.stringbool(),
        path: z.string(),
        cmd: z.string().default('activate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
