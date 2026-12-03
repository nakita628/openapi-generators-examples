import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  InternalServerExceptionSchema,
  ListReplicationSetsOutputSchema,
  NextTokenSchema,
  ReplicationSetArnListSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListreplicationsetsModel } from './model'

export const listreplicationsets = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListReplicationSetsOutput: ListReplicationSetsOutputSchema,
    NextToken: NextTokenSchema,
    ReplicationSetArnList: ReplicationSetArnListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/listReplicationSets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListreplicationsetsModel.ListReplicationSetsQuery,
    headers: ListreplicationsetsModel.ListReplicationSetsHeaders,
    body: ListreplicationsetsModel.ListReplicationSetsBody,
    response: {
      200: 'ListReplicationSetsOutput',
      480: 'ThrottlingException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists details about the replication set configured in your account. ',
      operationId: 'ListReplicationSets',
    },
  })
