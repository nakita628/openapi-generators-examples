import { Elysia } from 'elysia'
import {
  DiagnosisRequestSchema,
  DiagnosisResponseSchema,
  ErrorConditionSchema,
  GlobalStatusSchema,
  HostStatusSchema,
  POIStatusSchema,
  PrinterStatusSchema,
  ResponseSchema,
  ResultSchema,
} from '../../components/schemas'
import { DiagnosisModel } from './model'

export const diagnosis = new Elysia()
  .model({
    DiagnosisRequest: DiagnosisRequestSchema,
    DiagnosisResponse: DiagnosisResponseSchema,
    ErrorCondition: ErrorConditionSchema,
    GlobalStatus: GlobalStatusSchema,
    HostStatus: HostStatusSchema,
    POIStatus: POIStatusSchema,
    PrinterStatus: PrinterStatusSchema,
    Response: ResponseSchema,
    Result: ResultSchema,
  })
  .post('/diagnosis', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiagnosisRequest',
    response: { 200: 'DiagnosisResponse' },
    detail: {
      tags: [],
      summary: 'Diagnosis Request',
      description:
        'It conveys Information related to the target POI for which the diagnosis is requested.\nContent of the Diagnosis Request message.',
      operationId: 'postDiagnosis',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
