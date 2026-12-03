import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  TypesIdSchema,
  GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
} from '../components'

export const updateByQueryHandler = new Hono().post(
  '/_update_by_query/:task_id/_rethrottle',
  describeRoute({
    tags: ['document'],
    summary: 'Throttle an update by query operation',
    description:
      'Change the number of requests per second for a particular update by query operation.\nRethrottling that speeds up the query takes effect immediately but rethrotting that slows down the query takes effect after completing the current batch to prevent scroll timeouts.\n\n## Required authorization\n\n* Cluster privileges: `manage_reindex`\n',
    operationId: 'update-by-query-rethrottle',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  nodes: Schema.Record(
                    Schema.String,
                    GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ task_id: TypesIdSchema }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        requests_per_second: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
