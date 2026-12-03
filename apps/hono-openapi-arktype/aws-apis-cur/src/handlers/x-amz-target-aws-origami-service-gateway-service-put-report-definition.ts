import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalErrorExceptionSchema,
  ValidationExceptionSchema,
  PutReportDefinitionResponseSchema,
  PutReportDefinitionRequestSchema,
  DuplicateReportNameExceptionSchema,
  ReportLimitReachedExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrigamiServiceGatewayServicePutReportDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition',
  describeRoute({
    operationId: 'PutReportDefinition',
    description: 'Creates a new report using the description that you provide.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutReportDefinitionResponseSchema) } },
      },
      '480': {
        description: 'DuplicateReportNameException',
        content: { 'application/json': { schema: resolver(DuplicateReportNameExceptionSchema) } },
      },
      '481': {
        description: 'ReportLimitReachedException',
        content: { 'application/json': { schema: resolver(ReportLimitReachedExceptionSchema) } },
      },
      '482': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSOrigamiServiceGatewayService.PutReportDefinition'",
    }),
  ),
  validator('json', PutReportDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
