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
import { RelationModel } from './model'

export const relation = new Elysia()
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
  .get('/relation/usage', ({ query }) => { throw new Error('Not implemented') }, {
    query: RelationModel.get_relation_usage_resourceQuery,
    response: { 200: RelationModel.get_relation_usage_resourceResponse200 },
    detail: {
      tags: ['relation/usage'],
      summary: 'All relations used plus count of associations',
      operationId: 'get_relation_usage_resource',
    },
  })
  .get('/relation/usage/between/:subject_category/:object_category', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RelationModel.get_relation_usage_between_resourceParams,
    query: RelationModel.get_relation_usage_between_resourceQuery,
    response: { 200: RelationModel.get_relation_usage_between_resourceResponse200 },
    detail: {
      tags: ['relation/usage'],
      summary: 'All relations used plus count of associations',
      operationId: 'get_relation_usage_between_resource',
    },
  })
  .get('/relation/usage/pivot', ({ query }) => { throw new Error('Not implemented') }, {
    query: RelationModel.get_relation_usage_pivot_resourceQuery,
    response: { 200: RelationModel.get_relation_usage_pivot_resourceResponse200 },
    detail: {
      tags: ['relation/usage'],
      summary: 'Relation usage count for all subj x obj category combinations',
      operationId: 'get_relation_usage_pivot_resource',
    },
  })
  .get('/relation/usage/pivot/label', ({ query }) => { throw new Error('Not implemented') }, {
    query: RelationModel.get_relation_usage_pivot_label_resourceQuery,
    response: { 200: RelationModel.get_relation_usage_pivot_label_resourceResponse200 },
    detail: {
      tags: ['relation/usage'],
      summary: 'Relation usage count for all subj x obj category combinations, showing label',
      operationId: 'get_relation_usage_pivot_label_resource',
    },
  })
