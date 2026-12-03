import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeleteReportDefinitionResponseSchema,
  DeleteReportDefinitionRequestSchema,
  InternalErrorExceptionSchema,
  ValidationExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrigamiServiceGatewayServiceDeleteReportDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition',
    describeRoute({
      operationId: 'DeleteReportDefinition',
      description: 'Deletes the specified report.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteReportDefinitionResponseSchema) },
          },
        },
        '480': {
          description: 'InternalErrorException',
          content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AWSOrigamiServiceGatewayService.DeleteReportDefinition'),
      }),
    ),
    validator('json', DeleteReportDefinitionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
