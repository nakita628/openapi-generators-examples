import { Elysia } from 'elysia'
import {
  DocReqsRequirementSchema,
  DocReqsRequirementListSchema,
  DocReqsRequirementTypeSchema,
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { RequirementsModel } from './model'

export const requirements = new Elysia()
  .model({
    DocReqsRequirement: DocReqsRequirementSchema,
    DocReqsRequirementList: DocReqsRequirementListSchema,
    DocReqsRequirementType: DocReqsRequirementTypeSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/requirements', ({ query }) => { throw new Error('Not implemented') }, {
    query: RequirementsModel.listRequirementsQuery,
    response: { 200: RequirementsModel.listRequirementsResponse200, default: 'Errors' },
    detail: {
      tags: ['Requirements'],
      summary: 'List all requirements',
      description: 'List all requirements with filtering, sorting, and pagination',
      operationId: 'listRequirements',
    },
  })
  .get('/requirements/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RequirementsModel.docReqsRetrieveDocumentRequirementsParams,
    response: {
      200: RequirementsModel.docReqsRetrieveDocumentRequirementsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Requirements'],
      summary: 'Retrieve a document requirement',
      description: 'Retrieve a document requirement record',
      operationId: 'docReqsRetrieveDocumentRequirements',
    },
  })
