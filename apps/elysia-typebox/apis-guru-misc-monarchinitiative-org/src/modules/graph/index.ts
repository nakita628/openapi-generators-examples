import { Elysia } from 'elysia'
import {
  AbstractPropertyValueSchema,
  BioObjectSchema,
  EdgeSchema,
  GraphSchema,
  NamedObjectSchema,
  NamedObjectCoreSchema,
  NodeSchema,
  SynonymPropertyValueSchema,
  TaxonSchema,
} from '../../components/schemas'
import { GraphModel } from './model'

export const graph = new Elysia()
  .model({
    AbstractPropertyValue: AbstractPropertyValueSchema,
    BioObject: BioObjectSchema,
    Edge: EdgeSchema,
    Graph: GraphSchema,
    NamedObject: NamedObjectSchema,
    NamedObjectCore: NamedObjectCoreSchema,
    Node: NodeSchema,
    SynonymPropertyValue: SynonymPropertyValueSchema,
    Taxon: TaxonSchema,
  })
  .get('/graph/edges/from/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GraphModel.get_edge_resourceParams,
    query: GraphModel.get_edge_resourceQuery,
    response: { 200: GraphModel.get_edge_resourceResponse200 },
    detail: {
      tags: ['graph'],
      summary: 'Returns edges emanating from a given node',
      operationId: 'get_edge_resource',
    },
  })
  .get('/graph/node/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GraphModel.get_node_resourceParams,
    response: { 200: GraphModel.get_node_resourceResponse200 },
    detail: {
      tags: ['graph'],
      summary: 'Returns a graph node',
      description:
        'A node is an abstract representation of some kind of entity. The entity may be a physical thing such as a patient,\na molecular entity such as a gene or protein, or a conceptual entity such as a class from an ontology.',
      operationId: 'get_node_resource',
    },
  })
