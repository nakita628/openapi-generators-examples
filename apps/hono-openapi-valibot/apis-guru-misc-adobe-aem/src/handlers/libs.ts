import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { TruststoreInfoSchema } from '../components'

export const libsHandler = new Hono()
  .get(
    '/libs/granite/core/content/login.html',
    describeRoute({
      operationId: 'getLoginPage',
      responses: {
        default: {
          content: { 'text/html': { schema: resolver(v.string()) } },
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
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'query',
      v.object({
        authorizableId: v.string(),
        intermediatePath: v.string(),
        createUser: v.optional(v.string()),
        createGroup: v.optional(v.string()),
        'rep:password': v.optional(v.string()),
        'profile/givenName': v.optional(v.string()),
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['granite'],
    }),
    validator(
      'query',
      v.object({
        keystorePassword: v.string(),
        keystorePasswordConfirm: v.string(),
        truststorePassword: v.string(),
        truststorePasswordConfirm: v.string(),
        httpsHostname: v.string(),
        httpsPort: v.string(),
      }),
    ),
    validator('form', v.partial(v.object({ certificateFile: v.file(), privatekeyFile: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/truststore',
    describeRoute({
      operationId: 'postTruststore',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(v.string()) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ':operation': v.string(),
          newPassword: v.string(),
          rePassword: v.string(),
          keyStoreType: v.string(),
          removeAlias: v.string(),
        }),
      ),
    ),
    validator('form', v.partial(v.object({ certificate: v.file() }))),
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
          content: { 'application/json': { schema: resolver(v.string()) } },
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
      v.object({
        ignoredeactivated: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        onlymodified: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        path: v.string(),
        cmd: v.optional(v.string(), 'activate'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
