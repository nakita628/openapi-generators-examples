import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  BooleanSchema,
  GetReplicationSetOutputSchema,
  InternalServerExceptionSchema,
  RegionInfoSchema,
  RegionInfoMapSchema,
  RegionStatusSchema,
  ReplicationSetSchema,
  ReplicationSetStatusSchema,
  ResourceNotFoundExceptionSchema,
  SseKmsKeySchema,
  StringSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GetreplicationsetArnModel } from './model'

export const getreplicationsetArn = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    Boolean: BooleanSchema,
    GetReplicationSetOutput: GetReplicationSetOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    RegionInfo: RegionInfoSchema,
    RegionInfoMap: RegionInfoMapSchema,
    RegionStatus: RegionStatusSchema,
    ReplicationSet: ReplicationSetSchema,
    ReplicationSetStatus: ReplicationSetStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SseKmsKey: SseKmsKeySchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/getReplicationSet#arn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: GetreplicationsetArnModel.GetReplicationSetQuery,
    headers: GetreplicationsetArnModel.GetReplicationSetHeaders,
    response: {
      200: 'GetReplicationSetOutput',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Retrieve your Incident Manager replication set.',
      operationId: 'GetReplicationSet',
    },
  })
