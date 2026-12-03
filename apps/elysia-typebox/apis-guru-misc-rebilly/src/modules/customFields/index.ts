import { Elysia } from 'elysia'
import {
  BlankProblemSchema,
  CustomFieldSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  SelfLinkSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { CustomFieldsModel } from './model'

export const customFields = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    CustomField: CustomFieldSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    SelfLink: SelfLinkSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/custom-fields/:resource', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CustomFieldsModel.GetCustomFieldCollectionParams,
    query: CustomFieldsModel.GetCustomFieldCollectionQuery,
    headers: CustomFieldsModel.GetCustomFieldCollectionHeaders,
    response: {
      200: CustomFieldsModel.GetCustomFieldCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Custom Fields'],
      summary: 'Retrieve Custom Fields',
      description: 'Retrieve a schema of Custom Fields for the given resource type.\n',
      operationId: 'GetCustomFieldCollection',
    },
  })
  .get('/custom-fields/:resource/:name', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CustomFieldsModel.GetCustomFieldParams,
    headers: CustomFieldsModel.GetCustomFieldHeaders,
    response: { 200: 'CustomField', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Custom Fields'],
      summary: 'Retrieve a Custom Field',
      description: 'Retrieve a schema of the given Custom Field for the given resource type.\n',
      operationId: 'GetCustomField',
    },
  })
  .put('/custom-fields/:resource/:name', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CustomFieldsModel.PutCustomFieldParams,
    headers: CustomFieldsModel.PutCustomFieldHeaders,
    body: 'CustomField',
    response: {
      200: 'CustomField',
      201: 'CustomField',
      401: 'Error',
      409: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Custom Fields'],
      summary: 'Create or alter a Custom Field',
      description:
        'Create or alter a schema of the given Custom Field for the given resource. type.\n',
      operationId: 'PutCustomField',
    },
  })
