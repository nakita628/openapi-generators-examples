import { Elysia } from 'elysia'
import {
  AdditionalLevelsSchema,
  CaseClassSchema,
  CaseClassCoverageSchema,
  CourtSchema,
  CourtCoverageSchema,
  ExceptionSchema,
} from '../../components/schemas'
import { CourtcoverageModel } from './model'

export const courtcoverage = new Elysia()
  .model({
    AdditionalLevels: AdditionalLevelsSchema,
    CaseClass: CaseClassSchema,
    CaseClassCoverage: CaseClassCoverageSchema,
    Court: CourtSchema,
    CourtCoverage: CourtCoverageSchema,
    Exception: ExceptionSchema,
  })
  .get('/courtCoverage/:courtId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CourtcoverageModel.getCourtCoverageParams,
    response: { 200: 'CourtCoverage', 404: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Court Availability API'],
      summary: 'Gets Court Coverage of all courts of specific type.',
      description: 'Gets Court Coverage of all courts.',
      operationId: 'getCourtCoverage',
      security: [{ bearerAuth: [] }],
    },
  })
