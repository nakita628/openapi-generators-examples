import { Elysia } from 'elysia'
import {
  ApplicationIDSchema,
  ConflictExceptionSchema,
  DisassociateApplicationsResponseSchema,
  ResourceNotFoundExceptionSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { DisassociateapplicationsModel } from './model'

export const disassociateapplications = new Elysia()
  .model({
    ApplicationID: ApplicationIDSchema,
    ConflictException: ConflictExceptionSchema,
    DisassociateApplicationsResponse: DisassociateApplicationsResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/DisassociateApplications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DisassociateapplicationsModel.DisassociateApplicationsHeaders,
    body: DisassociateapplicationsModel.DisassociateApplicationsBody,
    response: {
      200: 'DisassociateApplicationsResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Disassociate applications from wave.',
      operationId: 'DisassociateApplications',
    },
  })
