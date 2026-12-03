import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  DisassociateSourceServersResponseSchema,
  ResourceNotFoundExceptionSchema,
  SourceServerIDSchema,
  UninitializedAccountExceptionSchema,
} from '../../components/schemas'
import { DisassociatesourceserversModel } from './model'

export const disassociatesourceservers = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    DisassociateSourceServersResponse: DisassociateSourceServersResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SourceServerID: SourceServerIDSchema,
    UninitializedAccountException: UninitializedAccountExceptionSchema,
  })
  .post('/DisassociateSourceServers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DisassociatesourceserversModel.DisassociateSourceServersHeaders,
    body: DisassociatesourceserversModel.DisassociateSourceServersBody,
    response: {
      200: 'DisassociateSourceServersResponse',
      480: 'UninitializedAccountException',
      481: 'ResourceNotFoundException',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Disassociate source servers from application.',
      operationId: 'DisassociateSourceServers',
    },
  })
