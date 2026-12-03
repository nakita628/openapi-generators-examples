import { Elysia } from 'elysia'
import {
  DocReqsRequirementTypeSchema,
  DocReqsRequirementTypeListSchema,
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { RequirementTypesModel } from './model'

export const requirementTypes = new Elysia()
  .model({
    DocReqsRequirementType: DocReqsRequirementTypeSchema,
    DocReqsRequirementTypeList: DocReqsRequirementTypeListSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/requirement_types', ({ query }) => { throw new Error('Not implemented') }, {
    query: RequirementTypesModel.docReqsListRequirementTypesQuery,
    response: {
      200: RequirementTypesModel.docReqsListRequirementTypesResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Requirement Types'],
      summary: 'List all requirement types',
      description: 'List all requirement types ordered by created_at descending',
      operationId: 'docReqsListRequirementTypes',
    },
  })
  .get('/requirement_types/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequirementTypesModel.docReqsRetrieveRequirementTypeParams,
    response: {
      200: RequirementTypesModel.docReqsRetrieveRequirementTypeResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Requirement Types'],
      summary: 'Retrieve a requirement types',
      description: 'Retrieve a requirement type by id',
      operationId: 'docReqsRetrieveRequirementType',
    },
  })
