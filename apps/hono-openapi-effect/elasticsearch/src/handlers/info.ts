import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  TypesNameSchema,
  TypesClusterInfoTargetSchema,
  NodesTypesHttpSchema,
  NodesTypesIngestSchema,
  NodesTypesThreadCountSchema,
  NodesTypesScriptingSchema,
} from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  cluster_name: TypesNameSchema,
                  http: Schema.optionalKey(NodesTypesHttpSchema),
                  ingest: Schema.optionalKey(NodesTypesIngestSchema),
                  thread_pool: Schema.optionalKey(
                    Schema.Record(Schema.String, NodesTypesThreadCountSchema),
                  ),
                  script: Schema.optionalKey(NodesTypesScriptingSchema),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        target: Schema.Union([
          TypesClusterInfoTargetSchema,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(TypesClusterInfoTargetSchema)),
          ),
        ]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
