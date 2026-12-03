import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                cluster_name: TypesNameSchema,
                'http?': NodesTypesHttpSchema,
                'ingest?': NodesTypesIngestSchema,
                'thread_pool?': type({ '[string]': NodesTypesThreadCountSchema }),
                'script?': NodesTypesScriptingSchema,
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    type({
      target: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          TypesClusterInfoTargetSchema,
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(TypesClusterInfoTargetSchema).array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
