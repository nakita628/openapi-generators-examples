import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DatasetArnSchema,
  DatasetLabelSchema,
  DatasetLabelDescriptionSchema,
  DatasetLabelDescriptionsSchema,
  DatasetLabelStatsSchema,
  ExtendedPaginationTokenSchema,
  InternalServerErrorSchema,
  InvalidPaginationTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  ListDatasetLabelsPageSizeSchema,
  ListDatasetLabelsRequestSchema,
  ListDatasetLabelsResponseSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceNotReadyExceptionSchema,
  ThrottlingExceptionSchema,
  UIntegerSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceListdatasetlabelsModel } from './model'

export const xAmzTargetRekognitionserviceListdatasetlabels = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DatasetArn: DatasetArnSchema,
    DatasetLabel: DatasetLabelSchema,
    DatasetLabelDescription: DatasetLabelDescriptionSchema,
    DatasetLabelDescriptions: DatasetLabelDescriptionsSchema,
    DatasetLabelStats: DatasetLabelStatsSchema,
    ExtendedPaginationToken: ExtendedPaginationTokenSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidPaginationTokenException: InvalidPaginationTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ListDatasetLabelsPageSize: ListDatasetLabelsPageSizeSchema,
    ListDatasetLabelsRequest: ListDatasetLabelsRequestSchema,
    ListDatasetLabelsResponse: ListDatasetLabelsResponseSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceNotReadyException: ResourceNotReadyExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UInteger: UIntegerSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.ListDatasetLabels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetRekognitionserviceListdatasetlabelsModel.ListDatasetLabelsQuery,
    headers: XAmzTargetRekognitionserviceListdatasetlabelsModel.ListDatasetLabelsHeaders,
    body: 'ListDatasetLabelsRequest',
    response: {
      200: 'ListDatasetLabelsResponse',
      480: 'InternalServerError',
      481: 'ThrottlingException',
      482: 'ProvisionedThroughputExceededException',
      483: 'InvalidParameterException',
      484: 'AccessDeniedException',
      485: 'ResourceInUseException',
      486: 'InvalidPaginationTokenException',
      487: 'ResourceNotFoundException',
      488: 'ResourceNotReadyException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the labels in a dataset. Amazon Rekognition Custom Labels uses labels to describe images. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/md-labeling-images.html">Labeling images</a>. </p> <p> Lists the labels in a dataset. Amazon Rekognition Custom Labels uses labels to describe images. For more information, see Labeling images in the <i>Amazon Rekognition Custom Labels Developer Guide</i>. </p>',
      operationId: 'ListDatasetLabels',
    },
  })
