import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  ImportCatalogToGlueRequestSchema,
  ImportCatalogToGlueResponseSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueImportcatalogtoglueModel } from './model'

export const xAmzTargetAwsglueImportcatalogtoglue = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    ImportCatalogToGlueRequest: ImportCatalogToGlueRequestSchema,
    ImportCatalogToGlueResponse: ImportCatalogToGlueResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ImportCatalogToGlue', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueImportcatalogtoglueModel.ImportCatalogToGlueHeaders,
    body: 'ImportCatalogToGlueRequest',
    response: {
      200: 'ImportCatalogToGlueResponse',
      480: 'InternalServiceException',
      481: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Imports an existing Amazon Athena Data Catalog to Glue.',
      operationId: 'ImportCatalogToGlue',
    },
  })
