import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DatasetArnSchema,
  DatasetChangesSchema,
  GroundTruthBlobSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateDatasetEntriesRequestSchema,
  UpdateDatasetEntriesResponseSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceUpdatedatasetentriesModel } from './model'

export const xAmzTargetRekognitionserviceUpdatedatasetentries = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DatasetArn: DatasetArnSchema,
    DatasetChanges: DatasetChangesSchema,
    GroundTruthBlob: GroundTruthBlobSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateDatasetEntriesRequest: UpdateDatasetEntriesRequestSchema,
    UpdateDatasetEntriesResponse: UpdateDatasetEntriesResponseSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.UpdateDatasetEntries', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceUpdatedatasetentriesModel.UpdateDatasetEntriesHeaders,
    body: 'UpdateDatasetEntriesRequest',
    response: {
      200: 'UpdateDatasetEntriesResponse',
      480: 'InternalServerError',
      481: 'ThrottlingException',
      482: 'ProvisionedThroughputExceededException',
      483: 'InvalidParameterException',
      484: 'AccessDeniedException',
      485: 'LimitExceededException',
      486: 'ResourceInUseException',
      487: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<p>Adds or updates one or more entries (images) in a dataset. An entry is a JSON Line which contains the information for a single image, including the image location, assigned labels, and object location bounding boxes. For more information, see Image-Level labels in manifest files and Object localization in manifest files in the <i>Amazon Rekognition Custom Labels Developer Guide</i>. </p> <p>If the <code>source-ref</code> field in the JSON line references an existing image, the existing image in the dataset is updated. If <code>source-ref</code> field doesn't reference an existing image, the image is added as a new image to the dataset. </p> <p>You specify the changes that you want to make in the <code>Changes</code> input parameter. There isn't a limit to the number JSON Lines that you can change, but the size of <code>Changes</code> must be less than 5MB.</p> <p> <code>UpdateDatasetEntries</code> returns immediatly, but the dataset update might take a while to complete. Use <a>DescribeDataset</a> to check the current status. The dataset updated successfully if the value of <code>Status</code> is <code>UPDATE_COMPLETE</code>. </p> <p>To check if any non-terminal errors occured, call <a>ListDatasetEntries</a> and check for the presence of <code>errors</code> lists in the JSON Lines.</p> <p>Dataset update fails if a terminal error occurs (<code>Status</code> = <code>UPDATE_FAILED</code>). Currently, you can't access the terminal error information from the Amazon Rekognition Custom Labels SDK. </p> <p>This operation requires permissions to perform the <code>rekognition:UpdateDatasetEntries</code> action.</p>",
      operationId: 'UpdateDatasetEntries',
    },
  })
