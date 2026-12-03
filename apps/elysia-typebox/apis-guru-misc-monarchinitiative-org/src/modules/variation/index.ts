import { Elysia, t } from 'elysia'
import {
  APageOfResultsSchema,
  AbstractPropertyValueSchema,
  AnnotationExtensionSchema,
  AssociationSchema,
  BioObjectCoreSchema,
  EdgeSchema,
  EntityReferenceSchema,
  GraphSchema,
  NamedObjectSchema,
  NamedObjectCoreSchema,
  NodeSchema,
  PageOfVariantSetsSchema,
  RelationSchema,
  RelationRefSchema,
  SynonymPropertyValueSchema,
  TaxonSchema,
  VariantSetSchema,
} from '../../components/schemas'
import { VariationModel } from './model'

export const variation = new Elysia()
  .model({
    APageOfResults: APageOfResultsSchema,
    AbstractPropertyValue: AbstractPropertyValueSchema,
    AnnotationExtension: AnnotationExtensionSchema,
    Association: AssociationSchema,
    BioObjectCore: BioObjectCoreSchema,
    Edge: EdgeSchema,
    EntityReference: EntityReferenceSchema,
    Graph: GraphSchema,
    NamedObject: NamedObjectSchema,
    NamedObjectCore: NamedObjectCoreSchema,
    Node: NodeSchema,
    PageOfVariantSets: PageOfVariantSetsSchema,
    Relation: RelationSchema,
    RelationRef: RelationRefSchema,
    SynonymPropertyValue: SynonymPropertyValueSchema,
    Taxon: TaxonSchema,
    VariantSet: VariantSetSchema,
  })
  .get('/variation/set', ({ query }) => { throw new Error('Not implemented') }, {
    query: VariationModel.get_variant_sets_collectionQuery,
    response: { 200: 'PageOfVariantSets' },
    detail: {
      tags: ['variation/set'],
      summary: 'Returns list of variant sets',
      operationId: 'get_variant_sets_collection',
    },
  })
  .post('/variation/set', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VariantSet',
    response: { 200: t.Void() },
    detail: {
      tags: ['variation/set'],
      summary: 'Creates a new variant set',
      operationId: 'post_variant_sets_collection',
    },
  })
  .get('/variation/set/analyze/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VariationModel.get_variant_analyzeParams,
    response: { 200: VariationModel.get_variant_analyzeResponse200 },
    detail: {
      tags: ['variation/set'],
      summary: 'Returns list of matches',
      operationId: 'get_variant_analyze',
    },
  })
  .get('/variation/set/archive/:year/:month/:day', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VariationModel.get_variant_sets_archive_collectionParams,
    query: VariationModel.get_variant_sets_archive_collectionQuery,
    response: { 200: 'PageOfVariantSets' },
    detail: {
      tags: ['variation/set'],
      summary: 'Returns list of variant sets from a specified time period',
      operationId: 'get_variant_sets_archive_collection',
    },
  })
  .get('/variation/set/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VariationModel.get_variant_set_itemParams,
    response: { 200: 'VariantSet', 404: t.Void() },
    detail: {
      tags: ['variation/set'],
      summary: 'Returns a variant set',
      operationId: 'get_variant_set_item',
    },
  })
  .put('/variation/set/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VariationModel.put_variant_set_itemParams,
    body: 'VariantSet',
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['variation/set'],
      summary: 'Updates a variant set',
      operationId: 'put_variant_set_item',
    },
  })
  .delete('/variation/set/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VariationModel.delete_variant_set_itemParams,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['variation/set'],
      summary: 'Deletes variant set',
      operationId: 'delete_variant_set_item',
    },
  })
