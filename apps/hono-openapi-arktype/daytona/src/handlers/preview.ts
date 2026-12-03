import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const previewHandler = new Hono()
  .get(
    '/preview/:sandboxId/public',
    describeRoute({
      operationId: 'isSandboxPublic',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('boolean')) } },
          description: 'Public status of the sandbox',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if sandbox is public',
      tags: ['preview'],
    }),
    validator('param', type({ sandboxId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:sandboxId/validate/:authToken',
    describeRoute({
      operationId: 'isValidAuthToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('boolean')) } },
          description: 'Sandbox auth token validation status',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if sandbox auth token is valid',
      tags: ['preview'],
    }),
    validator('param', type({ sandboxId: 'string', authToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:sandboxId/access',
    describeRoute({
      operationId: 'hasSandboxAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('boolean')) } },
          description: 'User access status to the sandbox',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if user has access to the sandbox',
      tags: ['preview'],
    }),
    validator('param', type({ sandboxId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:signedPreviewToken/:port/sandbox-id',
    describeRoute({
      operationId: 'getSandboxIdFromSignedPreviewUrlToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type('string')) } },
          description: 'Sandbox ID from signed preview URL token',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox ID from signed preview URL token',
      tags: ['preview'],
    }),
    validator(
      'param',
      type({
        signedPreviewToken: 'string',
        port: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
