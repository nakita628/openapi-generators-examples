import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ContainersContainerGpusResponseSchema,
  DockerDashboardResponseSchema,
  ImagesImageResponseSchema,
} from '../components'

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

export const dockerHandler = new Hono()
  .get(
    '/docker/:environmentId/containers/:containerId/gpus',
    describeRoute({
      description: '**Access policy**:',
      operationId: 'dockerContainerGpusInspect',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ContainersContainerGpusResponseSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '404': { description: 'Environment or container not found' },
        '500': { description: 'Internal server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Fetch container gpus data',
      tags: ['docker'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          containerId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker/:environmentId/dashboard',
    describeRoute({
      description: '**Access policy**: restricted',
      operationId: 'dockerDashboard',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DockerDashboardResponseSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Get counters for the dashboard',
      tags: ['docker'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/docker/:environmentId/images',
    describeRoute({
      description: '**Access policy**:',
      operationId: 'dockerImagesList',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ImagesImageResponseSchema))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '500': { description: 'Internal server error' },
      },
      security: [{ jwt: [] }],
      summary: 'Fetch images',
      tags: ['docker'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          environmentId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          withUsage: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
