import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.object({
                cluster_name: TypesNameSchema,
                http: v.optional(NodesTypesHttpSchema),
                ingest: v.optional(NodesTypesIngestSchema),
                thread_pool: v.optional(v.record(v.string(), NodesTypesThreadCountSchema)),
                script: v.optional(NodesTypesScriptingSchema),
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    v.object({
      target: v.union([
        TypesClusterInfoTargetSchema,
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TypesClusterInfoTargetSchema),
        ),
      ]),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
