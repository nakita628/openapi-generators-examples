import { Elysia } from 'elysia'
import {
  AbstractPropertyValueSchema,
  AnnotationExtensionSchema,
  AssociationSchema,
  BioObjectSchema,
  BioObjectCoreSchema,
  EdgeSchema,
  EntityReferenceSchema,
  GraphSchema,
  NamedObjectSchema,
  NamedObjectCoreSchema,
  NodeSchema,
  RelationSchema,
  RelationRefSchema,
  SeqSchema,
  SequenceFeatureSchema,
  SequenceLocationSchema,
  SequencePositionSchema,
  SynonymPropertyValueSchema,
  TaxonSchema,
} from '../../components/schemas'
import { GenomeModel } from './model'

export const genome = new Elysia()
  .model({
    AbstractPropertyValue: AbstractPropertyValueSchema,
    AnnotationExtension: AnnotationExtensionSchema,
    Association: AssociationSchema,
    BioObject: BioObjectSchema,
    BioObjectCore: BioObjectCoreSchema,
    Edge: EdgeSchema,
    EntityReference: EntityReferenceSchema,
    Graph: GraphSchema,
    NamedObject: NamedObjectSchema,
    NamedObjectCore: NamedObjectCoreSchema,
    Node: NodeSchema,
    Relation: RelationSchema,
    RelationRef: RelationRefSchema,
    Seq: SeqSchema,
    SequenceFeature: SequenceFeatureSchema,
    SequenceLocation: SequenceLocationSchema,
    SequencePosition: SequencePositionSchema,
    SynonymPropertyValue: SynonymPropertyValueSchema,
    Taxon: TaxonSchema,
  })
  .get('/genome/features/within/:build/:reference/:begin/:end', ({ params }) => { throw new Error('Not implemented') }, {
    params: GenomeModel.get_features_within_resourceParams,
    response: { 200: GenomeModel.get_features_within_resourceResponse200 },
    detail: {
      tags: ['genome/features'],
      summary: 'Returns list of matches',
      operationId: 'get_features_within_resource',
    },
  })
