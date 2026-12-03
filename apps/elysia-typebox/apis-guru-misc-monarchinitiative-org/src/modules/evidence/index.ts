import { Elysia } from 'elysia'
import {
  AbstractPropertyValueSchema,
  AnnotationExtensionSchema,
  AssociationSchema,
  AssociationResultsSchema,
  BioObjectCoreSchema,
  CompactAssociationSetSchema,
  EdgeSchema,
  EntityReferenceSchema,
  GraphSchema,
  NamedObjectSchema,
  NamedObjectCoreSchema,
  NodeSchema,
  RelationSchema,
  RelationRefSchema,
  SearchResultSchema,
  SynonymPropertyValueSchema,
  TaxonSchema,
} from '../../components/schemas'
import { EvidenceModel } from './model'

export const evidence = new Elysia()
  .model({
    AbstractPropertyValue: AbstractPropertyValueSchema,
    AnnotationExtension: AnnotationExtensionSchema,
    Association: AssociationSchema,
    AssociationResults: AssociationResultsSchema,
    BioObjectCore: BioObjectCoreSchema,
    CompactAssociationSet: CompactAssociationSetSchema,
    Edge: EdgeSchema,
    EntityReference: EntityReferenceSchema,
    Graph: GraphSchema,
    NamedObject: NamedObjectSchema,
    NamedObjectCore: NamedObjectCoreSchema,
    Node: NodeSchema,
    Relation: RelationSchema,
    RelationRef: RelationRefSchema,
    SearchResult: SearchResultSchema,
    SynonymPropertyValue: SynonymPropertyValueSchema,
    Taxon: TaxonSchema,
  })
  .get('/evidence/graph/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EvidenceModel.get_evidence_graph_objectParams,
    response: { 200: EvidenceModel.get_evidence_graph_objectResponse200 },
    detail: {
      tags: ['evidence/graph'],
      summary: 'Returns evidence graph object for a given association',
      description: 'Note that every association is assumed to have a unique ID',
      operationId: 'get_evidence_graph_object',
    },
  })
  .get('/evidence/graph/:id/table', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EvidenceModel.get_evidence_graph_tableParams,
    query: EvidenceModel.get_evidence_graph_tableQuery,
    response: { 200: EvidenceModel.get_evidence_graph_tableResponse200 },
    detail: {
      tags: ['evidence/graph'],
      summary: 'Returns evidence as a association_results object given an association',
      description: 'Note that every association is assumed to have a unique ID',
      operationId: 'get_evidence_graph_table',
    },
  })
