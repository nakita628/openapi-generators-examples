import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                cluster_name: TypesNameSchema,
                http: NodesTypesHttpSchema.exactOptional(),
                ingest: NodesTypesIngestSchema.exactOptional(),
                thread_pool: z.record(z.string(), NodesTypesThreadCountSchema).exactOptional(),
                script: NodesTypesScriptingSchema.exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    z.object({
      target: z.union([
        TypesClusterInfoTargetSchema,
        z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TypesClusterInfoTargetSchema),
        ),
      ]),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
