import { Elysia } from 'elysia'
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
import { IndividualModel } from './model'

export const individual = new Elysia()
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
  .get('/individual/pedigree/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndividualModel.get_pedigreeParams,
    response: { 200: IndividualModel.get_pedigreeResponse200 },
    detail: {
      tags: ['individual'],
      summary: 'Returns list of matches',
      operationId: 'get_pedigree',
    },
  })
  .get('/individual/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: IndividualModel.get_individualParams,
    response: { 200: IndividualModel.get_individualResponse200 },
    detail: {
      tags: ['individual'],
      summary: 'Returns list of matches',
      operationId: 'get_individual',
    },
  })
