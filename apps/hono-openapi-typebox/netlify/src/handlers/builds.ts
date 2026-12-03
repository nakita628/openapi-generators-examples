import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BuildSchema, ErrorResponse } from '../components'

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

export const buildsHandler = new Hono()
  .get(
    '/builds/:build_id',
    describeRoute({
      operationId: 'getSiteBuild',
      summary: 'Get a build',
      tags: ['build'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(BuildSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ build_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/builds/:build_id/log',
    describeRoute({
      operationId: 'updateSiteBuildLog',
      summary: 'Add a message to a build log',
      tags: ['buildLogMsg'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ build_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/builds/:build_id/start',
    describeRoute({
      operationId: 'notifyBuildStart',
      summary: 'Mark a build as started',
      tags: ['build'],
      responses: { '204': { description: 'No content' }, default: ErrorResponse },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ build_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          buildbot_version: Type.Optional(Type.String()),
          build_version: Type.Optional(Type.String()),
          task_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
