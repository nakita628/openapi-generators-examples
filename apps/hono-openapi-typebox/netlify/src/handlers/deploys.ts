import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FileSchema, FunctionSchema, DeploySchema, ErrorResponse } from '../components'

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

export const deploysHandler = new Hono()
  .post(
    '/deploys/:deploy_id/cancel',
    describeRoute({
      operationId: 'cancelSiteDeploy',
      summary: 'Cancel a deploy',
      tags: ['deploy'],
      responses: {
        '201': {
          description: 'Cancelled',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeploySchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploys/:deploy_id',
    describeRoute({
      operationId: 'getDeploy',
      summary: 'Get a deploy',
      tags: ['deploy'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeploySchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/deploys/:deploy_id',
    describeRoute({
      operationId: 'deleteDeploy',
      summary: 'Delete a deploy',
      description: 'Marks a deploy for deletion.',
      tags: ['deploy'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deploys/:deploy_id/lock',
    describeRoute({
      operationId: 'lockDeploy',
      summary: 'Lock a deploy',
      description:
        "Locks a deploy so that subsequent deploys are built but not published. If the deploy is not the site's published deploy, locking publishes it first. When publishing is gated, the publish and lock are queued and the API responds with 202 Accepted and the deploy; poll `getDeploy` to follow it.",
      tags: ['deploy'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeploySchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deploys/:deploy_id/unlock',
    describeRoute({
      operationId: 'unlockDeploy',
      summary: 'Unlock a deploy',
      tags: ['deploy'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeploySchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ deploy_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/files/:path',
    describeRoute({
      operationId: 'uploadDeployFile',
      summary: 'Upload a deploy file',
      tags: ['file'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ deploy_id: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/functions/:name',
    describeRoute({
      operationId: 'uploadDeployFunction',
      summary: 'Upload a deploy function',
      tags: ['function'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FunctionSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ deploy_id: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          runtime: Type.Optional(Type.String()),
          invocation_mode: Type.Optional(Type.String()),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-nf-retry-count': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/server/:code_sha',
    describeRoute({
      operationId: 'uploadDeployServer',
      summary: "Upload a deploy's Netlify Server bundle",
      tags: ['deploy'],
      description:
        "Uploads the deploy's Netlify Server bundle, addressed by the digest the deploy\ndeclared in its `server` property.\n",
      responses: { '200': { description: 'OK' }, default: ErrorResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ deploy_id: Type.String(), code_sha: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-nf-retry-count': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/deploys/:deploy_id/edge_functions/:code_sha',
    describeRoute({
      operationId: 'uploadDeployEdgeFunction',
      summary: "Upload a deploy's edge functions bundle",
      tags: ['edgeFunction'],
      responses: { '200': { description: 'OK' }, default: ErrorResponse },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ deploy_id: Type.String(), code_sha: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-nf-retry-count': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
