import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const previewHandler = new Hono()
  .get(
    '/preview/:sandboxId/public',
    describeRoute({
      operationId: 'isSandboxPublic',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.boolean()) } },
          description: 'Public status of the sandbox',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if sandbox is public',
      tags: ['preview'],
    }),
    validator('param', v.object({ sandboxId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:sandboxId/validate/:authToken',
    describeRoute({
      operationId: 'isValidAuthToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.boolean()) } },
          description: 'Sandbox auth token validation status',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if sandbox auth token is valid',
      tags: ['preview'],
    }),
    validator('param', v.object({ sandboxId: v.string(), authToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:sandboxId/access',
    describeRoute({
      operationId: 'hasSandboxAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.boolean()) } },
          description: 'User access status to the sandbox',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if user has access to the sandbox',
      tags: ['preview'],
    }),
    validator('param', v.object({ sandboxId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:signedPreviewToken/:port/sandbox-id',
    describeRoute({
      operationId: 'getSandboxIdFromSignedPreviewUrlToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.string()) } },
          description: 'Sandbox ID from signed preview URL token',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox ID from signed preview URL token',
      tags: ['preview'],
    }),
    validator(
      'param',
      v.object({
        signedPreviewToken: v.string(),
        port: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
