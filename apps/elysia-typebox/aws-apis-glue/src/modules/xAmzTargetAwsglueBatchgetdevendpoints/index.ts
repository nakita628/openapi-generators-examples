import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BatchGetDevEndpointsRequestSchema,
  BatchGetDevEndpointsResponseSchema,
  DevEndpointSchema,
  DevEndpointListSchema,
  DevEndpointNamesSchema,
  GenericStringSchema,
  GlueVersionStringSchema,
  IntegerValueSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  MapValueSchema,
  NameStringSchema,
  NullableIntegerSchema,
  OperationTimeoutExceptionSchema,
  PublicKeysListSchema,
  RoleArnSchema,
  StringListSchema,
  TimestampValueSchema,
  WorkerTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueBatchgetdevendpointsModel } from './model'

export const xAmzTargetAwsglueBatchgetdevendpoints = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BatchGetDevEndpointsRequest: BatchGetDevEndpointsRequestSchema,
    BatchGetDevEndpointsResponse: BatchGetDevEndpointsResponseSchema,
    DevEndpoint: DevEndpointSchema,
    DevEndpointList: DevEndpointListSchema,
    DevEndpointNames: DevEndpointNamesSchema,
    GenericString: GenericStringSchema,
    GlueVersionString: GlueVersionStringSchema,
    IntegerValue: IntegerValueSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MapValue: MapValueSchema,
    NameString: NameStringSchema,
    NullableInteger: NullableIntegerSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PublicKeysList: PublicKeysListSchema,
    RoleArn: RoleArnSchema,
    StringList: StringListSchema,
    TimestampValue: TimestampValueSchema,
    WorkerType: WorkerTypeSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.BatchGetDevEndpoints', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueBatchgetdevendpointsModel.BatchGetDevEndpointsHeaders,
    body: 'BatchGetDevEndpointsRequest',
    response: {
      200: 'BatchGetDevEndpointsResponse',
      480: 'AccessDeniedException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of resource metadata for a given list of development endpoint names. After calling the <code>ListDevEndpoints</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.',
      operationId: 'BatchGetDevEndpoints',
    },
  })
