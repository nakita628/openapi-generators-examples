import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AssociationResultsSchema, GraphSchema } from '../components'

export const evidenceHandler = new Hono()
  .get(
    '/evidence/graph/:id',
    describeRoute({
      description: 'Note that every association is assumed to have a unique ID',
      operationId: 'get_evidence_graph_object',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GraphSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns evidence graph object for a given association',
      tags: ['evidence/graph'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/evidence/graph/:id/table',
    describeRoute({
      description: 'Note that every association is assumed to have a unique ID',
      operationId: 'get_evidence_graph_table',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AssociationResultsSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns evidence as a association_results object given an association',
      tags: ['evidence/graph'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          is_publication: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
