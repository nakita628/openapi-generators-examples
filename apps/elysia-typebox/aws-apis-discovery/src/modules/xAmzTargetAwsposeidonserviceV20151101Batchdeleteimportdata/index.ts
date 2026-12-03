import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  BatchDeleteImportDataErrorSchema,
  BatchDeleteImportDataErrorCodeSchema,
  BatchDeleteImportDataErrorDescriptionSchema,
  BatchDeleteImportDataErrorListSchema,
  BatchDeleteImportDataRequestSchema,
  BatchDeleteImportDataResponseSchema,
  HomeRegionNotSetExceptionSchema,
  ImportTaskIdentifierSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  ServerInternalErrorExceptionSchema,
  ToDeleteIdentifierListSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101BatchdeleteimportdataModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Batchdeleteimportdata = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    BatchDeleteImportDataError: BatchDeleteImportDataErrorSchema,
    BatchDeleteImportDataErrorCode: BatchDeleteImportDataErrorCodeSchema,
    BatchDeleteImportDataErrorDescription: BatchDeleteImportDataErrorDescriptionSchema,
    BatchDeleteImportDataErrorList: BatchDeleteImportDataErrorListSchema,
    BatchDeleteImportDataRequest: BatchDeleteImportDataRequestSchema,
    BatchDeleteImportDataResponse: BatchDeleteImportDataResponseSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    ImportTaskIdentifier: ImportTaskIdentifierSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
    ToDeleteIdentifierList: ToDeleteIdentifierListSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.BatchDeleteImportData',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101BatchdeleteimportdataModel.BatchDeleteImportDataHeaders,
      body: 'BatchDeleteImportDataRequest',
      response: {
        200: 'BatchDeleteImportDataResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          "<p>Deletes one or more import tasks, each identified by their import ID. Each import task has a number of records that can identify servers or applications. </p> <p>Amazon Web Services Application Discovery Service has built-in matching logic that will identify when discovered servers match existing entries that you've previously discovered, the information for the already-existing discovered server is updated. When you delete an import task that contains records that were used to match, the information in those matched records that comes from the deleted records will also be deleted.</p>",
        operationId: 'BatchDeleteImportData',
      },
    },
  )
