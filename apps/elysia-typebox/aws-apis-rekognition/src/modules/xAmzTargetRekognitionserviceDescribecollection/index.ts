import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CollectionIdSchema,
  DateTimeSchema,
  DescribeCollectionRequestSchema,
  DescribeCollectionResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ThrottlingExceptionSchema,
  ULongSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceDescribecollectionModel } from './model'

export const xAmzTargetRekognitionserviceDescribecollection = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CollectionId: CollectionIdSchema,
    DateTime: DateTimeSchema,
    DescribeCollectionRequest: DescribeCollectionRequestSchema,
    DescribeCollectionResponse: DescribeCollectionResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ULong: ULongSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.DescribeCollection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceDescribecollectionModel.DescribeCollectionHeaders,
    body: 'DescribeCollectionRequest',
    response: {
      200: 'DescribeCollectionResponse',
      480: 'InvalidParameterException',
      481: 'AccessDeniedException',
      482: 'InternalServerError',
      483: 'ThrottlingException',
      484: 'ProvisionedThroughputExceededException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified collection. You can use <code>DescribeCollection</code> to get information, such as the number of faces indexed into a collection and the version of the model used by the collection for face detection.</p> <p>For more information, see Describing a Collection in the Amazon Rekognition Developer Guide.</p>',
      operationId: 'DescribeCollection',
    },
  })
