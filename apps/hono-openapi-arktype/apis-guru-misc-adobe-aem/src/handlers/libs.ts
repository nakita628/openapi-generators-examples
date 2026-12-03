import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TruststoreInfoSchema } from '../components'

export const libsHandler = new Hono()
  .get(
    '/libs/granite/core/content/login.html',
    describeRoute({
      operationId: 'getLoginPage',
      responses: {
        default: {
          content: { 'text/html': { schema: resolver(type('string')) } },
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
          content: { 'text/html': { schema: resolver(type('string')) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'query',
      type({
        authorizableId: 'string',
        intermediatePath: 'string',
        'createUser?': 'string',
        'createGroup?': 'string',
        'rep:password?': 'string',
        'profile/givenName?': 'string',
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
          description: 'Default response',
        },
      },
      tags: ['granite'],
    }),
    validator(
      'query',
      type({
        keystorePassword: 'string',
        keystorePasswordConfirm: 'string',
        truststorePassword: 'string',
        truststorePasswordConfirm: 'string',
        httpsHostname: 'string',
        httpsPort: 'string',
      }),
    ),
    validator('form', type({ 'certificateFile?': 'File', 'privatekeyFile?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/truststore',
    describeRoute({
      operationId: 'postTruststore',
      responses: {
        default: {
          content: { 'text/plain': { schema: resolver(type('string')) } },
          description: 'Default response',
        },
      },
      tags: ['sling'],
    }),
    validator(
      'query',
      type({
        ':operation?': 'string',
        'newPassword?': 'string',
        'rePassword?': 'string',
        'keyStoreType?': 'string',
        'removeAlias?': 'string',
      }),
    ),
    validator('form', type({ 'certificate?': 'File' })),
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
          content: { 'application/json': { schema: resolver(type('string')) } },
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
      type({
        ignoredeactivated: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        onlymodified: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        path: 'string',
        cmd: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
