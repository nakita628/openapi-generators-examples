import { Elysia } from 'elysia'
import {
  ApplicationIDSchema,
  AssociateApplicationsResponseSchema,
  ConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { AssociateapplicationsModel } from './model'

export const associateapplications = new Elysia()
  .model({
    ApplicationID: ApplicationIDSchema,
    AssociateApplicationsResponse: AssociateApplicationsResponseSchema,
    ConflictException: ConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/AssociateApplications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssociateapplicationsModel.AssociateApplicationsHeaders,
    body: AssociateapplicationsModel.AssociateApplicationsBody,
    response: {
      200: 'AssociateApplicationsResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ServiceQuotaExceededException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Associate applications to wave.',
      operationId: 'AssociateApplications',
    },
  })
