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
import { OwlModel } from './model'

export const owl = new Elysia()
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
  .get('/owl/ontology/dlquery/:query', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwlModel.get_dl_queryParams,
    response: { 200: OwlModel.get_dl_queryResponse200 },
    detail: {
      tags: ['owl/ontology'],
      summary: 'Placeholder - use OWLery for now',
      operationId: 'get_dl_query',
    },
  })
  .get('/owl/ontology/sparql/:query', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwlModel.get_sparql_queryParams,
    response: { 200: OwlModel.get_sparql_queryResponse200 },
    detail: {
      tags: ['owl/ontology'],
      summary: 'Placeholder - use direct SPARQL endpoint for now',
      operationId: 'get_sparql_query',
    },
  })
