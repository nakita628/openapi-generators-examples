import { Elysia } from 'elysia'
import {
  DevEndpointSchema,
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  GetDevEndpointRequestSchema,
  GetDevEndpointResponseSchema,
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
import { XAmzTargetAwsglueGetdevendpointModel } from './model'

export const xAmzTargetAwsglueGetdevendpoint = new Elysia()
  .model({
    DevEndpoint: DevEndpointSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    GetDevEndpointRequest: GetDevEndpointRequestSchema,
    GetDevEndpointResponse: GetDevEndpointResponseSchema,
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
  .post('/#X-Amz-Target=AWSGlue.GetDevEndpoint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetdevendpointModel.GetDevEndpointHeaders,
    body: 'GetDevEndpointRequest',
    response: {
      200: 'GetDevEndpointResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves information about a specified development endpoint.</p> <note> <p>When you create a development endpoint in a virtual private cloud (VPC), Glue returns only a private IP address, and the public IP address field is not populated. When you create a non-VPC development endpoint, Glue returns only a public IP address.</p> </note>',
      operationId: 'GetDevEndpoint',
    },
  })
