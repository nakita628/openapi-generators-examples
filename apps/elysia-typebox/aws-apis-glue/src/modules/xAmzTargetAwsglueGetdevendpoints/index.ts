import { Elysia } from 'elysia'
import {
  DevEndpointSchema,
  DevEndpointListSchema,
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  GetDevEndpointsRequestSchema,
  GetDevEndpointsResponseSchema,
  GlueVersionStringSchema,
  IntegerValueSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  MapValueSchema,
  NameStringSchema,
  NullableIntegerSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  PublicKeysListSchema,
  RoleArnSchema,
  StringListSchema,
  TimestampValueSchema,
  WorkerTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetdevendpointsModel } from './model'

export const xAmzTargetAwsglueGetdevendpoints = new Elysia()
  .model({
    DevEndpoint: DevEndpointSchema,
    DevEndpointList: DevEndpointListSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    GetDevEndpointsRequest: GetDevEndpointsRequestSchema,
    GetDevEndpointsResponse: GetDevEndpointsResponseSchema,
    GlueVersionString: GlueVersionStringSchema,
    IntegerValue: IntegerValueSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    MapValue: MapValueSchema,
    NameString: NameStringSchema,
    NullableInteger: NullableIntegerSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    PublicKeysList: PublicKeysListSchema,
    RoleArn: RoleArnSchema,
    StringList: StringListSchema,
    TimestampValue: TimestampValueSchema,
    WorkerType: WorkerTypeSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetDevEndpoints', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueGetdevendpointsModel.GetDevEndpointsQuery,
    headers: XAmzTargetAwsglueGetdevendpointsModel.GetDevEndpointsHeaders,
    body: 'GetDevEndpointsRequest',
    response: {
      200: 'GetDevEndpointsResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves all the development endpoints in this Amazon Web Services account.</p> <note> <p>When you create a development endpoint in a virtual private cloud (VPC), Glue returns only a private IP address and the public IP address field is not populated. When you create a non-VPC development endpoint, Glue returns only a public IP address.</p> </note>',
      operationId: 'GetDevEndpoints',
    },
  })
