import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const previewHandler = new Hono()
  .get(
    '/preview/:sandboxId/public',
    describeRoute({
      operationId: 'isSandboxPublic',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'Public status of the sandbox',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if sandbox is public',
      tags: ['preview'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:sandboxId/validate/:authToken',
    describeRoute({
      operationId: 'isValidAuthToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'Sandbox auth token validation status',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if sandbox auth token is valid',
      tags: ['preview'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sandboxId: Schema.String, authToken: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:sandboxId/access',
    describeRoute({
      operationId: 'hasSandboxAccess',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'User access status to the sandbox',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if user has access to the sandbox',
      tags: ['preview'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sandboxId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:signedPreviewToken/:port/sandbox-id',
    describeRoute({
      operationId: 'getSandboxIdFromSignedPreviewUrlToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'Sandbox ID from signed preview URL token',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox ID from signed preview URL token',
      tags: ['preview'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signedPreviewToken: Schema.String,
          port: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
