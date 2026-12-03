import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BundleInfoSchema, SamlConfigurationInfoSchema } from '../components'

export const systemHandler = new Hono()
  .post(
    '/system/console/bundles/:name',
    describeRoute({
      operationId: 'postBundle',
      responses: { default: { description: 'Default response' } },
      tags: ['console'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ action: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/console/bundles/:name.json',
    describeRoute({
      operationId: 'getBundleInfo',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BundleInfoSchema) } },
          description: 'Retrieved bundle info',
        },
        default: {
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['console'],
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/console/configMgr',
    describeRoute({
      operationId: 'getConfigMgr',
      responses: {
        '200': { content: { 'text/xml': { schema: resolver(z.string()) } }, description: 'OK' },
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
          content: { 'text/plain': { schema: resolver(SamlConfigurationInfoSchema) } },
          description: 'Retrieved AEM SAML Configuration',
        },
        '302': {
          content: { 'text/plain': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
        default: {
          content: { 'text/plain': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['console'],
    }),
    validator(
      'query',
      z.object({
        post: z.stringbool().exactOptional(),
        apply: z.stringbool().exactOptional(),
        delete: z.stringbool().exactOptional(),
        action: z.string().exactOptional(),
        $location: z.string().exactOptional(),
        path: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'service.ranking': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        idpUrl: z.string().exactOptional(),
        idpCertAlias: z.string().exactOptional(),
        idpHttpRedirect: z.stringbool().exactOptional(),
        serviceProviderEntityId: z.string().exactOptional(),
        assertionConsumerServiceURL: z.string().exactOptional(),
        spPrivateKeyAlias: z.string().exactOptional(),
        keyStorePassword: z.string().exactOptional(),
        defaultRedirectUrl: z.string().exactOptional(),
        userIDAttribute: z.string().exactOptional(),
        useEncryption: z.stringbool().exactOptional(),
        createUser: z.stringbool().exactOptional(),
        addGroupMemberships: z.stringbool().exactOptional(),
        groupMembershipAttribute: z.string().exactOptional(),
        defaultGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        nameIdFormat: z.string().exactOptional(),
        synchronizeAttributes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        handleLogout: z.stringbool().exactOptional(),
        logoutUrl: z.string().exactOptional(),
        clockTolerance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        digestMethod: z.string().exactOptional(),
        signatureMethod: z.string().exactOptional(),
        userIntermediatePath: z.string().exactOptional(),
        propertylist: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ action: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system/console/status-productinfo.json',
    describeRoute({
      operationId: 'getAemProductInfo',
      responses: {
        default: {
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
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
          content: { 'application/json': { schema: resolver(z.string()) } },
          description: 'Default response',
        },
      },
      tags: ['custom'],
    }),
    validator(
      'query',
      z.object({ tags: z.string().exactOptional(), combineTagsOr: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
