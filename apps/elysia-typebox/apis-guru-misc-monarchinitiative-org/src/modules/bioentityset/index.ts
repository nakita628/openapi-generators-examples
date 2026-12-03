import { Elysia, t } from 'elysia'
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
import { BioentitysetModel } from './model'

export const bioentityset = new Elysia()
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
  .get('/bioentityset/associations', ({ query }) => { throw new Error('Not implemented') }, {
    query: BioentitysetModel.get_entity_set_associationsQuery,
    response: { 200: BioentitysetModel.get_entity_set_associationsResponse200 },
    detail: {
      tags: ['bioentityset'],
      summary: 'Returns compact associations for a given input set',
      operationId: 'get_entity_set_associations',
    },
  })
  .get('/bioentityset/descriptor/counts', ({ query }) => { throw new Error('Not implemented') }, {
    query: BioentitysetModel.get_entity_set_summaryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentityset'],
      summary: 'Summary statistics for objects associated',
      operationId: 'get_entity_set_summary',
    },
  })
  .get('/bioentityset/graph', ({ query }) => { throw new Error('Not implemented') }, {
    query: BioentitysetModel.get_entity_set_graph_resourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentityset'],
      summary: 'TODO Graph object spanning all entities',
      operationId: 'get_entity_set_graph_resource',
    },
  })
  .get('/bioentityset/homologs', ({ query }) => { throw new Error('Not implemented') }, {
    query: BioentitysetModel.get_entity_set_homologsQuery,
    response: { 200: BioentitysetModel.get_entity_set_homologsResponse200 },
    detail: {
      tags: ['bioentityset/homologs'],
      summary: 'Returns homology associations for a given input set of genes',
      operationId: 'get_entity_set_homologs',
    },
  })
  .get('/bioentityset/overrepresentation', ({ query }) => { throw new Error('Not implemented') }, {
    query: BioentitysetModel.get_over_representationQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentityset'],
      summary: 'Summary statistics for objects associated',
      operationId: 'get_over_representation',
    },
  })
  .get('/bioentityset/slimmer/anatomy', ({ query }) => { throw new Error('Not implemented') }, {
    query: BioentitysetModel.get_entity_set_anatomy_slimmerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentityset/slimmer'],
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      operationId: 'get_entity_set_anatomy_slimmer',
    },
  })
  .get('/bioentityset/slimmer/function', ({ query }) => { throw new Error('Not implemented') }, {
    query: BioentitysetModel.get_entity_set_function_slimmerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentityset/slimmer'],
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      operationId: 'get_entity_set_function_slimmer',
    },
  })
  .get('/bioentityset/slimmer/phenotype', ({ query }) => { throw new Error('Not implemented') }, {
    query: BioentitysetModel.get_entity_set_phenotype_slimmerQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['bioentityset/slimmer'],
      summary: 'For a given gene(s), summarize its annotations over a defined set of slim',
      operationId: 'get_entity_set_phenotype_slimmer',
    },
  })
