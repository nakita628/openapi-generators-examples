import { Elysia } from 'elysia'
import {
  DeleteDataSourceInputSchema,
  DeleteDataSourceOutputSchema,
  EntityIdSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212DeletedatasourceModel } from './model'

export const xAmzTargetAmazonml20141212Deletedatasource = new Elysia()
  .model({
    DeleteDataSourceInput: DeleteDataSourceInputSchema,
    DeleteDataSourceOutput: DeleteDataSourceOutputSchema,
    EntityId: EntityIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.DeleteDataSource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212DeletedatasourceModel.DeleteDataSourceHeaders,
    body: 'DeleteDataSourceInput',
    response: {
      200: 'DeleteDataSourceOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Assigns the DELETED status to a <code>DataSource</code>, rendering it unusable.</p> <p>After using the <code>DeleteDataSource</code> operation, you can use the <a>GetDataSource</a> operation to verify that the status of the <code>DataSource</code> changed to DELETED.</p> <p> <b>Caution:</b> The results of the <code>DeleteDataSource</code> operation are irreversible.</p>',
      operationId: 'DeleteDataSource',
    },
  })
