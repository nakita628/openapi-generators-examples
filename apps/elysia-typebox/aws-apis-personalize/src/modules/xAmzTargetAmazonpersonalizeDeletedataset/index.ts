import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteDatasetRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDeletedatasetModel } from './model'

export const xAmzTargetAmazonpersonalizeDeletedataset = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteDatasetRequest: DeleteDatasetRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DeleteDataset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDeletedatasetModel.DeleteDatasetHeaders,
    body: 'DeleteDatasetRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a dataset. You can\'t delete a dataset if an associated <code>DatasetImportJob</code> or <code>SolutionVersion</code> is in the CREATE PENDING or IN PROGRESS state. For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
      operationId: 'DeleteDataset',
    },
  })
