import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSOrigamiServiceGatewayService.PutReportDefinition'),
    }),
  ),
  validator('json', PutReportDefinitionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
