import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HubScriptKindSchema } from '../components'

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

export const scriptsHandler = new Hono()
  .get(
    '/scripts/hub/get/:path',
    describeRoute({
      summary: 'get hub script content by path',
      operationId: 'getHubScriptContentByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/get_full/:path',
    describeRoute({
      summary: 'get full hub script by path',
      operationId: 'getHubScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    content: Type.String(),
                    lockfile: Type.Optional(Type.String()),
                    schema: Type.Optional(Type.Any()),
                    language: Type.String(),
                    summary: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/pick/:path',
    describeRoute({
      summary: 'record hub script pick',
      operationId: 'pickHubScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script pick recorded',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ success: Type.Boolean() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scripts/hub/top',
    describeRoute({
      summary: 'get top hub scripts',
      operationId: 'getTopHubScripts',
      tags: ['script'],
      responses: {
        '200': {
          description: 'hub scripts list',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    asks: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Number(),
                          ask_id: Type.Number(),
                          summary: Type.String(),
                          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          app: Type.String(),
                          version_id: Type.Number(),
                          kind: HubScriptKindSchema,
                          votes: Type.Number(),
                          views: Type.Number(),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          app: Type.Optional(Type.String()),
          kind: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
