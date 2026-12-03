import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  FileBaseSchema,
  FileMiniSchema,
  FileVersionBaseSchema,
  FileVersionMiniSchema,
  TaskSchema,
  TaskAssignmentSchema,
  TaskAssignmentsSchema,
  TermsOfServiceSchema,
  TermsOfServiceBaseSchema,
  TermsOfServicesSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { TermsOfServicesModel } from './model'

export const termsOfServices = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    FileBase: FileBaseSchema,
    FileMini: FileMiniSchema,
    FileVersionBase: FileVersionBaseSchema,
    FileVersionMini: FileVersionMiniSchema,
    Task: TaskSchema,
    TaskAssignment: TaskAssignmentSchema,
    TaskAssignments: TaskAssignmentsSchema,
    TermsOfService: TermsOfServiceSchema,
    TermsOfServiceBase: TermsOfServiceBaseSchema,
    TermsOfServices: TermsOfServicesSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/terms_of_services', ({ query }) => { throw new Error('Not implemented') }, {
    query: TermsOfServicesModel.get_terms_of_servicesQuery,
    response: { 200: 'TermsOfServices', default: 'ClientError' },
    detail: {
      tags: ['Terms of service'],
      summary: 'List terms of services',
      description: 'Returns the current terms of service text and settings\nfor the enterprise.',
      operationId: 'get_terms_of_services',
    },
  })
  .post('/terms_of_services', ({ body }) => { throw new Error('Not implemented') }, {
    body: TermsOfServicesModel.post_terms_of_servicesBody,
    response: { 200: 'Task', default: 'ClientError' },
    detail: {
      tags: ['Terms of service'],
      summary: 'Create terms of service',
      description: 'Creates a terms of service for a given enterprise\nand type of user.',
      operationId: 'post_terms_of_services',
    },
  })
  .get('/terms_of_services/:terms_of_service_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TermsOfServicesModel.get_terms_of_services_idParams,
    response: { 200: 'TermsOfService', default: 'ClientError' },
    detail: {
      tags: ['Terms of service'],
      summary: 'Get terms of service',
      description: 'Fetches a specific terms of service.',
      operationId: 'get_terms_of_services_id',
    },
  })
  .put('/terms_of_services/:terms_of_service_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TermsOfServicesModel.put_terms_of_services_idParams,
    body: TermsOfServicesModel.put_terms_of_services_idBody,
    response: { 200: 'TermsOfService', default: 'ClientError' },
    detail: {
      tags: ['Terms of service'],
      summary: 'Update terms of service',
      description: 'Updates a specific terms of service.',
      operationId: 'put_terms_of_services_id',
    },
  })
