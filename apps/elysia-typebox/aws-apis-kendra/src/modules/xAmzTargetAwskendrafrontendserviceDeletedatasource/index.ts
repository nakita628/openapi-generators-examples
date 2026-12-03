import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DataSourceIdSchema,
  DeleteDataSourceRequestSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDeletedatasourceModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDeletedatasource = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DataSourceId: DataSourceIdSchema,
    DeleteDataSourceRequest: DeleteDataSourceRequestSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSKendraFrontendService.DeleteDataSource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwskendrafrontendserviceDeletedatasourceModel.DeleteDataSourceHeaders,
    body: 'DeleteDataSourceRequest',
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'ConflictException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an Amazon Kendra data source connector. An exception is not thrown if the data source is already being deleted. While the data source is being deleted, the <code>Status</code> field returned by a call to the <code>DescribeDataSource</code> API is set to <code>DELETING</code>. For more information, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/delete-data-source.html">Deleting Data Sources</a>.',
      operationId: 'DeleteDataSource',
    },
  })
