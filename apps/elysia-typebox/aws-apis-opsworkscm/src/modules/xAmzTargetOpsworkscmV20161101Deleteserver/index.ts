import { Elysia } from 'elysia'
import {
  DeleteServerRequestSchema,
  DeleteServerResponseSchema,
  InvalidStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServerNameSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101DeleteserverModel } from './model'

export const xAmzTargetOpsworkscmV20161101Deleteserver = new Elysia()
  .model({
    DeleteServerRequest: DeleteServerRequestSchema,
    DeleteServerResponse: DeleteServerResponseSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerName: ServerNameSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorksCM_V2016_11_01.DeleteServer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworkscmV20161101DeleteserverModel.DeleteServerHeaders,
    body: 'DeleteServerRequest',
    response: {
      200: 'DeleteServerResponse',
      480: 'InvalidStateException',
      481: 'ResourceNotFoundException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        "<p> Deletes the server and the underlying AWS CloudFormation stacks (including the server's EC2 instance). When you run this command, the server state is updated to <code>DELETING</code>. After the server is deleted, it is no longer returned by <code>DescribeServer</code> requests. If the AWS CloudFormation stack cannot be deleted, the server cannot be deleted. </p> <p> This operation is asynchronous. </p> <p> An <code>InvalidStateException</code> is thrown when a server deletion is already in progress. A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p> <p> </p>",
      operationId: 'DeleteServer',
    },
  })
