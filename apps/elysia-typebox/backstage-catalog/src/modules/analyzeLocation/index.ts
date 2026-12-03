import { Elysia } from 'elysia'
import {
  AnalyzeLocationEntityFieldSchema,
  AnalyzeLocationExistingEntitySchema,
  AnalyzeLocationGenerateEntitySchema,
  AnalyzeLocationResponseSchema,
  EntitySchema,
  EntityLinkSchema,
  EntityMetaSchema,
  EntityRelationSchema,
  ErrorSchema,
  JsonObjectSchema,
  LocationInputSchema,
  LocationSpecSchema,
  MapStringStringSchema,
  RecursivePartialEntitySchema,
  RecursivePartialEntityMetaSchema,
  RecursivePartialEntityRelationSchema,
} from '../../components/schemas'
import { AnalyzeLocationModel } from './model'

export const analyzeLocation = new Elysia()
  .model({
    AnalyzeLocationEntityField: AnalyzeLocationEntityFieldSchema,
    AnalyzeLocationExistingEntity: AnalyzeLocationExistingEntitySchema,
    AnalyzeLocationGenerateEntity: AnalyzeLocationGenerateEntitySchema,
    AnalyzeLocationResponse: AnalyzeLocationResponseSchema,
    Entity: EntitySchema,
    EntityLink: EntityLinkSchema,
    EntityMeta: EntityMetaSchema,
    EntityRelation: EntityRelationSchema,
    Error: ErrorSchema,
    JsonObject: JsonObjectSchema,
    LocationInput: LocationInputSchema,
    LocationSpec: LocationSpecSchema,
    MapStringString: MapStringStringSchema,
    RecursivePartialEntity: RecursivePartialEntitySchema,
    RecursivePartialEntityMeta: RecursivePartialEntityMetaSchema,
    RecursivePartialEntityRelation: RecursivePartialEntityRelationSchema,
  })
  .post('/analyze-location', ({ body }) => { throw new Error('Not implemented') }, {
    body: AnalyzeLocationModel.AnalyzeLocationBody,
    response: { 200: 'AnalyzeLocationResponse', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Locations'],
      description: 'Validate a given location.',
      operationId: 'AnalyzeLocation',
      security: [{}, { JWT: [] }],
    },
  })
