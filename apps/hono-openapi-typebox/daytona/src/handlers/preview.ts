import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const previewHandler = new Hono()
  .get(
    '/preview/:sandboxId/public',
    describeRoute({
      operationId: 'isSandboxPublic',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'Public status of the sandbox',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if sandbox is public',
      tags: ['preview'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:sandboxId/validate/:authToken',
    describeRoute({
      operationId: 'isValidAuthToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'Sandbox auth token validation status',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if sandbox auth token is valid',
      tags: ['preview'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ sandboxId: Type.String(), authToken: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:sandboxId/access',
    describeRoute({
      operationId: 'hasSandboxAccess',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
          description: 'User access status to the sandbox',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Check if user has access to the sandbox',
      tags: ['preview'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sandboxId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preview/:signedPreviewToken/:port/sandbox-id',
    describeRoute({
      operationId: 'getSandboxIdFromSignedPreviewUrlToken',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'Sandbox ID from signed preview URL token',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get sandbox ID from signed preview URL token',
      tags: ['preview'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          signedPreviewToken: Type.String(),
          port: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
