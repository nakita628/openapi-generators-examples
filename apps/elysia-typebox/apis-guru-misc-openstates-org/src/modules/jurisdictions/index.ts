import { Elysia } from 'elysia'
import {
  ChamberSchema,
  DataExportSchema,
  HTTPValidationErrorSchema,
  JurisdictionSchema,
  JurisdictionClassificationSchema,
  JurisdictionListSchema,
  LegislativeSessionSchema,
  PaginationMetaSchema,
  PostSchema,
  RunPlanSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { JurisdictionsModel } from './model'

export const jurisdictions = new Elysia()
  .model({
    Chamber: ChamberSchema,
    DataExport: DataExportSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    Jurisdiction: JurisdictionSchema,
    JurisdictionClassification: JurisdictionClassificationSchema,
    JurisdictionList: JurisdictionListSchema,
    LegislativeSession: LegislativeSessionSchema,
    PaginationMeta: PaginationMetaSchema,
    Post: PostSchema,
    RunPlan: RunPlanSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/jurisdictions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: JurisdictionsModel.jurisdiction_list_jurisdictions_getQuery,
    headers: JurisdictionsModel.jurisdiction_list_jurisdictions_getHeaders,
    response: { 200: 'JurisdictionList', 422: 'HTTPValidationError' },
    detail: {
      tags: ['jurisdictions'],
      summary: 'Jurisdiction List',
      description:
        'Get list of supported Jurisdictions, a Jurisdiction is a state or municipality.',
      operationId: 'jurisdiction_list_jurisdictions_get',
    },
  })
  .get('/jurisdictions/:jurisdiction_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: JurisdictionsModel.jurisdiction_detail_jurisdictions__jurisdiction_id__getParams,
    query: JurisdictionsModel.jurisdiction_detail_jurisdictions__jurisdiction_id__getQuery,
    headers: JurisdictionsModel.jurisdiction_detail_jurisdictions__jurisdiction_id__getHeaders,
    response: { 200: 'Jurisdiction', 422: 'HTTPValidationError' },
    detail: {
      tags: ['jurisdictions'],
      summary: 'Jurisdiction Detail',
      description: 'Get details on a single Jurisdiction (e.g. state or municipality).',
      operationId: 'jurisdiction_detail_jurisdictions__jurisdiction_id__get',
    },
  })
