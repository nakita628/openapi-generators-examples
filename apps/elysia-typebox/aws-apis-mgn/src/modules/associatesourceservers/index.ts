import { Elysia } from 'elysia'
import {
  AssociateSourceServersResponseSchema,
  ConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  SourceServerIDSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { AssociatesourceserversModel } from './model'

export const associatesourceservers = new Elysia()
  .model({
    AssociateSourceServersResponse: AssociateSourceServersResponseSchema,
    ConflictException: ConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    SourceServerID: SourceServerIDSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/AssociateSourceServers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AssociatesourceserversModel.AssociateSourceServersHeaders,
    body: AssociatesourceserversModel.AssociateSourceServersBody,
    response: {
      200: 'AssociateSourceServersResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ServiceQuotaExceededException',
      483: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Associate source servers to application.',
      operationId: 'AssociateSourceServers',
    },
  })
