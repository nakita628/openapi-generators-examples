import { Elysia } from 'elysia'
import {
  ExportCaseCreateBodySchema,
  ExportCaseModelSchema,
  ExportCaseUpdateBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { CasesModel } from './model'

export const cases = new Elysia()
  .model({
    ExportCaseCreateBody: ExportCaseCreateBodySchema,
    ExportCaseModel: ExportCaseModelSchema,
    ExportCaseUpdateBody: ExportCaseUpdateBodySchema,
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/cases', () => { throw new Error('Not implemented') }, {
    response: { 200: CasesModel.get_export_cases_cases_getResponse200 },
    detail: {
      tags: ['Export'],
      summary: 'Get export cases',
      description:
        '**Access:** Any authenticated user.\n\nGets all export cases from the database.',
      operationId: 'get_export_cases_cases_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .post('/cases', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportCaseCreateBody',
    response: { 200: 'ExportCaseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Create export case',
      description: '**Access:** Admin role required.\n\nCreates a new export case.',
      operationId: 'create_export_case_cases_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/cases/:case_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CasesModel.get_export_case_cases__case_id__getParams,
    response: { 200: 'ExportCaseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Get a single export case',
      description: '**Access:** Any authenticated user.\n\nGets a specific export case by ID.',
      operationId: 'get_export_case_cases__case_id__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .delete('/cases/:case_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CasesModel.delete_export_case_cases__case_id__deleteParams,
    query: CasesModel.delete_export_case_cases__case_id__deleteQuery,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Delete export case',
      description:
        '**Access:** Admin role required.\n\nDeletes an export case.\n    Exports that reference this case will have their export_case set to null.',
      operationId: 'delete_export_case_cases__case_id__delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .patch('/cases/:case_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CasesModel.update_export_case_cases__case_id__patchParams,
    body: 'ExportCaseUpdateBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Export'],
      summary: 'Update export case',
      description: '**Access:** Admin role required.\n\nUpdates an existing export case.',
      operationId: 'update_export_case_cases__case_id__patch',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/cases/:case_id/download', ({ params }) => { throw new Error('Not implemented') }, {
    params: CasesModel.download_export_case_cases__case_id__download_getParams,
    response: {
      200: CasesModel.download_export_case_cases__case_id__download_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Export'],
      summary: 'Download export case as zip',
      description:
        "**Access:** Any authenticated user.\n\nStreams a zip archive containing every completed export's mp4 for the given case.",
      operationId: 'download_export_case_cases__case_id__download_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
