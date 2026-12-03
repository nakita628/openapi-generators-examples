import { Elysia } from 'elysia'
import {
  AdditionalLevelsSchema,
  CaseSearchResultSchema,
  CaseStatusSchema,
  CaseTypeSchema,
  CourtSchema,
  CourtLocationSchema,
  ExceptionSchema,
  MatchedObjectSchema,
  PACERImportCaseSchema,
  PACERImportCaseResultsSchema,
} from '../../components/schemas'
import { PacerModel } from './model'

export const pacer = new Elysia()
  .model({
    AdditionalLevels: AdditionalLevelsSchema,
    CaseSearchResult: CaseSearchResultSchema,
    CaseStatus: CaseStatusSchema,
    CaseType: CaseTypeSchema,
    Court: CourtSchema,
    CourtLocation: CourtLocationSchema,
    Exception: ExceptionSchema,
    MatchedObject: MatchedObjectSchema,
    PACERImportCase: PACERImportCaseSchema,
    PACERImportCaseResults: PACERImportCaseResultsSchema,
  })
  .get('/pacer/importCaseByCourtUsingCaseNumber', ({ query }) => { throw new Error('Not implemented') }, {
    query: PacerModel.importPacerCaseByCourtUsingCaseNumberQuery,
    response: { 200: 'PACERImportCase', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['PACER API'],
      summary: 'Find PACER Case for a requested Case Number and Court.',
      description:
        'Importing a Case in PACER using the court id and case number. \n\n\tWorkflow: \n\n\t\t1.This API will return the Find Case results from the court site in a form of array of UniCourt Case Objects. These case objects will consists only Meta information of the case if not already present in the UniCourt Database. \n\n\t\t2.To get the full updated case information one will have to request the caseUpdate API by passing the caseId. \n\n\tNote: \n\n\t\t1.Charges for Find Case in District, Bankruptcy and National Courts is free. Find case for Appeal Courts will be charged at minimum rate of $0.1. The fee charged by the court for find case can be found in the response of this API in the field courtFee. \n\n\t\t2.The results of the search has less Meta information in case objects compared to the Meta information of cases found using the PCL search APIs.',
      operationId: 'importPacerCaseByCourtUsingCaseNumber',
      security: [{ bearerAuth: [] }],
    },
  })
