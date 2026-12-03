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
import { AssociationModel } from './model'

export const association = new Elysia()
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
  .get('/association/between/:subject/:object', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssociationModel.get_associations_betweenParams,
    query: AssociationModel.get_associations_betweenQuery,
    response: { 200: AssociationModel.get_associations_betweenResponse200 },
    detail: {
      tags: ['association'],
      summary: 'Returns associations connecting two entities',
      description:
        'Given two entities (e.g. a particular gene and a particular disease), if these two entities\nare connected (directly or indirectly), then return the association objects describing\nthe connection.',
      operationId: 'get_associations_between',
    },
  })
  .get('/association/find/:subject_category', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssociationModel.get_association_by_subject_category_searchParams,
    query: AssociationModel.get_association_by_subject_category_searchQuery,
    response: { 200: AssociationModel.get_association_by_subject_category_searchResponse200 },
    detail: {
      tags: ['association'],
      summary: 'Returns list of matching associations for a given subject category',
      operationId: 'get_association_by_subject_category_search',
    },
  })
  .get('/association/find/:subject_category/:object_category', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssociationModel.get_association_by_subject_and_object_category_searchParams,
    query: AssociationModel.get_association_by_subject_and_object_category_searchQuery,
    response: {
      200: AssociationModel.get_association_by_subject_and_object_category_searchResponse200,
    },
    detail: {
      tags: ['association'],
      summary: 'Returns list of matching associations between a given subject and object category',
      operationId: 'get_association_by_subject_and_object_category_search',
    },
  })
  .get('/association/from/:subject', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssociationModel.get_associations_fromParams,
    query: AssociationModel.get_associations_fromQuery,
    response: { 200: AssociationModel.get_associations_fromResponse200 },
    detail: {
      tags: ['association'],
      summary: 'Returns list of matching associations starting from a given subject (source)',
      operationId: 'get_associations_from',
    },
  })
  .get('/association/to/:object', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssociationModel.get_associations_toParams,
    query: AssociationModel.get_associations_toQuery,
    response: { 200: AssociationModel.get_associations_toResponse200 },
    detail: {
      tags: ['association'],
      summary: 'Returns list of matching associations pointing to a given object (target)',
      operationId: 'get_associations_to',
    },
  })
  .get('/association/type/:association_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AssociationModel.get_association_by_subject_and_assoc_typeParams,
    query: AssociationModel.get_association_by_subject_and_assoc_typeQuery,
    response: { 200: AssociationModel.get_association_by_subject_and_assoc_typeResponse200 },
    detail: {
      tags: ['association'],
      summary: 'Returns list of matching associations of a given type',
      operationId: 'get_association_by_subject_and_assoc_type',
    },
  })
  .get('/association/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: AssociationModel.get_association_objectParams,
    response: { 200: AssociationModel.get_association_objectResponse200 },
    detail: {
      tags: ['association'],
      summary: 'Returns the association with a given identifier',
      description:
        'An association connects, at a minimum, two things, designated subject and object,\nvia some relationship. Associations also include evidence, provenance etc.',
      operationId: 'get_association_object',
    },
  })
