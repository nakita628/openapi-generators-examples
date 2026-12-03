import { Elysia } from 'elysia'
import {
  DeleteReportDefinitionRequestSchema,
  DeleteReportDefinitionResponseSchema,
  DeleteResponseMessageSchema,
  InternalErrorExceptionSchema,
  ReportNameSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorigamiservicegatewayserviceDeletereportdefinitionModel } from './model'

export const xAmzTargetAwsorigamiservicegatewayserviceDeletereportdefinition = new Elysia()
  .model({
    DeleteReportDefinitionRequest: DeleteReportDefinitionRequestSchema,
    DeleteReportDefinitionResponse: DeleteReportDefinitionResponseSchema,
    DeleteResponseMessage: DeleteResponseMessageSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    ReportName: ReportNameSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorigamiservicegatewayserviceDeletereportdefinitionModel.DeleteReportDefinitionHeaders,
      body: 'DeleteReportDefinitionRequest',
      response: {
        200: 'DeleteReportDefinitionResponse',
        480: 'InternalErrorException',
        481: 'ValidationException',
      },
      detail: {
        tags: [],
        description: 'Deletes the specified report.',
        operationId: 'DeleteReportDefinition',
      },
    },
  )
