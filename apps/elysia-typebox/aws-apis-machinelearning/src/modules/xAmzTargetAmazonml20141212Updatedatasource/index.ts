import { Elysia } from 'elysia'
import {
  EntityIdSchema,
  EntityNameSchema,
  InternalServerExceptionSchema,
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateDataSourceInputSchema,
  UpdateDataSourceOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonml20141212UpdatedatasourceModel } from './model'

export const xAmzTargetAmazonml20141212Updatedatasource = new Elysia()
  .model({
    EntityId: EntityIdSchema,
    EntityName: EntityNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateDataSourceInput: UpdateDataSourceInputSchema,
    UpdateDataSourceOutput: UpdateDataSourceOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonML_20141212.UpdateDataSource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonml20141212UpdatedatasourceModel.UpdateDataSourceHeaders,
    body: 'UpdateDataSourceInput',
    response: {
      200: 'UpdateDataSourceOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the <code>DataSourceName</code> of a <code>DataSource</code>.</p> <p>You can use the <code>GetDataSource</code> operation to view the contents of the updated data element.</p>',
      operationId: 'UpdateDataSource',
    },
  })
