import { t, type UnwrapSchema } from 'elysia'
import {
  TypesShardFailureSchema,
  TypesQueryDslQueryContainerSchema,
  GraphTypesConnectionSchema,
  GraphTypesExploreControlsSchema,
  GraphTypesHopSchema,
  GraphTypesVertexSchema,
  GraphTypesVertexDefinitionSchema,
} from '../../components/schemas'

export const GraphModel = {
  graphExploreParams: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  graphExploreQuery: t.Object({
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  graphExploreBody: t.Object({
    connections: t.Optional(GraphTypesHopSchema),
    controls: t.Optional(GraphTypesExploreControlsSchema),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    vertices: t.Optional(
      t.Array(GraphTypesVertexDefinitionSchema, {
        description:
          'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
      }),
    ),
  }),
  graphExploreResponse200: t.Object({
    connections: t.Array(GraphTypesConnectionSchema),
    failures: t.Array(TypesShardFailureSchema),
    timed_out: t.Boolean(),
    took: t.Number(),
    vertices: t.Array(GraphTypesVertexSchema),
  }),
  graphExplore1Params: t.Object({ alias: t.Union([t.String(), t.Array(t.String())]) }),
  graphExplore1Query: t.Object({
    routing: t.Optional(
      t.Union([t.String(), t.Array(t.String())], {
        description:
          'Only to be used in query and path parameters, as the array form is actually a csv',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  graphExplore1Body: t.Object({
    connections: t.Optional(GraphTypesHopSchema),
    controls: t.Optional(GraphTypesExploreControlsSchema),
    query: t.Optional(TypesQueryDslQueryContainerSchema),
    vertices: t.Optional(
      t.Array(GraphTypesVertexDefinitionSchema, {
        description:
          'Specifies one or more fields that contain the terms you want to include in the graph as vertices.',
      }),
    ),
  }),
  graphExplore1Response200: t.Object({
    connections: t.Array(GraphTypesConnectionSchema),
    failures: t.Array(TypesShardFailureSchema),
    timed_out: t.Boolean(),
    took: t.Number(),
    vertices: t.Array(GraphTypesVertexSchema),
  }),
} as const

export type GraphModel = { [k in keyof typeof GraphModel]: UnwrapSchema<(typeof GraphModel)[k]> }
