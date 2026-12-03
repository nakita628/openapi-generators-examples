import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TypesNameSchema,
  TypesClusterInfoTargetsSchema,
  NodesTypesHttpSchema,
  NodesTypesIngestSchema,
  NodesTypesThreadCountSchema,
  NodesTypesScriptingSchema,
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

export const infoHandler = new Hono().get(
  '/_info/:target',
  describeRoute({
    tags: ['cluster'],
    summary: 'Get cluster subsystem info',
    description:
      'Returns basic information about the cluster.\n\n## Required authorization\n\n* Cluster privileges: `monitor`\n',
    operationId: 'cluster-info',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  cluster_name: TypesNameSchema,
                  http: Type.Optional(NodesTypesHttpSchema),
                  ingest: Type.Optional(NodesTypesIngestSchema),
                  thread_pool: Type.Optional(
                    Type.Record(Type.String(), NodesTypesThreadCountSchema),
                  ),
                  script: Type.Optional(NodesTypesScriptingSchema),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('param', toStandardSchemaV1(Type.Object({ target: TypesClusterInfoTargetsSchema }))),
  (c) => { throw new Error('Not implemented') },
)
