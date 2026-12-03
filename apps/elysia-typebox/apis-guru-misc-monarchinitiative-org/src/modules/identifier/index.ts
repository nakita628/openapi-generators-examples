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
import { IdentifierModel } from './model'

export const identifier = new Elysia()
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
  .get('/identifier/mapper/:source/:target', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentifierModel.get_identifier_mapperParams,
    response: { 200: IdentifierModel.get_identifier_mapperResponse200 },
    detail: {
      tags: ['identifier/mapper'],
      summary: 'TODO maps a list of identifiers from a source to a target',
      operationId: 'get_identifier_mapper',
    },
  })
  .get('/identifier/prefixes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['identifier/prefixes'],
      summary: 'Returns list of prefixes',
      operationId: 'get_prefix_collection',
    },
  })
  .get('/identifier/prefixes/contract/:uri', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentifierModel.get_prefix_contractParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['identifier/prefixes'],
      summary: 'Returns contracted URI',
      operationId: 'get_prefix_contract',
    },
  })
  .get('/identifier/prefixes/expand/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IdentifierModel.get_prefix_expandParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['identifier/prefixes'],
      summary: 'Returns expanded URI',
      operationId: 'get_prefix_expand',
    },
  })
