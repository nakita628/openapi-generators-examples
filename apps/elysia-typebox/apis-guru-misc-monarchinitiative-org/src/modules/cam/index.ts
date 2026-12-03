import { Elysia, t } from 'elysia'
import {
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
  RelationSchema,
  RelationRefSchema,
  SynonymPropertyValueSchema,
  TaxonSchema,
} from '../../components/schemas'
import { CamModel } from './model'

export const cam = new Elysia()
  .model({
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
    Relation: RelationSchema,
    RelationRef: RelationRefSchema,
    SynonymPropertyValue: SynonymPropertyValueSchema,
    Taxon: TaxonSchema,
  })
  .get('/cam/activity', ({ query }) => { throw new Error('Not implemented') }, {
    query: CamModel.get_activity_collectionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['cam'],
      summary: 'Returns list of models',
      operationId: 'get_activity_collection',
    },
  })
  .get('/cam/instance/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CamModel.get_instance_objectParams,
    query: CamModel.get_instance_objectQuery,
    response: { 200: CamModel.get_instance_objectResponse200 },
    detail: {
      tags: ['cam'],
      summary: 'Returns list of matches',
      operationId: 'get_instance_object',
    },
  })
  .get('/cam/instances', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['cam'],
      summary: 'Returns list of all instances',
      operationId: 'get_model_instances',
    },
  })
  .get('/cam/model', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['cam'],
      summary: 'Returns list of ALL models',
      operationId: 'get_model_collection',
    },
  })
  .get('/cam/model/contributors', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['cam'],
      summary: 'Returns list of all contributors across all models',
      operationId: 'get_model_contributors',
    },
  })
  .get('/cam/model/properties', ({ query }) => { throw new Error('Not implemented') }, {
    query: CamModel.get_model_propertiesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['cam'],
      summary: 'Returns list of all properties used across all models',
      operationId: 'get_model_properties',
    },
  })
  .get('/cam/model/property_values', ({ query }) => { throw new Error('Not implemented') }, {
    query: CamModel.get_model_property_valuesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['cam'],
      summary: 'Returns list property-values for all models',
      operationId: 'get_model_property_values',
    },
  })
  .get('/cam/model/query', ({ query }) => { throw new Error('Not implemented') }, {
    query: CamModel.get_model_queryQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['cam'],
      summary: 'Returns list of models matching query',
      operationId: 'get_model_query',
    },
  })
  .get('/cam/model/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CamModel.get_model_objectParams,
    response: { 200: t.Void() },
    detail: { tags: ['cam'], summary: 'Returns a complete model', operationId: 'get_model_object' },
  })
  .get('/cam/physical_interaction', ({ query }) => { throw new Error('Not implemented') }, {
    query: CamModel.get_physical_interactionQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['cam'],
      summary: 'Returns list of models',
      operationId: 'get_physical_interaction',
    },
  })
