import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteDatasetGroupRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDeletedatasetgroupModel } from './model'

export const xAmzTargetAmazonpersonalizeDeletedatasetgroup = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteDatasetGroupRequest: DeleteDatasetGroupRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DeleteDatasetGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDeletedatasetgroupModel.DeleteDatasetGroupHeaders,
    body: 'DeleteDatasetGroupRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a dataset group. Before you delete a dataset group, you must delete the following:</p> <ul> <li> <p>All associated event trackers.</p> </li> <li> <p>All associated solutions.</p> </li> <li> <p>All datasets in the dataset group.</p> </li> </ul>',
      operationId: 'DeleteDatasetGroup',
    },
  })
