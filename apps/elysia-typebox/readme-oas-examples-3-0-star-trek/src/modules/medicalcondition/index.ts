import { Elysia } from 'elysia'
import {
  ErrorSchema,
  MedicalConditionBaseSchema,
  MedicalConditionBaseResponseSchema,
  MedicalConditionFullSchema,
  MedicalConditionFullResponseSchema,
  ResponsePageSchema,
  ResponseSortSchema,
  ResponseSortClauseSchema,
  ResponseSortDirectionSchema,
} from '../../components/schemas'
import { MedicalconditionModel } from './model'

export const medicalcondition = new Elysia()
  .model({
    Error: ErrorSchema,
    MedicalConditionBase: MedicalConditionBaseSchema,
    MedicalConditionBaseResponse: MedicalConditionBaseResponseSchema,
    MedicalConditionFull: MedicalConditionFullSchema,
    MedicalConditionFullResponse: MedicalConditionFullResponseSchema,
    ResponsePage: ResponsePageSchema,
    ResponseSort: ResponseSortSchema,
    ResponseSortClause: ResponseSortClauseSchema,
    ResponseSortDirection: ResponseSortDirectionSchema,
  })
  .get('/medicalCondition', ({ query }) => { throw new Error('Not implemented') }, {
    query: MedicalconditionModel.getMedicalConditionQuery,
    response: { 200: 'MedicalConditionFullResponse', default: 'Error' },
    detail: {
      tags: ['MedicalCondition'],
      description: 'Retrival of a single medical condition',
      operationId: 'getMedicalCondition',
    },
  })
  .get('/medicalCondition/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: MedicalconditionModel.getMedicalConditionSearchQuery,
    response: { 200: 'MedicalConditionBaseResponse', default: 'Error' },
    detail: {
      tags: ['MedicalCondition'],
      description: 'Pagination over medical conditions',
      operationId: 'getMedicalConditionSearch',
    },
  })
  .post('/medicalCondition/search', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: MedicalconditionModel.postMedicalConditionSearchQuery,
    body: MedicalconditionModel.postMedicalConditionSearchBody,
    response: { 200: 'MedicalConditionBaseResponse' },
    detail: {
      tags: ['MedicalCondition'],
      description: 'Searching medical conditions',
      operationId: 'postMedicalConditionSearch',
    },
  })
