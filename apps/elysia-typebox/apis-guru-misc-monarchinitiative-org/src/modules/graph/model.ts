import { t, type UnwrapSchema } from 'elysia'
import { BioObjectSchema, GraphSchema } from '../../components/schemas'

export const GraphModel = {
  get_edge_resourceParams: t.Object({ id: t.String() }),
  get_edge_resourceQuery: t.Object({
    depth: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    direction: t.Optional(t.UnionEnum(['INCOMING', 'OUTGOING', 'BOTH'], { default: 'BOTH' })),
    relationship_type: t.Optional(t.Array(t.String())),
    entail: t.Optional(t.Boolean({ default: false })),
    graph: t.Optional(t.UnionEnum(['data', 'ontology'], { default: 'data' })),
  }),
  get_edge_resourceResponse200: t.Array(GraphSchema),
  get_node_resourceParams: t.Object({ id: t.String() }),
  get_node_resourceResponse200: t.Array(BioObjectSchema),
} as const

export type GraphModel = { [k in keyof typeof GraphModel]: UnwrapSchema<(typeof GraphModel)[k]> }
