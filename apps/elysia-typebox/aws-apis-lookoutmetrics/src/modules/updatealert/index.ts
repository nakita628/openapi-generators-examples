import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ColumnNameSchema,
  DimensionFilterSchema,
  DimensionFilterListSchema,
  DimensionValueSchema,
  DimensionValueListSchema,
  InternalServerExceptionSchema,
  LambdaConfigurationSchema,
  MetricNameSchema,
  MetricNameListSchema,
  ResourceNotFoundExceptionSchema,
  SNSConfigurationSchema,
  SnsFormatSchema,
  TooManyRequestsExceptionSchema,
  UpdateAlertResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UpdatealertModel } from './model'

export const updatealert = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ColumnName: ColumnNameSchema,
    DimensionFilter: DimensionFilterSchema,
    DimensionFilterList: DimensionFilterListSchema,
    DimensionValue: DimensionValueSchema,
    DimensionValueList: DimensionValueListSchema,
    InternalServerException: InternalServerExceptionSchema,
    LambdaConfiguration: LambdaConfigurationSchema,
    MetricName: MetricNameSchema,
    MetricNameList: MetricNameListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SNSConfiguration: SNSConfigurationSchema,
    SnsFormat: SnsFormatSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateAlertResponse: UpdateAlertResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/UpdateAlert', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatealertModel.UpdateAlertHeaders,
    body: UpdatealertModel.UpdateAlertBody,
    response: {
      200: 'UpdateAlertResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'AccessDeniedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Make changes to an existing alert.',
      operationId: 'UpdateAlert',
    },
  })
